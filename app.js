const setOptions = [1, 2, 3, 4, 5, 6, "2-3", "3-4", "4-5", "5-6"];
const repOptions = [6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, "6-8", "8-10", "10-12", "12-15", "15-20", "20-30", "25-30", "10 each leg", "12 each leg", "15 each leg", "30 sec", "45 sec", "60 sec", "10 min", "20 min", "20-30 min", "30 min"];
const exerciseOptions = [
  "Push-ups",
  "Dumbbell Floor Press",
  "Dumbbell Chest Fly",
  "Close-Grip Push-ups",
  "Overhead DB Triceps Extension",
  "Chair Dips",
  "One-Arm Dumbbell Row",
  "Bent-Over Dumbbell Row",
  "Reverse Fly",
  "Hammer Curl",
  "Alternating Curl",
  "Superman Hold",
  "Goblet Squat",
  "Bulgarian Split Squat",
  "Romanian Deadlift",
  "Walking Lunges",
  "Standing Calf Raise",
  "Plank",
  "Dead Bug",
  "Russian Twist",
  "Dumbbell Shoulder Press",
  "Lateral Raise",
  "Front Raise",
  "Bent-Over Rear Delt Raise",
  "Concentration Curl",
  "Overhead Triceps Extension",
  "Diamond Push-ups",
  "One-Arm Row",
  "Shoulder Press",
  "Farmer Carry",
  "Rest / Walk / Stretch"
];
const weeklyWorkoutPlan = {
  "Monday": [
    [
      "Push-ups",
      "4",
      "10-20",
      "#35b9ff"
    ],
    [
      "Dumbbell Floor Press",
      "4",
      "10-12",
      "#49e38b"
    ],
    [
      "Dumbbell Chest Fly",
      "3",
      "12",
      "#a78bfa"
    ],
    [
      "Close-Grip Push-ups",
      "3",
      "AMRAP",
      "#ffca54"
    ],
    [
      "Overhead DB Triceps Extension",
      "3",
      "12",
      "#ff6f61"
    ],
    [
      "Chair Dips",
      "3",
      "10-15",
      "#35b9ff"
    ]
  ],
  "Tuesday": [
    [
      "One-Arm Dumbbell Row",
      "4",
      "10-12 each",
      "#35b9ff"
    ],
    [
      "Bent-Over Dumbbell Row",
      "4",
      "12",
      "#49e38b"
    ],
    [
      "Reverse Fly",
      "3",
      "15",
      "#a78bfa"
    ],
    [
      "Hammer Curl",
      "3",
      "12",
      "#ff6f61"
    ],
    [
      "Alternating Curl",
      "3",
      "12",
      "#35b9ff"
    ],
    [
      "Superman Hold",
      "3",
      "30 sec",
      "#49e38b"
    ]
  ],
  "Wednesday": [
    [
      "Goblet Squat",
      "4",
      "12",
      "#49e38b"
    ],
    [
      "Bulgarian Split Squat",
      "3",
      "10 each",
      "#35b9ff"
    ],
    [
      "Romanian Deadlift",
      "4",
      "12",
      "#49e38b"
    ],
    [
      "Walking Lunges",
      "3",
      "12 each",
      "#35b9ff"
    ],
    [
      "Standing Calf Raise",
      "4",
      "20",
      "#ffca54"
    ],
    [
      "Plank",
      "3",
      "45 sec",
      "#a78bfa"
    ],
    [
      "Dead Bug",
      "3",
      "15",
      "#49e38b"
    ],
    [
      "Russian Twist",
      "3",
      "20",
      "#ff6f61"
    ]
  ],
  "Thursday": [
    [
      "Dumbbell Shoulder Press",
      "4",
      "10",
      "#49e38b"
    ],
    [
      "Lateral Raise",
      "4",
      "12",
      "#35b9ff"
    ],
    [
      "Front Raise",
      "3",
      "12",
      "#a78bfa"
    ],
    [
      "Bent-Over Rear Delt Raise",
      "3",
      "15",
      "#ffca54"
    ],
    [
      "Concentration Curl",
      "3",
      "12",
      "#49e38b"
    ],
    [
      "Overhead Triceps Extension",
      "3",
      "12",
      "#ff6f61"
    ],
    [
      "Diamond Push-ups",
      "2",
      "AMRAP",
      "#35b9ff"
    ]
  ],
  "Friday": [
    [
      "Goblet Squat",
      "3",
      "12",
      "#35b9ff"
    ],
    [
      "Push-ups",
      "3",
      "AMRAP",
      "#49e38b"
    ],
    [
      "One-Arm Row",
      "3",
      "12",
      "#a78bfa"
    ],
    [
      "Dumbbell Floor Press",
      "3",
      "10",
      "#ffca54"
    ],
    [
      "Romanian Deadlift",
      "3",
      "12",
      "#ff6f61"
    ],
    [
      "Shoulder Press",
      "3",
      "10",
      "#35b9ff"
    ],
    [
      "Farmer Carry",
      "4",
      "30-60 sec",
      "#49e38b"
    ]
  ],
  "Saturday": [
    [
      "Rest / Walk / Stretch",
      "1",
      "20-30 min",
      "#49e38b"
    ]
  ],
  "Sunday": [
    [
      "Rest / Walk / Stretch",
      "1",
      "20-30 min",
      "#49e38b"
    ]
  ]
};

