/*
 * 今晚食咩 — 預設 18 款香港家常菜及湯水資料
 * 想改預設菜式可以直接編輯 DEFAULT_RECIPES。
 * 使用者自己新增嘅菜式會自動儲存在瀏覽器 localStorage，唔會覆蓋預設清單。
 * category: "dish" = 小菜（14 款）、"soup" = 湯水／羹（4 款）
 */
const DEFAULT_RECIPES = [
  {
    id: "preset-1",
    name: "番茄炒蛋",
    time: "15 分鐘",
    category: "dish",
    ingredients: [
      "雞蛋 4 隻",
      "番茄 2 個",
      "蔥 1 條",
      "鹽少許",
      "糖 1 茶匙",
      "茄汁 1 湯匙"
    ],
    steps: [
      "番茄切塊，雞蛋加少許鹽打勻。",
      "燒熱油落蛋漿炒至半熟盛起。",
      "原鑊落番茄炒軟，加糖同茄汁。",
      "倒回雞蛋炒勻，撒蔥花即可。"
    ]
  },
  {
    id: "preset-2",
    name: "肉碎蒸水蛋",
    time: "20 分鐘",
    category: "dish",
    ingredients: [
      "雞蛋 3 隻",
      "免治豬肉 100g",
      "溫水（蛋液 1.5 倍）",
      "生抽少許",
      "蔥花"
    ],
    steps: [
      "肉碎用少許生抽同生粉醃 10 分鐘。",
      "雞蛋打勻加溫水過篩，蓋上保鮮紙或碟。",
      "隔水大火蒸 8 分鐘至半凝固，鋪上肉碎再蒸 5–6 分鐘。",
      "淋少許熟油同生抽，撒蔥花。"
    ]
  },
  {
    id: "preset-3",
    name: "粟米肉粒",
    time: "20 分鐘",
    category: "dish",
    ingredients: [
      "免治豬肉／豬肉粒 200g",
      "罐頭粟米蓉 1 罐",
      "雞蛋 1 隻（可選）",
      "生抽 1 湯匙",
      "生粉水少許"
    ],
    steps: [
      "豬肉用生抽、糖同生粉醃 10 分鐘。",
      "爆香蒜蓉炒熟肉粒。",
      "倒入粟米蓉加半碗水煮滾，試味。",
      "加生粉水埋芡至微稠，熄火（可趁熱拌入蛋花）。"
    ]
  },
  {
    id: "preset-4",
    name: "薯仔燜雞翼",
    time: "30 分鐘",
    category: "dish",
    ingredients: [
      "雞中翼 8–10 隻",
      "薯仔 2 個",
      "薑片 3 片",
      "老抽 1 湯匙",
      "生抽 2 湯匙",
      "冰糖少許"
    ],
    steps: [
      "雞翼煎至兩面金黃盛起；薯仔去皮切塊。",
      "爆香薑片，落雞翼同薯仔略炒。",
      "加生抽、老抽、冰糖同浸過材料嘅熱水。",
      "細火加蓋燜 15–20 分鐘至薯仔軟身收汁。"
    ]
  },
  {
    id: "preset-5",
    name: "蒜蓉炒菜心",
    time: "10 分鐘",
    category: "dish",
    ingredients: [
      "菜心 1 斤",
      "蒜頭 3 瓣（切蓉）",
      "薑 2 片",
      "鹽半茶匙",
      "油 1 湯匙"
    ],
    steps: [
      "菜心洗淨切段，菜梗同菜葉分開。",
      "熱鑊落油爆香蒜蓉同薑片。",
      "先落菜梗炒 1 分鐘，再落菜葉大火快炒。",
      "落少許鹽同熱水炒熟上碟。"
    ]
  },
  {
    id: "preset-6",
    name: "西蘭花炒蝦仁",
    time: "15 分鐘",
    category: "dish",
    ingredients: [
      "鮮蝦仁 200g",
      "西蘭花 1 個",
      "蒜蓉 1 茶匙",
      "鹽少許",
      "蠔油 1 茶匙"
    ],
    steps: [
      "西蘭花切細朵，用滾水加少許鹽烚 1–2 分鐘撈起。",
      "蝦仁用鹽同胡椒粉醃片刻，煎至變色盛起。",
      "爆香蒜蓉，落西蘭花同蝦仁快炒。",
      "加蠔油拌勻即可。"
    ]
  },
  {
    id: "preset-7",
    name: "洋蔥豬扒",
    time: "25 分鐘",
    category: "dish",
    ingredients: [
      "豬扒 3 塊",
      "洋蔥 1 個（切絲）",
      "生抽 2 湯匙",
      "糖 1 茶匙",
      "生粉水少許"
    ],
    steps: [
      "豬扒鬆肉後用生抽、糖同生粉醃 15 分鐘。",
      "煎香豬扒至八成熟盛起切條。",
      "原鑊炒軟洋蔥絲至微焦香。",
      "放回豬扒，加少許水、生抽同糖燜 3 分鐘收汁。"
    ]
  },
  {
    id: "preset-8",
    name: "冬菇蒸雞",
    time: "25 分鐘",
    category: "dish",
    ingredients: [
      "雞腿肉／半隻雞（斬件）",
      "乾冬菇 4–5 隻（浸軟切絲）",
      "薑絲",
      "蠔油 1 湯匙",
      "生抽 1 湯匙",
      "生粉 1 茶匙"
    ],
    steps: [
      "雞件洗淨印乾，加薑絲、冬菇、蠔油、生抽同生粉醃 15 分鐘。",
      "雞件平鋪喺碟上，唔好疊太高。",
      "水滾後隔水大火蒸 15 分鐘至全熟。",
      "撒蔥花即成。"
    ]
  },
  {
    id: "preset-9",
    name: "豆腐滾魚湯",
    time: "20 分鐘",
    category: "soup",
    ingredients: [
      "鯇魚尾／紅衫魚 1 條",
      "板豆腐 1 磚（切塊）",
      "薑 4 片",
      "蔥段",
      "熱水 1L",
      "鹽少許"
    ],
    steps: [
      "魚抹乾水份，加薑片兩面煎至金黃。",
      "即時撞入 1L 大滾水，大火煮 10 分鐘至湯變奶白色。",
      "放入豆腐塊再煮 5 分鐘。",
      "加鹽調味，撒蔥花即可（飲之前小心魚骨）。"
    ]
  },
  {
    id: "preset-10",
    name: "節瓜粉絲蝦米煲",
    time: "25 分鐘",
    category: "dish",
    ingredients: [
      "節瓜 2 個（去皮切塊）",
      "粉絲 1 束（浸軟）",
      "蝦米 1 湯匙（浸軟）",
      "蒜頭 2 瓣",
      "清湯／水 400ml",
      "蠔油 1 湯匙"
    ],
    steps: [
      "爆香蒜頭同蝦米，落節瓜略炒。",
      "倒入清湯／水同蠔油，加蓋細火煮 12–15 分鐘至節瓜軟身。",
      "放入浸軟嘅粉絲再煮 2–3 分鐘吸汁。",
      "試味後原煲上檯。"
    ]
  },
  {
    id: "preset-11",
    name: "滷水雞翼",
    time: "30 分鐘",
    category: "dish",
    ingredients: [
      "雞中翼 10–12 隻",
      "現成滷水汁 1 支（約 400ml）",
      "水 400ml",
      "薑片 3 片",
      "蔥 2 條",
      "冰糖少許"
    ],
    steps: [
      "雞翼凍水落鑊焯水去血沫，撈起沖洗乾淨。",
      "滷水汁加水、薑片、蔥段同冰糖煮滾。",
      "放入雞翼轉細火加蓋煮 10–12 分鐘。",
      "熄火焗 15–20 分鐘令佢更入味即可。"
    ]
  },
  {
    id: "preset-12",
    name: "酸菜魚",
    time: "25 分鐘",
    category: "dish",
    ingredients: [
      "無骨魚片／鯇魚片 300g",
      "包裝酸菜 1 包",
      "芽菜／金針菇少許",
      "薑片",
      "蒜蓉",
      "乾辣椒（可選）",
      "蛋白半隻",
      "生粉 1 茶匙",
      "熱水 800ml"
    ],
    steps: [
      "魚片用鹽、胡椒粉、蛋白同生粉醃 10 分鐘。",
      "爆香薑蒜、乾辣椒同酸菜，炒出香味。",
      "撞入熱水煮滾 5 分鐘，先落配菜煮熟。",
      "轉細火逐片放入魚片浸熟（約 1–2 分鐘），試味即可。"
    ]
  },
  {
    id: "preset-13",
    name: "咕嚕肉",
    time: "30 分鐘",
    category: "dish",
    ingredients: [
      "脢頭豬肉／排骨 300g",
      "三色椒各半個",
      "洋蔥半個",
      "罐頭菠蘿 3–4 片",
      "茄汁 3 湯匙",
      "白醋 2 湯匙",
      "糖 2 湯匙",
      "蛋液半隻",
      "生粉適量"
    ],
    steps: [
      "豬肉切粒醃好，沾蛋液再均勻沾滿生粉。",
      "半煎炸或油炸至金黃香脆盛起。",
      "炒香三色椒、洋蔥同菠蘿，加入茄汁、白醋、糖同少許生粉水煮成酸甜汁。",
      "倒回豬肉快手炒勻掛汁即成。"
    ]
  },
  {
    id: "preset-14",
    name: "豉椒炒蜆",
    time: "15 分鐘",
    category: "dish",
    ingredients: [
      "花甲／沙白蜆 1 斤",
      "豆豉 1 湯匙",
      "青紅椒各半隻",
      "蒜蓉 1 湯匙",
      "薑片 2 片",
      "蠔油 1 茶匙",
      "生粉水少許"
    ],
    steps: [
      "蜆用淡鹽水浸 1–2 小時吐沙，刷洗乾淨瀝乾。",
      "爆香薑片、蒜蓉同豆豉，落青紅椒略炒。",
      "倒入蜆大火快炒，加少許米酒／水加蓋焗 2–3 分鐘至開口。",
      "加蠔油同生粉水炒勻埋芡即可。"
    ]
  },
  {
    id: "preset-15",
    name: "椒鹽鮮魷",
    time: "20 分鐘",
    category: "dish",
    ingredients: [
      "鮮魷魚 1–2 隻（切圈／界花切件）",
      "蒜蓉 1 湯匙",
      "紅椒粒少許",
      "蔥花",
      "椒鹽粉 1 茶匙",
      "生粉適量"
    ],
    steps: [
      "鮮魷洗淨抹乾，用廚房紙徹底吸乾水份，沾薄生粉。",
      "落鑊半煎炸至微金黃香脆，撈起瀝油。",
      "留少許油爆香蒜蓉、紅椒粒同蔥花。",
      "倒回鮮魷，撒椒鹽粉快手兜勻上碟。"
    ]
  },
  {
    id: "preset-16",
    name: "粟米魚肚羹",
    time: "20 分鐘",
    category: "soup",
    ingredients: [
      "發好魚肚 100g（切粒）",
      "罐頭粟米蓉 1 罐",
      "雞蛋 2 隻",
      "雞湯 500ml",
      "水 300ml",
      "薑汁少許",
      "生粉水適量",
      "鹽及白胡椒粉"
    ],
    steps: [
      "魚肚用薑蔥水焯 1 分鐘去腥味，撈起瀝乾切粒。",
      "雞湯加水煮滾，倒入粟米蓉同魚肚煮 5 分鐘。",
      "分次加入生粉水攪勻至所需濃稠度。",
      "熄細火慢慢倒入蛋液推成蛋花，加鹽同胡椒粉調味。"
    ]
  },
  {
    id: "preset-17",
    name: "粟米蘿蔔湯",
    time: "45 分鐘",
    category: "soup",
    ingredients: [
      "粟米 2 條（切段）",
      "紅蘿蔔 1 條",
      "白蘿蔔半條（滾刀切塊）",
      "瘦肉／豬展 250g",
      "蜜棗 2 粒",
      "薑 2 片",
      "水 1.8L"
    ],
    steps: [
      "瘦肉凍水落鑊焯水去血沫，沖洗乾淨。",
      "粟米、紅白蘿蔔去皮切塊。",
      "所有材料連薑片同蜜棗放入煲，加水大火煲滾。",
      "轉細火煲 35–40 分鐘，最後加少許鹽調味即可。"
    ]
  },
  {
    id: "preset-18",
    name: "蕃茄蛋花湯",
    time: "10 分鐘",
    category: "soup",
    ingredients: [
      "番茄 2 個（切塊）",
      "雞蛋 2 隻",
      "薑 2 片",
      "蔥花",
      "水 800ml",
      "鹽半茶匙",
      "麻油少許"
    ],
    steps: [
      "爆香薑片，落番茄塊加少許鹽炒至軟身出汁。",
      "倒入 800ml 熱水大火煮滾 3–4 分鐘。",
      "轉細火，慢慢倒入打勻嘅蛋液，輕輕推成蛋花後熄火。",
      "加鹽、撒蔥花同滴幾滴麻油即可。"
    ]
  }
];

