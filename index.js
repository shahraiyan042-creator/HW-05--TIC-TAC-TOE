/*
A) BFS checks all the boards with fewer moves before checking boards with more moves.
DFS follows one path until it ends, then goes back and tries another path, but both visit the same number of board states.

B) The visited Set prevents the searches from processing the same board state more than once. 
It stores a string made from the board cells, such as ["x","o",null,...], 
so each different board position has a unique key.
*/

class GameState {
  constructor() {
    this.reset();
  }

  reset() {
    this.count = 0;
    this.board = [
      ["", "", ""],
      ["", "", ""],
      ["", "", ""]
    ];
    this.whichPlayer = "X";
  }

  makeMove(row, col) {
    if (this.board[row][col] !== "") return false;
    this.board[row][col] = this.whichPlayer;
    this.count++;
    this.whichPlayer = this.whichPlayer === "X" ? "O" : "X";
    return true;
  }

  getCurrentPlayer() {
    return this.whichPlayer;
  }

  getBoard() {
    return this.board;
  }

  getCount() {
    return this.count;
  }

  checkWinner() {
    const lines = getWinningLines();
    for (const line of lines) {
      const first = this.board[line[0][0]][line[0][1]];
      if (first !== "" && line.every(([row, col]) => this.board[row][col] === first)) {
        return first;
      }
    }
    return null;
  }

  getWinningLine() {
    const lines = getWinningLines();
    for (const line of lines) {
      const first = this.board[line[0][0]][line[0][1]];
      if (first !== "" && line.every(([row, col]) => this.board[row][col] === first)) {
        return line;
      }
    }
    return null;
  }
}

function getWinningLines() {
  return [
    [[0, 0], [0, 1], [0, 2]],
    [[1, 0], [1, 1], [1, 2]],
    [[2, 0], [2, 1], [2, 2]],
    [[0, 0], [1, 0], [2, 0]],
    [[0, 1], [1, 1], [2, 1]],
    [[0, 2], [1, 2], [2, 2]],
    [[0, 0], [1, 1], [2, 2]],
    [[0, 2], [1, 1], [2, 0]]
  ];
}

let data = null;
let gameStarted = false;
let gameOver = false;
let moveStack = [];
const squares = document.querySelectorAll(".square");
const statusLine = document.getElementById("status");
const searchResult = document.getElementById("searchResult");
const winLine = document.getElementById("winLine");

function renderBoard() {
    squares.forEach((square) => {
    const row = Number(square.dataset.row);
    const col = Number(square.dataset.col);
    square.textContent = data ? data.getBoard()[row][col] : "";
  });
    winLine.className = "win-line";
  winLine.style.top = "";
  winLine.style.left = "";
}

function startGame() {
  data = new GameState();
  gameStarted = true;
  gameOver = false;
  moveStack = [];
  searchResult.textContent = "";
  renderBoard();
  updateStatus();
}

function updateStatus() {
  statusLine.classList.remove("winner");
  if (!gameStarted) {
    statusLine.textContent = "Press Start to begin.";
    return;
  }
  if (gameOver) return;
  statusLine.textContent = "Turn: " + data.getCurrentPlayer();
}

function finishMove() {
  const winner = data.checkWinner();
  if (winner) {
    gameOver = true;
    statusLine.textContent = winner + " wins";
      statusLine.classList.add("winner");
    const winningLine = data.getWinningLine();
      const first = winningLine[0];
      const middle = winningLine[1];
      if (first[0] === middle[0]) {
        winLine.className = "win-line horizontal";
        winLine.style.top = (first[0] * 84 + 40) + "px";
      } else if (first[1] === middle[1]) {
        winLine.className = "win-line vertical";
        winLine.style.left = (first[1] * 84 + 40) + "px";
      }
      else if (winningLine[0][1] < winningLine[2][1]) winLine.className = "win-line diagonal-down";
      else winLine.className = "win-line diagonal-up";
  } else if (data.getCount() === 9) {
    gameOver = true;
    statusLine.textContent = "Draw";
  } else {
    updateStatus();
  }
}

