/* ==========================================
   GALLERY SECTION - PREMIUM V2
   Author : Raunak
========================================== */

const photoCards = document.querySelectorAll(".photo-card");

// ==============================
// CREATE LIGHTBOX
// ==============================

const lightbox = document.createElement("div");
lightbox.className = "lightbox";

const lightboxImg = document.createElement("img");

const closeBtn = document.createElement("span");
closeBtn.className = "close-btn";
closeBtn.innerHTML = "&times;";

const prevBtn = document.createElement("span");
prevBtn.className = "prev";
prevBtn.innerHTML = "❮";

const nextBtn = document.createElement("span");
nextBtn.className = "next";
nextBtn.innerHTML = "❯";

lightbox.appendChild(closeBtn);
lightbox.appendChild(prevBtn);
lightbox.appendChild(lightboxImg);
lightbox.appendChild(nextBtn);

document.body.appendChild(lightbox);

// ==============================
// IMAGE ARRAY
// ==============================

let currentIndex = 0;

const images = [];

photoCards.forEach(card => {

    const img = card.querySelector("img");

    if (img) {

        images.push(img.src);

    }

});

// ==============================
// OPEN IMAGE
// ==============================

function openImage(index){

    currentIndex = index;

    lightbox.classList.add("active");

    lightboxImg.src = images[currentIndex];

}

// ==============================
// PHOTO CLICK
// ==============================

photoCards.forEach((card,index)=>{

    card.addEventListener("click",()=>{

        openImage(index);

    });

});

// ==============================
// CLOSE
// ==============================

closeBtn.addEventListener("click",()=>{

    lightbox.classList.remove("active");

});

lightbox.addEventListener("click",(e)=>{

    if(e.target===lightbox){

        lightbox.classList.remove("active");

    }

});

// ==============================
// NEXT
// ==============================

nextBtn.addEventListener("click",(e)=>{

    e.stopPropagation();

    currentIndex++;

    if(currentIndex>=images.length){

        currentIndex=0;

    }

    lightboxImg.src=images[currentIndex];

});

// ==============================
// PREVIOUS
// ==============================

prevBtn.addEventListener("click",(e)=>{

    e.stopPropagation();

    currentIndex--;

    if(currentIndex<0){

        currentIndex=images.length-1;

    }

    lightboxImg.src=images[currentIndex];

});

// ==============================
// KEYBOARD SUPPORT
// ==============================

document.addEventListener("keydown",(e)=>{

    if(!lightbox.classList.contains("active")) return;

    if(e.key==="Escape"){

        lightbox.classList.remove("active");

    }

    if(e.key==="ArrowRight"){

        nextBtn.click();

    }

    if(e.key==="ArrowLeft"){

        prevBtn.click();

    }

});

// ==============================
// SMALL HOVER ANIMATION
// ==============================

photoCards.forEach(card=>{

    card.addEventListener("mouseenter",()=>{

        card.animate(

            [

                {

                    transform:"translateY(8px) scale(.98)"

                },

                {

                    transform:"translateY(0px) scale(1)"

                }

            ],

            {

                duration:300,

                fill:"forwards"

            }

        );

    });

});

// ==============================
// LOADED
// ==============================

console.log("📸 Premium Gallery Loaded Successfully ❤️");