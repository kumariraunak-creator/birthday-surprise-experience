/* ==========================================
   ENVELOPE SECTION - PREMIUM V2
   Author : Raunak
========================================== */

const envelope = document.getElementById("envelope");
const letterText = document.getElementById("letterText");

let opened = false;

const message = `Dear Eshu Ji ❤️,

Happy Birthday to the most special person in my life.

Today is not just your birthday...
It's a celebration of your smile,
your kindness,
and every beautiful memory we've created together.

Thank you for always being there.

I hope this year brings you endless happiness,
good health,
success,
and countless reasons to smile.

May all your dreams come true.

Always remember...

No matter what happens,

I'll always pray for your happiness.

Happy Birthday once again. 🎂❤️

With Lots of Love,

Raunak ❤️`;


// ==============================
// TYPEWRITER
// ==============================

function typeWriter(text, element, speed = 35) {

    let index = 0;

    element.innerHTML = "";

    function typing() {

        if (index < text.length) {

            element.innerHTML += text.charAt(index);

            index++;

            setTimeout(typing, speed);

        }

    }

    typing();

}


// ==============================
// ENVELOPE OPEN
// ==============================

if (envelope) {

    envelope.addEventListener("click", () => {

        if (opened) return;

        opened = true;

        envelope.classList.add("open");

        // Confetti

        if (typeof confetti !== "undefined") {

            confetti({

                particleCount:180,

                spread:90,

                origin:{
                    y:0.6
                }

            });

        }

        // Letter Typing

        setTimeout(() => {

            typeWriter(message, letterText);

        }, 900);

    });

}


// ==============================
// LETTER GLOW
// ==============================

if(letterText){

    letterText.style.opacity="1";

}


// ==============================
// AUTO SCROLL TO GALLERY
// ==============================

setTimeout(()=>{

    const gallery=document.getElementById("gallery");

    if(gallery && opened){

        setTimeout(()=>{

            gallery.scrollIntoView({

                behavior:"smooth"

            });

        },18000);

    }

},1000);


// ==============================
// CONSOLE
// ==============================

console.log("💌 Premium Envelope Loaded");