const plan = [
  {
    "day": "Monday",
    "title": "Chest + Triceps",
    "tags": [
      "Push-ups",
      "Floor Press",
      "Fly",
      "Dips"
    ],
    "color": "#35b9ff"
  },
  {
    "day": "Tuesday",
    "title": "Back + Biceps",
    "tags": [
      "Rows",
      "Reverse Fly",
      "Curls",
      "Core"
    ],
    "color": "#49e38b"
  },
  {
    "day": "Wednesday",
    "title": "Legs + Core",
    "tags": [
      "Squat",
      "Lunges",
      "Calves",
      "Core"
    ],
    "color": "#a78bfa"
  },
  {
    "day": "Thursday",
    "title": "Shoulders + Arms",
    "tags": [
      "Shoulders",
      "Biceps",
      "Triceps",
      "Push-ups"
    ],
    "color": "#ffca54"
  },
  {
    "day": "Friday",
    "title": "Full Body Strength",
    "tags": [
      "Squat",
      "Push",
      "Row",
      "Carry"
    ],
    "color": "#ff6f61"
  },
  {
    "day": "Saturday",
    "title": "Rest",
    "tags": ["Walk", "Stretch"],
    "color": "#35b9ff"
  },
  {
    "day": "Sunday",
    "title": "Rest",
    "tags": ["Walk", "Stretch"],
    "color": "#49e38b"
  }
];

let entries = JSON.parse(localStorage.getItem("fiveDayFitEntries") || "[]");
let customWorkoutPlan = JSON.parse(localStorage.getItem("fiveDayFitWorkoutPlan") || "null");
let deferredInstallPrompt = null;
const workoutPlanVersion = "2026-06-26-five-day-sheet-v1";
const dataVersion = "2026-06-26-five-day-sheet-v1";
const exerciseOnlyVersion = "2026-06-26-five-day-sheet-v1";
if (localStorage.getItem("fiveDayFitDataVersion") !== dataVersion) {
  localStorage.removeItem("fiveDayFitEntries");
  localStorage.removeItem("fiveDayFitLastSaved");
  localStorage.setItem("fiveDayFitDataVersion", dataVersion);
  entries = [];
}
if (localStorage.getItem("fiveDayFitWorkoutPlanVersion") !== workoutPlanVersion) {
  localStorage.removeItem("fiveDayFitWorkoutPlan");
  localStorage.setItem("fiveDayFitWorkoutPlanVersion", workoutPlanVersion);
  customWorkoutPlan = null;
}
if (localStorage.getItem("fiveDayFitExerciseOnlyVersion") !== exerciseOnlyVersion) {
  entries = entries.filter((entry) => entry.type === "Workout");
  localStorage.setItem("fiveDayFitEntries", JSON.stringify(entries));
  localStorage.setItem("fiveDayFitExerciseOnlyVersion", exerciseOnlyVersion);
}

