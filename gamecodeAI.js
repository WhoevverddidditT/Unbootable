const canvas = document.getElementById("Canvas");
const ctx = canvas.getContext("2d");

let J = {};
let E = {};
let B = {};
let Jpos = { x: 50, y: 50 };
let prevPos = { x: 50, y: 50 };

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

/* ------------------ IMAGES ------------------ */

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

/* ------------------ INIT ------------------ */

function Jinit() {
    resizeCanvas();
    J = {
        Hx: canvas.height / 6,
        Hy: canvas.height / 6,
        Bodx: canvas.height / 9.4,
        Body: canvas.height / 9.4,
        Handx: canvas.height / 50,
        Handy: canvas.height / 50,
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
        Cpoy: canvas.height / 2
    };
    E.cave.src = "cave.png";
}

function Binit() {
    resizeCanvas();
    B = { x: 0, y: 0 };
}

/* ------------------ DRAW ------------------ */

function draw(img, w, h, x, y) {
    ctx.drawImage(img, x, y, w, h);
}

function drawJorge(px, py) {
    draw(Jdef.head, J.Hx, J.Hy, px, py);
}

/* ------------------ INPUT ------------------ */

const keys = {};
window.addEventListener("keydown", e => keys[e.key] = true);
window.addEventListener("keyup", e => keys[e.key] = false);

/* ------------------ UPDATE ------------------ */

function update() {
    prevPos.x = Jpos.x;
    prevPos.y = Jpos.y;

    if (keys["ArrowUp"]) Jpos.y -= J.speed;
    if (keys["ArrowDown"]) Jpos.y += J.speed;
    if (keys["ArrowLeft"]) Jpos.x -= J.speed;
    if (keys["ArrowRight"]) Jpos.x += J.speed;
}

/* ------------------ GAME LOOP ------------------ */

let backgroundDrawn = false;

function gameLoop() {

    // clear ONLY Jorge's previous position
    ctx.clearRect(prevPos.x - 5, prevPos.y - 5, J.Hx + 10, J.Hy + 10);

    // draw background ONCE
    if (!backgroundDrawn) {
        draw(Bdef.World1, canvas.width, canvas.height, 0, 0);
        backgroundDrawn = true;
    }

    // draw cave every frame
    draw(E.cave, E.Cx, E.Cy, E.Cpox, E.Cpoy);

    update();
    drawJorge(Jpos.x, Jpos.y);

    requestAnimationFrame(gameLoop);
}

/* ------------------ START ------------------ */

window.onload = () => {
    Jinit();
    Einit();
    Binit();

    // ⭐ WAIT FOR BACKGROUND IMAGE TO LOAD
    Bdef.World1.onload = () => {
        requestAnimationFrame(gameLoop);
    };
};
