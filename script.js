const board = document.getElementById("board");
const score = document.getElementById("currentScore");
const blockHeight = 20;
const blockWidth = 20;
const rows = Math.floor(board.clientHeight / blockHeight);
const cols = Math.floor(board.clientWidth / blockWidth);

const blocks = [];
let currentScore = 0;

//function to reset score
function resetScore() {
  currentScore = 0;
  score.textContent = currentScore;
}

//function to update score
function updateScore() {
  currentScore++;
  score.textContent = currentScore;
}

const snake = [
  {
    x: Math.floor((Math.random() * rows) / 2),
    y: Math.floor((Math.random() * cols) / 2),
  },
];

let food = {
  x: Math.floor(Math.random() * rows),
  y: Math.floor(Math.random() * cols),
};

let intervalId = null;

let direction = "right";

// function to create the blocks for board
function createBlocks() {
  for (let i = 0; i < rows; i++) {
    for (let j = 0; j < cols; j++) {
      const block = document.createElement("div");
      block.classList.add("block");
      board.appendChild(block);
      blocks[`${i}-${j}`] = block;
    }
  }
}

// function to render snake initially
function render() {
  let head = null;

  // logic to render food
  blocks[`${food.x}-${food.y}`].classList.add("food");

  // logic to move snake head in direction
  if (direction === "right") {
    head = {
      x: snake[0].x,
      y: snake[0].y + 1,
    };
  } else if (direction === "left") {
    head = {
      x: snake[0].x,
      y: snake[0].y - 1,
    };
  } else if (direction === "up") {
    head = {
      x: snake[0].x - 1,
      y: snake[0].y,
    };
  } else if (direction === "down") {
    head = {
      x: snake[0].x + 1,
      y: snake[0].y,
    };
  }

  // logic to check if snake is out of bounds
  if (head.x < 0 || head.x >= rows || head.y < 0 || head.y >= cols) {
    alert("Game Over");
    resetScore();
    clearInterval(intervalId);
    return;
  }

  //logic to consume food
  if (head.x === food.x && head.y === food.y) {
    snake.unshift(head);
    updateScore();
    blocks[`${food.x}-${food.y}`].classList.remove("food");
    food = {
      x: Math.floor(Math.random() * rows),
      y: Math.floor(Math.random() * cols),
    };

    blocks[`${food.x}-${food.y}`].classList.add("food");
  }

  // logic to move snake
  snake.forEach((segment) => {
    blocks[`${segment.x}-${segment.y}`].classList.remove("fill");
  });
  snake.unshift(head);
  snake.pop();
  snake.forEach((segment) => {
    blocks[`${segment.x}-${segment.y}`].classList.add("fill");
  });
}

// function to move snake
function moveSnake() {
  intervalId = setInterval(() => {
    render();
  }, 100);
}

// function to change direction
function changeDirection(e) {
  if (e.key === "ArrowRight") {
    direction = "right";
  } else if (e.key === "ArrowLeft") {
    direction = "left";
  } else if (e.key === "ArrowUp") {
    direction = "up";
  } else if (e.key === "ArrowDown") {
    direction = "down";
  }
}

createBlocks();
render();
// main function
function main() {
  document.addEventListener("keydown", changeDirection);
  moveSnake();
}

// calling main
window.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    main();
  }
});
