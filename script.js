// ======= DOM Elements =======
const board = document.getElementById("board");
const scoreEl = document.getElementById("currentScore");
const modal = document.getElementById("modal");
const gameOverScore = document.getElementById("gameOverScore");
const gameOverModal = document.getElementById("gameOverModal");
const highScore = document.getElementById("highScore");
const timeEl = document.getElementById("time");

// ======= Game Constants =======
const BLOCK_SIZE = 20;
const ROWS = Math.floor(board.clientHeight / BLOCK_SIZE);
const COLS = Math.floor(board.clientWidth / BLOCK_SIZE);
const MOVE_INTERVAL = 100;

// ======= Game State =======
let blocks = [];
let snake = [];
let food = {};
let currentScore = 0;
let direction = "right";
let nextDirection = "right";
let intervalId = null;
let timeValId = null;
let highestScore = localStorage.getItem("highestScore") || 0;

highScore.textContent = highestScore;

// ======= Score Functions =======
function resetScore() {
  currentScore = 0;
  scoreEl.textContent = currentScore;
}

function updateScore() {
  currentScore++;
  scoreEl.textContent = currentScore;
}

function updateHighScore() {
  if (currentScore > highestScore) {
    highestScore = currentScore;
    highScore.textContent = highestScore;
    localStorage.setItem("highestScore", highestScore);
  }
}

//function to formate time
function formatTime(time) {
  const minutes = Math.floor(time / 60);
  const seconds = time % 60;
  return `${minutes.toString().padStart(2, "0")}:${seconds
    .toString()
    .padStart(2, "0")}`;
}

function startTimer() {
  let time = 0;
  timeValId = setInterval(() => {
    time += 1;
    timeEl.textContent = formatTime(time);
  }, 1000);
}

// ======= Board Functions =======
function createBlocks() {
  board.innerHTML = "";
  blocks = [];
  for (let i = 0; i < ROWS; i++) {
    for (let j = 0; j < COLS; j++) {
      const block = document.createElement("div");
      block.classList.add("block");
      board.appendChild(block);
      blocks[`${i}-${j}`] = block;
    }
  }
}

// ======= Snake Functions =======
function initSnake() {
  snake = [
    {
      x: Math.floor(ROWS / 2),
      y: Math.floor(COLS / 2),
    },
  ];
}

function moveSnake() {
  const head = { ...snake[0] };

  direction = nextDirection; // Update direction safely

  if (direction === "right") head.y++;
  if (direction === "left") head.y--;
  if (direction === "up") head.x--;
  if (direction === "down") head.x++;

  // Check collision
  if (isCollision(head)) {
    endGame();
    return;
  }

  // Check if food eaten
  const ateFood = head.x === food.x && head.y === food.y;
  if (ateFood) {
    snake.unshift(head); // Grow snake
    updateScore();
    if (currentScore > highestScore) updateHighScore();
    spawnFood();
  } else {
    snake.pop(); // Remove tail if no growth
    snake.unshift(head);
  }

  renderSnake();
}

function isCollision(pos) {
  // Walls
  if (pos.x < 0 || pos.x >= ROWS || pos.y < 0 || pos.y >= COLS) return true;
  // Self
  return snake.some((seg) => seg.x === pos.x && seg.y === pos.y);
}

function renderSnake() {
  // Clear board
  for (let key in blocks) blocks[key].classList.remove("fill", "food");

  // Render food
  blocks[`${food.x}-${food.y}`].classList.add("food");

  // Render snake
  snake.forEach((seg) => blocks[`${seg.x}-${seg.y}`].classList.add("fill"));
}

// ======= Food Functions =======
function spawnFood() {
  let x, y;
  do {
    x = Math.floor(Math.random() * ROWS);
    y = Math.floor(Math.random() * COLS);
  } while (snake.some((seg) => seg.x === x && seg.y === y));
  food = { x, y };
}

// ======= Game Controls =======
function changeDirection(e) {
  const key = e.key;
  if (key === "ArrowRight" && direction !== "left") nextDirection = "right";
  if (key === "ArrowLeft" && direction !== "right") nextDirection = "left";
  if (key === "ArrowUp" && direction !== "down") nextDirection = "up";
  if (key === "ArrowDown" && direction !== "up") nextDirection = "down";
}

function startGame() {
  resetScore();
  startTimer();
  modal.classList.add("hidden");
  gameOverModal.classList.add("hidden");
  direction = "right";
  nextDirection = "right";
  initSnake();
  spawnFood();
  renderSnake();

  if (intervalId) clearInterval(intervalId);
  intervalId = setInterval(moveSnake, MOVE_INTERVAL);
}

function endGame() {
  clearInterval(timeValId);
  timeEl.textContent = 0;
  clearInterval(intervalId);
  gameOverScore.textContent = currentScore;
  modal.classList.remove("hidden");
  gameOverModal.classList.remove("hidden");
}

// ======= Event Listeners =======
document.addEventListener("keydown", changeDirection);
window.addEventListener("keypress", startGame);

// ======= Initialize =======
createBlocks();
