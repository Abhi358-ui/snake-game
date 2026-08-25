const board = document.querySelector(".board");
const startButton = document.querySelector(".btn-start");
const modal = document.querySelector(".modal");
const gameStartModal = document.querySelector(".start-game");
const gameOverModal = document.querySelector(".game-over");
const restartButton = document.querySelector(".btn-restart");

const scoreElement = document.getElementById("score");
const hightScoreElement = document.getElementById("high-score");
const timeElement = document.getElementById("time");

const blockHeight = 30;
const blockWidth = 30;

let time = `00-00`;
let score = 0;
let highScore = localStorage.getItem("highScore") || 0;
hightScoreElement.textContent = highScore;

const cols = Math.floor(board.clientWidth / blockWidth);
const rows = Math.floor(board.clientHeight / blockHeight);

const blocks = [];
let snake = [
  {
    x: 3,
    y: 3,
  },
];

let food = {
  x: Math.floor(Math.random() * rows),
  y: Math.floor(Math.random() * cols),
};

let direction = "left";
let interValId = null;

// fill the block inside the board

for (let row = 0; row < rows; row++) {
  for (let col = 0; col < cols; col++) {
    const block = document.createElement("div");
    block.classList.add("block");
    board.appendChild(block);
    blocks[`${row}-${col}`] = block;
  }
}

function render() {
  let head = null;

  blocks[`${food.x}-${food.y}`].classList.add("food");

  if (direction === "left") {
    head = { x: snake[0].x, y: snake[0].y - 1 };
  } else if (direction === "right") {
    head = { x: snake[0].x, y: snake[0].y + 1 };
  } else if (direction === "down") {
    head = { x: snake[0].x + 1, y: snake[0].y };
  } else if (direction === "up") {
    head = { x: snake[0].x - 1, y: snake[0].y };
  }

  if (head.x < 0 || head.y < 0 || head.x >= rows || head.y >= cols) {
    clearInterval(interValId);

    modal.style.display = "flex";
    gameStartModal.style.display = "none";
    gameOverModal.style.display = "flex";

    return;
  }

  // if food consumed
  if (head.x == food.x && head.y == food.y) {
    blocks[`${food.x}-${food.y}`].classList.remove("food");
    food = {
      x: Math.floor(Math.random() * rows),
      y: Math.floor(Math.random() * cols),
    };
    blocks[`${food.x}-${food.y}`].classList.add("food");

    snake.unshift(head);

    score += 10;
    scoreElement.innerText = score;

    if (score > highScore) {
      localStorage.setItem("highScore", score.toString());
    }
  }

  snake.forEach((e) => {
    blocks[`${e.x}-${e.y}`].classList.remove("fill");
  });

  snake.unshift(head);
  snake.pop();

  snake.forEach((e) => {
    blocks[`${e.x}-${e.y}`].classList.add("fill");
  });
}


// control logic using the key
document.addEventListener("keydown", (e) => {
  if (e.key == "ArrowUp") {
    direction = "up";
  } else if (e.key == "ArrowDown") {
    direction = "down";
  } else if (e.key == "ArrowRight") {
    direction = "right";
  } else if (e.key == "ArrowLeft") {
    direction = "left";
  }
});


// start button listener and function
startButton.addEventListener("click", () => {
  modal.style.display = "none";

  interValId = setInterval(() => {
    render();
  }, 400);

  setInterval(() => {
    let [min, sec] = time.split("-").map(Number);

    if (sec == 59) {
      min += 1;
      sec = 0;
    } else {
      sec += 1;
    }
    time = `${min}-${sec}`;
    timeElement.innerText = time;
  }, 1000);
});



// restarting event listener
restartButton.addEventListener("click", restartGame);


// Restarting game
function restartGame() {
  modal.style.display = "none";
  blocks[`${food.x}-${food.y}`].classList.remove("food");

  snake.forEach((e) => {
    blocks[`${e.x}-${e.y}`].classList.remove("fill");
  });
  snake = [
    {
      x: 3,
      y: 3,
    },
  ];
  food = {
    x: Math.floor(Math.random() * rows),
    y: Math.floor(Math.random() * cols),
  };

  score = 0;
  scoreElement.innerText = score;
  time = `00-00`;

  highScore = localStorage.getItem("highScore") || 0;
  hightScoreElement.innerText = highScore;

  interValId = setInterval(() => {
    render();
  }, 300);
}
