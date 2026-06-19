(function installStaticDemoApi() {
  const liveBackend = location.hostname === "127.0.0.1" && location.port === "8020";
  if (liveBackend) return;

  const originalFetch = window.fetch.bind(window);
  const stateKey = "eldercare_github_demo_state";
  const defaultState = {
    has_data: true,
    source: "github_pages_demo",
    filename: "sample-order.png",
    updated_at: "Demo mode",
    summary: "A sample care plan is loaded for this static portfolio prototype.",
    plain_language: [
      "Take each medicine at the scheduled time.",
      "Check the original medical order before acting."
    ],
    tasks: [
      { time: "Before breakfast", title: "Check fasting blood glucose", detail: "Record the reading before eating.", status: "Pending" },
      { time: "After breakfast", title: "Take metformin", detail: "Take the prescribed dose after breakfast.", status: "Pending" },
      { time: "After dinner", title: "Take atorvastatin", detail: "Take the prescribed dose after dinner.", status: "Pending" },
      { time: "In 7 days", title: "Follow-up visit", detail: "Bring the medication and glucose record.", status: "Care task" }
    ],
    medications: [
      { name: "Metformin", dose: "As prescribed", frequency: "Daily", notes: "After breakfast" },
      { name: "Atorvastatin", dose: "As prescribed", frequency: "Daily", notes: "After dinner" }
    ],
    uncertain_items: [],
    safety_note: "This is a portfolio demo. Always verify tasks against the original medical order.",
    events: [],
    time_windows: [
      { key: "before_breakfast", label: "Before breakfast", start: "06:30", end: "08:30" },
      { key: "after_breakfast", label: "After breakfast", start: "07:30", end: "09:30" },
      { key: "after_dinner", label: "After dinner", start: "18:30", end: "20:30" }
    ],
    test_clock: { mode: "real", time: "08:00" }
  };

  function readState() {
    try {
      return JSON.parse(localStorage.getItem(stateKey)) || structuredClone(defaultState);
    } catch {
      return JSON.parse(JSON.stringify(defaultState));
    }
  }

  function writeState(state) {
    localStorage.setItem(stateKey, JSON.stringify(state));
    return state;
  }

  function json(payload, status = 200) {
    return Promise.resolve(new Response(JSON.stringify(payload), {
      status,
      headers: { "Content-Type": "application/json" }
    }));
  }

  window.fetch = async function demoFetch(input, init = {}) {
    const rawUrl = typeof input === "string" ? input : input.url;
    if (!rawUrl.startsWith("http://127.0.0.1:8020")) {
      return originalFetch(input, init);
    }

    const url = new URL(rawUrl);
    const state = readState();

    if (url.pathname === "/api/state" || url.pathname === "/api/health") {
      return json(url.pathname === "/api/health" ? { ok: true, demo: true } : { ok: true, state });
    }

    if (url.pathname === "/api/reset-state") {
      return json({ ok: true, state: writeState(JSON.parse(JSON.stringify(defaultState))) });
    }

    if (url.pathname === "/api/task-event") {
      const body = JSON.parse(init.body || "{}");
      const index = Number(body.task_index);
      if (state.tasks[index]) {
        state.tasks[index].status = body.action === "taken" ? "Completed" : "Delayed";
      }
      state.events.unshift({ action: body.action, task_index: index, time: "Demo mode" });
      return json({ ok: true, state: writeState(state) });
    }

    if (url.pathname === "/api/test-clock") {
      state.test_clock = { ...state.test_clock, ...JSON.parse(init.body || "{}") };
      return json({ ok: true, state: writeState(state) });
    }

    if (url.pathname === "/api/time-windows") {
      state.time_windows = JSON.parse(init.body || "{}").time_windows || state.time_windows;
      return json({ ok: true, state: writeState(state) });
    }

    if (url.pathname === "/api/simplify-text-order" || url.pathname === "/api/simplify-order") {
      state.has_data = true;
      state.updated_at = "Demo mode";
      state.summary = "The demo converted the order into clear, synchronized care tasks.";
      return json({ ok: true, result: writeState(state) });
    }

    if (url.pathname === "/api/health-chat") {
      return json({
        ok: true,
        result: {
          answer: "Check the original order and follow the scheduled task. Contact a doctor or pharmacist if any dose or timing is unclear.",
          suggested_tasks: ["Verify the medication label", "Record completion in the care plan"],
          safety_note: "Demo guidance does not replace professional medical care."
        }
      });
    }

    return json({ ok: false, error: "Demo endpoint not found." }, 404);
  };
})();

