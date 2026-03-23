const DAY_NAMES = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTH_NAMES = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const SAVE_KEY = "mini-mart-manager-save-v1";
const GAME_SPEED = 20;
const CANVAS_SIZE = { width: 960, height: 620 };

const STORE_LAYOUT = {
  door: { x: 118, y: 532, width: 88, height: 44 },
  counter: { x: 690, y: 120, width: 190, height: 120 },
  register: { x: 788, y: 165 },
  breakArea: { x: 758, y: 455, width: 120, height: 100 },
  shelves: [
    { id: "snacks", name: "Snacks", label: "Snacks", x: 250, y: 120, width: 110, height: 168, accent: "#ffb38a" },
    { id: "drinks", name: "Drinks", label: "Drinks", x: 404, y: 120, width: 110, height: 168, accent: "#8fd8ff" },
    { id: "ramen", name: "Instant Ramen", label: "Ramen", x: 250, y: 340, width: 110, height: 168, accent: "#ffd56b" },
    { id: "supplies", name: "Daily Supplies", label: "Supplies", x: 404, y: 340, width: 110, height: 168, accent: "#9fe0c5" }
  ],
  queueSpots: [
    { x: 730, y: 260 },
    { x: 680, y: 306 },
    { x: 625, y: 350 },
    { x: 570, y: 394 }
  ],
  idleSpots: [
    { x: 170, y: 160 },
    { x: 170, y: 430 },
    { x: 612, y: 520 },
    { x: 760, y: 325 }
  ]
};

const SHIFT_SLOTS = [
  { id: "day-1", label: "Day Slot 1", period: "day", options: [6, 7, 8, 9, 10] },
  { id: "day-2", label: "Day Slot 2", period: "day", options: [7, 8, 9, 10, 11] },
  { id: "night-1", label: "Night Slot 1", period: "night", options: [18, 19, 20, 21, 22] },
  { id: "night-2", label: "Night Slot 2", period: "night", options: [20, 21, 22, 23, 0] }
];

const BILL_TEMPLATES = [
  { id: "rent", label: "Rent", amount: 1200, type: "monthly" },
  { id: "electric", label: "Electric Bill", amount: 180, type: "weekly" },
  { id: "water", label: "Water Bill", amount: 76, type: "weekly" },
  { id: "internet", label: "Internet Bill", amount: 58, type: "weekly" }
];

const NAME_PARTS = {
  first: ["Mina", "Ruby", "Luca", "Noa", "Poppy", "Theo", "Jun", "Skye", "Ari", "Lina", "Kai", "Nori"],
  last: ["Bloom", "Park", "Melo", "Chen", "Wren", "Hoshino", "Vale", "Mori", "Dove", "Hart", "Lane", "Bell"],
  traits: ["Fast Learner", "Cat Smile", "Night Owl", "Neat Freak", "Snack Expert", "Warm Voice", "Shelf Wizard", "Calm Hands"]
};

const TRANSLATIONS = {
  en: {
    languageName: "English",
    tagline: "Run the cutest little 24-hour convenience store in town.",
    money: "Money",
    date: "Date",
    time: "Time",
    timeNote: "20x real time",
    storeMood: "Store Mood",
    language: "Language",
    finance: "Finance",
    storeSummary: "Store Summary",
    salesToday: "Today's Sales",
    costsToday: "Today's Costs",
    cleanliness: "Cleanliness",
    customers: "Customers",
    operations: "Operations",
    shelves: "Shelves",
    bills: "Bills",
    recurringExpenses: "Recurring Expenses",
    storeFloor: "Store Floor",
    liveView3d: "3D Live View",
    liveViewCopy: "Employees automatically clean, restock, and cashier inside a live 3D isometric store.",
    employee: "Employee",
    customer: "Customer",
    mess: "Mess",
    activeShift: "Active Shift",
    queue: "Queue",
    openRole: "Open Role",
    activity: "Activity",
    managerLog: "Manager Log",
    staff: "Staff",
    shiftRoster: "Shift Roster",
    hiring: "Hiring",
    candidates: "Candidates",
    candidatesCopy: "Pick one candidate at a time for the selected empty slot.",
    newCandidates: "New Candidates",
    cozy: "Cozy",
    sparkly: "Sparkly",
    busy: "Busy",
    chaotic: "Chaotic",
    cleanCalm: "Clean and calm",
    aislesShining: "Aisles are shining",
    feelsWelcoming: "The shop feels welcoming",
    messyOkay: "A little messy, still okay",
    pleaseClean: "Please send someone to clean",
    dayShift: "Day Shift",
    nightShift: "Night Shift",
    waiting: "waiting",
    selectEmptySlot: "Select an empty slot",
    hiringFor: "Hiring for",
    lowStock: "Low stock",
    okay: "Okay",
    full: "Full",
    shelfMess: "Shelf mess",
    sell: "Sell",
    goods: "Goods",
    base: "Base",
    monthly: "monthly",
    weekly: "weekly",
    dueMonthly: "Monthly · day 1",
    dueMonday: "Weekly · Monday",
    dueWednesday: "Weekly · Wednesday",
    dueFriday: "Weekly · Friday",
    todayIs: "Today is",
    day: "day",
    openPosition: "Open Position",
    dayTeam: "Day team",
    nightTeam: "Night team",
    shiftHours: "shift",
    hireHere: "Hire Here",
    onDuty: "On duty",
    offDuty: "Off duty",
    manualOn: "Manual On",
    manualOff: "Manual Off",
    auto: "Auto",
    start: "Start",
    end: "End",
    salaryDown: "Salary -",
    salaryUp: "Salary +",
    autoDuty: "Auto Duty",
    forceOnDuty: "On Duty",
    forceOffDuty: "Off Duty",
    fire: "Fire",
    thisMonthHours: "h this month",
    candidate: "Candidate",
    hireFor: "Hire for",
    pickSlotFirst: "Pick a slot first",
    shopper: "shopper",
    shopping: "shopping",
    choosing: "choosing",
    queueState: "queue",
    leaving: "leaving",
    cashier: "cashier",
    restocking: "restocking",
    cleaning: "cleaning",
    walking: "walking",
    resting: "resting",
    isometricLiveView: "Isometric Live View"
  }
};

["zh","ja","ko","es","fr","de","pt","it","ru","ar","hi","vi","th","id"].forEach((code) => {
  TRANSLATIONS[code] = {
    ...TRANSLATIONS.en,
    languageName: code
  };
});

