const startScreen = document.getElementById("startScreen");
const gameContainer = document.getElementById("gameContainer");
const gameOverScreen = document.getElementById("gameOver");
const startBtn = document.getElementById("startBtn");
const restartBtn = document.getElementById("restartBtn");
const playerCar = document.getElementById("playerCar");
const road = document.getElementById("road");
const scoreDisplay = document.getElementById("score");
const finalScore = document.getElementById("finalScore");

let playerX = 120;
let score = 0;
let speed = 5;
let gameRunning = false;
let enemies = [];

const keys = {
  ArrowLeft: false,
  ArrowRight: false
};

document.addEventListener("keydown", e => {
  if (e.key in keys) keys[e.key] = true;
});

document.addEventListener("keyup", e => {
  if (e.key in keys) keys[e.key] = false;
});

startBtn.addEventListener("click", startGame);
restartBtn.addEventListener("click", startGame);

function startGame() {
  startScreen.classList.add("hidden");
  gameOverScreen.classList.add("hidden");
  gameContainer.classList.remove("hidden");

  document.querySelectorAll(".enemy").forEach(e => e.remove());

  playerX = 120;
  score = 0;
  speed = 5;
  enemies = [];
  gameRunning = true;

  playerCar.style.left = playerX + "px";

  requestAnimationFrame(gameLoop);

  setInterval(() => {
    if (gameRunning) createEnemy();
  }, 1000);
}

function createEnemy() {
  const enemy = document.createElement("div");
  enemy.classList.add("enemy");
  enemy.textContent = "🚙";
  enemy.style.left = Math.floor(Math.random() * 220) + "px";
  enemy.style.top = "-60px";

  road.appendChild(enemy);
  enemies.push(enemy);
}

function gameLoop() {
  if (!gameRunning) return;

  if (keys.ArrowLeft && playerX > 0) {
    playerX -= 6;
  }

  if (keys.ArrowRight && playerX < 250) {
    playerX += 6;
  }

  playerCar.style.left = playerX + "px";

  enemies.forEach((enemy, index) => {
    let top = parseInt(enemy.style.top);
    top += speed;
    enemy.style.top = top + "px";

    const enemyRect = enemy.getBoundingClientRect();
    const playerRect = playerCar.getBoundingClientRect();

    if (
      enemyRect.left < playerRect.right &&
      enemyRect.right > playerRect.left &&
      enemyRect.top < playerRect.bottom &&
      enemyRect.bottom > playerRect.top
    ) {
      endGame();
    }

    if (top > window.innerHeight) {
      enemy.remove();
      enemies.splice(index, 1);
      score += 10;
    }
  });

  score++;
  speed += 0.001;

  scoreDisplay.textContent = "Score: " + score;

  requestAnimationFrame(gameLoop);
}

function endGame() {
  gameRunning = false;

  finalScore.textContent = "Final Score: " + score;

  gameContainer.classList.add("hidden");
  gameOverScreen.classList.remove("hidden");
}