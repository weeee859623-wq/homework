// 修改募資進度只需要調整這裡：goal 是目標金額，current 是目前募得金額。
const FUNDING_CONFIG = {
  goal: 12000000,
  current: 4680000,
  currency: "NT$",
  tiers: [
    { amount: 800, title: "摺痕觀測員", reward: "片尾感謝名單與限定數位海報" },
    { amount: 2400, title: "記憶交易者", reward: "概念美術電子書與 ARG 早鳥入口" },
    { amount: 8800, title: "零號提取者", reward: "首映邀請抽選與高維物件藍圖" }
  ]
};

// 電影總製作預算比例；營銷與宣發依企劃書固定標示為 15%。
const PRODUCTION_BUDGET = [
  { label: "視覺特效 VFX", ratio: 40, note: "高維空間與分子逆向分解效果" },
  { label: "拍攝成本", ratio: 30, note: "實拍、動態捕捉、綠幕拍攝" },
  { label: "美術與道具", ratio: 15, note: "零號倉庫實景搭建與物件設計" },
  { label: "營銷與宣發", ratio: 15, note: "全球沉浸式敘事與預售推廣" }
];

// 下列比例是「營銷與宣發 15%」之內部再分配，總和為 100%。
const MARKETING_SPLIT = [
  { label: "ARG 平台與文本互動", ratio: 28 },
  { label: "裸視 3D 戶外廣告", ratio: 24 },
  { label: "AR 濾鏡與城市摺痕活動", ratio: 20 },
  { label: "媒體、KOL 與科學顧問內容", ratio: 16 },
  { label: "異業合作與周邊試製", ratio: 12 }
];

const MARKETING_TIMELINE = [
  {
    phase: "第一階段",
    title: "伏筆期",
    time: "上映前 12-9 月",
    copy: "「消失的記憶」網頁上線，發布無聲黑白片段，建立神秘感。"
  },
  {
    phase: "第二階段",
    title: "覺醒期",
    time: "上映前 8-6 月",
    copy: "首支 Teaser 發布，啟動全球「城市摺痕」AR 濾鏡活動。"
  },
  {
    phase: "第三階段",
    title: "交易期",
    time: "上映前 5-3 月",
    copy: "正式預告上線，與科技品牌聯名推出「高維儲存空間」產品。"
  },
  {
    phase: "第四階段",
    title: "臨界期",
    time: "上映前 2 月",
    copy: "沉浸式首映會、大規模裸視 3D 戶外廣告，衝刺預售票房。"
  },
  {
    phase: "第五階段",
    title: "爆發期",
    time: "上映當月",
    copy: "全球同步上映，「記憶交換」挑戰賽引爆社群，維持長尾效應。"
  }
];

const RESPONSES = [
  "零號倉庫已接收。你的記憶被壓縮成一枚會呼吸的黑色立方體。",
  "交換完成。牆角出現一道摺痕，裡面傳來你童年房間的白噪音。",
  "陸沉正在追蹤這段記憶。它能換回一張不存在城市的地圖。",
  "高維物件生成：一支沒有影子的鑰匙。請不要用它打開熟悉的門。",
  "資料缺口擴大。你獲得一份零號倉庫藍圖，但忘記了某個人的聲音。"
];

const CHOICES = [
  {
    label: "提取物件",
    reply: "你把手伸進摺痕，指尖摸到金屬、雨水，以及一段不屬於你的悔意。"
  },
  {
    label: "呼叫陸沉",
    reply: "陸沉沒有回答。螢幕只回傳一句話：不要相信完整的空間。"
  },
  {
    label: "關閉倉庫",
    reply: "關閉失敗。零號倉庫提醒你：入口一旦被命名，就不再屬於現實。"
  }
];

const formatMoney = (value) =>
  `${FUNDING_CONFIG.currency}${Math.round(value).toLocaleString("zh-TW")}`;

function renderFunding() {
  const percent = Math.min(100, Math.round((FUNDING_CONFIG.current / FUNDING_CONFIG.goal) * 100));
  document.querySelector("#funding-percent").textContent = `${percent}%`;
  document.querySelector("#funding-current").textContent = formatMoney(FUNDING_CONFIG.current);
  document.querySelector("#funding-goal").textContent = formatMoney(FUNDING_CONFIG.goal);
  document.querySelector("#funding-bar").style.width = `${percent}%`;
  document.querySelector(".progress-shell").setAttribute("aria-valuemax", String(FUNDING_CONFIG.goal));
  document.querySelector(".progress-shell").setAttribute("aria-valuenow", String(FUNDING_CONFIG.current));

  document.querySelector("#pledge-grid").innerHTML = FUNDING_CONFIG.tiers
    .map(
      (tier) => `
        <article class="pledge-card">
          <strong>${formatMoney(tier.amount)}</strong>
          <span>${tier.title}<br>${tier.reward}</span>
        </article>
      `
    )
    .join("");
}

function renderBudget() {
  const marketingRatio = PRODUCTION_BUDGET.find((item) => item.label.includes("營銷"))?.ratio ?? 15;
  document.querySelector("#marketing-total-ratio").textContent = `${marketingRatio}%`;

  document.querySelector("#budget-bars").innerHTML = PRODUCTION_BUDGET.map(
    (item) => `
      <article class="budget-row">
        <div class="budget-label">
          <span>${item.label}</span>
          <span>${item.ratio}%</span>
        </div>
        <div class="mini-bar"><span style="width:${item.ratio}%"></span></div>
        <p>${item.note}</p>
      </article>
    `
  ).join("");

  document.querySelector("#marketing-split").innerHTML = MARKETING_SPLIT.map(
    (item) => `
      <article class="split-row">
        <div class="split-label">
          <span>${item.label}</span>
          <span>${item.ratio}%</span>
        </div>
        <div class="mini-bar"><span style="width:${item.ratio}%"></span></div>
      </article>
    `
  ).join("");
}

function renderTimeline() {
  document.querySelector("#timeline").innerHTML = MARKETING_TIMELINE.map(
    (item) => `
      <article>
        <small>${item.phase} / ${item.time}</small>
        <h3>${item.title}</h3>
        <p>${item.copy}</p>
      </article>
    `
  ).join("");
}

function appendLog(text, type = "system") {
  const line = document.createElement("div");
  line.className = `log-line ${type}`;
  line.textContent = text;
  document.querySelector("#terminal-log").appendChild(line);
}

function setupInteraction() {
  appendLog("Repository Zero online. 你可以交出一段記憶，換取一個不應存在於現實的物件。");
  document.querySelector("#choice-row").innerHTML = CHOICES.map(
    (choice, index) => `<button type="button" data-choice="${index}">${choice.label}</button>`
  ).join("");

  document.querySelector("#memory-form").addEventListener("submit", (event) => {
    event.preventDefault();
    const input = document.querySelector("#memory-input");
    const memory = input.value.trim();
    if (!memory) return;
    appendLog(memory, "user");
    const reply = RESPONSES[Math.floor(Math.random() * RESPONSES.length)];
    appendLog(reply);
    input.value = "";
  });

  document.querySelector("#choice-row").addEventListener("click", (event) => {
    const button = event.target.closest("button[data-choice]");
    if (!button) return;
    const choice = CHOICES[Number(button.dataset.choice)];
    appendLog(choice.label, "user");
    appendLog(choice.reply);
  });
}

renderFunding();
renderBudget();
renderTimeline();
setupInteraction();