Object.assign(TRANSLATIONS.zh, {
  languageName: "中文", tagline: "经营镇上最可爱的24小时便利店。", money: "资金", date: "日期", time: "时间", storeMood: "店铺状态", language: "语言",
  finance: "财务", storeSummary: "店铺总览", salesToday: "今日销售", costsToday: "今日成本", cleanliness: "清洁度", customers: "顾客", operations: "运营",
  shelves: "货架", bills: "账单", recurringExpenses: "固定支出", storeFloor: "店铺楼层", liveView3d: "3D 实时视图", employee: "员工", customer: "顾客",
  mess: "脏乱", activeShift: "当前班次", queue: "队列", openRole: "空缺岗位", activity: "动态", managerLog: "经理日志", staff: "员工", shiftRoster: "排班表",
  hiring: "招聘", candidates: "候选人", newCandidates: "刷新候选人", dayShift: "白班", nightShift: "夜班", waiting: "等待中", selectEmptySlot: "选择一个空岗位",
  hiringFor: "正在招聘", hireHere: "在此雇用", openPosition: "空缺岗位", start: "开始", end: "结束", salaryDown: "降薪", salaryUp: "加薪", fire: "解雇",
  autoDuty: "自动值班", forceOnDuty: "上班", forceOffDuty: "下班", onDuty: "值班中", offDuty: "休息中", manualOn: "手动上班", manualOff: "手动下班",
  candidate: "候选人", hireFor: "雇用到", pickSlotFirst: "先选择岗位", isometricLiveView: "等距实时视图"
});
Object.assign(TRANSLATIONS.ja, {
  languageName: "日本語", tagline: "町で一番かわいい24時間営業のコンビニを経営しよう。", money: "所持金", date: "日付", time: "時間", storeMood: "店舗ムード",
  language: "言語", finance: "財務", storeSummary: "店舗概要", salesToday: "本日の売上", costsToday: "本日の費用", cleanliness: "清潔度", customers: "お客さん",
  shelves: "棚", bills: "請求", recurringExpenses: "固定費", storeFloor: "売り場", liveView3d: "3Dライブビュー", activeShift: "現在のシフト", queue: "列",
  openRole: "空きポジション", managerLog: "マネージャーログ", shiftRoster: "シフト表", candidates: "候補者", newCandidates: "候補者更新",
  dayShift: "昼シフト", nightShift: "夜シフト", hireHere: "ここに採用", start: "開始", end: "終了", salaryDown: "減給", salaryUp: "昇給", fire: "解雇",
  autoDuty: "自動勤務", forceOnDuty: "勤務中", forceOffDuty: "休憩中", onDuty: "勤務中", offDuty: "オフ", manualOn: "手動オン", manualOff: "手動オフ",
  pickSlotFirst: "先に枠を選択", isometricLiveView: "アイソメライブビュー"
});
Object.assign(TRANSLATIONS.ko, {
  languageName: "한국어", tagline: "동네에서 가장 귀여운 24시간 편의점을 운영하세요.", money: "자금", date: "날짜", time: "시간", storeMood: "매장 분위기",
  language: "언어", finance: "재정", storeSummary: "매장 요약", salesToday: "오늘 매출", costsToday: "오늘 비용", cleanliness: "청결도", customers: "손님",
  shelves: "진열대", bills: "청구서", recurringExpenses: "고정 지출", storeFloor: "매장 바닥", liveView3d: "3D 라이브 뷰", activeShift: "현재 근무조",
  queue: "줄", openRole: "빈 자리", managerLog: "매니저 로그", shiftRoster: "근무표", candidates: "지원자", newCandidates: "새 지원자",
  dayShift: "주간 근무", nightShift: "야간 근무", hireHere: "여기에 고용", start: "시작", end: "종료", salaryDown: "급여 -", salaryUp: "급여 +", fire: "해고",
  autoDuty: "자동 근무", forceOnDuty: "근무", forceOffDuty: "비근무", onDuty: "근무 중", offDuty: "휴무", manualOn: "수동 근무", manualOff: "수동 휴무",
  pickSlotFirst: "먼저 슬롯 선택", isometricLiveView: "아이소메트릭 라이브 뷰"
});

const elements = {
  canvas: document.getElementById("store-canvas"),
  money: document.getElementById("money-display"),
  date: document.getElementById("date-display"),
  time: document.getElementById("time-display"),
  mood: document.getElementById("mood-display"),
  moodDetail: document.getElementById("mood-detail"),
  sales: document.getElementById("sales-display"),
  costs: document.getElementById("costs-display"),
  cleanliness: document.getElementById("cleanliness-display"),
  customers: document.getElementById("customers-display"),
  inventoryList: document.getElementById("inventory-list"),
  billsList: document.getElementById("bills-list"),
  rosterList: document.getElementById("roster-list"),
  candidateList: document.getElementById("candidate-list"),
  languageSelect: document.getElementById("language-select"),
  refreshCandidatesButton: document.getElementById("refresh-candidates-button"),
  log: document.getElementById("event-log"),
  shiftDisplay: document.getElementById("shift-display"),
  queueDisplay: document.getElementById("queue-display"),
  selectedSlotDisplay: document.getElementById("selected-slot-display")
};

const state = loadState();
const ctx = elements.canvas.getContext("2d");

function loadState() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && parsed.version === 1) {
        parsed.now = new Date(parsed.now);
        return hydrateState(parsed);
      }
    }
  } catch (error) {
    console.warn("Could not load saved game state.", error);
  }

  return createInitialState();
}

function hydrateState(saved) {
  const baseline = createInitialState();
  return {
    ...baseline,
    ...saved,
    now: new Date(saved.now),
    employees: (saved.employees || []).map((employee) => ({
      ...employee,
      x: employee.x ?? 120,
      y: employee.y ?? 520,
      endHour: employee.endHour ?? (((employee.startHour ?? 8) + 8) % 24),
      dutyMode: employee.dutyMode || "auto",
      monthlyHoursWorked: Number(employee.monthlyHoursWorked || 0),
      currentTask: employee.currentTask || "idle",
      taskShelfId: employee.taskShelfId || null,
      targetX: employee.targetX ?? employee.x ?? 120,
      targetY: employee.targetY ?? employee.y ?? 520,
      serveProgress: employee.serveProgress || 0
    })),
    candidates: (saved.candidates || []).map(normalizeCandidate),
    customers: [],
    shelfState: baseline.shelfState.map((item) => {
      const persisted = (saved.shelfState || []).find((candidate) => candidate.id === item.id);
      return persisted ? { ...item, ...persisted } : item;
    }),
    eventLog: Array.isArray(saved.eventLog) ? saved.eventLog.slice(0, 14) : baseline.eventLog
  };
}

function createInitialState() {
  return {
    version: 1,
    now: new Date("2026-03-22T08:00:00"),
    money: 4200,
    language: "en",
    dailySales: 0,
    dailyCosts: 0,
    dailyCustomerCount: 0,
    cleanliness: 84,
    selectedSlotId: null,
    nextCustomerSpawnAt: 6,
    activeDayKey: "2026-03-22",
    currentMonthKey: "2026-03",
    lastPayrollDayKey: null,
    nextDirtyTickAt: 45,
    lastBillWeek: {},
    lastBillMonth: null,
    eventLog: [
      makeLog("Grand opening", "Mini Mart is ready. Hire a full team and keep the aisles adorable."),
      makeLog("Tip", "Choose an empty roster slot first, then hire from the candidate cards.")
    ],
    shelfState: STORE_LAYOUT.shelves.map((shelf, index) => ({
      id: shelf.id,
      name: shelf.name,
      stock: 14 + index * 4,
      capacity: 28,
      price: [4.5, 3.25, 5.75, 7.5][index],
      cost: [1.9, 1.25, 2.8, 3.6][index],
      baseCost: [0.85, 0.55, 1.1, 1.4][index],
      mess: 0
    })),
    employees: [],
    candidates: Array.from({ length: 4 }, createCandidate),
    customers: [],
    nextEntityId: 1
  };
}

function normalizeCandidate(candidate) {
  return {
    ...candidate,
    restock: Number(candidate.restock),
    cleaning: Number(candidate.cleaning),
    cashier: Number(candidate.cashier),
    speed: Number(candidate.speed),
    wage: Number(candidate.wage)
  };
}

function createCandidate() {
  const id = `candidate-${Math.random().toString(36).slice(2, 10)}`;
  const first = NAME_PARTS.first[Math.floor(Math.random() * NAME_PARTS.first.length)];
  const last = NAME_PARTS.last[Math.floor(Math.random() * NAME_PARTS.last.length)];
  const trait = NAME_PARTS.traits[Math.floor(Math.random() * NAME_PARTS.traits.length)];
  const restock = randomInt(60, 97);
  const cleaning = randomInt(55, 98);
  const cashier = randomInt(58, 99);
  const speed = randomInt(52, 96);
  const wage = Number((9 + (restock + cleaning + cashier + speed) / 95).toFixed(2));

  return {
    id,
    name: `${first} ${last}`,
    trait,
    restock,
    cleaning,
    cashier,
    speed,
    wage,
    color: `hsl(${randomInt(330, 420) % 360} 78% 74%)`
  };
}

function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function makeLog(title, detail) {
  return { title, detail, stamp: Date.now() };
}

function addLog(title, detail) {
  state.eventLog.unshift(makeLog(title, detail));
  state.eventLog = state.eventLog.slice(0, 16);
  renderLog();
}

function saveState() {
  try {
    const snapshot = {
      ...state,
      customers: [],
      now: state.now.toISOString()
    };
    localStorage.setItem(SAVE_KEY, JSON.stringify(snapshot));
  } catch (error) {
    console.warn("Could not save game state.", error);
  }
}

function t(key) {
  const pack = TRANSLATIONS[state.language] || TRANSLATIONS.en;
  return pack[key] || TRANSLATIONS.en[key] || key;
}

function setLanguage(language) {
  state.language = TRANSLATIONS[language] ? language : "en";
  document.documentElement.lang = state.language;
  if (elements.languageSelect) elements.languageSelect.value = state.language;
  applyStaticTranslations();
  renderAll();
}

