const canvas = document.getElementById("Canvas");
const ctx = canvas.getContext("2d");

let JHandROfs, JHandLOfs, JBootsOfs, JPantsOfs, JBodyOfs;
let J = {};
let E = {};
let B = {};
let Jpos = { x: 50, y: 50 };

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

/* ------------------ IMAGE DEFINITIONS ------------------ */

const Jdef = {
    head: new Image(),
    body: new Image(),
    pants: new Image(),
    boots: new Image(),
    handL: new Image(),
    handR: new Image(),
};

const Bdef = { World1: new Image() };

Jdef.head.src = "jorgeHead.png";
Jdef.body.src = "jorgeBody.png";
Jdef.pants.src = "jorgePants.png";
Jdef.boots.src = "jorgeBoots.png";
Jdef.handL.src = "jorgeHand_L.png";
Jdef.handR.src = "jorgeHand_R.png";

Bdef.World1.src = "World1.png";

/* ------------------ INITIALIZATION ------------------ */

function Jinit() {
    resizeCanvas();
    JBodyOfs = [canvas.height / 34, canvas.height / 8];
    JPantsOfs = [canvas.height / 34, canvas.height / 5.7];
    JBootsOfs = [canvas.height / 34, canvas.height / 4.6];
    JHandLOfs = [canvas.height / 7.5, canvas.height / 5.4];
    JHandROfs = [canvas.height / 75, canvas.height / 5.4];

    J = {
        Hx: canvas.height / 6,
        Hy: canvas.height / 6,
        Bodx: canvas.height / 9.4,
        Body: canvas.height / 9.4,
        Handx: canvas.height / 50,
        Handy: canvas.height / 50,
        Bx: canvas.height / 6.49,
        By: canvas.height / 3.5,
        Sy: canvas.height / -39,
        Sx: canvas.height / -80,
        speed: canvas.height / 100
    };
}

function Einit() {
    resizeCanvas();
    E = {
        cave: new Image(),
        Cx: canvas.height / 7,
        Cy: canvas.height / 7,
        Cpox: canvas.width / 2,
        Cpoy: canvas.height / 2,
        LC: new Image(),
        LCx: 64,
        LCy: 64,
        Bx: 64,
        By: 64,
        Sx: canvas.height / -80,
        Sy: canvas.height / -39
    };

    E.cave.src = "cave.png";
    E.LC.src = "logCabin.png";
}

function Binit() {
    resizeCanvas();
    B = {
        x: 0,
        y: 0,
        Bx: 0,
        By: 0,
        Sx: canvas.height / -80,
        Sy: canvas.height / -39
    };
}

/* ------------------ DRAWING ------------------ */

function drawPart(img, w, h, x, y, ox, oy, ch) {
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(img, Math.round(x + ox), Math.round(y + oy), Math.round(w), Math.round(h));
}

function jorge(px, py) {
    drawPart(Jdef.head, J.Hx, J.Hy, px, py, 0, 0, J);
    drawPart(Jdef.body, J.Bodx, J.Body, px, py, JBodyOfs[0], JBodyOfs[1], J);
    drawPart(Jdef.pants, J.Bodx, J.Body, px, py, JPantsOfs[0], JPantsOfs[1], J);
    drawPart(Jdef.boots, J.Bodx, J.Body, px, py, JBootsOfs[0], JBootsOfs[1], J);
    drawPart(Jdef.handL, J.Handx, J.Handy, px, py, JHandLOfs[0], JHandLOfs[1], J);
    drawPart(Jdef.handR, J.Handx, J.Handy, px, py, JHandROfs[0], JHandROfs[1], J);
}

/* ------------------ INPUT ------------------ */

const keys = {};

window.addEventListener("keydown", e => keys[e.key] = true);
window.addEventListener("keyup", e => keys[e.key] = false);

/* ------------------ UPDATE ------------------ */

function update() {
    const rightLimit = canvas.width - J.Bx;
    const bottomLimit = canvas.height - J.By;

    if (keys["ArrowUp"] && Jpos.y >= J.Sy) Jpos.y -= J.speed;
    if (keys["ArrowDown"] && Jpos.y <= bottomLimit) Jpos.y += J.speed;
    if (keys["ArrowLeft"] && Jpos.x >= J.Sx) Jpos.x -= J.speed;
    if (keys["ArrowRight"] && Jpos.x <= rightLimit) Jpos.x += J.speed;
}

/* ------------------ GAME LOOP ------------------ */

let backgroundDrawn = false;

function gameLoop() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // draw background ONCE
    if (!backgroundDrawn) {
        drawPart(Bdef.World1, canvas.width, canvas.height, 0, 0, 0, 0, B);
        backgroundDrawn = true;
    }

    // draw cave every frame
    drawPart(E.cave, E.Cx, E.Cy, E.Cpox, E.Cpoy, 0, 0, E);

    update();
    jorge(Jpos.x, Jpos.y);

    requestAnimationFrame(gameLoop);
}

/* ------------------ START ------------------ */

window.onload = () => {
    Jinit();
    Einit();
    Binit();
    requestAnimationFrame(gameLoop);
};