/* 本機儲存 Key */
const STORAGE_CUSTOM_KEY = "tonight_dinner_custom_recipes_v1";
const STORAGE_AI_CONFIG_KEY = "tonight_dinner_ai_config_v1";

/* 預設 AI 設定 */
const DEFAULT_AI_CONFIG = {
  provider: "gemini",
  endpoint: "https://api.openai.com/v1/chat/completions",
  model: "gemini-2.5-flash",
  apiKey: ""
};

/* 取得主畫面元素 */
const headerCountText = document.getElementById("headerCountText");
const emptyMetaText = document.getElementById("emptyMetaText");
const footerCountText = document.getElementById("footerCountText");
const filterButtons = Array.from(document.querySelectorAll(".filter-btn"));
const filterCountAll = document.getElementById("filterCountAll");
const filterCountDish = document.getElementById("filterCountDish");
const filterCountSoup = document.getElementById("filterCountSoup");
const pickButton = document.getElementById("pickButton");
const pickButtonText = document.getElementById("pickButtonText");
const emptyState = document.getElementById("emptyState");
const emptyLead = emptyState.querySelector(".empty-lead");
const recipeCard = document.getElementById("recipeCard");
const recipeCategory = document.getElementById("recipeCategory");
const recipeTimeText = document.getElementById("recipeTimeText");
const recipeCustomBadge = document.getElementById("recipeCustomBadge");
const recipeName = document.getElementById("recipeName");
const deleteCurrentButton = document.getElementById("deleteCurrentButton");
const recipeIngredients = document.getElementById("recipeIngredients");
const recipeSteps = document.getElementById("recipeSteps");
const copySection = document.getElementById("copySection");
const copyButton = document.getElementById("copyButton");
const copyButtonText = document.getElementById("copyButtonText");
const copyFeedback = document.getElementById("copyFeedback");

