const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');

const scoreEl = document.getElementById('score');
const bestEl = document.getElementById('best');
const gameOverPanel = document.getElementById('gameOverPanel');
const gameOverText = document.getElementById('gameOverText');
const restartBtn = document.getElementById('restartBtn');
const leftBtn = document.getElementById('leftBtn');
const rightBtn = document.getElementById('rightBtn');

const width = canvas.width;
const height = canvas.height;

let leftPressed = false;
let rightPressed = false;
let rocks = [];
let score = 0;
let best = Number(localStorage.getItem('spaceDodgerBest') || 0);
let gameOver = false;
let spawnTimer = 0;
let speedRamp = 0;

const ship = {
  x: width / 2 - 20,
  y: height - 60,
  w: 40,
  h: 30,
  speed: 5
};

bestEl.textContent = String(best);

function resetGame() {
  rocks = [];
  score = 0;
  spawnTimer = 0;
  speedRamp = 0;
  gameOver = false;
  ship.x = width / 2 - 20;
  scoreEl.textContent = '0';
  gameOverPanel.classList.add('hidden');
}

function spawnRock() {
  const size = 16 + Math.random() * 26;
  rocks.push({
    x: Math.random() * (width - size),
    y: -size,
    size,
    speed: 2 + Math.random() * 2 + speedRamp
  });
}

function drawShip() {
  ctx.fillStyle = '#4cc9f0';
  ctx.beginPath();
  ctx.moveTo(ship.x + ship.w / 2, ship.y - 6);
  ctx.lineTo(ship.x, ship.y + ship.h);
  ctx.lineTo(ship.x + ship.w, ship.y + ship.h);
  ctx.closePath();
  ctx.fill();
}

function drawRock(rock) {
  ctx.fillStyle = '#a0afc8';
  ctx.beginPath();
  ctx.arc(rock.x + rock.size / 2, rock.y + rock.size / 2, rock.size / 2, 0, Math.PI * 2);
  ctx.fill();
}

function checkCollision(rock) {
  return (
    ship.x < rock.x + rock.size &&
    ship.x + ship.w > rock.x &&
    ship.y < rock.y + rock.size &&
    ship.y + ship.h > rock.y
  );
}

function update() {
  if (leftPressed) {
    ship.x -= ship.speed;
  }

  if (rightPressed) {
    ship.x += ship.speed;
  }

  ship.x = Math.max(0, Math.min(width - ship.w, ship.x));

  spawnTimer += 1;
  if (spawnTimer > Math.max(16, 40 - speedRamp * 3)) {
    spawnRock();
    spawnTimer = 0;
  }

  for (let i = rocks.length - 1; i >= 0; i -= 1) {
    const rock = rocks[i];
    rock.y += rock.speed;

    if (checkCollision(rock)) {
      endGame();
      return;
    }

    if (rock.y > height) {
      rocks.splice(i, 1);
      score += 1;
      scoreEl.textContent = String(score);
      speedRamp = Math.min(8, score / 20);
    }
  }
}

function draw() {
  ctx.clearRect(0, 0, width, height);

  drawShip();
  rocks.forEach(drawRock);
}

function endGame() {
  gameOver = true;
  if (score > best) {
    best = score;
    localStorage.setItem('spaceDodgerBest', String(best));
    bestEl.textContent = String(best);
  }

  gameOverText.textContent = `Game Over - Score: ${score}`;
  gameOverPanel.classList.remove('hidden');
}

function gameLoop() {
  if (!gameOver) {
    update();
    draw();
  }
  requestAnimationFrame(gameLoop);
}

window.addEventListener('keydown', (event) => {
  if (event.key === 'ArrowLeft' || event.key.toLowerCase() === 'a') {
    leftPressed = true;
  }
  if (event.key === 'ArrowRight' || event.key.toLowerCase() === 'd') {
    rightPressed = true;
  }
});

window.addEventListener('keyup', (event) => {
  if (event.key === 'ArrowLeft' || event.key.toLowerCase() === 'a') {
    leftPressed = false;
  }
  if (event.key === 'ArrowRight' || event.key.toLowerCase() === 'd') {
    rightPressed = false;
  }
});

leftBtn.addEventListener('pointerdown', () => {
  leftPressed = true;
});
leftBtn.addEventListener('pointerup', () => {
  leftPressed = false;
});
leftBtn.addEventListener('pointerleave', () => {
  leftPressed = false;
});

rightBtn.addEventListener('pointerdown', () => {
  rightPressed = true;
});
rightBtn.addEventListener('pointerup', () => {
  rightPressed = false;
});
rightBtn.addEventListener('pointerleave', () => {
  rightPressed = false;
});

restartBtn.addEventListener('click', resetGame);

resetGame();
gameLoop();
