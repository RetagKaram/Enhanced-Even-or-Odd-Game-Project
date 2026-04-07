let currentStreak = 0;
let highestStreak = 0;
let currentNumber = 0;
let timeLeft = 10;
let attemptsLeft = 5;
let timerInterval;

function generateRandomNumber() {
    return Math.floor(Math.random() * 100) + 1
}
function updateNumber() {
    currentNumber = generateRandomNumber();
    document.getElementById("numberDisplay").textContent = "Number: " + currentNumber;
}
function guessEven() {
    if (currentNumber % 2 === 0) {
        correctGuess();
    } else {
        wrongGuess();
    }
}
function guessOdd() {
    if (currentNumber % 2 !== 0) {
        correctGuess();
    } else {
        wrongGuess();
    }
}
function correctGuess() {
    currentStreak++;
    if (currentStreak > highestStreak) {
        highestStreak = currentStreak;
    }
    document.getElementById("result").textContent = "Correct!";
    updateNumber();
    updateStreaks();
    resetTimer()
}
function wrongGuess() {
    currentStreak = 0;
    attemptsLeft--;
    document.getElementById("result").textContent  ="Wrong!";
    if (attemptsLeft === 0) {
        endGame();
    }
    updateNumber();
    updateStreaks();
    updateAttempts();
    resetTimer();

}
function updateStreaks() {
    document.getElementById("currentStreak").textContent = currentStreak;
    document.getElementById("highestStreak").textContent = highestStreak;
}
function updateAttempts() {
    document.getElementById("attemptsLeft").textContent = attemptsLeft
}
function startTimer() {
  timeLeft = 10;
  document.getElementById("timer").textContent = timeLeft;
  timerInterval = setInterval(() => {
    timeLeft--;
    document.getElementById("timer").textContent = timeLeft;
    if (timeLeft <= 0) {
      wrongGuess();
    }
  }, 1000);
}

function resetTimer() {
  clearInterval(timerInterval);
  startTimer();
}
function endGame() {
    clearInterval(timerInterval);
    document.getElementById("gameOverMessage").style.display = "block";
    document.getElementById("resetBtn").style.display = "block";
    document.getElementById("evenBtn").disabled = true;
    document.getElementById("oddBtn").disabled = true;

    
    const newScreen = document.getElementById("newScreen");
    const screenTitle = document.getElementById("screenTitle");
    const screenQuote = document.getElementById("screenQuote");

    newScreen.style.display = "flex";

    if (currentStreak >= 5) {
        screenTitle.textContent = "Winner!";
        screenTitle.style.color = "green";
        screenQuote.textContent = "You mastered the numbers!";
    } else {
        screenTitle.textContent = "Game Over";
        screenTitle.style.color = "red";
        screenQuote.textContent = "Oh so you lost? Better luck next time!";
    }
   
}

updateNumber();
startTimer();
