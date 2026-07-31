/* ==========================================
   GRAND FINALE
========================================== */

const loveBtn = document.getElementById("loveBtn");

if(loveBtn){

loveBtn.addEventListener("click",()=>{

// Fireworks

if(typeof confetti!=="undefined"){

const duration=3000;

const end=Date.now()+duration;

(function frame(){

confetti({

particleCount:6,

angle:60,

spread:60,

origin:{x:0}

});

confetti({

particleCount:6,

angle:120,

spread:60,

origin:{x:1}

});

if(Date.now()<end){

requestAnimationFrame(frame);

}

})();

}

// Floating Hearts

for(let i=0;i<60;i++){

setTimeout(()=>{

const heart=document.createElement("div");

heart.className="final-heart";

heart.innerHTML="❤️";

heart.style.left=Math.random()*100+"vw";

heart.style.fontSize=(18+Math.random()*35)+"px";

heart.style.animationDuration=(4+Math.random()*3)+"s";

document.body.appendChild(heart);

setTimeout(()=>{

heart.remove();

},7000);

},i*120);

}

// Final Message

setTimeout(()=>{

const card=document.querySelector(".final-card");

card.innerHTML=`

<h1 style="font-size:70px;">❤️</h1>

<h2>Happy Birthday Eshu Ji</h2>

<p>

May your life always be filled with

love,

happiness,

peace,

and success.

<br><br>

Thank you for visiting this little surprise.

<br><br>

<b>Made with ❤️ by Raunak</b>

</p>

`;

},2500);

});

}

console.log("🎆 Grand Finale Loaded");