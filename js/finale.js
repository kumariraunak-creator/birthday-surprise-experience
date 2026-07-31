const text = `

Out of billions of people...

My heart chose you.

And if I had to choose again...

I'd still choose you.

Every.

Single.

Time.

❤️

Happy Birthday Baby.

`;

const typing=document.getElementById("typing");

const button=document.getElementById("loveBtn");

let i=0;

function type(){

if(i<text.length){

typing.innerHTML+=text.charAt(i);

i++;

setTimeout(type,60);

}

else{

button.style.display="inline-block";

}

}

type();

button.onclick=function(){

document.querySelector(".container").style.display="none";

document.getElementById("secretPage").style.display="block";

}