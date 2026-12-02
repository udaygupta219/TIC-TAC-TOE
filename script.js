
const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");

const restartBtn = document.getElementById("restart");
const resetBtn = document.getElementById("reset");

const scoreXElement = document.getElementById("scoreX");
const scoreOElement = document.getElementById("scoreO");
const scoreDrawElement = document.getElementById("scoreDraw");

let board = ["", "", "", "", "", "", "", "", ""];

let currentPlayer = "X";
let gameActive = true;

let scoreX = 0;
let scoreO = 0;
let scoreDraw = 0;

const winningCombinations = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];


// HANDLE CELL CLICK
cells.forEach(cell => {
    cell.addEventListener("click", () => {

        const index = Number(cell.dataset.index);

        if (board[index] !== "" || !gameActive) {
            return;
        }

        board[index] = currentPlayer;

        cell.textContent = currentPlayer;
        cell.classList.add(currentPlayer.toLowerCase());

        checkWinner();
    });
});


// CHECK WINNER
function checkWinner() {

    let winningCombination = null;

    for (const combination of winningCombinations) {

        const [a, b, c] = combination;

        if (
            board[a] !== "" &&
            board[a] === board[b] &&
            board[b] === board[c]
        ) {
            winningCombination = combination;
            break;
        }
    }

    if (winningCombination) {

        gameActive = false;

        winningCombination.forEach(index => {
            cells[index].classList.add("winner");
        });

        statusText.textContent = `Player ${currentPlayer} Wins!`;

        if (currentPlayer === "X") {
            scoreX++;
            scoreXElement.textContent = scoreX;
        } else {
            scoreO++;
            scoreOElement.textContent = scoreO;
        }

        cells.forEach(cell => {
            cell.disabled = true;
        });

        return;
    }

    // CHECK DRAW
    if (board.every(cell => cell !== "")) {

        gameActive = false;
        scoreDraw++;

        scoreDrawElement.textContent = scoreDraw;
        statusText.textContent = "It's a Draw!";

        return;
    }

    // SWITCH PLAYER
    currentPlayer = currentPlayer === "X" ? "O" : "X";

    statusText.textContent = `Player ${currentPlayer}'s Turn`;
}


// NEW ROUND
function newRound() {

    board = ["", "", "", "", "", "", "", "", ""];

    currentPlayer = "X";
    gameActive = true;

    cells.forEach(cell => {
        cell.textContent = "";
        cell.disabled = false;
        cell.classList.remove("x", "o", "winner");
    });

    statusText.textContent = "Player X's Turn";
}


// RESET SCORE
function resetScore() {

    scoreX = 0;
    scoreO = 0;
    scoreDraw = 0;

    scoreXElement.textContent = 0;
    scoreOElement.textContent = 0;
    scoreDrawElement.textContent = 0;

    newRound();
}


// BUTTON EVENTS
restartBtn.addEventListener("click", newRound);

resetBtn.addEventListener("click", resetScore);


// INITIALIZE
newRound();
