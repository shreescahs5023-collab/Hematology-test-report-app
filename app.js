const tabs = document.querySelectorAll(".tab");
const panels = document.querySelectorAll(".panel");

tabs.forEach(tab => tab.addEventListener("click", () => {
  tabs.forEach(item => item.classList.remove("active"));
  panels.forEach(panel => panel.classList.remove("active"));
  tab.classList.add("active");
  document.getElementById(tab.dataset.tab).classList.add("active");
}));

document.getElementById("cbcSearch").addEventListener("input", event => {
  const term = event.target.value.toLowerCase();
  document.querySelectorAll("#cbcRows tr").forEach(row => {
    row.hidden = !row.textContent.toLowerCase().includes(term);
  });
});

const questions = [
  { q:"Which blood component is mainly responsible for oxygen transport?", a:["Platelets","Red blood cells","Neutrophils","Plasma proteins"], correct:1, why:"Red blood cells contain haemoglobin, which carries oxygen." },
  { q:"Which parameter describes average red cell volume?", a:["MCV","MCHC","ESR","RDW"], correct:0, why:"MCV means mean corpuscular volume." },
  { q:"Which cell fragment plays a major role in primary haemostasis?", a:["Lymphocyte","Eosinophil","Platelet","Monocyte"], correct:2, why:"Platelets help form the initial haemostatic plug." },
  { q:"What is the usual adult total WBC reference interval shown in this app?", a:["1–2 ×10³/µL","4–11 ×10³/µL","15–20 ×10³/µL","50–70 ×10³/µL"], correct:1, why:"The illustrative adult interval used here is 4.0–11.0 ×10³/µL." },
  { q:"Which leukocyte is commonly the most numerous in normal adult peripheral blood?", a:["Neutrophil","Basophil","Eosinophil","Monocyte"], correct:0, why:"Neutrophils are usually the most abundant circulating leukocyte." }
];
let current = 0, points = 0, answered = false;
const questionEl = document.getElementById("question");
const answersEl = document.getElementById("answers");
const feedbackEl = document.getElementById("feedback");
const nextBtn = document.getElementById("nextQuestion");
const scoreEl = document.getElementById("score");

function showQuestion() {
  answered = false;
  const item = questions[current];
  questionEl.textContent = `${current + 1}. ${item.q}`;
  answersEl.innerHTML = "";
  feedbackEl.textContent = "";
  nextBtn.disabled = true;
  item.a.forEach((choice, index) => {
    const button = document.createElement("button");
    button.className = "answer";
    button.textContent = choice;
    button.addEventListener("click", () => chooseAnswer(index));
    answersEl.appendChild(button);
  });
  scoreEl.textContent = `Score: ${points} / ${questions.length}`;
}
function chooseAnswer(index) {
  if (answered) return;
  answered = true;
  const item = questions[current];
  if (index === item.correct) {
    points++;
    feedbackEl.textContent = `Correct! ${item.why}`;
  } else {
    feedbackEl.textContent = `Not quite. ${item.why}`;
  }
  [...answersEl.children].forEach((button, i) => {
    button.disabled = true;
    if (i === item.correct) button.style.borderColor = "#27834b";
  });
  nextBtn.disabled = false;
  scoreEl.textContent = `Score: ${points} / ${questions.length}`;
}
nextBtn.addEventListener("click", () => {
  current++;
  if (current >= questions.length) {
    questionEl.textContent = `Quiz complete! Your score: ${points} / ${questions.length}`;
    answersEl.innerHTML = "";
    feedbackEl.textContent = "Review the reference section and try again to practise.";
    nextBtn.textContent = "Restart quiz";
    nextBtn.disabled = false;
    nextBtn.onclick = () => {
      current = 0; points = 0; nextBtn.textContent = "Next question";
      nextBtn.onclick = null; showQuestion();
    };
    return;
  }
  showQuestion();
});
showQuestion();