function toDateValue(date) {
  const copy = new Date(date);
  copy.setMinutes(copy.getMinutes() - copy.getTimezoneOffset());
  return copy.toISOString().slice(0, 10);
}
function getSelectedDate() { return document.querySelector("#entryDate")?.value || toDateValue(new Date()); }
function weekdayName(value = getSelectedDate()) { return new Date(`${value}T12:00:00`).toLocaleDateString(undefined, { weekday: "long" }); }
function friendlyDate(value) { return new Date(`${value}T12:00:00`).toLocaleDateString(undefined, { weekday: "short", month: "short", day: "numeric" }); }
function weekdayLabel(value) {
  const today = toDateValue(new Date());
  const yesterday = toDateValue(new Date(Date.now() - 86400000));
  const tomorrow = toDateValue(new Date(Date.now() + 86400000));
  if (value === today) return "Today";
  if (value === yesterday) return "Yesterday";
  if (value === tomorrow) return "Tomorrow";
  return weekdayName(value);
}
function optionHtml(values, selected) { return values.map((value) => `<option ${String(value) === String(selected) ? "selected" : ""}>${value}</option>`).join(""); }
function datalistHtml(values) { return values.map((value) => `<option value="${value}"></option>`).join(""); }
function selectedEntries() { return entries.filter((entry) => entry.date === getSelectedDate() && entry.type === "Workout"); }
function getWorkoutPlan() { return customWorkoutPlan || weeklyWorkoutPlan; }
function saveWorkoutPlan(planData = getWorkoutPlan()) {
  customWorkoutPlan = planData;
  localStorage.setItem("fiveDayFitWorkoutPlan", JSON.stringify(customWorkoutPlan));
  renderAll();
}
function selectedPlan() {
  const day = weekdayName();
  return getWorkoutPlan()[day] || [];
}

function setEntryDate(value) {
  document.querySelector("#entryDate").value = value;
  document.querySelector("#entryWeekday").textContent = weekdayLabel(value);
  renderAll();
}

function saveEntryObject(entry) {
  entries.unshift(entry);
  entries = entries.slice(0, 200);
  localStorage.setItem("fiveDayFitEntries", JSON.stringify(entries));
  localStorage.setItem("fiveDayFitLastSaved", new Date().toISOString());
  renderAll();
}

function getExerciseStatus(name) {
  const item = selectedEntries().find((entry) => entry.type === "Workout" && entry.name === name);
  return item?.status || "Open";
}

function quickSaveExercise(name, sets, reps, status) {
  saveEntryObject({ type: "Workout", name, meta: `${sets} x ${reps}`, status, date: getSelectedDate() });
}

function updatePlanExercise(index, field, value) {
  const day = weekdayName();
  const nextPlan = structuredClone(getWorkoutPlan());
  if (!nextPlan[day]?.[index]) return;
  nextPlan[day][index][field === "sets" ? 1 : 2] = value;
  saveWorkoutPlan(nextPlan);
}

function removePlanExercise(index) {
  const day = weekdayName();
  const nextPlan = structuredClone(getWorkoutPlan());
  if (!nextPlan[day]) return;
  nextPlan[day].splice(index, 1);
  saveWorkoutPlan(nextPlan);
}

