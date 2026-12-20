const canvas = document.getElementById("Canvas");
const ctx = canvas.getContext("2d");
let J = {};
let Jpos={};
let B = {};
let E = {};
let Epos={};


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
let keys = {};

window.onload = () => {
    window.addEventListener("keydown", e => keys[e.key] = true);
    window.addEventListener("keyup", e => keys[e.key] = false);
}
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
    J = {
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
    Jpos={x:0,y:0};


    
    
    Bsrc();
    B = {
        x:0,
        y:0,
        Bx:0,
        By:0,
        Sx:canvas.height/-80,
        Sy:canvas.height/-39,
    };


    
    
    Esrc();
    E = {
        Cx:canvas.height/6,
        Cy:canvas.height/6,
        LCx:canvas.height/6,
        LCy:canvas.height/6,
        Bx:canvas.height/6.49,
        By:canvas.height/3.4,
        Sx:canvas.height/-80,
        Sy:canvas.height/-39,
    };
    Epos={x:canvas.height/2,y:canvas.height/2};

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
function drawPart(img, x, y, poX, poY, Xoffset, Yoffset, ch) {
    const rightLimit = canvas.width - ch.Bx;
    const bottomLimit = canvas.height - ch.By;

    if (poX > rightLimit) {poX=rightLimit};
    if (poX < ch.Sx) {poX=ch.Sx};
    if (poY > bottomLimit) {poY=bottomLimit};
    if (poY < ch.Sy) {poY=ch.Sy};
    poX=poX+Xoffset;
    poY=poY+Yoffset;
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(img, poX, poY, x, y);
}
function jorge(posX, posY) {
    drawPart(Jdef.head, J.Hx, J.Hy, posX, posY, 0, 0, J);
    drawPart(Jdef.body, J.Bodx, J.Body, posX, posY, Jdef.BodOx, Jdef.BodOy, J);
    drawPart(Jdef.pants, J.Bodx, J.Body, posX, posY, Jdef.PanOx, Jdef.PanOy, J);
    drawPart(Jdef.boots, J.Bodx, J.Body, posX, posY, Jdef.BooOx, Jdef.BooOy, J);
    drawPart(Jdef.handL, J.Handx, J.Handy, posX, posY, Jdef.HLOx, Jdef.HLOy, J);
    drawPart(Jdef.handR, J.Handx, J.Handy, posX, posY, Jdef.HROx, Jdef.HROy, J);
}
function audio(){
    let audio=new Audio("1234.mp3");
    audio.volume=1.0;
    window.addEventListener("Keydown", () => {audio.play()});
}
function update() {
    const rightLimit = canvas.width - J.Bx;
    const bottomLimit = canvas.height - J.By;

    if (keys["ArrowUp"] && Jpos.y >= J.Sy) Jpos.y -= J.speed;
    if (keys["ArrowDown"] && Jpos.y <= bottomLimit) Jpos.y += J.speed;
    if (keys["ArrowLeft"] && Jpos.x >= J.Sx) Jpos.x -= J.speed;
    if (keys["ArrowRight"] && Jpos.x <= rightLimit) Jpos.x += J.speed;
}
