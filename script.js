const hearts=document.querySelector(".hearts");

function createHeart(){

const heart=document.createElement("div");

heart.classList.add("heart");

heart.innerHTML="❤️";

heart.style.left=Math.random()*100+"vw";

heart.style.fontSize=(20+Math.random()*30)+"px";

heart.style.animationDuration=(5+Math.random()*5)+"s";

hearts.appendChild(heart);

setTimeout(()=>{

heart.remove();

},9000);

}

setInterval(createHeart,300);

const musicBtn=document.getElementById("musicBtn");

const surpriseBtn=document.getElementById("surpriseBtn");

// Add your music file in music folder
const music=new Audio("music/song.mp3");

music.loop=true;

musicBtn.onclick=()=>{

music.play();

musicBtn.innerHTML="❤️ Playing...";

};

surpriseBtn.onclick=()=>{

window.location="pages/letter.html";

};