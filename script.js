// Stores the randomly generated number
let randomNumber;
let attempts = 0;
let lives = 5;
let gameOver = false;
let gameStarted = false;
let maxNumber = 100;

let timeLeft = 120;
let timerInterval;

// Difficulty
// Sets the game difficulty
function setDifficulty() {
    const difficulty = document.getElementById("difficulty").value;

    // Changes max number depending on difficulty
    if (difficulty === "easy") maxNumber = 50;
    else if (difficulty === "medium") maxNumber = 100;
    else maxNumber = 200;

    // Generates a random number
    // Math.random() generates a decimal between 0 and 1
    // Math.floor() removes decimals
    randomNumber = Math.floor(Math.random() * maxNumber) + 1;

    document.getElementById("message").innerText =
        "Guess a number between 1 and " + maxNumber;
}

// Hearts
// Displays player lives using hearts
function renderHearts() {
    const container = document.getElementById("hearts");
    container.innerHTML = "";

    // Creates 5 heart icons
    for (let i = 0; i < 5; i++) {
        const heart = document.createElement("span");
        heart.innerHTML = "❤️";
        heart.classList.add("heart");

         // Adds "lost" class if player lost a life
        if (i >= lives) heart.classList.add("lost");

        container.appendChild(heart);
    }
}

// Timer
function startTimer() {
    // Stops old timer if one exists
    clearInterval(timerInterval);
    timeLeft = 120;
    updateTimer();

    // Runs every second
    timerInterval = setInterval(() => { //syntax (arrow function) takes no parameters & returns something
        timeLeft--;
        updateTimer();

        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            endGame("⏱ Time's up!");
        }
    }, 1000);
}

function updateTimer() {
    // Calculates minutes
    let m = Math.floor(timeLeft / 60);
    let s = timeLeft % 60;
    s = s < 10 ? "0" + s : s;

    document.getElementById("timer").innerText =
        "Time: " + m + ":" + s;
}

// Start Game
document.getElementById("startGame").addEventListener("click", () => {

    gameStarted = true;
    gameOver = false;
    attempts = 0;
    lives = 5;

    // Enables input and submit button
    document.getElementById("guessInput").disabled = false;
    document.getElementById("submitGuess").disabled = false;

    document.getElementById("attempts").innerText = "Attempts: 0";
    document.getElementById("clue").style.display = "none";

    // Starts game systems
    setDifficulty();
    renderHearts();
    startTimer();
});

// Guess
document.getElementById("submitGuess").addEventListener("click", () => {

    // Stops function if game hasn't started
    // or if game already ended
    if (!gameStarted || gameOver) return;

    const input = document.getElementById("guessInput");
    const guess = parseInt(input.value);

    if (isNaN(guess)) return;

    attempts++;
    lives--;

    renderHearts();

    document.getElementById("attempts").innerText =
        "Attempts: " + attempts;

    if (guess === randomNumber) {
        // Displays winning message
        document.getElementById("message").innerText = "🎉You win!";

        confetti({ particleCount: 150, spread: 70 });

        clearInterval(timerInterval);
        gameOver = true;

    } else if (guess < randomNumber) {
        document.getElementById("message").innerText = "Too low!";
    } else {
        document.getElementById("message").innerText = "Too high!";
    }

    if (lives === 0 && guess !== randomNumber) {
        endGame("💀Game Over!");
    }

    input.value = "";
});

// End Game
function endGame(text) {
    // Gets container and message elements
    const container = document.querySelector(".container");
    const message = document.getElementById("message");

    message.innerText = text;
    document.getElementById("clue").style.display = "block";

    // Restarts shake animation
    container.classList.remove("game-over");
    // Forces browser reflow so animation can replay
    void container.offsetWidth;
    container.classList.add("game-over");

    message.classList.add("game-over-text");

    clearInterval(timerInterval);
    gameOver = true;
}

// Restart
document.getElementById("restartGame").addEventListener("click", () => {

     // Resets values
    attempts = 0;
    lives = 5;
    gameOver = false;
    gameStarted = false;

    document.getElementById("attempts").innerText = "Attempts: 0";
    // Hides clue
    document.getElementById("clue").style.display = "none";

    document.getElementById("guessInput").disabled = true;
    document.getElementById("submitGuess").disabled = true;

    document.querySelector(".container").classList.remove("game-over");
    document.getElementById("message").classList.remove("game-over-text");

    // Updates UI
    renderHearts();
    updateTimer();
});

// Init
renderHearts();
updateTimer();

//https://www.w3schools.com/js/js_intro.asp
//https://www.w3schools.com/js/js_variables.asp
//https://www.w3schools.com/js/js_functions.asp
//https://www.w3schools.com/js/js_if_else.asp
//https://www.w3schools.com/js/js_loop_for.asp
//https://www.w3schools.com/js/js_random.asp
//https://www.w3schools.com/js/js_htmldom.asp
//https://www.w3schools.com/js/js_events.asp
//https://www.w3schools.com/js/js_timing.asp
//https://www.w3schools.com/jsref/jsref_parseint.asp
//https://www.w3schools.com/js/js_arrow_function.asp
//https://www.w3schools.com/js/js_comparisons.asp
//https://www.kirilv.com/canvas-confetti/?utm