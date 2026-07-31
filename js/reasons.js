const reasons = [

"Because your smile makes my day brighter.",

"Because you always make me feel safe.",

"Because your voice calms my heart.",

"Because you believe in me.",

"Because you make ordinary moments special.",

"Because your hugs feel like home.",

"Because you always support me.",

"Because you understand me without words.",

"Because your happiness means everything to me.",

"Because you make me laugh.",

"Because you're my favorite notification.",

"Because every memory with you is precious.",

"Because you inspire me.",

"Because you're kind.",

"Because you make me feel loved.",

"Because you're my comfort.",

"Because I can be myself with you.",

"Because you're patient.",

"Because you make life beautiful.",

"Because you're you."

];

const reason=document.getElementById("reason");
const number=document.getElementById("number");
const btn=document.getElementById("nextBtn");

let index=0;

reason.innerHTML=reasons[index];

btn.onclick=()=>{

index++;

if(index<reasons.length){

reason.innerHTML=reasons[index];

number.innerHTML=`Reason #${index+1}`;

}else{

window.location="gifts.html";

}

}