const canvas = document.getElementById("Canvas");
const ctx = canvas.getContext("2d");
const JBodyOfs=[18,74];
const JPantsOfs=[18,104];
const JBootsOfs=[18,128];
const JHandLOfs=[78,111];
const JHandROfs=[10,111];
let J={Hx:100,Hy:100,Bodx:64,Body:64,Handx:12, Handy:12, Bx:90, By:170, Sy:-16, Sx:-10};
let B={FSx:20,FSy:20};
let Jpos={x:-1000,y:-1000};

//range is from x(-10 to canvas.width) y(-16 to canvas.height), but it can go farther (but it will stop there due to some code i added) i was thinking of doing percents of the screen for moving instead of pixels, and i was thinking of making the size of everything percents too so it can be played on a phone or another device too.

function resizeCanvas() {
  const parent = canvas.parentElement;
  const rect = parent.getBoundingClientRect();
  canvas.width = rect.width;
  canvas.height = rect.height;
  //ctx.fillStyle = "black";
  //ctx.fillRect(0, 0, canvas.width, canvas.height);
}

resizeCanvas();

function drawPart(filename, x, y,poX,poY, Xoffset, Yoffset, ch) {
  const img = new Image();

  img.onload = () => {
    const rightLimit = canvas.width - (ch.Bx);
    const bottomLimit = canvas.height - (ch.By);
    if (poX>rightLimit){
	poX=rightLimit;
    }
    if (poX<ch.Sx){
	poX=ch.Sx;
    }
    if (poY>bottomLimit){
	poY=bottomLimit;
    }
    if (poY<ch.Sy){
	poY=ch.Sy;
    }
    poX=poX+Xoffset;
    poY=poY+Yoffset;
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(img, poX, poY, x, y);
  };

  img.src = filename;
}
function jorge(posX, posY){
    drawPart("jorgeHead.png",J.Hx,J.Hy,posX, posY, 0, 0, J);
    drawPart("jorgeBody.png",J.Bodx,J.Body, posX, posY, JBodyOfs.at(0), JBodyOfs.at(1),J);
    drawPart("jorgePants.png",J.Bodx,J.Body, posX, posY, JPantsOfs.at(0), JPantsOfs.at(1),J);
    drawPart("jorgeBoots.png",J.Bodx,J.Body, posX, posY, JBootsOfs.at(0), JBootsOfs.at(1),J);
    drawPart("jorgeHand_L.png",J.Handx,J.Handy, posX, posY, JHandLOfs.at(0), JHandLOfs.at(1),J);
    drawPart("jorgeHand_R.png",J.Handx,J.Handy, posX, posY, JHandROfs.at(0), JHandROfs.at(1),J);

    //format= drawPart(name-of-file, width-of-sprite, height-of-sprite, relative-position-x, relative-position-y, x-offset, y-offset, character name);
}

drawPart("blankB.png", canvas.width, canvas.height, 0, 0, 0, 0, B);
//this draws the background to be black.

jorge(Jpos.x, Jpos.y);
