const quizData = [
  {
    question: "What does HTML stand for?",
    a: "Hyper Trainer Marking Language",
    b: "Hyper Text Markup Language",
    c: "Hyper Text Marketing Language",
    d: "Hyper Text Markup Leveler",
    correct: "b",
  },
  {
    question: "What year was JavaScript created?",
    a: "1995",
    b: "1998",
    c: "2000",
    d: "1992",
    correct: "a",
  },
  {
    question: "Which language is used for styling?",
    a: "HTML",
    b: "JQuery",
    c: "CSS",
    d: "XML",
    correct: "c",
  }
];

const questionEl = document.getElementById("question");
const a_text = document.getElementById("a_text");
const b_text = document.getElementById("b_text");
const c_text = document.getElementById("c_text");
const d_text = document.getElementById("d_text");
const submitBtn = document.getElementById("submit");
const answerEls = document.querySelectorAll("input[name='answer']");

let currentQuiz = 0;
let score = 0;

loadQuiz();

function loadQuiz() {
  deselectAnswers();
  const current = quizData[currentQuiz];
  questionEl.textContent = current.question;
  a_text.textContent = current.a;
  b_text.textContent = current.b;
  c_text.textContent = current.c;
  d_text.textContent = current.d;
}

function getSelected() {
  let answer;
  answerEls.forEach(el => {
    if (el.checked) answer = el.id;
  });
  return answer;
}

function deselectAnswers() {
  answerEls.forEach(el => el.checked = false);
}

submitBtn.addEventListener("click", () => {
  const answer = getSelected();
  if (answer) {
    if (answer === quizData[currentQuiz].correct) {
      score++;
    }
    currentQuiz++;
    if (currentQuiz < quizData.length) {
      loadQuiz();
    } else {
document.querySelector(".quiz-container").innerHTML = `
    <h2>You answered ${score}/${quizData.length} correctly</h2>
    <button onclick="location.reload()">Restart</button>
`;
    }
  }
});
