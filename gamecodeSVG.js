// ------------------------------------------------------------
// CANVAS + CTX
// ------------------------------------------------------------
const canvas = document.getElementById("Canvas");
const ctx = canvas.getContext("2d");

// ------------------------------------------------------------
// GLOBALS
// ------------------------------------------------------------
let J = {};
let Jpos = { x: 0, y: 0 };

let JBodyOfs, JPantsOfs, JBootsOfs, JHandLOfs, JHandROfs;

const E = { cave: new Image(), LC: new Image() };
const Bdef = { World1: new Image() };

const Jdef = {
    head: new Image(),
    body: new Image(),
    pants: new Image(),
    boots: new Image(),
    handL: new Image(),
    handR: new Image()
};

// ------------------------------------------------------------
// IMAGE SOURCES
// ------------------------------------------------------------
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
// IMAGE PRELOAD SYSTEM
// ------------------------------------------------------------
const allImages = [
    Jdef.head,
    Jdef.body,
    Jdef.pants,
    Jdef.boots,
    Jdef.handL,
    Jdef.handR,
    Bdef.World1,
    E.cave,
    E.LC
];

let imagesLoaded = 0;

function checkAllLoaded() {
    imagesLoaded++;
    if (imagesLoaded === allImages.length) {
        startGame();
    }
}

allImages.forEach(img => {
    img.onload = checkAllLoaded;
});

// ------------------------------------------------------------
// RESIZE SYSTEM (minimal, stable)
// ------------------------------------------------------------
function applyResize() {
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;

    if (w === 0 || h === 0) return;

    canvas.width = w;
    canvas.height = h;

    J = {
        Hx: h / 6.2,
        Hy: h / 6,
        Bodx: h / 9.4,
        Body: h / 9.4,
        Handx: h / 50,
        Handy: h / 50,
        Bx: h / 6.49,
        By: h / 3.5,
        Sy: h / -39,
        Sx: h / -80,
        speed: 7
    };

    JBodyOfs = [h / 34, h / 8];
    JPantsOfs = [h / 34, h / 5.7];
    JBootsOfs = [h / 34, h / 4.6];
    JHandLOfs = [h / 7.5, h / 5.4];
    JHandROfs = [h / 75, h / 5.4];

    E.Cx = h / 7;
    E.Cy = h / 7;
    E.Cpox = w / 2;
    E.Cpoy = h / 2;

    Jpos.x = w / 2;
    Jpos.y = h / 2;
}

window.addEventListener("resize", applyResize);

// ------------------------------------------------------------
// DRAW HELPERS
// ------------------------------------------------------------
function drawPart(img, w, h, x, y, ox, oy, ch) {
    const rightLimit = canvas.width - ch.Bx;
    const bottomLimit = canvas.height - ch.By;

    if (x > rightLimit) x = rightLimit;
    if (x < ch.Sx) x = ch.Sx;
    if (y > bottomLimit) y = bottomLimit;
    if (y < ch.Sy) y = ch.Sy;

    ctx.drawImage(img, x + ox, y + oy, w, h);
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
// INPUT
// ------------------------------------------------------------
const keys = {};
window.addEventListener("keydown", e => keys[e.key] = true);
window.addEventListener("keyup", e => keys[e.key] = false);

// ------------------------------------------------------------
// UPDATE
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

    ctx.drawImage(Bdef.World1, 0, 0, canvas.width, canvas.height);

    drawPart(E.cave, E.Cx, E.Cy, E.Cpox, E.Cpoy, 0, 0, E);

    jorge(Jpos.x, Jpos.y);

    requestAnimationFrame(gameLoop);
}

// ------------------------------------------------------------
// START GAME
// ------------------------------------------------------------
function startGame() {
    applyResize();
    gameLoop();
}
