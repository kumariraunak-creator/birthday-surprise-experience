const gameArea=document.getElementById("gameArea");

const scoreText=document.getElementById("score");

const nextBtn=document.getElementById("nextBtn");

let score=0;

function createHeart(){

const heart=document.createElement("div");

heart.className="heart";

heart.innerHTML="❤️";

heart.style.left=Math.random()*90+"vw";

heart.style.animationDuration=(2+Math.random()*2)+"s";

gameArea.appendChild(heart);

heart.onclick=function(){

score++;

scoreText.innerHTML=score;

heart.remove();

if(score>=15){

clearInterval(game);

nextBtn.style.display="inline-block";

}

}

setTimeout(()=>{

heart.remove();

},4000);

}

const game=setInterval(createHeart,500);

nextBtn.onclick=function(){

window.location="finale.html";

}