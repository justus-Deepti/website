const questions = [
  {
    q: "Perfect weekend ka plan? ❤️",
    options: ["Movie + Food 🍿", "Long Drive 🚗", "Saath me time 💕"]
  },
  {
    q: "Sabse zyada gussa kaun karta hai? 😄",
    options: ["Aap 😜", "Aap 😅", "Aap 😁"]
  },
  {
    q: "Sabse zyada pyaar kaun karta hai? 😏",
    options: ["Aap 💖", "Main 💖", "Dono equal ❤️"]
  }
];

let index = 0;

// Sections
const welcome = document.getElementById("welcome");
const questionsBox = document.getElementById("questions");
const surprise = document.getElementById("surprise");
const loveNotes = document.getElementById("loveNotes");
const memories = document.getElementById("memories");
const miniGame = document.getElementById("miniGame");
const finalBox = document.getElementById("final");

// Question elements
const questionText = document.getElementById("questionText");
const optionBtns = document.querySelectorAll(".options button");

// Start questions
function startQuestions() {
  welcome.classList.remove("active");
  questionsBox.classList.add("active");
  loadQuestion();
}

// Load question
function loadQuestion() {
  questionText.innerText = questions[index].q;
  optionBtns.forEach((btn, i) => {
    btn.innerText = questions[index].options[i];
  });
}

// Next question
function nextQuestion() {
  index++;
  if (index < questions.length) {
    loadQuestion();
  } else {
    questionsBox.classList.remove("active");
    surprise.classList.add("active");
  }
}

// Surprise click
function showSurprise() {
  document.getElementById("surpriseMsg").style.display = "block";
  document.getElementById("surpriseNext").style.display = "block";
}

// Love notes
function showLoveNotes() {
  surprise.classList.remove("active");
  loveNotes.classList.add("active");
}

// Memories
function showMemories() {
  loveNotes.classList.remove("active");
  memories.classList.add("active");
}

// Mini game
function showMiniGame() {
  memories.classList.remove("active");
  miniGame.classList.add("active");
}

// End game
function endGame() {
  document.getElementById("kadduMsg").style.display = "block";

  setTimeout(() => {
    miniGame.classList.remove("active");
    finalBox.classList.add("active");
  }, 1500);
}