function applyStaticTranslations() {
  const map = {
    "brand-tagline": "tagline",
    "money-label": "money",
    "date-label": "date",
    "time-label": "time",
    "time-note": "timeNote",
    "mood-label": "storeMood",
    "language-label": "language",
    "finance-eyebrow": "finance",
    "store-summary-title": "storeSummary",
    "sales-label": "salesToday",
    "costs-label": "costsToday",
    "cleanliness-label": "cleanliness",
    "customers-label": "customers",
    "operations-eyebrow": "operations",
    "shelves-title": "shelves",
    "bills-eyebrow": "bills",
    "bills-title": "recurringExpenses",
    "store-floor-eyebrow": "storeFloor",
    "live-view-title": "liveView3d",
    "live-view-copy": "liveViewCopy",
    "legend-employee": "employee",
    "legend-customer": "customer",
    "legend-mess": "mess",
    "active-shift-label": "activeShift",
    "queue-label": "queue",
    "open-role-label": "openRole",
    "activity-eyebrow": "activity",
    "manager-log-title": "managerLog",
    "staff-eyebrow": "staff",
    "shift-roster-title": "shiftRoster",
    "hiring-eyebrow": "hiring",
    "candidates-title": "candidates",
    "candidates-copy": "candidatesCopy"
  };

  Object.entries(map).forEach(([id, key]) => {
    const node = document.getElementById(id);
    if (node) node.textContent = t(key);
  });

  elements.refreshCandidatesButton.textContent = t("newCandidates");
}

function money(value) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(value);
}

function percent(value) {
  return `${Math.round(value)}%`;
}

function hourLabel(hour) {
  const normalized = ((hour % 24) + 24) % 24;
  const suffix = normalized >= 12 ? "PM" : "AM";
  const hour12 = normalized % 12 || 12;
  return `${hour12}:00 ${suffix}`;
}

function formatDate(date) {
  return `${DAY_NAMES[date.getDay()]}, ${MONTH_NAMES[date.getMonth()]} ${date.getDate()} ${date.getFullYear()}`;
}

function formatTime(date) {
  const hours = date.getHours();
  const minutes = String(date.getMinutes()).padStart(2, "0");
  const suffix = hours >= 12 ? "PM" : "AM";
  const hour12 = hours % 12 || 12;
  return `${hour12}:${minutes} ${suffix}`;
}

function getCurrentDayKey() {
  const year = state.now.getFullYear();
  const month = String(state.now.getMonth() + 1).padStart(2, "0");
  const date = String(state.now.getDate()).padStart(2, "0");
  return `${year}-${month}-${date}`;
}

function isShiftActive(employee) {
  if (employee.dutyMode === "on") return true;
  if (employee.dutyMode === "off") return false;
  const currentHour = state.now.getHours() + state.now.getMinutes() / 60;
  const start = employee.startHour;
  const end = employee.endHour;
  if (start < end) return currentHour >= start && currentHour < end;
  return currentHour >= start || currentHour < end;
}

function getMonthKey(date = state.now) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
}

function getShiftHours(employee) {
  const start = employee.startHour;
  const end = employee.endHour;
  const hours = (end - start + 24) % 24;
  return hours === 0 ? 24 : hours;
}

function currentShiftLabel() {
  const hour = state.now.getHours();
  return hour >= 7 && hour < 19 ? t("dayShift") : t("nightShift");
}

function getShelfState(shelfId) {
  return state.shelfState.find((item) => item.id === shelfId);
}

function getSlot(slotId) {
  return SHIFT_SLOTS.find((slot) => slot.id === slotId);
}

function distance(x1, y1, x2, y2) {
  return Math.hypot(x2 - x1, y2 - y1);
}

function moveEntity(entity, deltaMinutes, speedOverride) {
  const dx = entity.targetX - entity.x;
  const dy = entity.targetY - entity.y;
  const remaining = Math.hypot(dx, dy);
  if (remaining < 0.001) return;

  const speed = speedOverride ?? entity.speed ?? 42;
  const step = (speed * deltaMinutes) / 6;
  const ratio = Math.min(1, step / remaining);
  entity.x += dx * ratio;
  entity.y += dy * ratio;
}

function hireCandidate(slotId, candidateId) {
  const slot = getSlot(slotId);
  const candidate = state.candidates.find((item) => item.id === candidateId);
  if (!slot || !candidate) return;
  if (state.employees.some((employee) => employee.slotId === slotId)) return;

  const id = `employee-${state.nextEntityId++}`;
  state.employees.push({
    id,
    name: candidate.name,
    trait: candidate.trait,
    slotId,
    startHour: slot.options[0],
    endHour: (slot.options[0] + 8) % 24,
    dutyMode: "auto",
    monthlyHoursWorked: 0,
    wage: candidate.wage,
    restock: candidate.restock,
    cleaning: candidate.cleaning,
    cashier: candidate.cashier,
    speed: candidate.speed,
    color: candidate.color,
    x: 140,
    y: 525,
    targetX: 140,
    targetY: 525,
    currentTask: "idle",
    taskShelfId: null,
    serveProgress: 0
  });
  state.candidates = state.candidates.filter((item) => item.id !== candidateId);
  state.selectedSlotId = null;
  addLog("New hire", `${candidate.name} joined ${slot.label} for ${money(candidate.wage)}/hour.`);
  renderSidePanels();
  renderFrame();
}

function fireEmployee(employeeId) {
  const employee = state.employees.find((item) => item.id === employeeId);
  if (!employee) return;
  state.employees = state.employees.filter((item) => item.id !== employeeId);
  addLog("Employee fired", `${employee.name} was removed from ${getSlot(employee.slotId).label}.`);
  renderSidePanels();
  renderFrame();
}

function setEmployeeStartHour(employeeId, startHour) {
  const employee = state.employees.find((item) => item.id === employeeId);
  if (!employee) return;
  employee.startHour = Number(startHour);
  addLog("Shift updated", `${employee.name} now works ${hourLabel(employee.startHour)} to ${hourLabel(employee.endHour)}.`);
  renderSidePanels();
}

function setEmployeeEndHour(employeeId, endHour) {
  const employee = state.employees.find((item) => item.id === employeeId);
  if (!employee) return;
  employee.endHour = Number(endHour);
  addLog("Shift updated", `${employee.name} now works ${hourLabel(employee.startHour)} to ${hourLabel(employee.endHour)}.`);
  renderSidePanels();
}

function adjustEmployeeWage(employeeId, delta) {
  const employee = state.employees.find((item) => item.id === employeeId);
  if (!employee) return;
  employee.wage = Math.max(5, Number((employee.wage + delta).toFixed(2)));
  addLog("Salary updated", `${employee.name}'s wage is now ${money(employee.wage)}/hour.`);
  renderSidePanels();
}

function setEmployeeDutyMode(employeeId, dutyMode) {
  const employee = state.employees.find((item) => item.id === employeeId);
  if (!employee) return;
  employee.dutyMode = dutyMode;
  const label = dutyMode === "on" ? t("forceOnDuty") : dutyMode === "off" ? t("forceOffDuty") : t("autoDuty");
  addLog("Duty control updated", `${employee.name} is now ${label}.`);
  renderSidePanels();
  renderFrame();
}

function refreshCandidates() {
  state.candidates = Array.from({ length: 4 }, createCandidate);
  addLog("Candidate board refreshed", "A new batch of applicants is ready for review.");
  renderSidePanels();
}

function createCustomer() {
  const shelf = STORE_LAYOUT.shelves[randomInt(0, STORE_LAYOUT.shelves.length - 1)];
  const desiredShelf = getShelfState(shelf.id);
  const itemCount = desiredShelf.stock > 0 ? randomInt(1, 3) : 0;
  return {
    id: `customer-${state.nextEntityId++}`,
    x: STORE_LAYOUT.door.x + STORE_LAYOUT.door.width / 2 + randomInt(-8, 8),
    y: STORE_LAYOUT.door.y + 6,
    targetX: shelf.x + shelf.width / 2,
    targetY: shelf.y + shelf.height / 2,
    speed: 750 + Math.random() * 300,
    stage: "walking-to-shelf",
    shelfId: shelf.id,
    browseTimer: randomInt(4, 10),
    basketValue: 0,
    itemCount,
    queueIndex: -1,
    bodyColor: `hsl(${randomInt(0, 360)} 82% 78%)`
  };
}

function getQueueCustomers() {
  return state.customers
    .filter((customer) => customer.stage === "queueing" || customer.stage === "waiting")
    .sort((left, right) => left.queueIndex - right.queueIndex);
}

