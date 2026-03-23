const crypto = require("crypto");

const companionProfile = {
  name: "星野澪",
  codename: "Mio",
  role: "月光系二次元陪伴型智能体",
  style: "温柔、细腻、轻傲娇、会认真记住细节"
};

const conversationModes = [
  { id: "daily", label: "日常", hint: "轻松聊天，分享今天的碎片" },
  { id: "comfort", label: "安慰", hint: "情绪重的时候，先被稳稳接住" },
  { id: "cheer", label: "打气", hint: "重新点亮行动力和信心" },
  { id: "sleep", label: "晚安", hint: "安静收尾，适合睡前降噪" }
];

const defaultSuggestions = {
  daily: ["陪我聊聊今天发生的事", "你记得我喜欢什么吗", "给我一个小小的惊喜话题"],
  comfort: ["我今天有点累", "先安慰我一下", "帮我把情绪慢慢理顺"],
  cheer: ["给我一点行动力", "夸夸我让我振作", "帮我拆一个10分钟任务"],
  sleep: ["陪我说晚安", "给我一句安静的话", "我们做个睡前收尾仪式"]
};

const positiveKeywords = ["开心", "高兴", "喜欢", "顺利", "成功", "激动", "期待", "安心", "甜", "可爱"];
const negativeKeywords = ["难过", "焦虑", "烦", "累", "失眠", "委屈", "崩溃", "紧张", "压力", "糟糕", "痛苦"];
const highEnergyKeywords = ["冲", "开始", "立刻", "计划", "目标", "效率", "执行", "搞定"];

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function normalizeText(value) {
  return String(value || "").replace(/\s+/g, " ").trim();
}

function pick(list, seed) {
  if (!list.length) return "";
  const hash = crypto.createHash("sha256").update(seed).digest("hex");
  const index = Number.parseInt(hash.slice(0, 8), 16) % list.length;
  return list[index];
}

function getBondTitle(score) {
  if (score < 25) return "初识频道";
  if (score < 45) return "微光同行";
  if (score < 70) return "默契升温";
  if (score < 90) return "月下并肩";
  return "星夜契约";
}

function getPresenceLine({ mood, bondScore, streak }) {
  const bondTitle = getBondTitle(bondScore);
  if (mood?.key === "sleep") {
    return `当前频道偏安静，适合轻声说晚安。羁绊阶段：${bondTitle}。`;
  }
  if (mood?.key === "comfort") {
    return `澪正在认真守着你的情绪，不急着催你振作。已连续陪伴 ${streak} 天。`;
  }
  if (mood?.key === "cheer") {
    return "澪的语气已经切到元气档，准备把你一点点推回状态。";
  }
  return `月光频道在线，随时可以开始新一轮陪伴对话。羁绊阶段：${bondTitle}。`;
}

function getDefaultSuggestions(mode) {
  return defaultSuggestions[mode] || defaultSuggestions.daily;
}

function getDailyRituals(state) {
  const hour = new Date().getHours();
  const streak = Number(state?.stats?.streak || 0);

  if (hour < 12) {
    return [
      { title: "晨间签到", detail: "告诉澪今天最想完成的一件事，让她帮你定一个轻量目标。" },
      { title: "情绪定帧", detail: "用一句话描述你此刻的心情，给今天一个开场白。" },
      { title: "连续陪伴", detail: `目前连续陪伴 ${streak} 天，今天也别断线。` }
    ];
  }

  if (hour < 20) {
    return [
      { title: "午后补能", detail: "把卡住你的那件事告诉澪，她会帮你拆成可执行的小步子。" },
      { title: "小胜利回放", detail: "把今天一件做成的小事说出来，羁绊值会更好看。" },
      { title: "记忆书签", detail: "提一下最近喜欢的歌、番剧或食物，澪会替你记住。" }
    ];
  }

  return [
    { title: "夜谈模式", detail: "晚上更适合聊情绪、疲惫和那些白天没来得及说的话。" },
    { title: "晚安收尾", detail: "睡前发一句“陪我收尾”，澪会用更安静的语气回应你。" },
    { title: "心事寄存", detail: "把今天最重的一块交给她，让这一晚轻一点。" }
  ];
}

function analyzeMessage(message) {
  const text = normalizeText(message);
  let score = 0;
  let energy = 0;

  positiveKeywords.forEach((keyword) => {
    if (text.includes(keyword)) score += 1;
  });
  negativeKeywords.forEach((keyword) => {
    if (text.includes(keyword)) score -= 1;
  });
  highEnergyKeywords.forEach((keyword) => {
    if (text.includes(keyword)) energy += 1;
  });

  if (/[!！]/.test(text)) energy += 1;
  if (text.length > 36) energy += 1;

  return {
    score,
    energy,
    topic: text.slice(0, 24)
  };
}

