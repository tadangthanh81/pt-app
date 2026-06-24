const state = {
  view: "home",
  analysisMode: "meal",
  goal: "Giảm mỡ",
  level: "Trung bình",
  sessions: 4,
  duration: 45,
  equipment: ["Tạ đơn", "Dây kháng lực", "Xà đơn", "Ghế tập", "Tạ ấm"],
  progress: [73.1, 72.9, 72.8, 72.6, 72.5, 72.4]
};

const equipmentCatalog = [
  { name: "Tạ đơn", icon: "⌁" },
  { name: "Dây kháng lực", icon: "∞" },
  { name: "Xà đơn", icon: "┬" },
  { name: "Ghế tập", icon: "▱" },
  { name: "Tạ ấm", icon: "●" },
  { name: "Bodyweight", icon: "✦" }
];

const workouts = {
  "Giảm mỡ": [
    ["T2", "Full Body Circuit", "Squat, push-up, row, plank", "Nghỉ 45s"],
    ["T3", "Zone 2 Cardio", "Đi bộ nhanh hoặc đạp xe", "30-40 phút"],
    ["T5", "Lower Body Burn", "Lunge, hip hinge, calf raise", "Nghỉ 60s"],
    ["T7", "Metabolic Core", "Mountain climber, dead bug, plank", "Nghỉ 40s"]
  ],
  "Tăng cơ": [
    ["T2", "Upper Body Strength", "Press, row, lateral raise", "3-4 hiệp"],
    ["T3", "Lower Body Hypertrophy", "Squat, RDL, split squat", "8-12 lần"],
    ["T5", "Push + Core", "Push-up, shoulder press, plank", "Nghỉ 75s"],
    ["T7", "Pull + Glutes", "Row, pull-up, hip thrust", "Nghỉ 75s"]
  ],
  "Tăng sức mạnh": [
    ["T2", "Strength A", "Squat, press, row", "5x5"],
    ["T4", "Strength B", "Deadlift, push-up, carry", "Nghỉ 2 phút"],
    ["T6", "Power Control", "Tempo squat, hinge, plank", "3-5 lần"],
    ["CN", "Mobility", "Hông, cổ chân, vai", "20 phút"]
  ],
  "Tăng sức bền": [
    ["T2", "Easy Cardio", "Nhịp tim vừa, nói chuyện được", "35 phút"],
    ["T4", "Tempo Intervals", "6 vòng nhanh/chậm", "1:2"],
    ["T6", "Full Body Endurance", "Bodyweight circuit", "4 vòng"],
    ["CN", "Recovery Flow", "Mobility và thở", "20 phút"]
  ],
  "Duy trì sức khỏe": [
    ["T2", "Move Well", "Squat, row, press nhẹ", "30 phút"],
    ["T4", "Walk + Mobility", "Đi bộ và giãn cơ", "35 phút"],
    ["T6", "Full Body", "Toàn thân vừa sức", "3 hiệp"],
    ["CN", "Core Care", "Dead bug, side plank", "20 phút"]
  ]
};

const meals = {
  "Giảm mỡ": "Bữa chính nên có 1 lòng bàn tay protein nạc, 2 nắm rau, 1/2-1 nắm tinh bột và ít chất béo tốt. Lý do: đủ no nhưng vẫn dễ kiểm soát năng lượng.",
  "Tăng cơ": "Mỗi bữa ưu tiên protein 25-40g, thêm tinh bột quanh buổi tập và một ít chất béo tốt. Lý do: hỗ trợ phục hồi và tăng cơ.",
  "Duy trì": "Giữ đĩa ăn cân bằng: 1/4 protein, 1/4 tinh bột, 1/2 rau củ, uống đủ nước. Lý do: dễ duy trì năng lượng và sức khỏe lâu dài."
};

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

function setView(view) {
  state.view = view;
  $$("[data-view-panel]").forEach((panel) => panel.classList.toggle("active", panel.dataset.viewPanel === view));
  $$("[data-view]").forEach((button) => button.classList.toggle("active", button.dataset.view === view));
  $(".content").scrollTo({ top: 0, behavior: "smooth" });
}

function setAnalysisMode(mode) {
  state.analysisMode = mode;
  $$(".analysis-switch button").forEach((button) => button.classList.toggle("active", button.dataset.mode === mode));
  $$("[data-analysis-panel]").forEach((panel) => panel.classList.toggle("active", panel.dataset.analysisPanel === mode));
}