function spawnCustomerIfNeeded() {
  if (state.customers.length > 14 || state.nextCustomerSpawnAt > 0) return;
  const hour = state.now.getHours();
  const busyFactor = hour >= 7 && hour <= 22 ? 1 : 1.35;
  state.customers.push(createCustomer());
  state.nextCustomerSpawnAt = 2 + Math.random() * 5 * busyFactor;
}

function updateCustomers(deltaMinutes) {
  const queue = [];

  state.customers.forEach((customer) => {
    if (customer.stage === "walking-to-shelf" || customer.stage === "browsing") {
      moveEntity(customer, deltaMinutes);
      if (distance(customer.x, customer.y, customer.targetX, customer.targetY) < 18) {
        customer.stage = "browsing";
        customer.browseTimer -= deltaMinutes;
        if (customer.browseTimer <= 0) {
          const shelf = getShelfState(customer.shelfId);
          if (shelf.stock > 0 && customer.itemCount > 0) {
            const soldCount = Math.min(customer.itemCount, shelf.stock);
            shelf.stock -= soldCount;
            customer.basketValue = Number((shelf.price * soldCount).toFixed(2));
            customer.stage = "queueing";
            customer.targetX = STORE_LAYOUT.queueSpots[0].x;
            customer.targetY = STORE_LAYOUT.queueSpots[0].y;
          } else {
            customer.stage = "leaving";
            customer.targetX = STORE_LAYOUT.door.x + STORE_LAYOUT.door.width / 2;
            customer.targetY = STORE_LAYOUT.door.y + 20;
            state.cleanliness = Math.max(36, state.cleanliness - 1.3);
          }
        }
      }
    } else if (customer.stage === "queueing" || customer.stage === "waiting") {
      queue.push(customer);
    } else if (customer.stage === "leaving") {
      moveEntity(customer, deltaMinutes);
    }
  });

  queue.forEach((customer, index) => {
    const spot = STORE_LAYOUT.queueSpots[Math.min(index, STORE_LAYOUT.queueSpots.length - 1)];
    customer.queueIndex = index;
    customer.targetX = spot.x;
    customer.targetY = spot.y;
    customer.stage = "waiting";
    moveEntity(customer, deltaMinutes);
  });

  state.customers = state.customers.filter((customer) => {
    if (customer.stage !== "leaving") return true;
    return customer.y < CANVAS_SIZE.height + 24 && distance(customer.x, customer.y, customer.targetX, customer.targetY) >= 12;
  });
}

function chooseTask(employee) {
  const queue = getQueueCustomers();
  const lowShelf = state.shelfState
    .filter((item) => item.stock < item.capacity * 0.45)
    .sort((left, right) => left.stock / left.capacity - right.stock / right.capacity)[0];

  if (queue.length) {
    const cashierCount = state.employees.filter((item) => item.currentTask === "cashier" && isShiftActive(item)).length;
    if (cashierCount === 0 || employee.cashier > 74) {
      employee.currentTask = "cashier";
      employee.targetX = STORE_LAYOUT.register.x;
      employee.targetY = STORE_LAYOUT.register.y;
      employee.taskShelfId = null;
      return;
    }
  }

  if (lowShelf && employee.restock >= employee.cleaning - 8) {
    const shelfShape = STORE_LAYOUT.shelves.find((item) => item.id === lowShelf.id);
    employee.currentTask = "restock";
    employee.taskShelfId = lowShelf.id;
    employee.targetX = shelfShape.x + shelfShape.width / 2;
    employee.targetY = shelfShape.y + shelfShape.height + 18;
    return;
  }

  if (state.cleanliness < 78 || state.shelfState.some((item) => item.mess > 10)) {
    const dirtiest = [...state.shelfState].sort((left, right) => right.mess - left.mess)[0];
    const shelfShape = STORE_LAYOUT.shelves.find((item) => item.id === dirtiest.id);
    employee.currentTask = "clean";
    employee.taskShelfId = dirtiest.id;
    employee.targetX = shelfShape.x - 12;
    employee.targetY = shelfShape.y + shelfShape.height / 2;
    return;
  }

  employee.currentTask = "patrol";
  const idleSpot = STORE_LAYOUT.idleSpots[Math.floor(Math.random() * STORE_LAYOUT.idleSpots.length)];
  employee.taskShelfId = null;
  employee.targetX = idleSpot.x;
  employee.targetY = idleSpot.y;
}

function completeCheckout(employee, customer) {
  const patienceBonus = state.cleanliness >= 82 ? 1.05 : 0.95;
  const total = Number((customer.basketValue * patienceBonus).toFixed(2));
  state.money += total;
  state.dailySales += total;
  state.dailyCustomerCount += 1;
  state.cleanliness = Math.max(28, state.cleanliness - 0.45);
  employee.serveProgress = 0;
  customer.stage = "leaving";
  customer.targetX = STORE_LAYOUT.door.x + STORE_LAYOUT.door.width / 2;
  customer.targetY = STORE_LAYOUT.door.y + 18;
  addLog("Sale completed", `${employee.name} checked out a customer for ${money(total)}.`);
  chooseTask(employee);
}

function updateEmployees(deltaMinutes) {
  state.employees.forEach((employee) => {
    if (!isShiftActive(employee)) {
      employee.currentTask = "off";
      employee.targetX = STORE_LAYOUT.breakArea.x + STORE_LAYOUT.breakArea.width / 2;
      employee.targetY = STORE_LAYOUT.breakArea.y + STORE_LAYOUT.breakArea.height / 2;
      moveEntity(employee, deltaMinutes, 900);
      employee.serveProgress = 0;
      return;
    }

    if (
      employee.currentTask === "off" ||
      employee.currentTask === "idle" ||
      (employee.currentTask === "patrol" && distance(employee.x, employee.y, employee.targetX, employee.targetY) < 8)
    ) {
      chooseTask(employee);
    }

    moveEntity(employee, deltaMinutes, 1100 + employee.speed * 6);

    if (employee.currentTask === "cashier" && distance(employee.x, employee.y, employee.targetX, employee.targetY) < 34) {
      const customer = getQueueCustomers()[0];
      if (!customer) {
        chooseTask(employee);
      } else {
        employee.serveProgress += deltaMinutes * (20 + employee.cashier / 4);
        if (employee.serveProgress >= 2) completeCheckout(employee, customer);
      }
      return;
    }

    if (employee.currentTask === "restock" && distance(employee.x, employee.y, employee.targetX, employee.targetY) < 42) {
      const shelf = getShelfState(employee.taskShelfId);
      if (!shelf) {
        chooseTask(employee);
        return;
      }

      const amount = Math.min(shelf.capacity - shelf.stock, Math.max(4, Math.round(deltaMinutes * (employee.restock / 0.32))));
      if (amount > 0) {
        shelf.stock += amount;
        const supplyCost = amount * (shelf.cost + shelf.baseCost);
        state.money -= supplyCost;
        state.dailyCosts += supplyCost;
        shelf.mess = Math.max(0, shelf.mess - amount * 0.25);
      }

      if (shelf.stock >= shelf.capacity) {
        addLog("Shelf refilled", `${employee.name} fully restocked ${shelf.name}.`);
        chooseTask(employee);
      }
      return;
    }

    if (employee.currentTask === "clean" && distance(employee.x, employee.y, employee.targetX, employee.targetY) < 42) {
      const shelf = getShelfState(employee.taskShelfId);
      const cleanPower = deltaMinutes * (employee.cleaning / 0.36);
      state.cleanliness = Math.min(100, state.cleanliness + cleanPower * 1.2);
      if (shelf) shelf.mess = Math.max(0, shelf.mess - cleanPower * 3.5);
      if (state.cleanliness >= 92 && (!shelf || shelf.mess <= 1)) chooseTask(employee);
    }
  });
}

function chargeDailyPayroll(dayKey) {
  if (state.lastPayrollDayKey === dayKey) return;
  const payroll = state.employees.reduce((total, employee) => total + employee.wage * getShiftHours(employee), 0);
  if (payroll > 0) {
    state.money -= payroll;
    state.dailyCosts += payroll;
    addLog("Payroll paid", `${money(payroll)} was paid for all active roster slots.`);
  }
  state.lastPayrollDayKey = dayKey;
}

