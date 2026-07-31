const events=document.querySelectorAll(".event");

events.forEach((event,index)=>{

event.style.animationDelay=`${index*0.5}s`;

});

function nextPage(){

window.location="reasons.html";

}