function renderEquipment() {
  $("#homeEquipment").innerHTML = state.equipment.map((name) => {
    const item = equipmentCatalog.find((entry) => entry.name === name) || { icon: "+" };
    return `<div class="equipment-item"><i>${item.icon}</i><span>${name}</span></div>`;
  }).join("");

  $("#equipmentToggles").innerHTML = equipmentCatalog.map((item) => {
    const active = state.equipment.includes(item.name);
    return `<button class="toggle ${active ? "active" : ""}" data-equipment="${item.name}" type="button">${item.icon} ${item.name}</button>`;
  }).join("");
}

function currentPlan() {
  const base = workouts[state.goal] || workouts["Giảm mỡ"];
  const count = Math.max(2, Math.min(state.sessions, base.length));
  return base.slice(0, count);
}

function renderPlan() {
  $("#goalLabel").textContent = `${state.goal}${state.goal === "Giảm mỡ" ? ", tăng cơ" : ""}`;
  $("#todayWorkout").textContent = currentPlan()[0][1];
  $("#difficultyLabel").textContent = state.level;
  $("#planSummary").textContent = `${state.sessions} buổi · ${state.duration} phút`;
  $("#weeklyPlan").innerHTML = currentPlan().map(([day, title, focus, note]) => `
    <div class="plan-row">
      <span class="day">${day}</span>
      <div>
        <strong>${title}</strong>
        <span>${focus}</span>
      </div>
      <span class="tag">${note}</span>
    </div>
  `).join("");
}

function renderMeals() {
  const rows = [
    ["☀", "Sáng", "Sữa chua Hy Lạp, chuối, yến mạch", "390 kcal"],
    ["◑", "Trưa", "Cơm gạo lứt, ức gà, rau luộc", "620 kcal"],
    ["◐", "Tối", "Cá áp chảo, khoai lang, salad", "520 kcal"]
  ];
  $("#mealList").innerHTML = rows.map(([icon, title, desc, kcal]) => `
    <div class="meal-row">
      <i>${icon}</i>
      <div><strong>${title}</strong><br /><small>${desc}</small></div>
      <strong>${kcal}</strong>
    </div>
  `).join("");
  $("#mealSuggestion").textContent = meals["Giảm mỡ"];
}

function renderChart() {
  const max = Math.max(...state.progress);
  const min = Math.min(...state.progress);
  $("#chart").innerHTML = state.progress.map((value) => {
    const height = 42 + ((value - min) / Math.max(0.1, max - min)) * 82;
    return `<span class="chart-bar" title="${value}kg" style="height:${height}px"></span>`;
  }).join("");
}

function estimateMeal(fileName) {
  const lower = fileName.toLowerCase();
  const hasRice = /rice|com|cơm|suat|meal|food/.test(lower);
  const hasDrink = /drink|coffee|tra|juice|nuoc/.test(lower);
  const result = hasDrink
    ? { name: "Đồ uống hoặc bữa phụ", kcal: "120-260", protein: "0-8g", carbs: "18-45g", fat: "0-8g" }
    : hasRice
      ? { name: "Cơm + protein + rau", kcal: "520-760", protein: "28-45g", carbs: "55-90g", fat: "12-26g" }
      : { name: "Một bữa ăn hỗn hợp", kcal: "450-700", protein: "20-40g", carbs: "40-80g", fat: "12-30g" };

  $("#mealResult").innerHTML = `
    <h2>${result.name}</h2>
    <div class="result-grid">
      <div><small>Calories</small><strong>${result.kcal}</strong></div>
      <div><small>Protein</small><strong>${result.protein}</strong></div>
      <div><small>Carb</small><strong>${result.carbs}</strong></div>
      <div><small>Fat</small><strong>${result.fat}</strong></div>
    </div>
    <ul class="result-list">
      <li>Đây là ước lượng demo dựa trên ảnh tải lên, chưa thay thế chuyên gia dinh dưỡng lâm sàng.</li>
      <li>Nếu mục tiêu là ${state.goal.toLowerCase()}, hãy ưu tiên protein và rau trước, điều chỉnh tinh bột theo mức vận động hôm nay.</li>
      <li>Nếu ảnh không rõ khẩu phần, hãy chụp từ trên xuống và đặt muỗng hoặc bàn tay cạnh đĩa để ước lượng tốt hơn.</li>
    </ul>
  `;
}