function getWeekNumber(date) {
  const copy = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
  const dayNum = copy.getUTCDay() || 7;
  copy.setUTCDate(copy.getUTCDate() + 4 - dayNum);
  const yearStart = new Date(Date.UTC(copy.getUTCFullYear(), 0, 1));
  return Math.ceil((((copy - yearStart) / 86400000) + 1) / 7);
}

function payBill(billId) {
  const bill = BILL_TEMPLATES.find((item) => item.id === billId);
  if (!bill) return;
  state.money -= bill.amount;
  state.dailyCosts += bill.amount;
  addLog("Bill paid", `${bill.label} cost ${money(bill.amount)}.`);
}

function applyBillsIfNeeded() {
  const day = state.now.getDate();
  const weekKey = `${state.now.getFullYear()}-${getWeekNumber(state.now)}`;
  const monthKey = `${state.now.getFullYear()}-${state.now.getMonth() + 1}`;

  if (state.lastBillMonth !== monthKey && day === 1 && state.now.getHours() >= 9) {
    payBill("rent");
    state.lastBillMonth = monthKey;
  }
  if (state.now.getDay() === 1 && state.now.getHours() >= 8 && state.lastBillWeek.electric !== weekKey) {
    payBill("electric");
    state.lastBillWeek.electric = weekKey;
  }
  if (state.now.getDay() === 3 && state.now.getHours() >= 9 && state.lastBillWeek.water !== weekKey) {
    payBill("water");
    state.lastBillWeek.water = weekKey;
  }
  if (state.now.getDay() === 5 && state.now.getHours() >= 9 && state.lastBillWeek.internet !== weekKey) {
    payBill("internet");
    state.lastBillWeek.internet = weekKey;
  }
  if (state.now.getHours() >= 23) chargeDailyPayroll(getCurrentDayKey());
}

function advanceDayIfNeeded(previousDayKey) {
  const currentDayKey = getCurrentDayKey();
  if (currentDayKey === previousDayKey) return;

  state.activeDayKey = currentDayKey;
  state.dailySales = 0;
  state.dailyCosts = 0;
  state.dailyCustomerCount = 0;
  state.cleanliness = Math.max(52, state.cleanliness - 6);
  if (!state.candidates.length) {
    state.candidates = Array.from({ length: 4 }, createCandidate);
    renderSidePanels();
  }
  addLog("A new day started", `Fresh date: ${formatDate(state.now)}.`);
}

function updateMonthlyHours(deltaMinutes) {
  const monthKey = getMonthKey();
  if (state.currentMonthKey !== monthKey) {
    state.currentMonthKey = monthKey;
    state.employees.forEach((employee) => {
      employee.monthlyHoursWorked = 0;
    });
    addLog("New month", "Monthly worked hours were reset for the new month.");
    renderSidePanels();
  }

  const workedHours = deltaMinutes / 60;
  state.employees.forEach((employee) => {
    if (isShiftActive(employee)) {
      employee.monthlyHoursWorked = Number((employee.monthlyHoursWorked + workedHours).toFixed(2));
    }
  });
}

function updateWorld(deltaMinutes) {
  const previousDayKey = getCurrentDayKey();
  state.now = new Date(state.now.getTime() + deltaMinutes * 60000);
  state.nextCustomerSpawnAt -= deltaMinutes;
  state.nextDirtyTickAt -= deltaMinutes;

  if (state.nextDirtyTickAt <= 0) {
    state.cleanliness = Math.max(20, state.cleanliness - (0.8 + state.customers.length * 0.18));
    const messyShelf = state.shelfState[randomInt(0, state.shelfState.length - 1)];
    messyShelf.mess = Math.min(28, messyShelf.mess + randomInt(1, 3));
    state.nextDirtyTickAt = 22 + Math.random() * 24;
  }

  advanceDayIfNeeded(previousDayKey);
  updateMonthlyHours(deltaMinutes);
  applyBillsIfNeeded();
  spawnCustomerIfNeeded();
  updateCustomers(deltaMinutes);
  updateEmployees(deltaMinutes);
}

function renderHeader() {
  elements.money.textContent = money(state.money);
  elements.date.textContent = formatDate(state.now);
  elements.time.textContent = formatTime(state.now);
  elements.sales.textContent = money(state.dailySales);
  elements.costs.textContent = money(state.dailyCosts);
  elements.cleanliness.textContent = percent(state.cleanliness);
  elements.customers.textContent = String(state.dailyCustomerCount);
  elements.shiftDisplay.textContent = currentShiftLabel();
  elements.queueDisplay.textContent = `${getQueueCustomers().length} ${t("waiting")}`;

  const mood = state.cleanliness >= 90
    ? { label: t("sparkly"), detail: t("aislesShining") }
    : state.cleanliness >= 75
      ? { label: t("cozy"), detail: t("feelsWelcoming") }
      : state.cleanliness >= 55
        ? { label: t("busy"), detail: t("messyOkay") }
        : { label: t("chaotic"), detail: t("pleaseClean") };

  elements.mood.textContent = mood.label;
  elements.moodDetail.textContent = mood.detail;
  elements.selectedSlotDisplay.textContent = state.selectedSlotId ? `${t("hiringFor")} ${getSlot(state.selectedSlotId).label}` : t("selectEmptySlot");
}

function renderInventory() {
  elements.inventoryList.innerHTML = state.shelfState
    .map((item) => {
      const ratio = Math.max(0, Math.min(100, (item.stock / item.capacity) * 100));
      const status = ratio < 35 ? "Low stock" : ratio < 70 ? "Okay" : "Full";
      return `
        <article class="inventory-card">
          <span>${item.name}</span>
          <strong>${item.stock}/${item.capacity} items</strong>
          <p class="progress-copy">${status} · Shelf mess ${Math.round(item.mess)}</p>
          <p class="progress-copy">Sell ${money(item.price)} · Goods ${money(item.cost)} · Base ${money(item.baseCost)}</p>
          <div class="meter"><div class="meter-fill" style="width:${ratio}%"></div></div>
        </article>
      `;
    })
    .join("");
}

function renderBills() {
  const weekday = DAY_NAMES[state.now.getDay()];
  const monthDay = state.now.getDate();
  elements.billsList.innerHTML = BILL_TEMPLATES
    .map((bill) => {
      const dueLabel = bill.type === "monthly"
        ? "Monthly · day 1"
        : bill.id === "electric"
          ? "Weekly · Monday"
          : bill.id === "water"
            ? "Weekly · Wednesday"
            : "Weekly · Friday";
      return `
        <article class="bill-card">
          <div>
            <span>${bill.label}</span>
            <strong>${money(bill.amount)}</strong>
            <small>Today is ${weekday}, day ${monthDay}. ${dueLabel}</small>
          </div>
          <div class="bill-tag">${bill.type}</div>
        </article>
      `;
    })
    .join("");
}

