const popup=document.getElementById("popup");

const popupImg=document.getElementById("popupImg");

const caption=document.getElementById("caption");

function openImage(img,text){

popup.style.display="flex";

popupImg.src=img.src;

caption.innerHTML=text;

}

function closeImage(){

popup.style.display="none";

}

function nextPage(){

window.location="timeline.html";

}