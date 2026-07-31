/* ==========================================
   GIFTS SECTION - PREMIUM V2
   Author : Raunak
========================================== */

const giftBoxes = document.querySelectorAll(".gift-box");

const giftMessages = [

`💖
You are the most beautiful
part of my life.

Happy Birthday Eshu Ji ❤️`,

`🌹
May your smile always
shine brighter than
the stars.

Stay Happy Forever ❤️`,

`🎂
I hope every dream
you have comes true.

Happy Birthday My
Favorite Person ❤️`

];

// ==============================
// OPEN GIFT
// ==============================

giftBoxes.forEach((gift,index)=>{

    // Create Message Box

    const msg=document.createElement("div");

    msg.className="gift-message";

    msg.innerHTML=giftMessages[index];

    gift.appendChild(msg);

    gift.addEventListener("click",()=>{

        // Prevent Multiple Opens

        if(gift.classList.contains("open")) return;

        // Open Gift

        gift.classList.add("open");

        // Confetti

        if(typeof confetti!=="undefined"){

            confetti({

                particleCount:180,

                spread:90,

                startVelocity:35,

                origin:{
                    y:.6
                }

            });

        }

        // Bounce Animation

        gift.animate(

        [

            {

                transform:"scale(.9)"

            },

            {

                transform:"scale(1.08)"

            },

            {

                transform:"scale(1)"

            }

        ],

        {

            duration:500,

            easing:"ease-out"

        });

    });

});

// ==============================
// FLOATING SPARKLES
// ==============================

function createSparkle(){

    const sparkle=document.createElement("div");

    sparkle.innerHTML="✨";

    sparkle.style.position="fixed";

    sparkle.style.left=Math.random()*100+"vw";

    sparkle.style.top=(80+Math.random()*20)+"vh";

    sparkle.style.fontSize=(12+Math.random()*18)+"px";

    sparkle.style.pointerEvents="none";

    sparkle.style.opacity=".8";

    sparkle.style.zIndex="999";

    document.body.appendChild(sparkle);

    sparkle.animate(

    [

        {

            transform:"translateY(0) scale(1)",

            opacity:1

        },

        {

            transform:"translateY(-120px) scale(2)",

            opacity:0

        }

    ],

    {

        duration:2500,

        easing:"ease-out"

    });

    setTimeout(()=>{

        sparkle.remove();

    },2500);

}

setInterval(createSparkle,1800);

// ==============================
// CONSOLE
// ==============================

console.log("🎁 Premium Gifts Loaded Successfully ❤️");