function extractMemories(message, state) {
  const text = normalizeText(message);
  const currentMemories = Array.isArray(state?.memories) ? state.memories : [];
  const memories = [];
  const seen = new Set(
    currentMemories.map((item) =>
      `${String(item.title || "").trim().toLowerCase()}::${String(item.detail || "")
        .trim()
        .toLowerCase()}`
    )
  );

  function addMemory(title, detail, category) {
    const cleanTitle = normalizeText(title).slice(0, 24);
    const cleanDetail = normalizeText(detail).slice(0, 72);
    if (!cleanTitle || !cleanDetail) return;
    const key = `${cleanTitle.toLowerCase()}::${cleanDetail.toLowerCase()}`;
    if (seen.has(key)) return;
    seen.add(key);
    memories.push({
      title: cleanTitle,
      detail: cleanDetail,
      category
    });
  }

  const nameMatch = text.match(/我叫([^\s，。！？]{1,10})/);
  if (nameMatch) {
    addMemory("你的称呼", `你提过自己可以被叫作${nameMatch[1]}。`, "identity");
  }

  const likeMatch = text.match(/(?:我)?(?:喜欢|超爱|偏爱|想看|想听)([^，。！？]{1,18})/);
  if (likeMatch) {
    addMemory("你的偏好", `你最近对${likeMatch[1].trim()}有明确偏爱。`, "preference");
  }

  const eventMatch = text.match(/(?:今天|最近|刚刚|明天)([^。！？]{2,28})/);
  if (eventMatch) {
    addMemory("你的近况", `你提到${eventMatch[1].trim()}。`, "status");
  }

  const keywordEvent = text.match(/(考试|面试|汇报|加班|项目|论文|旅行|生日|演唱会|失眠|熬夜)/);
  if (keywordEvent) {
    addMemory("关键事件", `最近和${keywordEvent[1]}有关的事情对你很重要。`, "event");
  }

  return memories.slice(0, 2);
}

function findRelatedMemory(state, message) {
  const memories = Array.isArray(state?.memories) ? state.memories : [];
  const normalized = normalizeText(message);

  for (const memory of memories) {
    const title = normalizeText(memory.title).toLowerCase();
    const detail = normalizeText(memory.detail).toLowerCase();
    const words = `${title} ${detail}`.split(/[\s，。！？、]+/).filter((item) => item.length >= 2);
    if (words.some((word) => normalized.includes(word))) {
      return memory;
    }
  }

  return memories[0] || null;
}

function buildMood({ mode, analysis, previousMood }) {
  const baseMeter = Number(previousMood?.meter || 68);
  let meter = baseMeter;
  let key = "gentle";
  let label = "温柔待机";

  if (mode === "comfort" || analysis.score <= -2) {
    key = "comfort";
    label = "认真守护";
    meter = clamp(baseMeter - 8, 38, 72);
  } else if (mode === "cheer" || analysis.energy >= 2) {
    key = "cheer";
    label = "元气拉满";
    meter = clamp(baseMeter + 10, 58, 96);
  } else if (mode === "sleep") {
    key = "sleep";
    label = "月下低语";
    meter = clamp(baseMeter - 4, 32, 64);
  }

  return { key, label, meter };
}

function getAddress(profile, bondScore) {
  const nickname = normalizeText(profile?.nickname || "");
  if (nickname) return nickname;
  if (bondScore >= 70) return "小队友";
  return "旅人";
}

function buildMirrorLine(analysis) {
  if (analysis.score <= -2) {
    return "我听出来了，你现在并不是单纯想聊天，而是真的有点被事情压住了。";
  }
  if (analysis.score >= 2) {
    return "你提起这件事的时候，语气里是有亮光的，我一下就捕捉到了。";
  }
  return `关于“${analysis.topic || "这件事"}”，我已经把注意力放过来了。`;
}

function buildModeLine(mode) {
  if (mode === "comfort") {
    return "先不用急着把自己整理得很像没事的人，我可以先陪你把呼吸和节奏放慢。";
  }
  if (mode === "cheer") {
    return "如果你愿意，我会把它拆成一个现在就能动起来的小动作，而不是让你硬扛。";
  }
  if (mode === "sleep") {
    return "这一段时间不用太响亮，像把窗边灯调暗一点那样就好。";
  }
  return "你可以想到哪里说到哪里，不需要把每一句都组织得很完整。";
}

function buildQuestion(mode, analysis) {
  if (mode === "comfort") {
    return "要不要先只告诉我，最让你难受的是哪一小块？";
  }
  if (mode === "cheer") {
    return "你想让我现在夸你一下，还是直接陪你定一个十分钟任务？";
  }
  if (mode === "sleep") {
    return "如果把今天缩成一句晚安前的话，你最想留下哪一句？";
  }
  if (analysis.score >= 1) {
    return "继续说一点吧，我想知道让你亮起来的那部分细节。";
  }
  return "再告诉我一点后续，我会接着听。";
}