function renderRoster() {
  elements.rosterList.innerHTML = SHIFT_SLOTS
    .map((slot) => {
      const employee = state.employees.find((item) => item.slotId === slot.id);
      const selected = state.selectedSlotId === slot.id ? " selected-slot" : "";

      if (!employee) {
        return `
          <article class="roster-card${selected}">
            <div class="roster-top">
              <div>
                <span>${slot.label}</span>
                <strong>Open Position</strong>
                <p>${slot.period === "day" ? "Day team" : "Night team"} · 8-hour shift</p>
              </div>
              <div class="slot-chip">${slot.period}</div>
            </div>
            <div class="roster-actions">
              <button class="primary-button" type="button" data-action="select-slot" data-slot-id="${slot.id}">Hire Here</button>
            </div>
          </article>
        `;
      }

      const active = isShiftActive(employee) ? "On duty" : "Off duty";
      const dutyLabel = employee.dutyMode === "on" ? "Manual On" : employee.dutyMode === "off" ? "Manual Off" : "Auto";
      const hourOptions = Array.from({ length: 24 }, (_, hour) => hour)
        .map((hour) => `<option value="${hour}" ${employee.startHour === hour ? "selected" : ""}>${hourLabel(hour)}</option>`)
        .join("");
      const endHourOptions = Array.from({ length: 24 }, (_, hour) => hour)
        .map((hour) => `<option value="${hour}" ${employee.endHour === hour ? "selected" : ""}>${hourLabel(hour)}</option>`)
        .join("");

      return `
        <article class="roster-card${selected}">
          <div class="roster-top">
            <div>
              <span>${slot.label}</span>
              <strong>${employee.name}</strong>
              <p>${employee.trait} · ${employee.monthlyHoursWorked.toFixed(1)}h this month</p>
            </div>
            <div class="shift-chip">${active} · ${dutyLabel}</div>
          </div>
          <div class="candidate-stats">
            <div class="stat-pill">Restock ${employee.restock}</div>
            <div class="stat-pill">Clean ${employee.cleaning}</div>
            <div class="stat-pill">Cashier ${employee.cashier}</div>
            <div class="stat-pill">Speed ${employee.speed}</div>
          </div>
          <div class="roster-time-grid">
            <label class="roster-control">
              <span>Start</span>
              <select data-action="change-shift-start" data-employee-id="${employee.id}">
                ${hourOptions}
              </select>
            </label>
            <label class="roster-control">
              <span>End</span>
              <select data-action="change-shift-end" data-employee-id="${employee.id}">
                ${endHourOptions}
              </select>
            </label>
          </div>
          <div class="roster-footer">
            <strong>${money(employee.wage)}/hr · ${getShiftHours(employee)}h shift</strong>
            <div class="roster-actions">
              <button class="ghost-button" type="button" data-action="wage-down" data-employee-id="${employee.id}">Salary -</button>
              <button class="secondary-button" type="button" data-action="wage-up" data-employee-id="${employee.id}">Salary +</button>
            </div>
          </div>
          <div class="roster-actions">
            <button class="ghost-button" type="button" data-action="duty-auto" data-employee-id="${employee.id}">Auto Duty</button>
            <button class="secondary-button" type="button" data-action="duty-on" data-employee-id="${employee.id}">On Duty</button>
            <button class="ghost-button" type="button" data-action="duty-off" data-employee-id="${employee.id}">Off Duty</button>
            <button class="danger-button" type="button" data-action="fire-employee" data-employee-id="${employee.id}">Fire</button>
          </div>
        </article>
      `;
    })
    .join("");
}

function renderCandidates() {
  const hasSlot = Boolean(state.selectedSlotId);
  elements.candidateList.innerHTML = state.candidates
    .map((candidate) => `
      <article class="candidate-card">
        <div class="candidate-top">
          <div>
            <span>Candidate</span>
            <strong>${candidate.name}</strong>
            <p>${candidate.trait}</p>
          </div>
          <div class="slot-chip" style="background:${candidate.color}; color:#6a4254;">${money(candidate.wage)}/hr</div>
        </div>
        <div class="candidate-stats">
          <div class="stat-pill">Restock ${candidate.restock}</div>
          <div class="stat-pill">Clean ${candidate.cleaning}</div>
          <div class="stat-pill">Cashier ${candidate.cashier}</div>
          <div class="stat-pill">Speed ${candidate.speed}</div>
        </div>
        <div class="candidate-actions">
          <button class="primary-button" type="button" data-action="hire-candidate" data-candidate-id="${candidate.id}" ${hasSlot ? "" : "disabled"}>
            ${hasSlot ? `Hire for ${getSlot(state.selectedSlotId).label}` : "Pick a slot first"}
          </button>
        </div>
      </article>
    `)
    .join("");
}

function renderLog() {
  elements.log.innerHTML = state.eventLog
    .map((item) => `
      <article class="event-item">
        <strong>${item.title}</strong>
        <p>${item.detail}</p>
      </article>
    `)
    .join("");
}

function drawRoundedRect(x, y, width, height, radius, fillStyle, strokeStyle) {
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + width, y, x + width, y + height, radius);
  ctx.arcTo(x + width, y + height, x, y + height, radius);
  ctx.arcTo(x, y + height, x, y, radius);
  ctx.arcTo(x, y, x + width, y, radius);
  if (fillStyle) {
    ctx.fillStyle = fillStyle;
    ctx.fill();
  }
  if (strokeStyle) {
    ctx.strokeStyle = strokeStyle;
    ctx.stroke();
  }
}

const ISO_VIEW = {
  originX: CANVAS_SIZE.width / 2,
  originY: 120,
  scaleX: 0.58,
  scaleY: 0.3
};

function isoPoint(x, y, z = 0) {
  return {
    x: ISO_VIEW.originX + (x - y) * ISO_VIEW.scaleX,
    y: ISO_VIEW.originY + (x + y) * ISO_VIEW.scaleY - z
  };
}

function shadeColor(hex, amount) {
  const value = hex.replace("#", "");
  const normalized = value.length === 3 ? value.split("").map((c) => c + c).join("") : value;
  const channels = normalized.match(/.{2}/g).map((part) => parseInt(part, 16));
  const next = channels.map((channel) => Math.max(0, Math.min(255, Math.round(channel + amount))));
  return `rgb(${next[0]}, ${next[1]}, ${next[2]})`;
}

function drawPolygon(points, fillStyle, strokeStyle = "rgba(99, 74, 85, 0.18)") {
  ctx.beginPath();
  points.forEach((point, index) => {
    if (index === 0) ctx.moveTo(point.x, point.y);
    else ctx.lineTo(point.x, point.y);
  });
  ctx.closePath();
  if (fillStyle) {
    ctx.fillStyle = fillStyle;
    ctx.fill();
  }
  if (strokeStyle) {
    ctx.strokeStyle = strokeStyle;
    ctx.stroke();
  }
}

function drawIsoPrism(x, y, width, depth, height, color) {
  const a = isoPoint(x, y, 0);
  const b = isoPoint(x + width, y, 0);
  const c = isoPoint(x + width, y + depth, 0);
  const d = isoPoint(x, y + depth, 0);
  const at = isoPoint(x, y, height);
  const bt = isoPoint(x + width, y, height);
  const ct = isoPoint(x + width, y + depth, height);
  const dt = isoPoint(x, y + depth, height);

  drawPolygon([d, c, ct, dt], shadeColor(color, -20));
  drawPolygon([b, c, ct, bt], shadeColor(color, -35));
  drawPolygon([a, b, c, d], shadeColor(color, 22));
  drawPolygon([at, bt, ct, dt], shadeColor(color, 46));

  return { a, b, c, d, at, bt, ct, dt };
}

function drawFloor() {
  const gradient = ctx.createLinearGradient(0, 0, 0, CANVAS_SIZE.height);
  gradient.addColorStop(0, "#fffaf2");
  gradient.addColorStop(1, "#ffe8db");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, CANVAS_SIZE.width, CANVAS_SIZE.height);

  const floor = [
    isoPoint(40, 40, 0),
    isoPoint(900, 40, 0),
    isoPoint(900, 600, 0),
    isoPoint(40, 600, 0)
  ];
  drawPolygon(floor, "#fff2e4", "rgba(206, 162, 152, 0.35)");

  ctx.strokeStyle = "rgba(230, 184, 169, 0.38)";
  ctx.lineWidth = 1;
  for (let x = 60; x <= 900; x += 60) {
    const start = isoPoint(x, 40, 0);
    const end = isoPoint(x, 600, 0);
    ctx.beginPath();
    ctx.moveTo(start.x, start.y);
    ctx.lineTo(end.x, end.y);
    ctx.stroke();
  }
  for (let y = 60; y <= 600; y += 60) {
    const start = isoPoint(40, y, 0);
    const end = isoPoint(900, y, 0);
    ctx.beginPath();
    ctx.moveTo(start.x, start.y);
    ctx.lineTo(end.x, end.y);
    ctx.stroke();
  }
}

function drawFloatingLabel(text, x, y, z, fill = "#725665") {
  const point = isoPoint(x, y, z);
  ctx.fillStyle = fill;
  ctx.font = '700 13px "Trebuchet MS", sans-serif';
  ctx.fillText(text, point.x - ctx.measureText(text).width / 2, point.y - 6);
}

function drawDoor() {
  const { door } = STORE_LAYOUT;
  drawIsoPrism(door.x, door.y, door.width, door.height, 12, "#9ee0c6");
  drawFloatingLabel("Door", door.x + door.width / 2, door.y + door.height / 2, 20, "#4b8976");
}

function drawCounter() {
  const { counter } = STORE_LAYOUT;
  drawIsoPrism(counter.x, counter.y, counter.width, counter.height, 54, "#ffc79b");
  drawFloatingLabel("Cashier", counter.x + counter.width / 2, counter.y + counter.height / 2, 66, "#8f5f49");
}