squares.forEach((square) => {
  square.addEventListener("click", () => {
    if (!gameStarted || gameOver) return;
    const row = Number(square.dataset.row);
    const col = Number(square.dataset.col);
    if (data.getBoard()[row][col] !== "") return;
    const player = data.getCurrentPlayer();
    if (data.makeMove(row, col)) {
      moveStack.push({ row: row, col: col, player: player });
      renderBoard();
      finishMove();
    }
  });
});

document.getElementById("startButton").addEventListener("click", startGame);
document.getElementById("restartButton").addEventListener("click", startGame);

document.getElementById("undoButton").addEventListener("click", () => {
  if (!gameStarted || moveStack.length === 0) return;
  const lastMove = moveStack.pop();
  data.getBoard()[lastMove.row][lastMove.col] = "";
  data.count--;
  data.whichPlayer = lastMove.player;
  gameOver = false;
  renderBoard();
  updateStatus();
});

function toSearchBoard(board2D) {
  const flatBoard = [];
  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 3; col++) {
      const cell = board2D[row][col];
      flatBoard.push(cell === "" ? null : cell.toLowerCase());
    }
  }
  return flatBoard;
}

function getNextState(board, player) {
  const states = [];
  for (let i = 0; i < 9; i++) {
    if (board[i] === null) {
      const nextBoard = [...board];
      nextBoard[i] = player;
      states.push(nextBoard);
    }
  }
  return states;
}

function getNextPlayer(board) {
  const xCount = board.filter((cell) => cell === "x").length;
  const oCount = board.filter((cell) => cell === "o").length;
  return xCount === oCount ? "x" : "o";
}

function getSearchWinner(board) {
  const lines = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],
    [0, 3, 6], [1, 4, 7], [2, 5, 8],
    [0, 4, 8], [2, 4, 6]
  ];
  for (const [a, b, c] of lines) {
    if (board[a] !== null && board[a] === board[b] && board[b] === board[c]) {
      return board[a];
    }
  }
  return null;
}

function isGameOver(board) {
  return getSearchWinner(board) !== null || board.every((cell) => cell !== null);
}

function bfs(startBoard) {
  const queue = [startBoard];
  const visited = new Set();
  let head = 0;

  while (head < queue.length) {
    const board = queue[head++];
    const key = JSON.stringify(board);
    if (visited.has(key)) continue;
    visited.add(key);

    if (isGameOver(board)) continue;
    const player = getNextPlayer(board);
    queue.push(...getNextState(board, player));
  }
  return visited.size;
}

function dfs(startBoard) {
  const stack = [startBoard];
  const visited = new Set();

  while (stack.length > 0) {
    const board = stack.pop();
    const key = JSON.stringify(board);
    if (visited.has(key)) continue;
    visited.add(key);

    if (isGameOver(board)) continue;
    const player = getNextPlayer(board);
    stack.push(...getNextState(board, player));
  }
  return visited.size;
}

function countOutcomes(startBoard) {
  const stack = [startBoard];
  const visited = new Set();
  const totals = { x: 0, o: 0, draw: 0 };

  while (stack.length > 0) {
    const board = stack.pop();
    const key = JSON.stringify(board);
    if (visited.has(key)) continue;
    visited.add(key);

    if (isGameOver(board)) {
      const winner = getSearchWinner(board);
      if (winner === "x") totals.x++;
      else if (winner === "o") totals.o++;
      else totals.draw++;
      continue;
    }

    stack.push(...getNextState(board, getNextPlayer(board)));
  }
  return totals;
}

document.getElementById("bfsButton").addEventListener("click", () => {
  if (!gameStarted) {
    searchResult.textContent = "Press Start first.";
    return;
  }
  searchResult.textContent = "BFS visited " + bfs(toSearchBoard(data.getBoard())) + " states";
});

document.getElementById("dfsButton").addEventListener("click", () => {
  if (!gameStarted) {
    searchResult.textContent = "Press Start first.";
    return;
  }
  searchResult.textContent = "DFS visited " + dfs(toSearchBoard(data.getBoard())) + " states";
});

document.getElementById("outcomesButton").addEventListener("click", () => {
  if (!gameStarted) {
    searchResult.textContent = "Press Start first.";
    return;
  }
  const totals = countOutcomes(toSearchBoard(data.getBoard()));
  searchResult.textContent = "Finished boards: X wins " + totals.x + ", O wins " + totals.o + ", draws " + totals.draw;
});

