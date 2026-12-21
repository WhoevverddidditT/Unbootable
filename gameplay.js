function ready(){
    
}
function movement(){
    if (keys["ArrowUp"] && Jpos.y >= J.Sy) Jpos.y -= J.speed;
    if (keys["ArrowDown"] && Jpos.y <= bottomLimit) Jpos.y += J.speed;
    if (keys["ArrowLeft"] && Jpos.x >= J.Sx) Jpos.x -= J.speed;
    if (keys["ArrowRight"] && Jpos.x <= rightLimit) Jpos.x += J.speed;
}