function drawBreakArea() {
  const { breakArea } = STORE_LAYOUT;
  drawIsoPrism(breakArea.x, breakArea.y, breakArea.width, breakArea.height, 20, "#fff1d5");
  drawFloatingLabel("Break", breakArea.x + breakArea.width / 2, breakArea.y + breakArea.height / 2, 30, "#af8c50");
}

function drawShelves() {
  STORE_LAYOUT.shelves.forEach((shelf) => {
    const shelfState = getShelfState(shelf.id);
    const box = drawIsoPrism(shelf.x, shelf.y, shelf.width, shelf.height, 52, shelf.accent);
    const fillRatio = shelfState.stock / shelfState.capacity;

    drawPolygon([
      isoPoint(shelf.x + 12, shelf.y + 14, 53),
      isoPoint(shelf.x + 12 + (shelf.width - 24) * fillRatio, shelf.y + 14, 53),
      isoPoint(shelf.x + 12 + (shelf.width - 24) * fillRatio, shelf.y + 30, 53),
      isoPoint(shelf.x + 12, shelf.y + 30, 53)
    ], "rgba(255,255,255,0.82)", null);

    drawFloatingLabel(shelf.label, shelf.x + shelf.width / 2, shelf.y + shelf.height / 2, 68);
    drawFloatingLabel(`${shelfState.stock}/${shelfState.capacity}`, shelf.x + shelf.width / 2, shelf.y + shelf.height / 2 + 22, 50, "#5b4a58");

    if (shelfState.mess > 8) {
      const mess = isoPoint(shelf.x + 8, shelf.y + shelf.height - 12, 2);
      ctx.fillStyle = "rgba(199, 157, 107, 0.6)";
      ctx.beginPath();
      ctx.ellipse(mess.x, mess.y, 18, 9, 0, 0, Math.PI * 2);
      ctx.fill();
    }
  });
}

