const rocks = document.querySelector("#rock");
const papers = document.querySelector("#paper");
const scissors = document.querySelector("#scissor");

const playerScoreDisplay = document.querySelector("#player-score");
const computerScoreDisplay = document.querySelector("#computer-score");

const display = document.querySelector(".display");


// 2. Initialize scores

let playerScore = 0;
let computerScore = 0;


// 3. Generate computer choice

function getComputerChoice() {
    const choices = ["rock", "paper", "scissors"];

    const randomIndex = Math.floor(Math.random() * choices.length);

    return choices[randomIndex];
}


// 4. Play one round

function playRound(humanChoice, computerChoice) {

    if (humanChoice === computerChoice) {
        return "It's a tie!";
    }

    else if (
        (humanChoice === "rock" && computerChoice === "scissors") ||
        (humanChoice === "paper" && computerChoice === "rock") ||
        (humanChoice === "scissors" && computerChoice === "paper")
    ) {
        playerScore++;

        return `You win! ${humanChoice} beats ${computerChoice}.`;
    }

    else {
        computerScore++;

        return `You lose! ${computerChoice} beats ${humanChoice}.`;
    }
}


// 5. Update the webpage

function updateDisplay(result) {

    display.textContent = result;

    playerScoreDisplay.textContent = `Player score: ${playerScore}`;

    computerScoreDisplay.textContent = `Computer score: ${computerScore}`;

}


// 6. Check the winner

function checkWinner() {

    if (playerScore === 5) {
        display.textContent = "Congratulations! You won the game!";
        disableButtons();
    }

    else if (computerScore === 5) {
        display.textContent = "Computer wins the game! Try again.";
        disableButtons();
    }

}


// 7. Disable buttons after the game ends

function disableButtons() {

    rocks.disabled = true;
    papers.disabled = true;
    scissors.disabled = true;

}


// 8. Handle player selection

function handleClick(humanChoice) {

    if (playerScore === 5 || computerScore === 5) {
        return;
    }

    const computerChoice = getComputerChoice();

    const result = playRound(humanChoice, computerChoice);

    updateDisplay(result);

    checkWinner();

}


// 9. Add event listeners

rocks.addEventListener("click", function() {
    handleClick("rock");
});

papers.addEventListener("click", function() {
    handleClick("paper");
});

scissors.addEventListener("click", function() {
    handleClick("scissors");
});