/* 取得自訂菜式 & AI 元素 */
const toggleAddFormButton = document.getElementById("toggleAddFormButton");
const addRecipePanel = document.getElementById("addRecipePanel");
const addRecipeForm = document.getElementById("addRecipeForm");
const newRecipeName = document.getElementById("newRecipeName");
const newRecipeTime = document.getElementById("newRecipeTime");
const newRecipeIngredients = document.getElementById("newRecipeIngredients");
const newRecipeSteps = document.getElementById("newRecipeSteps");
const formFeedback = document.getElementById("formFeedback");
const cancelAddButton = document.getElementById("cancelAddButton");
const customListSection = document.getElementById("customListSection");
const customListHeading = document.getElementById("customListHeading");
const customRecipesList = document.getElementById("customRecipesList");

const aiGenerateButton = document.getElementById("aiGenerateButton");
const aiGenerateText = document.getElementById("aiGenerateText");
const aiModeChip = document.getElementById("aiModeChip");
const aiStatusMessage = document.getElementById("aiStatusMessage");
const aiProvider = document.getElementById("aiProvider");
const aiEndpointField = document.getElementById("aiEndpointField");
const aiEndpoint = document.getElementById("aiEndpoint");
const aiModel = document.getElementById("aiModel");
const aiApiKey = document.getElementById("aiApiKey");
const saveAiConfigButton = document.getElementById("saveAiConfigButton");
const clearAiConfigButton = document.getElementById("clearAiConfigButton");

/* 應用程式狀態 */
let customRecipes = loadCustomRecipes();
let aiConfig = loadAiConfig();
let selectedFilter = "all";
let lastRecipeId = null;
let currentRecipe = null;
let feedbackTimer = null;

