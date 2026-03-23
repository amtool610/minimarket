const fs = require("fs");
const path = require("path");

const storageRoot = process.env.STORAGE_ROOT || process.cwd();
const dataDir = path.join(storageRoot, "data");
const dbPath = path.join(dataDir, "companion-db.json");

function createId(prefix) {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

function todayKey() {
  return new Intl.DateTimeFormat("en-CA").format(new Date());
}

function toDateValue(dateKey) {
  return Date.parse(`${dateKey}T00:00:00Z`);
}

function createDefaultState() {
  const now = new Date().toISOString();
  return {
    profile: {
      nickname: "旅人",
      resonance: "知心搭档"
    },
    mood: {
      key: "gentle",
      label: "温柔待机",
      meter: 68
    },
    stats: {
      bond: 18,
      streak: 0,
      lastChatDate: null,
      lastMessageAt: null
    },
    memories: [
      {
        id: createId("memory"),
        title: "陪伴目标",
        detail: "你希望这里像一个有二次元氛围、会回应情绪的小空间。",
        category: "seed",
        createdAt: now
      }
    ],
    conversation: [
      {
        id: createId("msg"),
        role: "assistant",
        mode: "daily",
        engine: "local",
        content: "连接完成。我是星野澪，从现在开始，你可以把想说的话慢慢放过来，我会认真记住。",
        createdAt: now
      }
    ]
  };
}

function normalizeState(raw) {
  const fallback = createDefaultState();
  if (!raw || typeof raw !== "object") {
    return fallback;
  }

  return {
    profile: {
      nickname: String(raw.profile?.nickname || fallback.profile.nickname).slice(0, 18),
      resonance: String(raw.profile?.resonance || fallback.profile.resonance).slice(0, 12)
    },
    mood: {
      key: String(raw.mood?.key || fallback.mood.key),
      label: String(raw.mood?.label || fallback.mood.label),
      meter: Math.max(0, Math.min(100, Number(raw.mood?.meter || fallback.mood.meter)))
    },
    stats: {
      bond: Math.max(0, Math.min(100, Number(raw.stats?.bond || fallback.stats.bond))),
      streak: Math.max(0, Number(raw.stats?.streak || 0)),
      lastChatDate: raw.stats?.lastChatDate || null,
      lastMessageAt: raw.stats?.lastMessageAt || null
    },
    memories: Array.isArray(raw.memories) && raw.memories.length ? raw.memories : fallback.memories,
    conversation:
      Array.isArray(raw.conversation) && raw.conversation.length ? raw.conversation : fallback.conversation
  };
}

function ensureDb() {
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
  }

  if (!fs.existsSync(dbPath)) {
    fs.writeFileSync(dbPath, JSON.stringify(createDefaultState(), null, 2));
  }
}

function readState() {
  ensureDb();
  try {
    return normalizeState(JSON.parse(fs.readFileSync(dbPath, "utf8")));
  } catch (error) {
    const fallback = createDefaultState();
    fs.writeFileSync(dbPath, JSON.stringify(fallback, null, 2));
    return fallback;
  }
}

function writeState(state) {
  ensureDb();
  fs.writeFileSync(dbPath, JSON.stringify(normalizeState(state), null, 2));
}

function mergeMemories(existing, incoming) {
  const bucket = [];
  const seen = new Set();

  function addMemory(memory) {
    if (!memory || !memory.title || !memory.detail) return;
    const key = `${String(memory.title).trim().toLowerCase()}::${String(memory.detail)
      .trim()
      .toLowerCase()}`;
    if (seen.has(key)) return;
    seen.add(key);
    bucket.push({
      id: memory.id || createId("memory"),
      title: String(memory.title).trim().slice(0, 24),
      detail: String(memory.detail).trim().slice(0, 72),
      category: String(memory.category || "note").slice(0, 18),
      createdAt: memory.createdAt || new Date().toISOString()
    });
  }

  incoming.forEach(addMemory);
  existing.forEach(addMemory);
  return bucket.slice(0, 10);
}

function nextStreak(previousDate, currentStreak) {
  const today = todayKey();
  if (!previousDate) return 1;
  if (previousDate === today) return currentStreak || 1;

  const diffDays = Math.round((toDateValue(today) - toDateValue(previousDate)) / (24 * 60 * 60 * 1000));
  return diffDays === 1 ? (currentStreak || 0) + 1 : 1;
}

function trimConversation(conversation) {
  if (conversation.length <= 24) return conversation;
  return conversation.slice(-24);
}

function getAppState() {
  return readState();
}

function updateProfile({ nickname, resonance }) {
  const state = readState();
  const nextState = {
    ...state,
    profile: {
      nickname: nickname || state.profile.nickname,
      resonance: resonance || state.profile.resonance
    }
  };
  writeState(nextState);
  return nextState;
}

function recordConversationTurn({ userMessage, assistantMessage, mode, mood, bondScore, memories, engine }) {
  const state = readState();
  const now = new Date().toISOString();
  const today = todayKey();
  const nextState = {
    ...state,
    mood: mood || state.mood,
    stats: {
      bond: Math.max(0, Math.min(100, Number(bondScore || state.stats.bond || 18))),
      streak: nextStreak(state.stats.lastChatDate, state.stats.streak),
      lastChatDate: today,
      lastMessageAt: now
    },
    memories: mergeMemories(state.memories || [], Array.isArray(memories) ? memories : []),
    conversation: trimConversation([
      ...(state.conversation || []),
      {
        id: createId("msg"),
        role: "user",
        mode,
        engine: "human",
        content: String(userMessage || "").trim().slice(0, 400),
        createdAt: now
      },
      {
        id: createId("msg"),
        role: "assistant",
        mode,
        engine: engine || "local",
        content: String(assistantMessage || "").trim().slice(0, 600),
        createdAt: now
      }
    ])
  };

  writeState(nextState);
  return nextState;
}

module.exports = {
  getAppState,
  recordConversationTurn,
  updateProfile
};
