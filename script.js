let num = Math.floor(Math.random() * 100) + 1;
const textArea = document.querySelector("textarea");
const submitButton = document.querySelector(".submitButton");
const resetButton = document.querySelector(".resetButton");
let guessCount = 10;
let correct = 0;
const correctDisplay = document.querySelector(".correct");
const counterDisplay = document.querySelector(".guess");

function checkGuess() {
  const guess = Number(textArea.value.trim());

  if (isNaN(guess) || guess < 1 || guess > 100) {
    alert("Please enter a valid number.");
  } else if (guess == num) {
    alert("You guessed the number!");
    correct++;
    correctDisplay.textContent = `${correct}`;
  } else if (guess > num) {
    alert("Too high! Try again.");
  } else {
    alert("Too low! Try again.");
  }
  guessCount--;
  counterDisplay.textContent = `${guessCount}`;
  counter(guess);
  textArea.value = "";
}

function resetGame() {
  textArea.value = "";
  guessCount = 10;
  counterDisplay.textContent = `${guessCount}`;
  num = Math.floor(Math.random() * 100) + 1;
  console.log("Game reset");
}

function resetAll() {
  textArea.value = "";
  correct = 0;
  guessCount = 10;
  correctDisplay.textContent = `${correct}`;
  counterDisplay.textContent = `${guessCount}`;
  console.log("Game reset");
}
function guessCounter() {}

function counter(guess) {
  if (guessCount === 0) {
    alert("Game over! You've used all your guesses.");
  } else if (guessCount === 1) {
    alert("This is your last guess!");
  } else if (guess === num) {
    resetGame();
  } else {
    alert(`You have ${guessCount} guesses left.`);
  }
}

textArea.addEventListener("keydown", function (e) {
  if (e.key === "Enter") {
    checkGuess();
  }
});

submitButton.addEventListener("click", checkGuess);

resetButton.addEventListener("click", resetAll);
