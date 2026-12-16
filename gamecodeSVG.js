const canvas = document.getElementById("Canvas");
const ctx = canvas.getContext("2d");

// Position of Jorge
let Jpos = { x: 0, y: 0 };

// Offsets
let JBodyOfs = [0, 0];
let JPantsOfs = [0, 0];
let JBootsOfs = [0, 0];
let JHandLOfs = [0, 0];
let JHandROfs = [0, 0];

// Character and environment objects
let J = {};
let E = {
  cave: new Image(),
  LC: new Image(),
  Cx: 0,
  Cy: 0,
  Cpox: 0,
  Cpoy: 0,
  LCx: 64,
  LCy: 64,
  Bx: 64,
  By: 64,
  Sx: 0,
  Sy: 0
};

let B = {
  x: 0,
  y: 0,
  Bx: 0,
  By: 0,
  Sx: 0,
  Sy: 0
};

// ------------------------------------------------------------
// SAFE RESIZE — fixes disappearing character + wrong background width
// ------------------------------------------------------------
function safeResize() {
  const rect = canvas.getBoundingClientRect();

  // SVG foreignObject sometimes reports width=0 briefly
  if (rect.width === 0 || rect.height === 0) {
    requestAnimationFrame(safeResize);
    return;
  }

  resizeCanvas();
}

function resizeCanvas() {
  const rect = canvas.getBoundingClientRect();

  canvas.width = rect.width;
  canvas.height = rect.height;

  // Recalculate offsets
  JBodyOfs = [canvas.height / 34, canvas.height / 8];
  JPantsOfs = [canvas.height / 34, canvas.height / 5.7];
  JBootsOfs = [canvas.height / 34, canvas.height / 4.6];
  JHandLOfs = [canvas.height / 7.5, canvas.height / 5.4];
  JHandROfs = [canvas.height / 75, canvas.height / 5.4];

  // Recalculate Jorge sizes
  J = {
    Hx: canvas.height / 6.2,
    Hy: canvas.height / 6,
    Bodx: canvas.height / 9.4,
    Body: canvas.height / 9.4,
    Handx: canvas.height / 50,
    Handy: canvas.height / 50,
    Bx: canvas.height / 6.49,
    By: canvas.height / 3.5,
    Sy: canvas.height / -39,
    Sx: canvas.height / -80,
    speed: 7
  };

  // Recalculate environment sizes
  E.Cx = canvas.height / 7;
  E.Cy = canvas.height / 7;
  E.Cpox = canvas.width / 2;
  E.Cpoy = canvas.height / 2;

  B.Sx = canvas.height / -80;
  B.Sy = canvas.height / -39;

  // Prevent Jorge from disappearing after resize
  Jpos.x = canvas.width / 2;
  Jpos.y = canvas.height / 2;
}

// Run safe resize at startup
requestAnimationFrame(safeResize);
window.addEventListener("resize", safeResize);

// ------------------------------------------------------------
// IMAGE DEFINITIONS
// ------------------------------------------------------------
const Jdef = {
  head: new Image(),
  body: new Image(),
  pants: new Image(),
  boots: new Image(),
  handL: new Image(),
  handR: new Image()
};

const Bdef = { World1: new Image() };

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
// DRAWING FUNCTIONS
// ------------------------------------------------------------
function drawPart(img, x, y, poX, poY, Xoffset, Yoffset, ch) {
  const rightLimit = canvas.width - ch.Bx;
  const bottomLimit = canvas.height - ch.By;

  if (poX > rightLimit) poX = rightLimit;
  if (poX < ch.Sx) poX = ch.Sx;
  if (poY > bottomLimit) poY = bottomLimit;
  if (poY < ch.Sy) poY = ch.Sy;

  poX += Xoffset;
  poY += Yoffset;

  ctx.imageSmoothingEnabled = false;
  ctx.drawImage(img, poX, poY, x, y);
}

function jorge(posX, posY) {
  drawPart(Jdef.head, J.Hx, J.Hy, posX, posY, 0, 0, J);
  drawPart(Jdef.body, J.Bodx, J.Body, posX, posY, JBodyOfs[0], JBodyOfs[1], J);
  drawPart(Jdef.pants, J.Bodx, J.Body, posX, posY, JPantsOfs[0], JPantsOfs[1], J);
  drawPart(Jdef.boots, J.Bodx, J.Body, posX, posY, JBootsOfs[0], JBootsOfs[1], J);
  drawPart(Jdef.handL, J.Handx, J.Handy, posX, posY, JHandLOfs[0], JHandLOfs[1], J);
  drawPart(Jdef.handR, J.Handx, J.Handy, posX, posY, JHandROfs[0], JHandROfs[1], J);
}

// ------------------------------------------------------------
// INPUT HANDLING
// ------------------------------------------------------------
const keys = {};

window.addEventListener("keydown", e => keys[e.key] = true);
window.addEventListener("keyup", e => keys[e.key] = false);

// ------------------------------------------------------------
// GAME UPDATE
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
// GAME LOOP
// ------------------------------------------------------------
function gameLoop() {
  update();
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // FIXED: background now fills entire canvas width
  drawPart(Bdef.World1, canvas.width, canvas.height, B.x, B.y, 0, 0, B);

  drawPart(E.cave, E.Cx, E.Cy, E.Cpox, E.Cpoy, 0, 0, E);

  jorge(Jpos.x, Jpos.y);

  requestAnimationFrame(gameLoop);
}

Jdef.head.onload = () => gameLoop();

// ------------------------------------------------------------
// AUDIO
// ------------------------------------------------------------
const audio = new Audio("1234.mp3");
audio.volume = 1.0;

window.addEventListener("keydown", () => {
  audio.play();
});
