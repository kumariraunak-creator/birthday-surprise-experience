const message = `Dear Baby ❤️,

Happy Birthday to the most precious person in my life.

I don't know if words will ever be enough to tell you how much you mean to me, but today I wanted to try.

Thank you for every smile you gave me.
Thank you for every moment we shared.
Thank you for being my peace, my happiness and my safe place.

I hope this birthday fills your life with love, success and endless happiness.

I promise to stand beside you, support you and celebrate every little victory with you.

You deserve the world, Baby.

Happy Birthday once again.

I Love You Forever ❤️

— Yours,
Raunak`;

const text = document.getElementById("text");

const btn = document.getElementById("nextBtn");

let i = 0;

function typing(){

if(i < message.length){

text.innerHTML += message.charAt(i);

i++;

setTimeout(typing,40);

}

else{

btn.style.display="block";

}

}

typing();

btn.onclick=()=>{

window.location="gallery.html";

}