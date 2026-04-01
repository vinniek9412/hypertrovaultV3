let calories = 0;
let protein = 0;
let workouts = 0;

/* FOOD */
function logFood() {
  calories += Number(foodCalories.value || 0);
  protein += Number(foodProtein.value || 0);

  document.getElementById("calories").textContent = calories;
  document.getElementById("protein").textContent = protein;

  updateScore();
}

/* WORKOUT */
function logWorkout() {
  workouts++;

  const li = document.createElement("li");
  li.textContent =
    `${muscle.value} — ${sets.value}x${reps.value} @ ${weight.value} lbs`;

  workoutList.appendChild(li);
  updateScore();
}

/* SCORE */
function updateScore() {
  let score = Math.min(100, workouts * 10 + protein / 10);
  document.getElementById("score").textContent = Math.floor(score) + "%";
}

/* COACH */
function analyze() {
  let advice = "Hypertrophy advice: ";

  if (protein < 120) advice += "increase protein. ";
  if (workouts < 3) advice += "train more frequently. ";
  if (workouts >= 5) advice += "prioritize recovery. ";

  coachResult.textContent = advice;
}

/* QUOTES */
const quotes = [
  "No pain, no gain.",
  "You either suffer now or suffer later.",
  "Discipline beats motivation.",
  "Every rep is a step closer.",
  "Weakness leaves the body one set at a time.",
  "Train like you hate being average."
];

function refreshQuote() {
  const q = quotes[Math.floor(Math.random() * quotes.length)];
  document.getElementById("dailyQuote").textContent = q;
}

refreshQuote();