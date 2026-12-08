const startButton = document.getElementById("start-quiz");
const welcomeScreen = document.getElementById("welcome-screen");
const progressBar = document.getElementById("progress");
const progressPercentage = document.querySelector(
  ".progress-label span:last-child",
);
const resultScreen = document.getElementById("results-screen");
const playAgain = document.getElementById("play-again");
const questionScreen = document.getElementById("question-screen");
const questionNumber = document.querySelector(".question-count");
const nextButton = document.getElementById("next-btn");
const scoreCard = document.querySelector(".score-card");
const finalScore = document.querySelector(".final-score");
const totalQuestions = document.querySelector(".total-questions");
let currentQuestionIndex = 0;
let answered = false;
let score = 0;
const answers = document.querySelector(".options");
const newQuestion = document.querySelector(".questions");
const option1 = document.getElementById("option-1");
const option2 = document.getElementById("option-2");
const option3 = document.getElementById("option-3");
const option4 = document.getElementById("option-4");
const options = [option1, option2, option3, option4];

const questions = [
  {
    question: "Which animal has three hearts?",
    options: ["1. Dolphin", "2. Octopus", "3. Penguin", "4. Seahorse"],
    correctAnswer: 1,
  },
  {
    question: "Which fruit has its seeds on the outside?",
    options: ["1. Kiwi", "2. Peach", "3. Strawberry", "4. Mango"],
    correctAnswer: 2,
  },
  {
    question: "What is the name of Harry Potter's owl?",
    options: ["1. Hedwig", "2. Buckbeak", "3. Crookshanks", "4. Scabbers"],
    correctAnswer: 0,
  },
  {
    question: "Which planet is famous for its rings?",
    options: ["1. Mars", "2. Venus", "3. Mercury", "4. Saturn"],
    correctAnswer: 3,
  },
  {
    question: "What color do you get by mixing blue and yellow paint?",
    options: ["1. Purple", "2. Green", "3. Orange", "4. Pink"],
    correctAnswer: 1,
  },
];

function displayQuestion() {
  let totalquestionCount = questions.length;
  let percentage = ((currentQuestionIndex + 1) / totalquestionCount) * 100;
  questionNumber.textContent = `Question ${currentQuestionIndex + 1}/${totalquestionCount}`;
  newQuestion.textContent = questions[currentQuestionIndex].question;
  for (let i = 0; i < questions[currentQuestionIndex].options.length; i++) {
    options[i].textContent = questions[currentQuestionIndex].options[i];
  }
  progressBar.value = currentQuestionIndex + 1;
  progressBar.max = totalquestionCount;
  progressPercentage.textContent = `${percentage}%`;

  if (currentQuestionIndex === totalquestionCount - 1) {
    nextButton.textContent = "Submit Quiz";
  } else {
    nextButton.textContent = "Next Question";
  }
}

function checkAnswer(selectedIndex) {
  if (answered === true) {
    return;
  }

  if (selectedIndex === questions[currentQuestionIndex].correctAnswer) {
    options[selectedIndex].classList.add("correct");
    score++;
  } else {
    options[selectedIndex].classList.add("incorrect");
    options[questions[currentQuestionIndex].correctAnswer].classList.add(
      "correct",
    );
  }
  answered = true;
}

for (let i = 0; i < options.length; i++) {
  options[i].addEventListener("click", () => {
    checkAnswer(i);
  });
}

function nextQuestion() {
  if (answered === false) {
    return;
  }

  if (currentQuestionIndex === questions.length - 1) {
    showResults();
    return;
  }

  questionScreen.classList.add("hidden");

  setTimeout(() => {
    currentQuestionIndex++;
    answered = false;
    options.forEach((option) => {
      option.classList.remove("correct");
      option.classList.remove("incorrect");
    });
    displayQuestion();

    questionScreen.classList.remove("hidden");
  }, 500);
}

startButton.addEventListener("click", () => {
  welcomeScreen.classList.add("hidden");

  displayQuestion();

  setTimeout(() => {
    questionScreen.classList.remove("hidden");
  }, 500);
});

nextButton.addEventListener("click", () => {
  nextQuestion();
});

function showResults() {
  questionScreen.classList.add("hidden");
  setTimeout(() => {
    scoreCard.textContent = `${score} / ${questions.length}`;
    finalScore.textContent = `${score}`;
    totalQuestions.textContent = `${questions.length}`;
    resultScreen.classList.remove("hidden");
  }, 500);
}

function reset() {
  resultScreen.classList.add("hidden");
  setTimeout(() => {
    currentQuestionIndex = 0;
    score = 0;
    answered = false;
    options.forEach((option) => {
      option.classList.remove("correct");
      option.classList.remove("incorrect");
    });
    welcomeScreen.classList.remove("hidden");
  }, 500);
}

playAgain.addEventListener("click", () => {
  reset();
});
