const canvas = document.getElementById("Canvas");
const ctx = canvas.getContext("2d");
let loaded = 0;
const total2load = 10;
let Jdef = {
    Head:new Image(),
    Body:new Image(),
    Pants:new Image(),
    Boots:new Image(),
    HandL:new Image(),
    HandR:new Image(),
};
let Bdef={
    World1:new Image(),
};
let Edef={
    cave:new Image(),
    LC:new Image(),
};



function setup(){
    resizeCanvas();
    Jdef.push({
        BodOx:canvas.height/34,
        BodOy:canvas.height/8,PanOx:canvas.heigth/34,
        PanOy:canvas.height/5.7,
        BooOx:canvas.height/34,
        BooOy:canvas.height/4.6,
        HLOx:canvas.height/7.5, 
        HLOy:canvas.height/5.4,
        HROx:canvas.height/75,
        HROy:canvas.height/5.4
    });
    Jsrc();
    let J = {
        Hx:canvas.height/6,
        Hy:canvas.height/6,
        Bodx:canvas.height/9.4,
        Body:canvas.height/9.4,
        Hanx:canvas.height/50,
        Hany:canvas.height/50,
        Bx:canvas.height/6.49,
        By:canvas.height/3.5,
        Sx:canvas.height/-80,
        Sy:canvas.height/-39,
        speed:canvas.height/100,
    };
    let Jpos={x:0,y:0};


    
    
    Bsrc();
    let B = {
        x:0,
        y:0,
        Bx:0,
        By:0,
        Sx:canvas.height/-80,
        Sy:canvas.height/-39,
    };


    
    
    Esrc();
    let E = {
        Cx:canvas.height/6,
        Cy:canvas.height/6,
        LCx:canvas.height/6,
        LCy:canvas.height/6,
        Bx:canvas.height/6.49,
        By:canvas.height/3.4,
        Sx:canvas.height/-80,
        Sy:canvas.height/-39,
    };
    let Epos={x:canvas.height/2,y:canvas.height/2};

}
canvas.onload = () => {load()};
Jdef.head.onload = () => {load()};
Jdef.Body.onload = () => {load()};
Jdef.Pants.onload = () => {load()};
Jdef.Boots.onload = () => {load()};
Jdef.HandL.onload = () => {load()};
Jdef.HandR.onload = () => {load()};
Bdef.World1.onload = () => {load()};
Edef.cave.onload = () => {load()};
Edef.LC.onload = () => {load()};

function load(){
    loaded++;
    console.log(loaded+" assets loaded");
    if (loaded=total2load){
        start();
    }
}
function start(){
    setup();
    gameLoop();
    audio();
}
function gameLoop(){
    update();
    ctx.clearRect(0,0,canvas.width,canvas.height);
    drawPart(Bdef.World1, canvas.height*3, canvas.height*3, B.x, B.y, 0, 0, B);
    drawPart(Edef.cave, E.Cx, E.Cy, Epos.x, Epos.y, 0, 0, E);
    drawPart(Edef.LC, E.LCx, E.LCy, Epos.x, Epos.y, 0, 0, E);
    jorge(Jpos.x, Jpos.y);
    requestAnimationFrame(gameLoop);
}
function resizeCanvas(){
    canvas.width=window.width;
    canvas.height=window.height;
}
function Jsrc(){
    Jdef.Head.src="jorgeHead.png";
    Jdef.Body.src="jorgeBody.png";
    Jdef.Pants.src="jorgePants.png";
    Jdef.Boots.src="jorgeBoots.png";
    Jdef.HandL.src="jorgeHand_L.png";
    Jdef.HandR.src="jorgeHand_R.png";
}
function Bsrc(){
    Bdef.World1.src="World1.png";
}
function Esrc(){
    Edef.cave.src="cave.png";
    Edef.LC.src="logCabin.png";
}














    
let keys = {};

window.addEventListener("keydown", e => keys[e.key] = true);
window.addEventListener("keyup", e => keys[e.key] = false);
init();
function onImgLoad() {
    imagesLoaded++;
    if (imagesLoaded === totalImages) {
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

    E.cave = new Image();

    Jdef.head.onload = onImgLoad;
    Jdef.body.onload = onImgLoad;
    Jdef.pants.onload = onImgLoad;
    Jdef.boots.onload = onImgLoad;
    Jdef.handL.onload = onImgLoad;
    Jdef.handR.onload = onImgLoad;
    E.cave.onload = onImgLoad;
    Bdef.World1.onload = onImgLoad;

    Jdef.head.src = "jorgeHead.png";
    Jdef.body.src = "jorgeBody.png";
    Jdef.pants.src = "jorgePants.png";
    Jdef.boots.src = "jorgeBoots.png";
    Jdef.handL.src = "jorgeHand_L.png";
    Jdef.handR.src = "jorgeHand_R.png";
    E.cave.src = "cave.png";
    Bdef.World1.src = "World1.png";
}

const audio = new Audio("1234.mp3");
audio.volume = 1.0;

window.addEventListener("keydown", () => audio.play());