/* ── 本機儲存工具 ── */
function loadCustomRecipes() {
  try {
    const raw = localStorage.getItem(STORAGE_CUSTOM_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter((item) => item && typeof item.name === "string" && Array.isArray(item.ingredients) && Array.isArray(item.steps))
      .map((item) => ({
        id: typeof item.id === "string" ? item.id : `custom-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        name: item.name.trim(),
        time: typeof item.time === "string" && item.time.trim() ? item.time.trim() : "20 分鐘",
        category: item.category === "soup" ? "soup" : "dish",
        ingredients: item.ingredients.map((s) => String(s).trim()).filter(Boolean),
        steps: item.steps.map((s) => String(s).trim()).filter(Boolean),
        isCustom: true
      }))
      .filter((item) => item.name && item.ingredients.length > 0 && item.steps.length > 0);
  } catch {
    return [];
  }
}

function saveCustomRecipes() {
  try {
    localStorage.setItem(STORAGE_CUSTOM_KEY, JSON.stringify(customRecipes));
  } catch {
    // 忽略私密瀏覽等無法寫入 storage 嘅情況
  }
}

function loadAiConfig() {
  try {
    const raw = localStorage.getItem(STORAGE_AI_CONFIG_KEY);
    if (!raw) return { ...DEFAULT_AI_CONFIG };
    const parsed = JSON.parse(raw);
    return {
      provider: parsed.provider === "openai" ? "openai" : "gemini",
      endpoint: typeof parsed.endpoint === "string" && parsed.endpoint.trim()
        ? parsed.endpoint.trim()
        : DEFAULT_AI_CONFIG.endpoint,
      model: typeof parsed.model === "string" && parsed.model.trim()
        ? parsed.model.trim()
        : (parsed.provider === "openai" ? "gpt-4o-mini" : DEFAULT_AI_CONFIG.model),
      apiKey: typeof parsed.apiKey === "string" ? parsed.apiKey.trim() : ""
    };
  } catch {
    return { ...DEFAULT_AI_CONFIG };
  }
}

function saveAiConfig(nextConfig) {
  aiConfig = { ...nextConfig };
  try {
    localStorage.setItem(STORAGE_AI_CONFIG_KEY, JSON.stringify(aiConfig));
  } catch {
    // 忽略無法寫入 storage 嘅情況
  }
}

function getAllRecipes() {
  return [...DEFAULT_RECIPES, ...customRecipes];
}

function getFilteredRecipes(filter = selectedFilter) {
  const all = getAllRecipes();
  if (filter === "dish") {
    return all.filter((r) => r.category !== "soup");
  }
  if (filter === "soup") {
    return all.filter((r) => r.category === "soup");
  }
  return all;
}

function syncFilterUI() {
  filterButtons.forEach((btn) => {
    const isActive = btn.dataset.filter === selectedFilter;
    btn.classList.toggle("is-active", isActive);
    btn.setAttribute("aria-pressed", String(isActive));
  });

  if (selectedFilter === "dish") {
    pickButtonText.textContent = "幫我隨機抽一味小菜";
    emptyLead.textContent = "撳上面粒掣，即刻幫你揀一味家常小菜。";
  } else if (selectedFilter === "soup") {
    pickButtonText.textContent = "幫我隨機抽一款湯水／羹";
    emptyLead.textContent = "撳上面粒掣，即刻幫你揀一款湯水／羹。";
  } else {
    pickButtonText.textContent = "幫我決定今晚食咩";
    emptyLead.textContent = "撳上面粒掣，即刻幫你揀一味家常菜或者湯水。";
  }
}

/* ── 更新數量統計與自訂清單 ── */
function updateCountsAndCustomList() {
  const all = getAllRecipes();
  const total = all.length;
  const dishCount = all.filter((r) => r.category !== "soup").length;
  const soupCount = all.filter((r) => r.category === "soup").length;

  filterCountAll.textContent = `${total} 款`;
  filterCountDish.textContent = `${dishCount} 款`;
  filterCountSoup.textContent = `${soupCount} 款`;

  headerCountText.textContent = customRecipes.length > 0
    ? `收錄 ${total} 款家常菜及湯水（含 ${customRecipes.length} 款自訂）`
    : `收錄 ${total} 款家常小菜及湯水`;

  emptyMetaText.textContent = `包括 ${dishCount} 款小菜 ・ ${soupCount} 款湯水／羹，全部附份量同步驟。`;

  footerCountText.textContent = customRecipes.length > 0
    ? `共收錄 ${total} 款（${DEFAULT_RECIPES.length} 款預設 + ${customRecipes.length} 款自訂）・儲存在呢部裝置`
    : `共收錄 ${total} 款家常菜及湯水・毋須上網都用得`;

  if (customRecipes.length === 0) {
    customListSection.hidden = true;
    customRecipesList.innerHTML = "";
    return;
  }

  customListSection.hidden = false;
  customListHeading.textContent = `已加入嘅自訂菜式（${customRecipes.length} 款）`;
  customRecipesList.innerHTML = "";

  customRecipes.forEach((recipe) => {
    const li = document.createElement("li");
    li.className = "custom-list-item";

    const openBtn = document.createElement("button");
    openBtn.type = "button";
    openBtn.className = "custom-item-btn";
    openBtn.addEventListener("click", () => {
      currentRecipe = recipe;
      lastRecipeId = recipe.id;
      renderRecipe(recipe);
      recipeCard.scrollIntoView({ behavior: "smooth", block: "start" });
    });

    const nameSpan = document.createElement("span");
    nameSpan.className = "custom-item-name";
    nameSpan.textContent = recipe.name;

    const metaSpan = document.createElement("span");
    metaSpan.className = "custom-item-meta";
    metaSpan.textContent = `${recipe.category === "soup" ? "湯水／羹" : "小菜"} ・ ${recipe.time}`;

    openBtn.appendChild(nameSpan);
    openBtn.appendChild(metaSpan);

    const delBtn = document.createElement("button");
    delBtn.type = "button";
    delBtn.className = "custom-item-delete";
    if (pendingDeleteId === recipe.id) {
      delBtn.classList.add("is-confirming");
      delBtn.textContent = "確定刪除？";
    } else {
      delBtn.textContent = "刪除";
    }
    delBtn.addEventListener("click", () => {
      handleDeleteClick(recipe.id);
    });

    li.appendChild(openBtn);
    li.appendChild(delBtn);
    customRecipesList.appendChild(li);
  });
}

let pendingDeleteId = null;
let pendingDeleteTimer = null;

function clearPendingDelete() {
  if (pendingDeleteTimer) {
    clearTimeout(pendingDeleteTimer);
    pendingDeleteTimer = null;
  }
  pendingDeleteId = null;
  deleteCurrentButton.classList.remove("is-confirming");
  deleteCurrentButton.textContent = "刪除呢款";
}

function handleDeleteClick(id) {
  if (pendingDeleteId !== id) {
    clearPendingDelete();
    pendingDeleteId = id;

    if (currentRecipe && currentRecipe.id === id) {
      deleteCurrentButton.classList.add("is-confirming");
      deleteCurrentButton.textContent = "確定刪除？";
    }

    updateCountsAndCustomList();

    pendingDeleteTimer = setTimeout(() => {
      clearPendingDelete();
      updateCountsAndCustomList();
    }, 4000);
    return;
  }

  deleteCustomRecipe(id);
}

function deleteCustomRecipe(id) {
  const target = customRecipes.find((r) => r.id === id);
  if (!target) return;

  clearPendingDelete();
  customRecipes = customRecipes.filter((r) => r.id !== id);
  saveCustomRecipes();

  if (currentRecipe && currentRecipe.id === id) {
    currentRecipe = null;
    lastRecipeId = null;
    recipeCard.hidden = true;
    copySection.hidden = true;
    emptyState.hidden = false;
    resetCopyButton();
  }

  updateCountsAndCustomList();
}

/* ── 隨機抽籤（按所選分類抽，避免連續兩次抽到同一款） ── */
function pickRandomRecipe() {
  const pool = getFilteredRecipes();
  if (pool.length === 0) return null;
  if (pool.length === 1) {
    lastRecipeId = pool[0].id;
    return pool[0];
  }

  const candidates = pool.filter((r) => r.id !== lastRecipeId);
  const chosen = candidates[Math.floor(Math.random() * candidates.length)];
  lastRecipeId = chosen.id;
  return chosen;
}

/* ── 顯示食譜卡片 ── */
function renderRecipe(recipe) {
  if (!recipe) return;

  const isSoup = recipe.category === "soup";
  recipeCategory.textContent = isSoup ? "湯水／羹" : "小菜";
  recipeCategory.className = isSoup ? "tag tag-soup" : "tag tag-dish";

  recipeTimeText.textContent = recipe.time;
  recipeName.textContent = recipe.name;

  const isCustom = Boolean(recipe.isCustom);
  recipeCustomBadge.hidden = !isCustom;
  deleteCurrentButton.hidden = !isCustom;
  if (pendingDeleteId !== recipe.id) {
    clearPendingDelete();
  }

  // 更新材料清單
  recipeIngredients.innerHTML = "";
  recipe.ingredients.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = item;
    recipeIngredients.appendChild(li);
  });

  // 更新步驟清單
  recipeSteps.innerHTML = "";
  recipe.steps.forEach((step, idx) => {
    const li = document.createElement("li");
    li.className = "step-item";

    const num = document.createElement("span");
    num.className = "step-num";
    num.setAttribute("aria-hidden", "true");
    num.textContent = String(idx + 1);

    const text = document.createElement("p");
    text.className = "step-text";
    text.textContent = step;

    li.appendChild(num);
    li.appendChild(text);
    recipeSteps.appendChild(li);
  });

  emptyState.hidden = true;
  recipeCard.hidden = false;
  copySection.hidden = false;

  recipeCard.classList.remove("is-revealed");
  void recipeCard.offsetWidth;
  recipeCard.classList.add("is-revealed");

  resetCopyButton();
}

/* ── WhatsApp 複製文字排版 ── */
function formatRecipeForWhatsApp(recipe) {
  const label = recipe.category === "soup" ? "湯水／羹" : "小菜";
  const ingredientsText = recipe.ingredients.map((item) => `・${item}`).join("\n");
  const stepsText = recipe.steps.map((step, idx) => `${idx + 1}. ${step}`).join("\n");

  return [
    `今晚食：${recipe.name}（${label}｜約 ${recipe.time}）`,
    "",
    "【材料】",
    ingredientsText,
    "",
    "【做法】",
    stepsText
  ].join("\n");
}

async function copyTextToClipboard(text) {
  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // 轉用後備方案
    }
  }

  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.top = "-9999px";
  textarea.style.left = "-9999px";
  document.body.appendChild(textarea);

  textarea.focus();
  textarea.select();
  textarea.setSelectionRange(0, textarea.value.length);

  let copied = false;
  try {
    copied = document.execCommand("copy");
  } catch {
    copied = false;
  }

  document.body.removeChild(textarea);
  return copied;
}

function resetCopyButton() {
  if (feedbackTimer) {
    clearTimeout(feedbackTimer);
    feedbackTimer = null;
  }
  copyButton.classList.remove("is-copied");
  copyButtonText.textContent = "複製俾阿媽";
  copyFeedback.textContent = "";
  copyFeedback.classList.remove("is-error");
}

/* ── 狀態提示工具 ── */
function showStatus(el, message, type) {
  el.textContent = message;
  el.className = `form-status is-${type}`;
  el.hidden = false;
}

function clearStatus(el) {
  el.textContent = "";
  el.hidden = true;
}

function setSelectedCategory(category) {
  const target = addRecipeForm.querySelector(`input[name="category"][value="${category === "soup" ? "soup" : "dish"}"]`);
  if (target) target.checked = true;
}

function getSelectedCategory() {
  const checked = addRecipeForm.querySelector('input[name="category"]:checked');
  return checked && checked.value === "soup" ? "soup" : "dish";
}

function cleanStepLine(line) {
  return line.replace(/^\s*(?:\(\d+\)|（\d+）|\d+[.、)）])\s*/, "").trim();
}

/* ── AI 接口設定同步 ── */
function syncAiConfigUI() {
  aiProvider.value = aiConfig.provider;
  aiEndpoint.value = aiConfig.endpoint;
  aiModel.value = aiConfig.model;
  aiApiKey.value = aiConfig.apiKey;
  aiEndpointField.hidden = aiConfig.provider !== "openai";

  if (aiConfig.apiKey) {
    aiModeChip.textContent = aiConfig.provider === "gemini"
      ? `已接駁 Gemini（${aiConfig.model}）`
      : `已接駁 OpenAI 相容 API（${aiConfig.model}）`;
    aiModeChip.classList.add("is-live");
  } else {
    aiModeChip.textContent = "未接駁 API Key・使用智能範本草稿";
    aiModeChip.classList.remove("is-live");
  }
}

/* ── 智能範本草稿（未設定 API Key 時使用） ── */
function buildSmartTemplate(dishName) {
  if (/羹/.test(dishName)) {
    return {
      category: "soup",
      time: "20 分鐘",
      ingredients: [
        `「${dishName}」主要材料（請填份量）`,
        "雞湯或清水 800ml",
        "雞蛋 1–2 隻（可選）",
        "薑汁或薑片少許",
        "生粉水適量",
        "鹽及白胡椒粉少許"
      ],
      steps: [
        "主要材料洗淨切粒或備用，較腥食材先用薑蔥水焯水。",
        "湯底加水煮滾，倒入主料煮 5 分鐘。",
        "分次加入生粉水推勻至所需濃稠度。",
        "轉細火倒入蛋液推成蛋花，加鹽同胡椒粉調味即成。"
      ]
    };
  }

  if (/湯/.test(dishName)) {
    return {
      category: "soup",
      time: "35 分鐘",
      ingredients: [
        `「${dishName}」主要材料（請填份量）`,
        "瘦肉／豬骨 250g（可選）",
        "薑 2–3 片",
        "蜜棗 2 粒（可選）",
        "清水 1.5L",
        "鹽少許"
      ],
      steps: [
        "肉類凍水落鑊焯水去血沫，撈起沖洗乾淨。",
        "蔬果或其他湯料洗淨切塊。",
        "所有材料連薑片放入煲，加水大火煲滾。",
        "轉細火煲 30–40 分鐘（滾湯約 10–15 分鐘），最後加鹽調味。"
      ]
    };
  }

  if (/蒸/.test(dishName)) {
    return {
      category: "dish",
      time: "20 分鐘",
      ingredients: [
        `「${dishName}」主要食材 250g`,
        "薑絲少許",
        "生抽 1 湯匙",
        "生粉 1 茶匙",
        "熟油少許",
        "蔥花適量"
      ],
      steps: [
        "食材洗淨印乾或剁碎，加入薑絲同調味料醃 10–15 分鐘。",
        "平鋪喺淺碟上，唔好疊太厚以便平均受熱。",
        "水滾後隔水大火蒸 12–15 分鐘至全熟。",
        "淋少許熟油同生抽，撒蔥花即可。"
      ]
    };
  }

  if (/燜|炆|煲|滷|鹵/.test(dishName)) {
    return {
      category: "dish",
      time: "30 分鐘",
      ingredients: [
        `「${dishName}」主要材料 300g`,
        "蒜頭 2 瓣／薑片 3 片",
        "生抽 2 湯匙",
        "老抽／蠔油 1 湯匙",
        "冰糖或糖少許",
        "熱水 400ml"
      ],
      steps: [
        "主要材料洗淨切塊，需要嘅話先焯水或煎香表面。",
        "爆香薑片同蒜頭，落主料略炒。",
        "加入調味料同熱水煮滾。",
        "轉細火加蓋燜 15–20 分鐘至軟身入味收汁。"
      ]
    };
  }

  if (/炸|椒鹽|脆/.test(dishName)) {
    return {
      category: "dish",
      time: "20 分鐘",
      ingredients: [
        `「${dishName}」主要材料 250g`,
        "生粉適量",
        "蒜蓉 1 湯匙",
        "紅椒粒及蔥花少許",
        "椒鹽粉或鹽適量"
      ],
      steps: [
        "材料洗淨用廚房紙徹底吸乾水份，輕醃後沾薄生粉。",
        "落油半煎炸至金黃香脆，撈起瀝油。",
        "留少許底油爆香蒜蓉、紅椒粒同蔥花。",
        "倒回主料撒上椒鹽粉快手兜勻上碟。"
      ]
    };
  }

  return {
    category: "dish",
    time: "15 分鐘",
    ingredients: [
      `「${dishName}」主要材料 250g`,
      "蒜蓉 1 湯匙",
      "薑片 2 片",
      "生抽／蠔油 1 湯匙",
      "鹽及糖少許",
      "油 1 湯匙"
    ],
    steps: [
      "所有材料洗淨切好備用，肉類可以先醃 10 分鐘。",
      "熱鑊落油爆香蒜蓉同薑片。",
      "落主要材料大火快炒至熟透。",
      "加入調味料炒勻，試味後上碟。"
    ]
  };
}

/* ── 解析 AI 回傳 JSON（容忍 markdown code fence） ── */
function parseRecipeJson(rawText) {
  if (typeof rawText !== "string") {
    throw new Error("AI 回傳格式唔正確");
  }
  const trimmed = rawText.trim().replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/, "");
  const start = trimmed.indexOf("{");
  const end = trimmed.lastIndexOf("}");
  if (start === -1 || end === -1 || end <= start) {
    throw new Error("搵唔到有效嘅食譜 JSON");
  }
  const data = JSON.parse(trimmed.slice(start, end + 1));

  if (!Array.isArray(data.ingredients) || !Array.isArray(data.steps)) {
    throw new Error("AI 未有提供完整材料同步驟");
  }

  return {
    category: data.category === "soup" ? "soup" : "dish",
    time: typeof data.time === "string" && data.time.trim() ? data.time.trim() : "20 分鐘",
    ingredients: data.ingredients.map((s) => String(s).trim()).filter(Boolean),
    steps: data.steps.map((s) => cleanStepLine(String(s))).filter(Boolean)
  };
}

/* ── 呼叫真 AI API 生成廣東話家常菜食譜 ── */
async function generateRecipeWithAI(dishName) {
  const prompt = [
    `你係一位熟悉香港屋企煮飯嘅廚師，請為「${dishName}」設計一份簡單易整、適合屋企晚飯（約 2–4 人份）嘅食譜。`,
    "請用香港繁體廣東話書寫，並只回傳純 JSON，格式必須如下：",
    '{',
    '  "category": "dish" 或 "soup",',
    '  "time": "例如 20 分鐘",',
    '  "ingredients": ["材料連份量 1", "材料連份量 2"],',
    '  "steps": ["步驟 1（唔好加編號）", "步驟 2"]',
    '}'
  ].join("\n");

  if (aiConfig.provider === "gemini") {
    const model = encodeURIComponent(aiConfig.model || "gemini-2.5-flash");
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`;
    const res = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": aiConfig.apiKey
      },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: {
          temperature: 0.6,
          responseMimeType: "application/json"
        }
      })
    });

    if (!res.ok) {
      throw new Error(`Gemini API 錯誤（HTTP ${res.status}）`);
    }

    const payload = await res.json();
    const text = payload?.candidates?.[0]?.content?.parts?.[0]?.text;
    return parseRecipeJson(text);
  }

  // OpenAI 相容 API（例如 OpenAI 或自建 Proxy）
  const res = await fetch(aiConfig.endpoint || DEFAULT_AI_CONFIG.endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${aiConfig.apiKey}`
    },
    body: JSON.stringify({
      model: aiConfig.model || "gpt-4o-mini",
      temperature: 0.6,
      response_format: { type: "json_object" },
      messages: [
        { role: "system", content: "你係一位熟悉香港家常菜嘅廣東話食譜助手，只輸出合法 JSON。" },
        { role: "user", content: prompt }
      ]
    })
  });

  if (!res.ok) {
    throw new Error(`API 錯誤（HTTP ${res.status}）`);
  }

  const payload = await res.json();
  const text = payload?.choices?.[0]?.message?.content;
  return parseRecipeJson(text);
}

/* ── 套用生成結果落表單 ── */
function applyGeneratedToForm(data) {
  setSelectedCategory(data.category);
  newRecipeTime.value = data.time;
  newRecipeIngredients.value = data.ingredients.join("\n");
  newRecipeSteps.value = data.steps.join("\n");
}

/* ── 表單開合控制 ── */
function setAddPanelOpen(open) {
  addRecipePanel.hidden = !open;
  toggleAddFormButton.setAttribute("aria-expanded", String(open));
  if (open) {
    newRecipeName.focus();
  }
}

/* ── 事件綁定 ── */
filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const nextFilter = btn.dataset.filter;
    if (nextFilter !== "all" && nextFilter !== "dish" && nextFilter !== "soup") return;
    selectedFilter = nextFilter;
    syncFilterUI();
  });
});

pickButton.addEventListener("click", () => {
  currentRecipe = pickRandomRecipe();
  renderRecipe(currentRecipe);
});

deleteCurrentButton.addEventListener("click", () => {
  if (currentRecipe && currentRecipe.isCustom) {
    handleDeleteClick(currentRecipe.id);
  }
});

copyButton.addEventListener("click", async () => {
  if (!currentRecipe) return;

  const plainText = formatRecipeForWhatsApp(currentRecipe);
  const ok = await copyTextToClipboard(plainText);

  if (feedbackTimer) {
    clearTimeout(feedbackTimer);
  }

  if (ok) {
    copyButton.classList.add("is-copied");
    copyButtonText.textContent = "已複製 ✓";
    copyFeedback.classList.remove("is-error");
    copyFeedback.textContent = "已複製！可以貼落 WhatsApp 俾阿媽啦。";
  } else {
    copyFeedback.classList.add("is-error");
    copyFeedback.textContent = "複製唔到，請手動選取上面嘅文字複製。";
  }

  feedbackTimer = setTimeout(() => {
    resetCopyButton();
  }, 3200);
});

toggleAddFormButton.addEventListener("click", () => {
  const isOpen = !addRecipePanel.hidden;
  setAddPanelOpen(!isOpen);
});

cancelAddButton.addEventListener("click", () => {
  setAddPanelOpen(false);
});

aiProvider.addEventListener("change", () => {
  const isOpenAi = aiProvider.value === "openai";
  aiEndpointField.hidden = !isOpenAi;
  if (isOpenAi && (!aiModel.value.trim() || aiModel.value.includes("gemini"))) {
    aiModel.value = "gpt-4o-mini";
  } else if (!isOpenAi && (!aiModel.value.trim() || aiModel.value.includes("gpt"))) {
    aiModel.value = "gemini-2.5-flash";
  }
});

saveAiConfigButton.addEventListener("click", () => {
  const provider = aiProvider.value === "openai" ? "openai" : "gemini";
  const next = {
    provider,
    endpoint: aiEndpoint.value.trim() || DEFAULT_AI_CONFIG.endpoint,
    model: aiModel.value.trim() || (provider === "openai" ? "gpt-4o-mini" : "gemini-2.5-flash"),
    apiKey: aiApiKey.value.trim()
  };
  saveAiConfig(next);
  syncAiConfigUI();
  showStatus(
    aiStatusMessage,
    next.apiKey ? "AI 設定已儲存在呢部裝置，可以直接試用真 AI 生成！" : "已儲存設定（未填 API Key，會使用智能範本草稿）。",
    next.apiKey ? "ok" : "warn"
  );
});

clearAiConfigButton.addEventListener("click", () => {
  saveAiConfig({ ...DEFAULT_AI_CONFIG });
  syncAiConfigUI();
  showStatus(aiStatusMessage, "已清除本機儲存嘅 API Key。", "warn");
});

aiGenerateButton.addEventListener("click", async () => {
  const name = newRecipeName.value.trim();
  clearStatus(formFeedback);

  if (!name) {
    showStatus(aiStatusMessage, "請先輸入「菜式名稱」（例如：梅菜蒸肉餅），再撳生成。", "error");
    newRecipeName.focus();
    return;
  }

  // 如果未設定 API Key，誠實提示並用本地智能範本幫佢填草稿
  if (!aiConfig.apiKey) {
    const draft = buildSmartTemplate(name);
    applyGeneratedToForm(draft);
    showStatus(
      aiStatusMessage,
      "未設定 AI API Key，先幫你填入智能範本草稿，你可以直接修改；想用真 AI 可以展開下面「AI 接口設定」。",
      "warn"
    );
    return;
  }

  aiGenerateButton.disabled = true;
  aiGenerateText.textContent = "AI 生成中⋯";
  showStatus(aiStatusMessage, `正喺度幫「${name}」生成材料同做法，請稍候⋯`, "warn");

  try {
    const generated = await generateRecipeWithAI(name);
    applyGeneratedToForm(generated);
    showStatus(
      aiStatusMessage,
      "AI 已自動填好材料同做法！記得過目調整份量，滿意就撳「儲存並加入抽籤」。",
      "ok"
    );
  } catch (err) {
    showStatus(
      aiStatusMessage,
      `AI 暫時未能連線（${err.message || "請檢查 API Key 或網絡"}）。你可以展開「AI 接口設定」檢查，或者直接手動修改。`,
      "error"
    );
  } finally {
    aiGenerateButton.disabled = false;
    aiGenerateText.textContent = "AI 自動生成材料同做法";
  }
});

addRecipeForm.addEventListener("submit", (event) => {
  event.preventDefault();
  clearStatus(formFeedback);

  const name = newRecipeName.value.trim();
  const time = newRecipeTime.value.trim() || "20 分鐘";
  const category = getSelectedCategory();
  const ingredients = newRecipeIngredients.value
    .split(/\r?\n/)
    .map((line) => line.replace(/^\s*[・•\-*]\s*/, "").trim())
    .filter(Boolean);
  const steps = newRecipeSteps.value
    .split(/\r?\n/)
    .map((line) => cleanStepLine(line))
    .filter(Boolean);

  if (!name) {
    showStatus(formFeedback, "請輸入菜式名稱。", "error");
    newRecipeName.focus();
    return;
  }
  if (ingredients.length === 0) {
    showStatus(formFeedback, "請至少輸入一項材料（每行一項）。", "error");
    newRecipeIngredients.focus();
    return;
  }
  if (steps.length === 0) {
    showStatus(formFeedback, "請至少輸入一個步驟（每行一步）。", "error");
    newRecipeSteps.focus();
    return;
  }

  const newRecipe = {
    id: `custom-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    name,
    time,
    category,
    ingredients,
    steps,
    isCustom: true
  };

  customRecipes.unshift(newRecipe);
  saveCustomRecipes();
  updateCountsAndCustomList();

  // 只清空菜式欄位（保留已設定嘅 AI 接口資料）並即刻展示新菜式卡片
  newRecipeName.value = "";
  newRecipeTime.value = "";
  newRecipeIngredients.value = "";
  newRecipeSteps.value = "";
  setSelectedCategory("dish");
  syncAiConfigUI();
  clearStatus(aiStatusMessage);
  showStatus(formFeedback, `已加入「${name}」！依家總共有 ${getAllRecipes().length} 款可以抽。`, "ok");

  currentRecipe = newRecipe;
  lastRecipeId = newRecipe.id;
  renderRecipe(newRecipe);
});

/* 初始化畫面 */
syncAiConfigUI();
syncFilterUI();
updateCountsAndCustomList();