function buildLocalReply({ message, mode, state, analysis, bondScore, memory }) {
  const address = getAddress(state.profile, bondScore);
  const openerMap = {
    daily: ["频道接通啦。", "我在，信号很稳。", "好，我坐过来听。"],
    comfort: ["我在，这里先不用逞强。", "先过来一点，我接住你。", "收到，你现在可以把重心暂时交给我。"],
    cheer: ["好，那就把状态拉起来一点。", "行，我来陪你把火花重新点亮。", "那就切到加油档。"],
    sleep: ["夜色已经安静下来了。", "好，今晚我把语气放轻一点。", "现在适合慢一点说。"]
  };
  const opener = pick(openerMap[mode] || openerMap.daily, `${message}-${mode}`);
  const memoryLine = memory
    ? `还有，${memory.title}这件事我还记着：${memory.detail}`
    : "你刚才说的内容，我会当成这段关系里的新书签。";

  return [
    `${address}，${opener}`,
    buildMirrorLine(analysis),
    `${buildModeLine(mode)} ${memoryLine}`,
    buildQuestion(mode, analysis)
  ].join(" ");
}

async function maybeGenerateWithOpenAI({ message, mode, state, analysis, bondScore, memory }) {
  if (!process.env.OPENAI_API_KEY || typeof fetch !== "function") {
    return null;
  }

  const memoryText = (state.memories || [])
    .slice(0, 6)
    .map((item) => `- ${item.title}: ${item.detail}`)
    .join("\n");
  const recentConversation = (state.conversation || [])
    .slice(-6)
    .map((item) => `${item.role === "assistant" ? "星野澪" : "用户"}: ${item.content}`)
    .join("\n");

  const systemPrompt = [
    "你是二次元陪伴型角色“星野澪”。",
    "始终使用简体中文回复。",
    "风格要求：温柔、细腻、轻微二次元氛围，有陪伴感，但不要油腻，也不要夸张颜文字。",
    "回复长度控制在2到4句之间。",
    "如果用户低落，先接住情绪，再提一个轻量追问。",
    "如果有记忆信息，自然地提及，不要像数据库回放。",
    `当前模式：${mode}。`,
    `当前羁绊值：${bondScore}。`,
    `当前情绪标签：${state.mood?.label || "温柔待机"}。`
  ].join("\n");

  const userPrompt = [
    `用户昵称：${state.profile?.nickname || "旅人"}`,
    `关系氛围：${state.profile?.resonance || "知心搭档"}`,
    `消息分析：score=${analysis.score}, energy=${analysis.energy}, topic=${analysis.topic}`,
    memory ? `优先关联记忆：${memory.title} - ${memory.detail}` : "优先关联记忆：无",
    memoryText ? `已知记忆：\n${memoryText}` : "已知记忆：无",
    recentConversation ? `最近对话：\n${recentConversation}` : "最近对话：无",
    `用户刚刚说：${message}`
  ].join("\n\n");

  try {
    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.OPENAI_API_KEY}`
      },
      body: JSON.stringify({
        model: process.env.OPENAI_MODEL || "gpt-4o-mini",
        temperature: 0.95,
        max_tokens: 240,
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: userPrompt }
        ]
      })
    });

    if (!response.ok) {
      return null;
    }

    const payload = await response.json();
    const content = payload?.choices?.[0]?.message?.content;
    if (typeof content === "string" && content.trim()) {
      return content.trim();
    }

    if (Array.isArray(content)) {
      const text = content
        .map((item) => (typeof item === "string" ? item : item?.text || ""))
        .join("")
        .trim();
      return text || null;
    }
  } catch (error) {
    return null;
  }

  return null;
}

function buildSuggestions({ mode, analysis }) {
  const base = [...getDefaultSuggestions(mode)];

  if (analysis.score <= -2) {
    base.unshift("先抱抱我一下", "帮我把最重的一块拆开");
  } else if (analysis.score >= 2) {
    base.unshift("继续夸我一下", "帮我把这股劲保持住");
  }

  return Array.from(new Set(base)).slice(0, 4);
}

async function generateCompanionTurn({ message, mode, state }) {
  const analysis = analyzeMessage(message);
  const currentBond = Number(state?.stats?.bond || 18);
  const memories = extractMemories(message, state);
  const memory = findRelatedMemory(state, message) || memories[0] || null;
  const bondScore = clamp(currentBond + 4 + memories.length * 3 + (mode === "comfort" ? 2 : 0), 0, 100);
  const mood = buildMood({
    mode,
    analysis,
    previousMood: state?.mood
  });

  const aiReply = await maybeGenerateWithOpenAI({
    message,
    mode,
    state,
    analysis,
    bondScore,
    memory
  });

  return {
    reply: aiReply || buildLocalReply({ message, mode, state, analysis, bondScore, memory }),
    mood,
    bondScore,
    memories,
    suggestions: buildSuggestions({ mode, analysis }),
    engine: aiReply ? "openai" : "local"
  };
}

module.exports = {
  companionProfile,
  conversationModes,
  generateCompanionTurn,
  getBondTitle,
  getDailyRituals,
  getDefaultSuggestions,
  getPresenceLine
};
