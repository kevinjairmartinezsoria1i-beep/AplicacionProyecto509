const playEnergyGameBtn = document.getElementById("playEnergyGame");
const canvas = document.getElementById("energyCanvas");
const ctx = canvas.getContext("2d");
const scoreText = document.getElementById("energyScoreText");

let gameRunning = false;
let score = 0;
let player;
let energies = [];
let gameInterval;
let energySpawner;

const energyTypes = [
  { emoji: "☀️", type: "renewable" },
  { emoji: "💧", type: "renewable" },
  { emoji: "🌬️", type: "renewable" },
  { emoji: "⚡", type: "nonrenewable" },
  { emoji: "🔥", type: "nonrenewable" },
  { emoji: "⛽", type: "nonrenewable" }
];

class Player {
  constructor() {
    this.width = 80;
    this.height = 20;
    this.speed = 20;
    this.x = canvas.width / 2 - this.width / 2;
    this.y = canvas.height - this.height - 20;
  }

  draw() {
    let gradient = ctx.createLinearGradient(this.x, this.y, this.x + this.width, this.y);
    gradient.addColorStop(0, "#00e676");
    gradient.addColorStop(1, "#1de9b6");

    ctx.fillStyle = gradient;
    ctx.shadowBlur = 15;
    ctx.shadowColor = "#00e676";
    ctx.fillRect(this.x, this.y, this.width, this.height);
    ctx.shadowBlur = 0;
  }

  move(dir) {
    if (dir === "left" && this.x > 0) this.x -= this.speed;
    if (dir === "right" && this.x + this.width < canvas.width) this.x += this.speed;
  }
}

class Energy {
  constructor() {
    let random = energyTypes[Math.floor(Math.random() * energyTypes.length)];
    this.emoji = random.emoji;
    this.type = random.type;
    this.size = 30;
    this.x = Math.random() * (canvas.width - this.size);
    this.y = -this.size;
    this.speed = 2 + Math.random() * 2;
  }

  draw() {
    ctx.font = "28px Segoe UI Emoji";
    ctx.fillText(this.emoji, this.x, this.y);
  }

  update() {
    this.y += this.speed;
  }
}


function resizeCanvas() {
  canvas.width = window.innerWidth * 0.9;   
  canvas.height = window.innerHeight * 0.8; 
  if (player) player.y = canvas.height - player.height - 20;
}


window.addEventListener("resize", resizeCanvas);

function startEnergyGame() {
  playEnergyGameBtn.style.display = "none";
  canvas.style.display = "block";
  scoreText.style.display = "block";
  score = 0;
  energies = [];
  player = new Player();
  resizeCanvas();
  gameRunning = true;

  gameInterval = setInterval(gameLoop, 20);
  energySpawner = setInterval(() => {
    if (gameRunning) energies.push(new Energy());
  }, 1000);
}

function gameLoop() {
  
  let bg = ctx.createLinearGradient(0, 0, 0, canvas.height);
  bg.addColorStop(0, "#a5d6a7");
  bg.addColorStop(1, "#e8f5e9");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  player.draw();

  energies.forEach((energy, index) => {
    energy.update();g
    energy.draw();

    
    if (
      energy.y + energy.size > player.y &&
      energy.x > player.x &&
      energy.x < player.x + player.width
    ) {
      if (energy.type === "renewable") score++;
      else score -= 1;
      energies.splice(index, 1);
    }

    if (energy.y > canvas.height) energies.splice(index, 1);
  });

  scoreText.textContent = "⚡ Puntaje: " + score;

  if (score < 0) {
    gameRunning = false;
    clearInterval(gameInterval);
    clearInterval(energySpawner);

    ctx.fillStyle = "rgba(0,0,0,0.6)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.font = "28px Arial Black";
    ctx.fillStyle = "white";
    ctx.textAlign = "center";
    ctx.fillText("❌ Fin del juego", canvas.width / 2, canvas.height / 2 - 20);
    ctx.fillText("Puntaje final: " + score, canvas.width / 2, canvas.height / 2 + 20);
  }
}

document.addEventListener("keydown", (e) => {
  if (!gameRunning) return;
  if (e.key === "ArrowLeft") player.move("left");
  if (e.key === "ArrowRight") player.move("right");
});

playEnergyGameBtn.addEventListener("click", startEnergyGame);
