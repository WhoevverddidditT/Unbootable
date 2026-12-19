const canvas = document.getElementById("Canvas");
const ctx = canvas.getContext("2d");

let imagesLoaded = 0;
const totalImages = 8;

resizeCanvas();

let JBodyOfs;
let JPantsOfs;
let JBootsOfs;
let JHandLOfs;
let JHandROfs;

let Jdef = {};
let Bdef = {};
let J = {};
let E = {};
let B = {};
let Jpos = { x: 0, y: 0 };

let keys = {};

window.addEventListener("keydown", e => keys[e.key] = true);
window.addEventListener("keyup", e => keys[e.key] = false);

function onImgLoad() {
    imagesLoaded++;
    if (imagesLoaded === totalImages) {
        init();
        gameLoop();
    }
}

function gameLoop() {
    loop();
}

function loop() {
    update();
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    drawPart(Bdef.World1, canvas.height * 3, canvas.height * 3, B.x, B.y, 0, 0, B);
    drawPart(E.cave, E.Cx, E.Cy, E.Cpox, E.Cpoy, 0, 0, E);
    jorge(Jpos.x, Jpos.y);

    requestAnimationFrame(loop);
}

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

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

function update() {
    const rightLimit = canvas.width - J.Bx;
    const bottomLimit = canvas.height - J.By;

    if (keys["ArrowUp"] && Jpos.y >= J.Sy) Jpos.y -= J.speed;
    if (keys["ArrowDown"] && Jpos.y <= bottomLimit) Jpos.y += J.speed;
    if (keys["ArrowLeft"] && Jpos.x >= J.Sx) Jpos.x -= J.speed;
    if (keys["ArrowRight"] && Jpos.x <= rightLimit) Jpos.x += J.speed;
}

function Binit() {
    B = {
        x: 0,
        y: 0,
        Bx: 0,
        By: 0,
        Sx: canvas.height / -80,
        Sy: canvas.height / -39
    };
}

function Einit() {
    E = {
        cave: E.cave,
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

    E.LC.src = "logCabin.png";
}

function Jinit() {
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

    JBodyOfs = [canvas.height / 34, canvas.height / 8];
    JPantsOfs = [canvas.height / 34, canvas.height / 5.7];
    JBootsOfs = [canvas.height / 34, canvas.height / 4.6];
    JHandLOfs = [canvas.height / 7.5, canvas.height / 5.4];
    JHandROfs = [canvas.height / 75, canvas.height / 5.4];
}

function init() {
    Jinit();
    Einit();
    Binit();

    Jdef = {
        head: new Image(),
        body: new Image(),
        pants: new Image(),
        boots: new Image(),
        handL: new Image(),
        handR: new Image()
    };

    Bdef = { World1: new Image() };

    Jdef.head.src = "jorgeHead.png";
    Jdef.body.src = "jorgeBody.png";
    Jdef.pants.src = "jorgePants.png";
    Jdef.boots.src = "jorgeBoots.png";
    Jdef.handL.src = "jorgeHand_L.png";
    Jdef.handR.src = "jorgeHand_R.png";
    Bdef.World1.src = "World1.png";

    E.cave = new Image();
    E.cave.src = "cave.png";

    Jdef.head.onload = onImgLoad;
    Jdef.body.onload = onImgLoad;
    Jdef.pants.onload = onImgLoad;
    Jdef.boots.onload = onImgLoad;
    Jdef.handL.onload = onImgLoad;
    Jdef.handR.onload = onImgLoad;
    E.cave.onload = onImgLoad;
    Bdef.World1.onload = onImgLoad;
}

const audio = new Audio("1234.mp3");
audio.volume = 1.0;

window.addEventListener("keydown", () => audio.play());
