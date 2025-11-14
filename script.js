const board = document.getElementById("board");
const blockHeight = 20;
const blockWidth = 20;

const rows = Math.floor(board.clientHeight / blockHeight);
const cols = Math.floor(board.clientWidth / blockWidth);

// function to create the blocks for board
function createBlocks(rows, cols) {
  for (let i = 0; i < rows; i++) {
    for (let j = 0; j < cols; j++) {
      const block = document.createElement("div");
      block.classList.add("block");
      board.appendChild(block);
    }
  }
}

createBlocks(rows, cols);
