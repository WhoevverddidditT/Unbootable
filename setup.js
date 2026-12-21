const canvas = document.getElementById("Canvas");
const ctx = canvas.getContext("2d");
let moveAllow=true;
let J = {};
let Jpos={x:0, y:0};
let B = {};
let E = {};
let Epos={};
let loaded = 0;
const total2load = 9;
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
Jsrc();
Bsrc();
Esrc();
let keys = {};
window.addEventListener("keydown", e => keys[e.key] = true);
window.addEventListener("keyup", e => keys[e.key] = false);  
function setup(){
    resizeCanvas();
    Object.assign(Jdef,{
        BodOx:canvas.height/34,
        BodOy:canvas.height/8,
        PanOx:canvas.height/34,
        PanOy:canvas.height/5.7,
        BooOx:canvas.height/34,
        BooOy:canvas.height/4.6,
        HLOx:canvas.height/7.5, 
        HLOy:canvas.height/5.4,
        HROx:canvas.height/75,
        HROy:canvas.height/5.4
    });
    J = {
        Hx:roughly(canvas.height/6),
        Hy:roughly(canvas.height/6),
        Bodx:roughly(canvas.height/9.4),
        Body:roughly(canvas.height/9.4),
        Hanx:roughly(canvas.height/50),
        Hany:roughly(canvas.height/50),
        Bx:canvas.height/6.49,
        By:canvas.height/3.5,
        Sx:canvas.height/-80,
        Sy:canvas.height/-39,
        speed:Math.round(canvas.height/100),
    };

    B = {
        x:0,
        y:0,
        Bx:0,
        By:0,
        Sx:canvas.height/-80,
        Sy:canvas.height/-39,
    };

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
Jdef.Head.onload = () => {load()};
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
    if (loaded==total2load){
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
    canvas.width=window.innerWidth;
    canvas.height=window.innerHeight;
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
    Edef.cave.src="Cave.png";
    Edef.LC.src="logCabin.png";
}
function drawPart(img, x, y, poX, poY, Xoffset, Yoffset, ch) {
    const rightLimit = canvas.width - ch.Bx;
    const bottomLimit = canvas.height - ch.By;

    if (poX > rightLimit) {poX=rightLimit};
    if (poX < ch.Sx) {poX=ch.Sx};
    if (poY > bottomLimit) {poY=bottomLimit};
    if (poY < ch.Sy) {poY=ch.Sy};
    poX=Math.round(poX+Xoffset);
    poY=Math.round(poY+Yoffset);
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(img, poX, poY, x, y);
}
function jorge(posX, posY) {
    drawPart(Jdef.Head, J.Hx, J.Hy, posX, posY, 0, 0, J);
    drawPart(Jdef.Body, J.Bodx, J.Body, posX, posY, Jdef.BodOx, Jdef.BodOy, J);
    drawPart(Jdef.Pants, J.Bodx, J.Body, posX, posY, Jdef.PanOx, Jdef.PanOy, J);
    drawPart(Jdef.Boots, J.Bodx, J.Body, posX, posY, Jdef.BooOx, Jdef.BooOy, J);
    drawPart(Jdef.HandL, J.Hanx, J.Hany, posX, posY, Jdef.HLOx, Jdef.HLOy, J);
    drawPart(Jdef.HandR, J.Hanx, J.Hany, posX, posY, Jdef.HROx, Jdef.HROy, J);
}
function audio(){
    let audio=new Audio("Logan.mp3");
    audio.volume=1.0;
    window.addEventListener("keyup", () => {audio.play()});
}
function roughly(num){
    numtemp=Math.round(num/32);
    num=numtemp*32;
    return num;
}
function update() {
    const rightLimit = canvas.width - J.Bx;
    const bottomLimit = canvas.height - J.By;
    if (moveAllow){
        if (keys["ArrowUp"] && Jpos.y >= J.Sy) Jpos.y -= J.speed;
        if (keys["ArrowDown"] && Jpos.y <= bottomLimit) Jpos.y += J.speed;
        if (keys["ArrowLeft"] && Jpos.x >= J.Sx) Jpos.x -= J.speed;
        if (keys["ArrowRight"] && Jpos.x <= rightLimit) Jpos.x += J.speed;
    }    
}
