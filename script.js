let currentPlayer = "X";
let gameOver = false;

let cells = document.querySelectorAll(".cell");
let turn = document.getElementById("turn");

let winningPatterns = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],

    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],

    [0, 4, 8],
    [2, 4, 6]
];

function makeMove(index) {

    if (cells[index].innerText !== "" || gameOver) {
        return;
    }

    cells[index].innerText = currentPlayer;

    if (checkWinner()) {
        turn.innerText = currentPlayer + " Wins!";
        gameOver = true;
        return;
    }

    if (checkDraw()) {
        turn.innerText = "Game Draw!";
        gameOver = true;
        return;
    }

    currentPlayer = currentPlayer === "X" ? "O" : "X";

    turn.innerText = "Turn: " + currentPlayer;
}

function checkWinner() {

    for (let pattern of winningPatterns) {

        let a = cells[pattern[0]].innerText;
        let b = cells[pattern[1]].innerText;
        let c = cells[pattern[2]].innerText;

        if (a !== "" && a === b && b === c) {
            return true;
        }
    }

    return false;
}

function checkDraw() {

    for (let cell of cells) {
        if (cell.innerText === "") {
            return false;
        }
    }

    return true;
}

function restartGame() {

    for (let cell of cells) {
        cell.innerText = "";
    }

    currentPlayer = "X";
    gameOver = false;

    turn.innerText = "Turn: X";
}