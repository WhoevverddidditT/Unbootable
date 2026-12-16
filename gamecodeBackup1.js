const canvas = document.getElementById("Canvas");
const ctx = canvas.getContext("2d");
const JBodyOfs=[18,74];
const JPantsOfs=[18,104];
const JBootsOfs=[18,128];
let J={Hx:100,Hy:100,Bodx:64,Body:64,};
let Jpos={x:0,y:0};
function resizeCanvas() {
  const parent = canvas.parentElement;
  const rect = parent.getBoundingClientRect();
  canvas.width = rect.width;
  canvas.height = rect.height;
}

resizeCanvas();

function drawCharacter(filename, x, y,poX,poY, Xoffset, Yoffset) {
  const img = new Image();

  img.onload = () => {
    const rightLimit = canvas.width - 77;
    const bottomLimit = canvas.height - 64;
    if (poX>rightLimit){
	poX=rightLimit;
    }
    if (poX<0){
	poX=0;
    }
    if (poY>bottomLimit){
	poY=bottomLimit;
    }
    if (poY<0){
	poY=0;
    }
    poX=poX+Xoffset;
    poY=poY+Yoffset;
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(img, poX, poY, x, y);
  };

  img.src = filename;
}

drawCharacter("jorgeHead.png",J.Hx,J.Hy,Jpos.x, Jpos.y, 0, 0);
drawCharacter("jorgeBody.png",J.Bodx,J.Body,Jpos.x, Jpos.y, JBodyOfs.at(0), JBodyOfs.at(1));
drawCharacter("jorgePants.png",J.Bodx,J.Body,Jpos.x, Jpos.y, JPantsOfs.at(0), JPantsOfs.at(1));
drawCharacter("jorgeBoots.png",J.Bodx,J.Body,Jpos.x, Jpos.y, JBootsOfs.at(0), JBootsOfs.at(1));
//format= drawCharacter(name-of-file, width-of-sprite, height-of-sprite, relative-position-x, relative-position-y, x-offset, y-offset);