(function () {
  const API = "http://127.0.0.1:8020";
  const STORAGE_KEY = "eldercare_lang";

  const zhToEn = {
    "ElderCare 监护人端": "ElderCare Guardian",
    "ElderCare 医生端": "ElderCare Doctor",
    "ElderCare 家庭屏": "ElderCare Home Display",
    "ElderCare 家庭提醒屏": "ElderCare Home Display",
    "ElderCare 设备端": "ElderCare Device",
    "ElderCare 测试端": "ElderCare Test",
    "医嘱理解、提醒设置和执行反馈集中入口": "Order simplification, reminders, and adherence feedback",
    "发布医嘱，并查看各端执行反馈": "Publish orders and review adherence feedback",
    "家庭设备已同步": "Home device synced",
    "当前最重要": "Primary task",
    "把一份医嘱，变成今天要做的事。": "Turn a medical order into today’s actions.",
    "监护人只需要上传医生医嘱，系统会把专业表达简化成药物、时间、剂量、复诊和补药提醒。": "Upload an order and the system converts medical language into medication, timing, dosage, follow-up, and refill tasks.",
    "上传医嘱或处方": "Upload order or prescription",
    "支持拍照、PDF 或电子处方。AI 会生成可执行任务。": "Supports photos, PDFs, and electronic prescriptions. AI generates actionable tasks.",
    "选择文件": "Choose file",
    "重新选择": "Choose again",
    "今日任务": "Today’s tasks",
    "今日进度": "Today’s progress",
    "今日安排": "Today’s schedule",
    "按时间排序": "Sorted by time",
    "当前计划": "Current plan",
    "待同步": "Waiting",
    "等待同步": "Waiting",
    "等待医嘱同步": "Waiting for order sync",
    "等待监护人或医生同步医嘱。": "Waiting for a guardian or doctor to sync an order.",
    "执行概览": "Adherence overview",
    "已完成任务": "Completed tasks",
    "当前任务数": "Current tasks",
    "健康助手": "Health assistant",
    "上传医嘱后，我会结合当前任务回答照护问题。": "After an order is uploaded, I answer with the current care plan in context.",
    "询问药物或提醒": "Ask about medication or reminders",
    "发送": "Send",
    "暂无任务": "No task",
    "暂无今日医嘱": "No orders for today",
    "暂无定时任务": "No timed tasks",
    "当前无待做任务": "No current task",
    "上传处方或等待医生端发布医嘱后，这里会显示可执行任务。": "After a prescription is uploaded or a doctor publishes an order, actionable tasks appear here.",
    "上传处方或由医生端发布医嘱后，这里会自动显示下一次服药提醒。": "After a prescription is uploaded or a doctor publishes an order, the next reminder appears here.",
    "清空计划": "Clear plan",
    "中文 / EN": "中文 / EN",
    "下一次提醒": "Next reminder",
    "状态": "Status",
    "稍后提醒": "Remind later",
    "我已完成": "Done",
    "我已服用": "Done",
    "已服用": "Completed",
    "任务总数": "Total tasks",
    "最近更新": "Last updated",
    "当前同步状态": "Sync status",
    "医嘱工作台": "Order workspace",
    "输入医嘱后，AI 会生成可执行任务。": "After entering an order, AI generates actionable tasks.",
    "没有同步数据时，其他端会显示等待状态。": "When no data is synced, other clients show a waiting state.",
    "发布医嘱": "Publish order",
    "输入医生医嘱，系统会转成监护人端任务、家庭屏提醒和设备端单任务。": "Enter a doctor’s order and the system turns it into guardian tasks, home display reminders, and device actions.",
    "在这里输入医嘱": "Enter the medical order here",
    "生成并同步": "Generate and sync",
    "清空当前计划": "Clear current plan",
    "AI 任务化结果": "AI task preview",
    "AI 简化说明": "AI simplified explanation",
    "需要人工确认": "Needs human review",
    "执行反馈": "Adherence feedback",
    "暂无反馈": "No feedback yet",
    "设备端完成或延后任务后，这里会显示记录。": "Device completion or delay records will appear here.",
    "设备端": "Device",
    "任务数量": "Task count",
    "数据状态": "Data status",
    "现在要做": "Now",
    "只看当前任务": "Only the current task",
    "设备端只保留一个确认动作。": "The device keeps only one confirmation action.",
    "在线": "Online",
    "待执行": "Pending",
    "需确认": "Needs review",
    "照护事项": "Care task",
    "已完成": "Completed",
    "已延后": "Delayed",
    "待命中": "Standby",
    "开始做": "Start now",
    "绿灯": "Green light",
    "已错过": "Missed",
    "已过时": "Missed",
    "已处理": "Done",
    "待定": "Pending",
    "作息时间段": "Schedule windows",
    "设备端会按这里定义的时间段显示当前任务，过了结束时间还没完成才标红。": "The device shows current tasks within these windows and turns red only after an unfinished window ends.",
    "添加时间段": "Add window",
    "保存时间段": "Save windows",
    "开始": "Start",
    "结束": "End",
    "当前医嘱里没有需要设备端按时间执行的任务。": "No timed device tasks in the current order.",
    "正在保存...": "Saving...",
    "已同步到设备端": "Synced to device",
    "ElderCare 测试端": "ElderCare Test",
    "切换真实时间或模拟时间，用来测试设备端不同时间段的待命、开始和过时状态。": "Switch between real and simulated time to test standby, start, and missed states on the device.",
    "时间模式": "Time mode",
    "真实时间": "Real time",
    "模拟时间": "Simulated time",
    "当前使用真实时间": "Using real time",
    "当前使用模拟时间": "Using simulated time",
    "模拟时间转盘": "Simulated time wheel",
    "应用到设备端": "Apply to device",
    "设为当前时间": "Set to current time",
    "保存失败。": "Save failed.",
    "小时": "Hour",
    "分钟": "Minute",
    "已同步": "Synced",
    "照护计划已同步": "Care plan synced",
    "今日照护计划": "Today’s care plan",
    "服用二甲双胍": "Take metformin",
    "服用格列齐特缓释片": "Take gliclazide sustained-release tablets",
    "服用阿托伐他汀": "Take atorvastatin",
    "测空腹血糖": "Check fasting blood glucose",
    "散步": "Walk",
    "复诊": "Follow-up visit",
    "提前补药": "Refill medication early",
    "早餐前": "Before breakfast",
    "早餐后": "After breakfast",
    "午餐前": "Before lunch",
    "午餐后": "After lunch",
    "晚餐前": "Before dinner",
    "晚饭后": "After dinner",
    "睡前": "Bedtime",
    "每日": "Daily",
    "7天后": "In 7 days",
    "药量不足时": "When medication is running low",
    "设备端已切回真实时间。": "Device switched back to real time.",
    "设备端已使用模拟时间": "Device is using simulated time",
    "正在读取处方内容、简化医嘱并生成任务，请稍等。": "Reading the prescription, simplifying the order, and generating tasks.",
    "识别中...": "Recognizing...",
    "识别失败。请确认本地 AI 服务已启动，或检查模型名称/中转站地址。": "Recognition failed. Check whether the local AI service is running, or verify the model name / proxy URL.",
    "AI 生成，需人工核对": "AI generated. Human review needed.",
    "正在根据 ElderCare 照护规则生成建议...": "Generating guidance from ElderCare care rules...",
    "健康助手暂时无法连接模型。": "The health assistant cannot reach the model right now.",
    "输入医嘱后，AI 会生成各端可执行任务。": "Enter an order and AI will generate actionable tasks for all clients.",
    "当前同步计划": "Current synced plan",
    "医嘱工作台待生成": "Order workspace ready",
    "来源": "Source",
    "未知": "Unknown",
    "需人工确认": "Needs review",
    "项": "item(s)",
    "生成中...": "Generating...",
    "没有生成确定任务。": "No confirmed tasks generated.",
    "AI 简化失败。": "AI simplification failed.",
    "任务": "Task",
    "待确认任务": "Review task",
    "请核对医嘱原文。": "Please check the original order.",
    "请核对原始医嘱。": "Please check the original order.",
    "请核对原始医嘱后再执行。": "Please check the original order before acting.",
    "今天设备端的分时段任务已完成或已稍后提醒。": "All timed device tasks today have been completed or postponed.",
    "设备端只显示今天分时段要执行的用药、监测或活动任务。": "Only timed medication, monitoring, or activity tasks for today appear on this device."
  };

  const enToZh = Object.fromEntries(Object.entries(zhToEn).map(([zh, en]) => [en, zh]));

  function currentLang() {
    return localStorage.getItem(STORAGE_KEY) || "zh";
  }

  function isEnglish() {
    return currentLang() === "en";
  }

  function t(zh, en) {
    return isEnglish() ? en : zh;
  }

  function mapText(value, lang = currentLang()) {
    const trimmed = String(value).trim();
    const map = lang === "en" ? zhToEn : enToZh;
    if (!trimmed || !map[trimmed]) return value;
    return String(value).replace(trimmed, map[trimmed]);
  }

  function translateNode(root, lang) {
    const skip = new Set(["SCRIPT", "STYLE", "TEXTAREA", "CODE", "PRE"]);
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        if (!node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
        if (node.parentElement && skip.has(node.parentElement.tagName)) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach((node) => {
      node.nodeValue = mapText(node.nodeValue, lang);
    });
    document.querySelectorAll("[placeholder]").forEach((element) => {
      element.placeholder = mapText(element.placeholder, lang);
    });
  }

  function applyLanguage() {
    translateNode(document.body, currentLang());
    const toggle = document.querySelector("#eldercareLangToggle");
    if (toggle) toggle.textContent = isEnglish() ? "中文" : "EN";
  }

  async function clearPlan() {
    try {
      await fetch(`${API}/api/reset-state`, { method: "POST" });
    } finally {
      window.location.reload();
    }
  }

  function installControls() {
    if (document.querySelector(".eldercare-controls")) return;
    const style = document.createElement("style");
    style.textContent = `
      .eldercare-controls{position:fixed;right:18px;bottom:18px;z-index:9999;display:flex;gap:8px;padding:8px;border-radius:999px;background:rgba(255,255,255,.78);border:1px solid rgba(29,29,31,.1);box-shadow:0 16px 38px rgba(67,76,57,.16);backdrop-filter:blur(20px)}
      .eldercare-controls button{border:0;border-radius:999px;min-height:38px;padding:8px 12px;font:600 14px -apple-system,BlinkMacSystemFont,"Segoe UI","Microsoft YaHei",sans-serif;cursor:pointer;background:#fff;color:#1d1d1f;border:1px solid rgba(29,29,31,.08)}
      .eldercare-controls .danger{color:#b4231b;background:rgba(255,59,48,.1)}
      @media(max-width:640px){.eldercare-controls{left:12px;right:12px;bottom:12px;justify-content:center}.eldercare-controls button{flex:1}}
    `;
    document.head.appendChild(style);

    const controls = document.createElement("div");
    controls.className = "eldercare-controls";
    controls.innerHTML = `
      <button type="button" id="eldercareLangToggle">EN</button>
      <button type="button" class="danger" id="eldercareClearPlan">清空计划</button>
    `;
    document.body.appendChild(controls);

    document.querySelector("#eldercareLangToggle").addEventListener("click", () => {
      localStorage.setItem(STORAGE_KEY, isEnglish() ? "zh" : "en");
      applyLanguage();
      window.dispatchEvent(new CustomEvent("eldercare:language-change", { detail: { lang: currentLang() } }));
    });
    document.querySelector("#eldercareClearPlan").addEventListener("click", clearPlan);
    applyLanguage();
  }

  let observerTimer = null;
  const observer = new MutationObserver(() => {
    clearTimeout(observerTimer);
    observerTimer = setTimeout(applyLanguage, 50);
  });

  window.ElderCareUI = { applyLanguage, clearPlan, currentLang, isEnglish, t, translateValue: mapText };
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => {
      installControls();
      observer.observe(document.body, { childList: true, subtree: true });
    });
  } else {
    installControls();
    observer.observe(document.body, { childList: true, subtree: true });
  }
})();
