let board = [
  [0, 0, 0, 0],
  [0, 0, 0, 0],
  [0, 0, 0, 0],
  [0, 0, 0, 0],
];

let score = 0;
let bestScore = 0;
let gameOver = false;
let hasWon2048 = false; // ar jau buvo pasiūlyta tęsti po 2048

const tiles = document.querySelectorAll(".tile");
const scoreEl = document.getElementById("score");
const bestEl = document.getElementById("best");
const newGameBtn = document.getElementById("new-game");
const gridEl = document.getElementById("grid");

const STORAGE_BOARD = "game2048_board";
const STORAGE_SCORE = "game2048_score";
const STORAGE_BEST = "game2048_best";

document.addEventListener("DOMContentLoaded", () => {
  loadGame();
  renderBoard();
});

newGameBtn.addEventListener("click", () => {
  startNewGame();
});

function startNewGame() {
  board = [
    [0, 0, 0, 0],
    [0, 0, 0, 0],
    [0, 0, 0, 0],
    [0, 0, 0, 0],
  ];
  score = 0;
  gameOver = false;
  hasWon2048 = false;

  addRandomTile();
  addRandomTile();
  updateScore();
  saveGame();
  renderBoard();
}

function loadGame() {
  const savedBoard = localStorage.getItem(STORAGE_BOARD);
  const savedScore = localStorage.getItem(STORAGE_SCORE);
  const savedBest = localStorage.getItem(STORAGE_BEST);

  if (savedBoard && savedScore) {
    board = JSON.parse(savedBoard);
    score = parseInt(savedScore, 10);
  } else {
    startNewGame();
  }

  bestScore = savedBest ? parseInt(savedBest, 10) : 0;
  updateScore();
}

function saveGame() {
  localStorage.setItem(STORAGE_BOARD, JSON.stringify(board));
  localStorage.setItem(STORAGE_SCORE, String(score));
  localStorage.setItem(STORAGE_BEST, String(bestScore));
}

//  Atvaizdavimas
function renderBoard() {
  for (let i = 0; i < 16; i++) {
    const row = Math.floor(i / 4);
    const col = i % 4;
    const value = board[row][col];
    const tile = tiles[i];

    tile.textContent = value === 0 ? "" : value;
    tile.className = "tile";

    if (value > 0) {
      tile.classList.add(`tile-${value}`);
    }
  }
}

function updateScore() {
  scoreEl.textContent = score;
  if (score > bestScore) {
    bestScore = score;
  }
  bestEl.textContent = bestScore;
}

function getEmptyCells() {
  const empty = [];
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 4; c++) {
      if (board[r][c] === 0) {
        empty.push({ r, c });
      }
    }
  }
  return empty;
}

function addRandomTile() {
  const empty = getEmptyCells();
  if (empty.length === 0) return;

  const { r, c } = empty[Math.floor(Math.random() * empty.length)];

  board[r][c] = Math.random() < 0.9 ? 2 : 4;
}

// ---- Judėjimas ----

function slideRowLeft(row) {
  row = row.filter((v) => v !== 0);

  for (let i = 0; i < row.length - 1; i++) {
    if (row[i] !== 0 && row[i] === row[i + 1]) {
      row[i] *= 2;
      score += row[i];
      row[i + 1] = 0;
    }
  }

  row = row.filter((v) => v !== 0);

  while (row.length < 4) {
    row.push(0);
  }

  return row;
}

function moveLeft() {
  let changed = false;
  for (let r = 0; r < 4; r++) {
    const original = [...board[r]];
    const newRow = slideRowLeft(board[r]);
    board[r] = newRow;
    if (!arraysEqual(original, newRow)) changed = true;
  }
  return changed;
}

function moveRight() {
  let changed = false;
  for (let r = 0; r < 4; r++) {
    const original = [...board[r]];
    let reversed = [...board[r]].reverse();
    reversed = slideRowLeft(reversed);
    const newRow = reversed.reverse();
    board[r] = newRow;
    if (!arraysEqual(original, newRow)) changed = true;
  }
  return changed;
}

