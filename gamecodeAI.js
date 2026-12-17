const canvas = document.getElementById("Canvas");
const ctx = canvas.getContext("2d");

// ------------------------------------------------------------
// Resize + responsive scaling
// ------------------------------------------------------------
function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  recalcSizes();
}

function debugText(text, x = 20, y = 40) {
    ctx.fillStyle = "white";
    ctx.font = "20px monospace";
    ctx.fillText(text, x, y);
}
// ------------------------------------------------------------
// Character + world definitions
// ------------------------------------------------------------
const JBodyOfs = [0, 0];
const JPantsOfs = [0, 0];
const JBootsOfs = [0, 0];
const JHandLOfs = [0, 0];
const JHandROfs = [0, 0];

let J = {
  Hx: 0, Hy: 0,
  Bodx: 0, Body: 0,
  Handx: 0, Handy: 0,
  Bx: 0, By: 0,
  Sx: 0, Sy: 0,
  speed: 0
};

let B = {
  x: 0, y: 0,
  Bx: 0, By: 0,
  Sx: 0, Sy: 0
};

let Jpos = { x: 0, y: 0 };

// ------------------------------------------------------------
// Recalculate all size‑dependent values after resize
// ------------------------------------------------------------
function recalcSizes() {
  const h = canvas.height;
  const w = canvas.width;

  // Offsets
  JBodyOfs[0] = h / 34;
  JBodyOfs[1] = h / 8;

  JPantsOfs[0] = h / 34;
  JPantsOfs[1] = h / 5.7;

  JBootsOfs[0] = h / 34;
  JBootsOfs[1] = h / 4.6;

  JHandLOfs[0] = h / 7.5;
  JHandLOfs[1] = h / 5.4;

  JHandROfs[0] = h / 75;
  JHandROfs[1] = h / 5.4;

  // Jorge sizes
  J.Hx = h / 6.2;
  J.Hy = h / 6;
  J.Bodx = h / 9.4;
  J.Body = h / 9.4;
  J.Handx = h / 50;
  J.Handy = h / 50;

  // Movement limits (correct for computers)
  J.Bx = w / 6.49;     // X uses width
  J.By = h / 3.5;      // Y uses height

  J.Sx = w / -80;      // X uses width
  J.Sy = h / -39;      // Y uses height

  // Background limits
  B.Sx = w / -80;
  B.Sy = h / -39;

  // Movement speed
  J.speed = h / 120;
}

// ------------------------------------------------------------
// Images
// ------------------------------------------------------------
const Jdef = {
  head: new Image(),
  body: new Image(),
  pants: new Image(),
  boots: new Image(),
  handL: new Image(),
  handR: new Image()
};

const Bdef = {
  World1: new Image()
};

Jdef.head.src = "jorgeHead.png";
Jdef.body.src = "jorgeBody.png";
Jdef.pants.src = "jorgePants.png";
Jdef.boots.src = "jorgeBoots.png";
Jdef.handL.src = "jorgeHand_L.png";
Jdef.handR.src = "jorgeHand_R.png";

Bdef.World1.src = "World1.png";

// ------------------------------------------------------------
// Drawing (NO CLAMPING HERE ANYMORE)
// ------------------------------------------------------------
function drawPart(img, w, h, posX, posY, offX, offY) {
  ctx.imageSmoothingEnabled = false;
  ctx.drawImage(img, posX + offX, posY + offY, w, h);
}

function jorge(x, y) {
  drawPart(Jdef.head, J.Hx, J.Hy, x, y, 0, 0);
  drawPart(Jdef.body, J.Bodx, J.Body, x, y, JBodyOfs[0], JBodyOfs[1]);
  drawPart(Jdef.pants, J.Bodx, J.Body, x, y, JPantsOfs[0], JPantsOfs[1]);
  drawPart(Jdef.boots, J.Bodx, J.Body, x, y, JBootsOfs[0], JBootsOfs[1]);
  drawPart(Jdef.handL, J.Handx, J.Handy, x, y, JHandLOfs[0], JHandLOfs[1]);
  drawPart(Jdef.handR, J.Handx, J.Handy, x, y, JHandROfs[0], JHandROfs[1]);
}

// ------------------------------------------------------------
// Input
// ------------------------------------------------------------
const keys = {};

window.addEventListener("keydown", e => keys[e.key] = true);
window.addEventListener("keyup", e => keys[e.key] = false);

// ------------------------------------------------------------
// Update (CLAMP ONLY THE HEAD)
// ------------------------------------------------------------
function update() {
  const rightLimit = canvas.width - J.Bx;
  const bottomLimit = canvas.height - J.By;

  // Movement
  if (keys["ArrowUp"]) Jpos.y -= J.speed;
  if (keys["ArrowDown"]) Jpos.y += J.speed;
  if (keys["ArrowLeft"]) Jpos.x -= J.speed;
  if (keys["ArrowRight"]) Jpos.x += J.speed;

  // Clamp head ONLY
  if (Jpos.x < J.Sx) Jpos.x = J.Sx;
  if (Jpos.x > rightLimit) Jpos.x = rightLimit;

  if (Jpos.y < J.Sy) Jpos.y = J.Sy;
  if (Jpos.y > bottomLimit) Jpos.y = bottomLimit;
  debugText(
    "Jpos.x: " + Jpos.x +
    "  Jpos.y: " + Jpos.y +
    "  Sx: " + J.Sx +
    "  Sy: " + J.Sy +
    "  Bx: " + J.Bx +
    "  By: " + J.By +
    "  Screen: " + canvas.width + "x" + canvas.height
  );
}

// ------------------------------------------------------------
// Game loop
// ------------------------------------------------------------
function gameLoop() {
  update();
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  drawPart(Bdef.World1, canvas.height * 2, canvas.height * 2, B.x, B.y, 0, 0);

  jorge(Jpos.x, Jpos.y);

  requestAnimationFrame(gameLoop);
  debugText(
      "Jpos.x: " + Jpos.x +
      "  Jpos.y: " + Jpos.y +
      "  Sx: " + J.Sx +
      "  Sy: " + J.Sy +
      "  Bx: " + J.Bx +
      "  By: " + J.By +
      "  Screen: " + canvas.width + "x" + canvas.height
  );
}

// ------------------------------------------------------------
// Start when head loads
// ------------------------------------------------------------
Jdef.head.onload = () => {
  resizeCanvas();
  gameLoop();
};

// ------------------------------------------------------------
// Audio
// ------------------------------------------------------------
const audio = new Audio("1234.mp3");
audio.volume = 1.0;

window.addEventListener("keydown", () => audio.play());

// ------------------------------------------------------------
// Resize listener
// ------------------------------------------------------------
window.addEventListener("resize", resizeCanvas);