function addPlanExercise() {
  const name = document.querySelector("#addExerciseName").value.trim();
  if (!name) return;
  const day = weekdayName();
  const nextPlan = structuredClone(getWorkoutPlan());
  if (!nextPlan[day]) nextPlan[day] = [];
  nextPlan[day].push([name, document.querySelector("#addExerciseSets").value, document.querySelector("#addExerciseReps").value, "#35b9ff"]);
  if (!exerciseOptions.includes(name)) exerciseOptions.push(name);
  document.querySelector("#addExerciseName").value = "";
  saveWorkoutPlan(nextPlan);
}

function renderMoves() {
  const day = weekdayName();
  const moves = selectedPlan();
  const planItem = plan.find((item) => item.day === day);
  document.querySelector("#sessionTitle").textContent = planItem?.title || "Open Tracking";
  document.querySelector("#sessionDateLabel").textContent = friendlyDate(getSelectedDate());
  document.querySelector("#sessionCount").textContent = `${moves.length} moves`;
  document.querySelector("#workoutValue").textContent = day;
  document.querySelector("#todayMoves").innerHTML = moves.map(([name, sets, reps, color], index) => {
    const status = getExerciseStatus(name);
    return `
      <article class="movement ${status !== "Open" ? "movement-done" : ""}">
        <span class="move-icon" style="background:${color}">${index + 1}</span>
        <div class="move-copy">
          <strong>${name}</strong>
          <small>${sets} sets x ${reps} reps</small>
        </div>
        <div class="move-edit">
          <label><span>Sets</span><select data-plan-edit="${index}" data-field="sets">${optionHtml(setOptions, sets)}</select></label>
          <label><span>Reps</span><select data-plan-edit="${index}" data-field="reps">${optionHtml(repOptions, reps)}</select></label>
        </div>
        <div class="move-actions">
          <span class="badge">${status}</span>
          <button type="button" data-quick-log="${name}" data-sets="${sets}" data-reps="${reps}" data-status="Full">Full</button>
          <button type="button" data-quick-log="${name}" data-sets="${sets}" data-reps="${reps}" data-status="Partial">Partial</button>
          <button type="button" data-remove-exercise="${index}">Remove</button>
        </div>
      </article>`;
  }).join("");
  document.querySelector("#addExerciseSets").innerHTML = optionHtml(setOptions, 3);
  document.querySelector("#addExerciseReps").innerHTML = optionHtml(repOptions, "10-12");
  document.querySelectorAll("[data-quick-log]").forEach((button) => {
    button.addEventListener("click", () => quickSaveExercise(button.dataset.quickLog, button.dataset.sets, button.dataset.reps, button.dataset.status));
  });
  document.querySelectorAll("[data-plan-edit]").forEach((select) => {
    select.addEventListener("change", () => updatePlanExercise(Number(select.dataset.planEdit), select.dataset.field, select.value));
  });
  document.querySelectorAll("[data-remove-exercise]").forEach((button) => {
    button.addEventListener("click", () => removePlanExercise(Number(button.dataset.removeExercise)));
  });
}

function dateDaysAgo(days) {
  return toDateValue(new Date(Date.now() - days * 86400000));
}

function exercisesForDate(dateValue) {
  return entries.filter((entry) => entry.date === dateValue && entry.type === "Workout");
}

function plannedForDate(dateValue) {
  return getWorkoutPlan()[weekdayName(dateValue)] || [];
}

function exerciseStatsForDate(dateValue) {
  const logged = exercisesForDate(dateValue);
  const planned = plannedForDate(dateValue);
  const full = logged.filter((entry) => entry.status === "Full").length;
  return {
    logged: logged.length,
    planned: planned.length,
    full,
    completionPct: planned.length ? Math.round((logged.length / planned.length) * 100) : 0,
    fullPct: logged.length ? Math.round((full / logged.length) * 100) : 0,
  };
}

function exerciseStatsForWindow(days) {
  const totals = { logged: 0, planned: 0, full: 0 };
  for (let i = 0; i < days; i += 1) {
    const daily = exerciseStatsForDate(dateDaysAgo(i));
    totals.logged += daily.logged;
    totals.planned += daily.planned;
    totals.full += daily.full;
  }
  return {
    avgLogged: (totals.logged / days).toFixed(1),
    completionPct: totals.planned ? Math.round((totals.logged / totals.planned) * 100) : 0,
    fullPct: totals.logged ? Math.round((totals.full / totals.logged) * 100) : 0,
    logged: totals.logged,
    planned: totals.planned,
  };
}

