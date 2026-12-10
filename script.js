const questions = [
  "A variable can store a value, like a name or a score.",
  "A boolean can have three values: true, false and maybe.",
  "HTML can add a heading to a web page.",
  "CSS can change the color of a button.",
  "A loop only runs its code once, even if you ask it to repeat.",
  "In JavaScript, the first item in an array is at index 1.",
  "A function can be called more than once.",
  "A bug is a comment that explains what the code does."
];
const answers = [true, false, true, true, false, false, true, false];

let playerName = "";
let currentIndex = 0;
let correctCount = 0;
let score = 0;
let streak = 0;
let bestScore = 0;
let answered = false;
let results = [];

const titleText = document.getElementById("title");
const startScreen = document.getElementById("start-screen");
const nameInput = document.getElementById("name-input");
const startButton = document.getElementById("start-button");
const startMessage = document.getElementById("start-message");
const quizScreen = document.getElementById("quiz-screen");
const progress = document.getElementById("progress");
const questionText = document.getElementById("question");
const trueButton = document.getElementById("true-button");
const falseButton = document.getElementById("false-button");
const feedbackText = document.getElementById("feedback");
const streakText = document.getElementById("streak");
const scoreText = document.getElementById("score");
const nextButton = document.getElementById("next-button");
const resultScreen = document.getElementById("result-screen");
const resultText = document.getElementById("result");
const bestScoreText = document.getElementById("best-score");
const answersList = document.getElementById("answers-list");
const againButton = document.getElementById("again-button");

function showQuestion() {
  answered = false;
  progress.textContent = "Question " + (currentIndex + 1) + " of " + questions.length;
  questionText.textContent = questions[currentIndex];
  feedbackText.textContent = "";
  feedbackText.classList.remove("correct", "wrong");
  nextButton.disabled = true;
}

startButton.addEventListener("click", function () {
  playerName = nameInput.value.trim();
  if (playerName === "") {
    startMessage.textContent = "Please enter your name.";
    return;
  }
  titleText.textContent = "Good luck, " + playerName + "!";
  startScreen.classList.add("hidden");
  quizScreen.classList.remove("hidden");
  showQuestion();
});

function isCorrect(userAnswer, correctAnswer) {
  return userAnswer === correctAnswer;
}

function checkAnswer(userAnswer) {
  // A second click should never give extra points.
  if (answered) {
    return;
  }
  answered = true;
  nextButton.disabled = false;
  results[currentIndex] = isCorrect(userAnswer, answers[currentIndex]);
  if (results[currentIndex]) {
    correctCount += 1;
    streak += 1;
    let points = 10;
    if (streak >= 3) {
      points += 5;
    }
    score += points;
    feedbackText.textContent = "Correct! +" + points;
    feedbackText.classList.add("correct");
  } else {
    streak = 0;
    feedbackText.textContent = "Wrong.";
    feedbackText.classList.add("wrong");
  }
  scoreText.textContent = "Score: " + score;
  streakText.textContent = "Streak: " + streak;
}

trueButton.addEventListener("click", function () {
  checkAnswer(true);
});
falseButton.addEventListener("click", function () {
  checkAnswer(false);
});
nextButton.addEventListener("click", function () {
  if (answered) {
    currentIndex += 1;
    if (currentIndex < questions.length) {
      showQuestion();
    } else {
      showResult();
    }
  }
});

function showResult() {
  quizScreen.classList.add("hidden");
  resultScreen.classList.remove("hidden");
  titleText.textContent = "Quiz result";
  const percent = correctCount / questions.length * 100;
  let message;
  if (percent >= 80) {
    message = "Great job!";
  } else if (percent >= 50) {
    message = "Not bad.";
  } else {
    message = "Keep practising.";
  }
  resultText.textContent = playerName + ", you got " + correctCount + " of " +
    questions.length + " right (" + percent.toFixed(0) + "%) and " + score + " points. " + message;
  if (score > bestScore) {
    bestScore = score;
  }
  bestScoreText.textContent = "Best score: " + bestScore;

  answersList.textContent = "";
  for (let i = 0; i < questions.length; i++) {
    const item = document.createElement("li");
    const mark = results[i] ? "✓ " : "✗ ";
    const answer = answers[i] ? "True" : "False";
    item.textContent = mark + questions[i] + " Answer: " + answer;
    answersList.appendChild(item);
  }
}

function resetGame() {
  // Keep the name and best score so the same player can try again.
  currentIndex = 0;
  correctCount = 0;
  score = 0;
  streak = 0;
  results = [];
  scoreText.textContent = "Score: 0";
  streakText.textContent = "Streak: 0";
  titleText.textContent = "Good luck, " + playerName + "!";
  resultScreen.classList.add("hidden");
  quizScreen.classList.remove("hidden");
  showQuestion();
}

againButton.addEventListener("click", resetGame);