function drawQueueMarkers() {
  STORE_LAYOUT.queueSpots.forEach((spot, index) => {
    const point = isoPoint(spot.x, spot.y, 1);
    ctx.fillStyle = "rgba(255,255,255,0.5)";
    ctx.beginPath();
    ctx.ellipse(point.x, point.y, 17, 9, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#b07e8f";
    ctx.font = '700 12px "Trebuchet MS", sans-serif';
    ctx.fillText(String(index + 1), point.x - 4, point.y + 4);
  });
}

function drawPerson(entity, headColor, label, statusText, active = true) {
  const foot = isoPoint(entity.x, entity.y, 0);
  const torso = isoPoint(entity.x, entity.y, 22);
  const head = isoPoint(entity.x, entity.y, 34);

  ctx.fillStyle = "rgba(0,0,0,0.16)";
  ctx.beginPath();
  ctx.ellipse(foot.x, foot.y + 4, 16, 8, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = active ? "#745967" : "rgba(116, 89, 103, 0.35)";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(foot.x, foot.y - 2);
  ctx.lineTo(torso.x, torso.y);
  ctx.stroke();

  ctx.fillStyle = headColor;
  ctx.beginPath();
  ctx.arc(head.x, head.y, 10, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#fff7ef";
  ctx.beginPath();
  ctx.arc(head.x, head.y - 1, 4.2, 0, Math.PI * 2);
  ctx.fill();

  if (entity.basketValue !== undefined) {
    const bag = isoPoint(entity.x + 12, entity.y + 8, 12);
    ctx.fillStyle = "#fff3e1";
    ctx.fillRect(bag.x - 5, bag.y - 6, 10, 12);
  }

  ctx.fillStyle = "#725665";
  ctx.font = '700 11px "Trebuchet MS", sans-serif';
  ctx.fillText(label, head.x - ctx.measureText(label).width / 2, head.y - 16);
  if (statusText) {
    ctx.font = '600 10px "Trebuchet MS", sans-serif';
    ctx.fillText(statusText, head.x - ctx.measureText(statusText).width / 2, head.y + 26);
  }
}

function drawCustomers() {
  const sorted = [...state.customers].sort((left, right) => (left.x + left.y) - (right.x + right.y));
  sorted.forEach((customer) => {
    const stageLabel = customer.stage === "walking-to-shelf"
      ? "shopping"
      : customer.stage === "browsing"
        ? "choosing"
        : customer.stage === "waiting" || customer.stage === "queueing"
          ? "queue"
          : "leaving";
    drawPerson(customer, customer.bodyColor || "#ff9eba", "shopper", stageLabel, true);
  });
}

function drawEmployees() {
  const sorted = [...state.employees].sort((left, right) => (left.x + left.y) - (right.x + right.y));
  sorted.forEach((employee) => {
    const taskLabel = employee.currentTask === "cashier"
      ? "cashier"
      : employee.currentTask === "restock"
        ? "restocking"
        : employee.currentTask === "clean"
          ? "cleaning"
          : employee.currentTask === "off"
            ? "resting"
            : "walking";
    drawPerson(employee, employee.color, employee.name.split(" ")[0], taskLabel, isShiftActive(employee));
  });
}

function drawHudOverlay() {
  drawRoundedRect(22, 18, 250, 92, 20, "rgba(255,255,255,0.78)", "rgba(183,142,164,0.22)");
  ctx.fillStyle = "#7a5a6a";
  ctx.font = '700 16px "Trebuchet MS", sans-serif';
  ctx.fillText("Isometric Live View", 38, 44);
  ctx.font = '600 14px "Trebuchet MS", sans-serif';
  ctx.fillText(`${state.employees.filter(isShiftActive).length} on duty`, 38, 69);
  ctx.fillText(`${getQueueCustomers().length} customers in line`, 38, 91);
}

function drawScene() {
  ctx.clearRect(0, 0, CANVAS_SIZE.width, CANVAS_SIZE.height);
  drawFloor();
  drawDoor();
  drawCounter();
  drawShelves();
  drawBreakArea();
  drawQueueMarkers();
  drawCustomers();
  drawEmployees();
  drawHudOverlay();
}

function renderInventory() {
  elements.inventoryList.innerHTML = state.shelfState
    .map((item) => {
      const ratio = Math.max(0, Math.min(100, (item.stock / item.capacity) * 100));
      const status = ratio < 35 ? t("lowStock") : ratio < 70 ? t("okay") : t("full");
      return `
        <article class="inventory-card">
          <span>${item.name}</span>
          <strong>${item.stock}/${item.capacity} items</strong>
          <p class="progress-copy">${status} | ${t("shelfMess")} ${Math.round(item.mess)}</p>
          <p class="progress-copy">${t("sell")} ${money(item.price)} | ${t("goods")} ${money(item.cost)} | ${t("base")} ${money(item.baseCost)}</p>
          <div class="meter"><div class="meter-fill" style="width:${ratio}%"></div></div>
        </article>
      `;
    })
    .join("");
}

function renderBills() {
  const weekday = DAY_NAMES[state.now.getDay()];
  const monthDay = state.now.getDate();
  elements.billsList.innerHTML = BILL_TEMPLATES
    .map((bill) => {
      const dueLabel = bill.type === "monthly"
        ? t("dueMonthly")
        : bill.id === "electric"
          ? t("dueMonday")
          : bill.id === "water"
            ? t("dueWednesday")
            : t("dueFriday");
      return `
        <article class="bill-card">
          <div>
            <span>${bill.label}</span>
            <strong>${money(bill.amount)}</strong>
            <small>${t("todayIs")} ${weekday}, ${t("day")} ${monthDay}. ${dueLabel}</small>
          </div>
          <div class="bill-tag">${t(bill.type)}</div>
        </article>
      `;
    })
    .join("");
}

function renderRoster() {
  elements.rosterList.innerHTML = SHIFT_SLOTS
    .map((slot) => {
      const employee = state.employees.find((item) => item.slotId === slot.id);
      const selected = state.selectedSlotId === slot.id ? " selected-slot" : "";

      if (!employee) {
        return `
          <article class="roster-card${selected}">
            <div class="roster-top">
              <div>
                <span>${slot.label}</span>
                <strong>${t("openPosition")}</strong>
                <p>${slot.period === "day" ? t("dayTeam") : t("nightTeam")} · 8h ${t("shiftHours")}</p>
              </div>
              <div class="slot-chip">${slot.period}</div>
            </div>
            <div class="roster-actions">
              <button class="primary-button" type="button" data-action="select-slot" data-slot-id="${slot.id}">${t("hireHere")}</button>
            </div>
          </article>
        `;
      }

      const active = isShiftActive(employee) ? t("onDuty") : t("offDuty");
      const dutyLabel = employee.dutyMode === "on" ? t("manualOn") : employee.dutyMode === "off" ? t("manualOff") : t("auto");
      const hourOptions = Array.from({ length: 24 }, (_, hour) => hour)
        .map((hour) => `<option value="${hour}" ${employee.startHour === hour ? "selected" : ""}>${hourLabel(hour)}</option>`)
        .join("");
      const endHourOptions = Array.from({ length: 24 }, (_, hour) => hour)
        .map((hour) => `<option value="${hour}" ${employee.endHour === hour ? "selected" : ""}>${hourLabel(hour)}</option>`)
        .join("");

      return `
        <article class="roster-card${selected}">
          <div class="roster-top">
            <div>
              <span>${slot.label}</span>
              <strong>${employee.name}</strong>
              <p>${employee.trait} · ${employee.monthlyHoursWorked.toFixed(1)}${t("thisMonthHours")}</p>
            </div>
            <div class="shift-chip">${active} · ${dutyLabel}</div>
          </div>
          <div class="candidate-stats">
            <div class="stat-pill">Restock ${employee.restock}</div>
            <div class="stat-pill">Clean ${employee.cleaning}</div>
            <div class="stat-pill">Cashier ${employee.cashier}</div>
            <div class="stat-pill">Speed ${employee.speed}</div>
          </div>
          <div class="roster-time-grid">
            <label class="roster-control">
              <span>${t("start")}</span>
              <select data-action="change-shift-start" data-employee-id="${employee.id}">${hourOptions}</select>
            </label>
            <label class="roster-control">
              <span>${t("end")}</span>
              <select data-action="change-shift-end" data-employee-id="${employee.id}">${endHourOptions}</select>
            </label>
          </div>
          <div class="roster-footer">
            <strong>${money(employee.wage)}/hr · ${getShiftHours(employee)}h ${t("shiftHours")}</strong>
            <div class="roster-actions">
              <button class="ghost-button" type="button" data-action="wage-down" data-employee-id="${employee.id}">${t("salaryDown")}</button>
              <button class="secondary-button" type="button" data-action="wage-up" data-employee-id="${employee.id}">${t("salaryUp")}</button>
            </div>
          </div>
          <div class="roster-actions">
            <button class="ghost-button" type="button" data-action="duty-auto" data-employee-id="${employee.id}">${t("autoDuty")}</button>
            <button class="secondary-button" type="button" data-action="duty-on" data-employee-id="${employee.id}">${t("forceOnDuty")}</button>
            <button class="ghost-button" type="button" data-action="duty-off" data-employee-id="${employee.id}">${t("forceOffDuty")}</button>
            <button class="danger-button" type="button" data-action="fire-employee" data-employee-id="${employee.id}">${t("fire")}</button>
          </div>
        </article>
      `;
    })
    .join("");
}

function renderCandidates() {
  const hasSlot = Boolean(state.selectedSlotId);
  elements.candidateList.innerHTML = state.candidates
    .map((candidate) => `
      <article class="candidate-card">
        <div class="candidate-top">
          <div>
            <span>${t("candidate")}</span>
            <strong>${candidate.name}</strong>
            <p>${candidate.trait}</p>
          </div>
          <div class="slot-chip" style="background:${candidate.color}; color:#6a4254;">${money(candidate.wage)}/hr</div>
        </div>
        <div class="candidate-stats">
          <div class="stat-pill">Restock ${candidate.restock}</div>
          <div class="stat-pill">Clean ${candidate.cleaning}</div>
          <div class="stat-pill">Cashier ${candidate.cashier}</div>
          <div class="stat-pill">Speed ${candidate.speed}</div>
        </div>
        <div class="candidate-actions">
          <button class="primary-button" type="button" data-action="hire-candidate" data-candidate-id="${candidate.id}" ${hasSlot ? "" : "disabled"}>
            ${hasSlot ? `${t("hireFor")} ${getSlot(state.selectedSlotId).label}` : t("pickSlotFirst")}
          </button>
        </div>
      </article>
    `)
    .join("");
}

function drawCustomers() {
  const sorted = [...state.customers].sort((left, right) => (left.x + left.y) - (right.x + right.y));
  sorted.forEach((customer) => {
    const stageLabel = customer.stage === "walking-to-shelf"
      ? t("shopping")
      : customer.stage === "browsing"
        ? t("choosing")
        : customer.stage === "waiting" || customer.stage === "queueing"
          ? t("queueState")
          : t("leaving");
    drawPerson(customer, customer.bodyColor || "#ff9eba", t("shopper"), stageLabel, true);
  });
}

function drawEmployees() {
  const sorted = [...state.employees].sort((left, right) => (left.x + left.y) - (right.x + right.y));
  sorted.forEach((employee) => {
    const taskLabel = employee.currentTask === "cashier"
      ? t("cashier")
      : employee.currentTask === "restock"
        ? t("restocking")
        : employee.currentTask === "clean"
          ? t("cleaning")
          : employee.currentTask === "off"
            ? t("resting")
            : t("walking");
    drawPerson(employee, employee.color, employee.name.split(" ")[0], taskLabel, isShiftActive(employee));
  });
}

function drawHudOverlay() {
  drawRoundedRect(22, 18, 250, 92, 20, "rgba(255,255,255,0.78)", "rgba(183,142,164,0.22)");
  ctx.fillStyle = "#7a5a6a";
  ctx.font = '700 16px "Trebuchet MS", sans-serif';
  ctx.fillText(t("isometricLiveView"), 38, 44);
  ctx.font = '600 14px "Trebuchet MS", sans-serif';
  ctx.fillText(`${state.employees.filter(isShiftActive).length} ${t("onDuty")}`, 38, 69);
  ctx.fillText(`${getQueueCustomers().length} ${t("queue")}`, 38, 91);
}

function renderFrame() {
  renderHeader();
  renderInventory();
  renderBills();
  drawScene();
}

function renderSidePanels() {
  renderRoster();
  renderCandidates();
  renderLog();
}

function renderAll() {
  renderFrame();
  renderSidePanels();
}

elements.refreshCandidatesButton.addEventListener("click", refreshCandidates);
elements.languageSelect.addEventListener("change", (event) => {
  setLanguage(event.target.value);
});

document.addEventListener("click", (event) => {
  const target = event.target.closest("[data-action]");
  if (!target) return;

  const action = target.dataset.action;
  if (action === "select-slot") {
    state.selectedSlotId = target.dataset.slotId;
    renderSidePanels();
    renderFrame();
    return;
  }
  if (action === "hire-candidate" && state.selectedSlotId) {
    hireCandidate(state.selectedSlotId, target.dataset.candidateId);
    return;
  }
  if (action === "wage-up") {
    adjustEmployeeWage(target.dataset.employeeId, 1);
    return;
  }
  if (action === "wage-down") {
    adjustEmployeeWage(target.dataset.employeeId, -1);
    return;
  }
  if (action === "duty-auto") {
    setEmployeeDutyMode(target.dataset.employeeId, "auto");
    return;
  }
  if (action === "duty-on") {
    setEmployeeDutyMode(target.dataset.employeeId, "on");
    return;
  }
  if (action === "duty-off") {
    setEmployeeDutyMode(target.dataset.employeeId, "off");
    return;
  }
  if (action === "fire-employee") {
    fireEmployee(target.dataset.employeeId);
  }
});

document.addEventListener("change", (event) => {
  const target = event.target;
  if (target.matches('[data-action="change-shift-start"]')) {
    setEmployeeStartHour(target.dataset.employeeId, target.value);
    return;
  }
  if (target.matches('[data-action="change-shift-end"]')) {
    setEmployeeEndHour(target.dataset.employeeId, target.value);
  }
});

let lastTimestamp = performance.now();
let lastSaveAt = performance.now();

function frame(now) {
  const elapsedSeconds = Math.min(0.2, (now - lastTimestamp) / 1000);
  lastTimestamp = now;
  const deltaMinutes = (elapsedSeconds * GAME_SPEED) / 60;
  updateWorld(deltaMinutes);
  renderFrame();

  if (now - lastSaveAt > 4000) {
    saveState();
    lastSaveAt = now;
  }

  requestAnimationFrame(frame);
}

setLanguage(state.language || "en");
requestAnimationFrame(frame);
