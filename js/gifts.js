const titles=[

"❤️ A Message",

"🌹 A Wish",

"😂 A Funny Memory",

"💖 A Promise",

"⭐ A Dream",

"🎂 Final Gift"

];

const messages=[

"You are my favorite person in the entire world.",

"I pray every dream of yours comes true.",

"I still smile whenever I remember our funniest moments together.",

"I'll always support you and stand beside you.",

"I can't wait to create many more memories with you.",

"Happy Birthday Baby ❤️ Thank you for being you."

];

let opened=0;

let openedBox=[false,false,false,false,false,false];

const popup=document.getElementById("popup");

const title=document.getElementById("title");

const message=document.getElementById("message");

const nextBtn=document.getElementById("nextBtn");

function openGift(box,index){

if(openedBox[index]) return;

openedBox[index]=true;

opened++;

box.innerHTML="❤️";

box.style.transform="scale(1.2)";

title.innerHTML=titles[index];

message.innerHTML=messages[index];

popup.style.display="flex";

if(opened===6){

nextBtn.style.display="block";

}

}

function closePopup(){

popup.style.display="none";

}

function nextPage(){

window.location="game.html";

}