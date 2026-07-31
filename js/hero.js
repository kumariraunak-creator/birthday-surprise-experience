/* ==========================================
   HERO SECTION - PREMIUM V2
   Author : Raunak
========================================== */

window.addEventListener("load", () => {

    // ==========================
    // PRELOADER
    // ==========================

    const preloader = document.getElementById("preloader");
    const progress = document.getElementById("progress");
    const percent = document.getElementById("percent");

    let value = 0;

    const loader = setInterval(() => {

        value++;

        if (progress) progress.style.width = value + "%";
        if (percent) percent.innerHTML = value + "%";

        if (value >= 100) {

            clearInterval(loader);

            setTimeout(() => {

                gsap.to(preloader, {

                    opacity: 0,
                    duration: 1,

                    onComplete: () => {

                        preloader.style.display = "none";

                        startHero();

                    }

                });

            }, 500);

        }

    }, 20);

});


// ==========================
// HERO INTRO
// ==========================

function startHero(){

    gsap.from(".glass",{

        y:80,

        opacity:0,

        duration:1.5,

        ease:"power4.out"

    });

    gsap.from(".hero h1",{

        y:50,

        opacity:0,

        delay:.3,

        duration:1

    });

    gsap.from(".hero h2",{

        scale:.8,

        opacity:0,

        delay:.7,

        duration:1

    });

    gsap.from(".buttons button",{

        y:40,

        opacity:0,

        stagger:.2,

        delay:1,

        duration:.8

    });

    new Typed("#typed",{

        strings:[

            "Happy Birthday, Eshu Ji ❤️",

            "You are the most beautiful chapter of my life.",

            "Every surprise ahead is made only for you.",

            "Let's make today unforgettable."

        ],

        typeSpeed:55,

        backSpeed:28,

        backDelay:2500,

        loop:true

    });

}

// ==========================
// STARS
// ==========================

const stars=document.getElementById("stars");

if(stars){

for(let i=0;i<250;i++){

const star=document.createElement("div");

star.className="star";

star.style.left=Math.random()*100+"vw";

star.style.top=Math.random()*100+"vh";

star.style.animationDelay=Math.random()*4+"s";

star.style.animationDuration=(2+Math.random()*4)+"s";

stars.appendChild(star);

}

}

// ==========================
// FLOATING HEARTS
// ==========================

const hearts=document.getElementById("hearts");

function createHeart(){

if(!hearts) return;

const heart=document.createElement("div");

heart.className="heart";

heart.innerHTML="❤";

heart.style.left=Math.random()*100+"vw";

heart.style.fontSize=(15+Math.random()*20)+"px";

heart.style.animationDuration=(5+Math.random()*5)+"s";

hearts.appendChild(heart);

setTimeout(()=>{

heart.remove();

},10000);

}

setInterval(createHeart,450);

// ==========================
// SHOOTING STARS
// ==========================

const shooting=document.getElementById("shooting-stars");

function shootingStar(){

if(!shooting) return;

const s=document.createElement("div");

s.style.position="absolute";

s.style.width="120px";

s.style.height="2px";

s.style.background="linear-gradient(90deg,#fff,transparent)";

s.style.left=Math.random()*80+"vw";

s.style.top=Math.random()*40+"vh";

s.style.transform="rotate(-25deg)";

s.style.opacity="1";

shooting.appendChild(s);

s.animate([

{

transform:"translate(0,0) rotate(-25deg)",

opacity:1

},

{

transform:"translate(-250px,250px) rotate(-25deg)",

opacity:0

}

],{

duration:1500

});

setTimeout(()=>{

s.remove();

},1600);

}

setInterval(shootingStar,5000);

// ==========================
// MUSIC
// ==========================

const musicBtn=document.getElementById("musicBtn");

const music=new Audio("music/song.mp3");

music.loop=true;

music.volume=.5;

let playing=false;

if(musicBtn){

musicBtn.addEventListener("click",()=>{

if(!playing){

music.play();

musicBtn.innerHTML="⏸ Pause Music";

playing=true;

}

else{

music.pause();

musicBtn.innerHTML="🎵 Music";

playing=false;

}

});

}

// ==========================
// JOURNEY BUTTON
// ==========================

const journey=document.getElementById("journeyBtn");

if(journey){

journey.addEventListener("click",()=>{

document.getElementById("letter").scrollIntoView({

behavior:"smooth"

});

});

}

// ==========================
// PARALLAX
// ==========================

const glass=document.querySelector(".glass");

document.addEventListener("mousemove",(e)=>{

if(!glass) return;

const x=(e.clientX/window.innerWidth-.5)*10;

const y=(e.clientY/window.innerHeight-.5)*10;

glass.style.transform=

`rotateY(${x}deg) rotateX(${-y}deg)`;

});

document.addEventListener("mouseleave",()=>{

if(!glass) return;

glass.style.transform="rotateX(0deg) rotateY(0deg)";

});

console.log("❤️ Premium Hero Loaded Successfully ❤️");

function createShootingStar(){

    const container=document.getElementById("shooting-stars");

    if(!container) return;

    const star=document.createElement("div");

    star.className="shooting-star";

    star.style.left=Math.random()*90+"vw";

    star.style.top=Math.random()*30+"vh";

    container.appendChild(star);

    star.animate([

        {
            transform:"translate(0,0) rotate(-35deg)",
            opacity:1
        },

        {
            transform:"translate(-500px,500px) rotate(-35deg)",
            opacity:0
        }

    ],{

        duration:1800,
        easing:"ease-out"

    });

    setTimeout(()=>{

        star.remove();

    },1800);

}

setInterval(createShootingStar,6000);