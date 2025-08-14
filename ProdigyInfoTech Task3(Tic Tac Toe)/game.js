const board = document.getElementById("board");
const statusText = document.getElementById("status");

let currentPlayer = "X";
let gameBoard = Array(9).fill(null);
let isGameOver = false;

function createBoard() {
  board.innerHTML = "";
  gameBoard.forEach((_, i) => {
    const cell = document.createElement("div");
    cell.classList.add("cell");
    cell.dataset.index = i;
    cell.addEventListener("click", handleMove);
    board.appendChild(cell);
  });
  statusText.textContent = `Player ${currentPlayer}'s turn`;  
}

function handleMove(e) {
  const index = e.target.dataset.index;

  if (gameBoard[index] || isGameOver) return;

  gameBoard[index] = currentPlayer;
  e.target.textContent = currentPlayer;

  if (checkWinner()) {
    statusText.textContent = `Player ${currentPlayer} wins!`; 
    isGameOver = true;
  } else if (gameBoard.every(cell => cell)) {
    statusText.textContent = "It's a draw!";
    isGameOver = true;
  } else {
    currentPlayer = currentPlayer === "X" ? "O" : "X";
    statusText.textContent = `Player ${currentPlayer}'s turn`; 
  }
}

function checkWinner() {
  const winCombos = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8], 
    [0, 3, 6], [1, 4, 7], [2, 5, 8], 
    [0, 4, 8], [2, 4, 6]             
  ];

  return winCombos.some(combo => {
    const [a, b, c] = combo;
    return (
      gameBoard[a] &&
      gameBoard[a] === gameBoard[b] &&
      gameBoard[a] === gameBoard[c]
    );
  });
}

function resetGame() {
  currentPlayer = "X";
  gameBoard = Array(9).fill(null);
  isGameOver = false;
  createBoard();
}

createBoard();
