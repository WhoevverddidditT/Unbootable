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

let E = {
  cave: new Image(),
  Cx: 0, Cy: 0,
  Cpox: 0, Cpoy: 0,
  LC: new Image(),
  LCx: 64, LCy: 64,
  Bx: 64, By: 64,
  Sx: 0, Sy: 0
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

  // Movement limits
  J.Bx = h / 6.49;
  J.By = h / 3.5;
  J.Sx = h / -80;
  J.Sy = h / -39;

  // Background limits
  B.Sx = h / -80;
  B.Sy = h / -39;

  // Movement speed scales with screen size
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
E.cave.src = "cave.png";
E.LC.src = "logCabin.png";

// ------------------------------------------------------------
// Drawing
// ------------------------------------------------------------
function drawPart(img, w, h, posX, posY, offX, offY, ch) {
  const rightLimit = canvas.width - ch.Bx;
  const bottomLimit = canvas.height - ch.By;

  // Clamp
  posX = Math.max(ch.Sx, Math.min(posX, rightLimit));
  posY = Math.max(ch.Sy, Math.min(posY, bottomLimit));

  ctx.imageSmoothingEnabled = false;
  ctx.drawImage(img, posX + offX, posY + offY, w, h);
}

function jorge(x, y) {
  drawPart(Jdef.head, J.Hx, J.Hy, x, y, 0, 0, J);
  drawPart(Jdef.body, J.Bodx, J.Body, x, y, JBodyOfs[0], JBodyOfs[1], J);
  drawPart(Jdef.pants, J.Bodx, J.Body, x, y, JPantsOfs[0], JPantsOfs[1], J);
  drawPart(Jdef.boots, J.Bodx, J.Body, x, y, JBootsOfs[0], JBootsOfs[1], J);
  drawPart(Jdef.handL, J.Handx, J.Handy, x, y, JHandLOfs[0], JHandLOfs[1], J);
  drawPart(Jdef.handR, J.Handx, J.Handy, x, y, JHandROfs[0], JHandROfs[1], J);
}

// ------------------------------------------------------------
// Input
// ------------------------------------------------------------
const keys = {};

window.addEventListener("keydown", e => keys[e.key] = true);
window.addEventListener("keyup", e => keys[e.key] = false);

// ------------------------------------------------------------
// Update
// ------------------------------------------------------------
function update() {
  const rightLimit = canvas.width - J.Bx;
  const bottomLimit = canvas.height - J.By;

  if (keys["ArrowUp"] && Jpos.y >= J.Sy) Jpos.y -= J.speed;
  if (keys["ArrowDown"] && Jpos.y <= bottomLimit) Jpos.y += J.speed;
  if (keys["ArrowLeft"] && Jpos.x >= J.Sx) Jpos.x -= J.speed;
  if (keys["ArrowRight"] && Jpos.x <= rightLimit) Jpos.x += J.speed;
}

// ------------------------------------------------------------
// Game loop
// ------------------------------------------------------------
function gameLoop() {
  update();
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  drawPart(Bdef.World1, canvas.height * 2, canvas.height * 2, B.x, B.y, 0, 0, B);
  drawPart(E.cave, E.Cx, E.Cy, E.Cpox, E.Cpoy, 0, 0, E);

  jorge(Jpos.x, Jpos.y);

  requestAnimationFrame(gameLoop);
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