function renderExerciseDashboard() {
  const today = exerciseStatsForDate(getSelectedDate());
  const seven = exerciseStatsForWindow(7);
  const thirty = exerciseStatsForWindow(30);
  const rows = [
    { name: "Today Logged", value: `${today.logged} / ${today.planned}`, pct: today.completionPct, color: "#35b9ff" },
    { name: "Today Full", value: `${today.full} full`, pct: today.fullPct, color: "#49e38b" },
    { name: "7 Day Full", value: `${seven.fullPct}%`, pct: seven.fullPct, color: "#ffca54" },
    { name: "30 Day Full", value: `${thirty.fullPct}%`, pct: thirty.fullPct, color: "#ff6f61" },
  ];
  document.querySelector("#heroMetrics").innerHTML = rows.map((row) => {
    return `<div class="ring" style="--pct:${row.pct};--ring:${row.color}"><span>${row.pct}%</span><small>${row.name}</small></div>`;
  }).join("");
  const html = rows.map((row) => `<div class="macro"><div><strong>${row.name}</strong><small>${row.value} (${row.pct}%)</small></div><span class="bar"><i style="--value:${row.pct}%;--color:${row.color}"></i></span></div>`).join("");
  document.querySelector("#progressRows").innerHTML = html;
  document.querySelector("#avg7Exercises").textContent = seven.avgLogged;
  document.querySelector("#avg7Full").textContent = `${seven.fullPct}%`;
  document.querySelector("#avg30Exercises").textContent = thirty.avgLogged;
  document.querySelector("#avg30Full").textContent = `${thirty.fullPct}%`;
}

function renderPlan() {
  document.querySelector("#planList").innerHTML = plan.map((item) => `<article class="plan-card"><header><div><p class="eyebrow" style="color:${item.color}">${item.day}</p><h2>${item.title}</h2></div><span class="badge">planned</span></header><div class="chips">${item.tags.map((tag) => `<span class="chip">${tag}</span>`).join("")}</div></article>`).join("");
}
function renderTimeline() {
  const list = selectedEntries();
  document.querySelector("#entryCount").textContent = `${list.length} ${list.length === 1 ? "entry" : "entries"}`;
  document.querySelector("#todayLogged").textContent = `${list.length} exercises`;
  if (!list.length) {
    document.querySelector("#timeline").innerHTML = `<div class="empty-log">No entries yet. Use the session window to start tracking.</div>`;
    return;
  }
  document.querySelector("#timeline").innerHTML = list.slice(0, 20).map((entry) => `<article class="timeline-item"><div><small>${friendlyDate(entry.date)} · ${entry.type}</small><strong>${entry.name}</strong><small>${entry.meta}</small></div><span class="badge">${entry.status}</span></article>`).join("");
}
function renderTimeline() {
  const list = selectedEntries();
  document.querySelector("#entryCount").textContent = `${list.length} ${list.length === 1 ? "entry" : "entries"}`;
  document.querySelector("#todayLogged").textContent = `${list.length} exercises`;
  if (!list.length) {
    document.querySelector("#timeline").innerHTML = `<div class="empty-log">No entries yet. Use the session window to start tracking.</div>`;
    return;
  }
  document.querySelector("#timeline").innerHTML = list.slice(0, 20).map((entry) => `<article class="timeline-item"><div><small>${friendlyDate(entry.date)} - Exercise</small><strong>${entry.name}</strong><small>${entry.meta}</small></div><span class="badge">${entry.status}</span></article>`).join("");
}

