const canvas = document.getElementById("Canvas");
const ctx = canvas.getContext("2d");
let imagesLoaded = 0;
const totalImages = 8;
// head, body, pants, boots, handL, handR, cave, World1

resizeCanvas();

let JBodyOfs;
let JPantsOfs;
let JBootsOfs;
let JHandLOfs;
let JHandROfs;

let J = {};
let E = {};
let B = {};
let Jpos = { x: 0, y: 0 };

//JbodyOfs=jorge body offset, or the offset from the head that the body is to load.
//JPantsOfs=jorge pants offset, or the offset from the head that the pants are to load.
//JHandLOfs and JHandROfs=jorge hand offset, or the offset from the head that the hand is to load.
//J(jorge info) {hx=head width, hy=head height, bodx=body width, body=body height, handx=hand width, handy=hand height, bx=upper limit for the x axis for jorge, by=upper limit for the y axis for jorge, sy= the lower limit of the y axis., sx= the lower limit of the x axis, speed=the pixels per reload}
//B is background. background x, y, upper x, upper y, lower x, lower y.
//range of Jpos (Jorge Position) is from x(-10 to canvas.width) y(-16 to canvas.height), but it can go farther (but it will stop there due to some code i added) i was thinking of doing percents of the screen for moving instead of pixels, and i was thinking of making the size of everything percents too so it can be played on a phone or another device too.

const Jdef = {
    head: new Image(),
    body: new Image(),
    pants: new Image(),
    boots: new Image(),
    handL: new Image(),
    handR: new Image(),
};

const Bdef = { World1: new Image() };

//this helps it not blink when it moves.
// it also defines all of the parts of jorge's body as images
Jdef.head.src = "jorgeHead.png";
Jdef.body.src = "jorgeBody.png";
Jdef.pants.src = "jorgePants.png";
Jdef.boots.src = "jorgeBoots.png";
Jdef.handL.src = "jorgeHand_L.png";
Jdef.handR.src = "jorgeHand_R.png";
Bdef.World1.src = "World1.png";

//this sets all of the srcs

// FIX: create E.cave BEFORE assigning onload
E.cave = new Image();
E.cave.src = "cave.png";

const keys = {};

window.addEventListener("keydown", e => {
    keys[e.key] = true;
});

window.addEventListener("keyup", e => {
    keys[e.key] = false;
});

// this part checks if there is a key pressed and puts to a variable what key/ tells it if it is up or down. // head, body, pants, boots, handL, handR, cave, World1

function onImgLoad() {
    imagesLoaded++;
    if (imagesLoaded === totalImages) {
        init();      // FIX: initialize BEFORE drawing
        gameLoop();
    }
}

Jdef.head.onload = onImgLoad;
Jdef.body.onload = onImgLoad;
Jdef.pants.onload = onImgLoad;
Jdef.boots.onload = onImgLoad;
Jdef.handL.onload = onImgLoad;
Jdef.handR.onload = onImgLoad;
E.cave.onload = onImgLoad;
Bdef.World1.onload = onImgLoad;

//this one runs gameloop when jorge's head is loaded. I've put the head as the base of the body, what everything offsets off of.

//THE RUNNING.
//when the window loads, Gameloop() runs, which runs Update() and initializes the Loop() function.

function gameLoop() {
    loop(); // FIX: do not draw before init()
}

function loop() {
    update();
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // FIX: background must be drawn every frame
    drawPart(Bdef.World1, canvas.height * 3, canvas.height * 3, B.x, B.y, 0, 0, B);

    drawPart(E.cave, E.Cx, E.Cy, E.Cpox, E.Cpoy, 0, 0, E);
    jorge(Jpos.x, Jpos.y);

    requestAnimationFrame(loop);
}

//gameLoop() runs update() and moves jorge, with no blinking.

function resizeCanvas() {
    const parent = canvas.parentElement;
    const rect = parent.getBoundingClientRect();
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

//this sizes the canvas to the window size

function drawPart(img, x, y, poX, poY, Xoffset, Yoffset, ch) {
    const rightLimit = canvas.width - ch.Bx;
    const bottomLimit = canvas.height - ch.By;

    if (poX > rightLimit) {
        poX = rightLimit;
    }
    if (poX < ch.Sx) {
        poX = ch.Sx;
    }
    if (poY > bottomLimit) {
        poY = bottomLimit;
    }
    if (poY < ch.Sy) {
        poY = ch.Sy;
    }

    poX = poX + Xoffset;
    poY = poY + Yoffset;

    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(img, poX, poY, x, y);
}

//this part actually draws them on the canvas, with the width, height, x pos and y pos, along with a few other details.

function jorge(posX, posY) {
    drawPart(Jdef.head, J.Hx, J.Hy, posX, posY, 0, 0, J);
    drawPart(Jdef.body, J.Bodx, J.Body, posX, posY, JBodyOfs.at(0), JBodyOfs.at(1), J);
    drawPart(Jdef.pants, J.Bodx, J.Body, posX, posY, JPantsOfs.at(0), JPantsOfs.at(1), J);
    drawPart(Jdef.boots, J.Bodx, J.Body, posX, posY, JBootsOfs.at(0), JBootsOfs.at(1), J);
    drawPart(Jdef.handL, J.Handx, J.Handy, posX, posY, JHandLOfs.at(0), JHandLOfs.at(1), J);
    drawPart(Jdef.handR, J.Handx, J.Handy, posX, posY, JHandROfs.at(0), JHandROfs.at(1), J);

    //format= drawPart(name-of-file, width-of-sprite, height-of-sprite, relative-position-x, relative-position-y, x-offset, y-offset, character name);
}

// this one enacts the drawPart() for all of Jorge's body.

function update() {
    const rightLimit = canvas.width - J.Bx;
    const bottomLimit = canvas.height - J.By;

    if (keys["ArrowUp"] && Jpos.y >= J.Sy) {
        Jpos.y -= J.speed;
    }
    if (keys["ArrowDown"] && Jpos.y <= bottomLimit) {
        Jpos.y += J.speed;
    }
    if (keys["ArrowLeft"] && Jpos.x >= J.Sx) {
        Jpos.x -= J.speed;
    }
    if (keys["ArrowRight"] && Jpos.x <= rightLimit) {
        Jpos.x += J.speed;
    }
}

function Binit() {
    B = { x: 0, y: 0, Bx: 0, By: 0, Sx: canvas.height / -80, Sy: canvas.height / -39 };
}

function Einit() {
    E = {
        cave: E.cave, // FIX: use already-loaded cave image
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
    Binit();
    Einit();
    Jinit();
}

//this one takes the data from the key pressed and makes Jorge move according to J.speed.

const audio = new Audio("1234.mp3");
audio.volume = 1.0;

window.addEventListener("keydown", () => {
    audio.play();
});

//this playes 1234.mp3 when the first key is clicked. i'm going to have the sound load after the user presses the start game button.