function moveUp() {
  let changed = false;
  for (let c = 0; c < 4; c++) {
    const col = [board[0][c], board[1][c], board[2][c], board[3][c]];
    const original = [...col];
    const newCol = slideRowLeft(col);
    for (let r = 0; r < 4; r++) {
      board[r][c] = newCol[r];
    }
    if (!arraysEqual(original, newCol)) changed = true;
  }
  return changed;
}

function moveDown() {
  let changed = false;
  for (let c = 0; c < 4; c++) {
    let col = [board[0][c], board[1][c], board[2][c], board[3][c]];
    const original = [...col];
    col = col.reverse();
    col = slideRowLeft(col);
    col = col.reverse();
    for (let r = 0; r < 4; r++) {
      board[r][c] = col[r];
    }
    if (!arraysEqual(original, col)) changed = true;
  }
  return changed;
}

function arraysEqual(a, b) {
  return a.length === b.length && a.every((v, i) => v === b[i]);
}

// 2048 – pirmas laimėjimo taškas su pasirinkimu
function reached2048() {
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 4; c++) {
      if (board[r][c] === 2048) {
        return true;
      }
    }
  }
  return false;
}

// 131072 – maksimalus limitas
function reachedMaxTile() {
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 4; c++) {
      if (board[r][c] === 131072) {
        return true;
      }
    }
  }
  return false;
}

function hasMoves() {
  if (getEmptyCells().length > 0) return true;

  // tikrinam kaimynus
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 4; c++) {
      const v = board[r][c];
      if (
        (r < 3 && board[r + 1][c] === v) ||
        (c < 3 && board[r][c + 1] === v)
      ) {
        return true;
      }
    }
  }
  return false;
}

//  Animacija
function triggerMoveAnimation(direction) {
  gridEl.classList.remove("move-left", "move-right", "move-up", "move-down");

  void gridEl.offsetWidth;

  switch (direction) {
    case "left":
      gridEl.classList.add("move-left");
      break;
    case "right":
      gridEl.classList.add("move-right");
      break;
    case "up":
      gridEl.classList.add("move-up");
      break;
    case "down":
      gridEl.classList.add("move-down");
      break;
  }
}

document.addEventListener("keydown", (e) => {
  if (gameOver) return;

  let moved = false;
  let direction = null;

  switch (e.key) {
    case "ArrowLeft":
      e.preventDefault();
      moved = moveLeft();
      direction = "left";
      break;
    case "ArrowRight":
      e.preventDefault();
      moved = moveRight();
      direction = "right";
      break;
    case "ArrowUp":
      e.preventDefault();
      moved = moveUp();
      direction = "up";
      break;
    case "ArrowDown":
      e.preventDefault();
      moved = moveDown();
      direction = "down";
      break;
    default:
      return;
  }

  if (moved) {
    triggerMoveAnimation(direction);
    addRandomTile();
    updateScore();
    renderBoard();
    saveGame();

    //  Pirmas laimėjimas – 2048
    if (!hasWon2048 && reached2048()) {
      const cont = confirm(
        "Pasiekei 2048! Paspausk OK, jei nori tęsti žaidimą, arba Cancel, jei nori pradėti naują."
      );
      if (cont) {
        hasWon2048 = true;
      } else {
        startNewGame();
        return;
      }
    }

    //  Maksimali plytelė – 131072
    if (reachedMaxTile()) {
      alert("Pasiekei maksimalią plytelę 131072! Žaidimas baigtas.");
      gameOver = true;
      saveGame();
      return;
    }

    //  Nebėra ėjimų – pralaimėjimas
    if (!hasMoves()) {
      gameOver = true;
      alert("Nebėra galimų ėjimų. Žaidimas baigtas!");
    }
  }
});