function analyzeForm(exercise) {
  const tips = {
    Squat: ["Giữ gối đi cùng hướng mũi chân.", "Căng bụng trước khi xuống.", "Nếu lưng dưới khó chịu, giảm độ sâu và thử goblet squat."],
    "Push-up": ["Giữ thân người thành một đường thẳng.", "Khuỷu tay khoảng 30-45 độ so với thân.", "Có thể chống gối nếu vai hoặc cổ tay căng."],
    Deadlift: ["Đẩy hông ra sau trước, không gập lưng.", "Thanh/tạ đi gần chân.", "Dừng ngay nếu đau nhói vùng lưng."],
    Plank: ["Siết mông nhẹ và kéo xương sườn xuống.", "Không để hông võng.", "Bắt đầu 20-30 giây nếu mới tập."],
    Lunge: ["Bước đủ dài để gối trước không đổ vào trong.", "Thân người thẳng và kiểm soát nhịp.", "Có thể vịn ghế nếu mất thăng bằng."]
  };
  $("#formResult").innerHTML = `
    <h2>${exercise}: mức an toàn dự kiến tốt nếu không đau</h2>
    <ul class="result-list">
      <li>Điểm tốt nên giữ: kiểm soát tốc độ, thở đều và không khóa khớp quá mạnh.</li>
      ${tips[exercise].map((tip) => `<li>${tip}</li>`).join("")}
      <li>AI không chẩn đoán chấn thương. Nếu chóng mặt, đau ngực, khó thở hoặc đau bất thường, hãy dừng tập và hỏi chuyên gia y tế.</li>
    </ul>
  `;
}

function handleFile(input, preview, callback) {
  const file = input.files?.[0];
  if (!file) return;
  const url = URL.createObjectURL(file);
  preview.innerHTML = file.type.startsWith("video/")
    ? `<video src="${url}" controls playsinline></video>`
    : `<img src="${url}" alt="Ảnh vừa tải lên" />`;
  callback(file);
}

function bindEvents() {
  $$("[data-view]").forEach((button) => button.addEventListener("click", () => setView(button.dataset.view)));
  $$("[data-view-jump]").forEach((button) => button.addEventListener("click", () => {
    setView(button.dataset.viewJump);
    if (button.dataset.analysisTab) setAnalysisMode(button.dataset.analysisTab);
  }));
  $$(".analysis-switch button").forEach((button) => button.addEventListener("click", () => setAnalysisMode(button.dataset.mode)));

  $("#plannerForm").addEventListener("input", () => {
    state.goal = $("#goalInput").value;
    state.level = $("#levelInput").value;
    state.sessions = Number($("#sessionsInput").value);
    state.duration = Number($("#durationInput").value);
    renderPlan();
  });

  $("#equipmentToggles").addEventListener("click", (event) => {
    const button = event.target.closest("[data-equipment]");
    if (!button) return;
    const name = button.dataset.equipment;
    state.equipment = state.equipment.includes(name)
      ? state.equipment.filter((item) => item !== name)
      : [...state.equipment, name];
    if (!state.equipment.length) state.equipment = ["Bodyweight"];
    renderEquipment();
  });

  $$("[data-meal-goal]").forEach((button) => button.addEventListener("click", () => {
    $$(("[data-meal-goal]")).forEach((item) => item.classList.toggle("active", item === button));
    $("#mealSuggestion").textContent = meals[button.dataset.mealGoal];
  }));

  $("#mealFile").addEventListener("change", () => handleFile($("#mealFile"), $("#mealPreview"), (file) => estimateMeal(file.name)));
  $("#formFile").addEventListener("change", () => handleFile($("#formFile"), $("#formPreview"), () => analyzeForm($("#exerciseSelect").value)));
  $("#exerciseSelect").addEventListener("change", () => analyzeForm($("#exerciseSelect").value));

  $("#progressForm").addEventListener("submit", (event) => {
    event.preventDefault();
    const weight = Number($("#weightInput").value);
    state.progress = [...state.progress.slice(-5), weight];
    renderChart();
    const energy = $("#energyInput").value;
    const sleep = Number($("#sleepInput").value);
    $("#adjustmentText").textContent = energy === "Mệt" || sleep < 6
      ? "Hôm nay nên giảm 10-20% khối lượng tập, ưu tiên kỹ thuật và ngủ bù. Lý do: phục hồi đang thấp."
      : "Tiến độ đang ổn. Giữ kế hoạch hiện tại và tăng nhẹ độ khó khi các hiệp cuối vẫn còn dư sức.";
  });
}

function boot() {
  renderEquipment();
  renderPlan();
  renderMeals();
  renderChart();
  bindEvents();
  analyzeForm("Squat");
}

boot();