function renderMeasurements() {
  const today = exerciseStatsForDate(getSelectedDate());
  const seven = exerciseStatsForWindow(7);
  const thirty = exerciseStatsForWindow(30);
  document.querySelector("#weightValue").textContent = "Exercise";
  document.querySelector("#measureGrid").innerHTML = [
    ["Today Logged", `${today.logged} / ${today.planned}`, "moves"],
    ["Today Full", today.fullPct, "%"],
    ["7 Day Avg", seven.avgLogged, "per day"],
    ["30 Day Avg", thirty.avgLogged, "per day"],
  ].map(([label, value, unit]) => `<div><small>${label}</small><strong>${value}</strong><span>${unit}</span></div>`).join("");
}
function renderAll() {
  renderMoves();
  renderExerciseDashboard();
  renderTimeline();
  renderMeasurements();
  document.querySelector("#storageStatus").textContent = `${entries.length} local ${entries.length === 1 ? "entry" : "entries"} saved on this device`;
}

function setExerciseOptions() {
  document.querySelector("#entryOptions").innerHTML = datalistHtml(exerciseOptions);
}

function activateTab(screen) {
  document.querySelectorAll(".screen").forEach((el) => el.classList.toggle("screen-active", el.dataset.screen === screen));
  document.querySelectorAll("[data-tab]").forEach((el) => el.classList.toggle("tab-active", el.dataset.tab === screen));
  if (location.hash.slice(1) !== screen) history.replaceState(null, "", `#${screen}`);
  window.scrollTo({ top: 0, behavior: "smooth" });
}
function exportLocalData() {
  const blob = new Blob([JSON.stringify({ app: "5 Day Fit Tracker", exportedAt: new Date().toISOString(), entries }, null, 2)], { type: "application/json" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = `five-day-fit-local-data-${toDateValue(new Date())}.json`;
  link.click();
  URL.revokeObjectURL(link.href);
}
function clearLocalData() {
  if (!window.confirm("Clear exercise entries stored on this device?")) return;
  entries = [];
  localStorage.removeItem("fiveDayFitEntries");
  localStorage.removeItem("fiveDayFitLastSaved");
  renderAll();
}
async function installApp() {
  if (!deferredInstallPrompt) {
    document.querySelector("#installButton").textContent = "Use Share > Add";
    setTimeout(() => document.querySelector("#installButton").textContent = "Install", 2400);
    return;
  }
  deferredInstallPrompt.prompt();
  await deferredInstallPrompt.userChoice;
  deferredInstallPrompt = null;
}
function registerOfflineApp() {
  if ("serviceWorker" in navigator) navigator.serviceWorker.register("./service-worker.js").catch(() => {});
}
function init() {
  setEntryDate(toDateValue(new Date()));
  setExerciseOptions();
  document.querySelectorAll("[data-tab]").forEach((button) => button.addEventListener("click", () => activateTab(button.dataset.tab)));
  document.querySelectorAll("[data-tab-jump]").forEach((button) => button.addEventListener("click", () => activateTab(button.dataset.tabJump)));
  document.querySelector("#entryDate").addEventListener("change", (event) => setEntryDate(event.target.value));
  document.querySelectorAll("[data-date-shift]").forEach((button) => button.addEventListener("click", () => setEntryDate(toDateValue(new Date(Date.now() + Number(button.dataset.dateShift) * 86400000)))));
  document.querySelector("#exportButton").addEventListener("click", exportLocalData);
  document.querySelector("#clearButton").addEventListener("click", clearLocalData);
  document.querySelector("#addExerciseButton").addEventListener("click", addPlanExercise);
  document.querySelector("#installButton").addEventListener("click", installApp);
  window.addEventListener("beforeinstallprompt", (event) => { event.preventDefault(); deferredInstallPrompt = event; });
  renderPlan();
  renderAll();
  registerOfflineApp();
  const launchScreen = location.hash.replace("#", "");
  if (["today", "log", "progress", "plan"].includes(launchScreen)) activateTab(launchScreen);
}
init();
