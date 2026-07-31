const lines = document.querySelectorAll(".line");

const button = document.getElementById("continueBtn");

let current = 0;

function showNext(){

    if(current < lines.length-1){

        lines[current].classList.remove("active");

        lines[current].style.display="none";

        current++;

        lines[current].style.display="block";

        lines[current].classList.add("active");

    }

    else{

        button.style.display="inline-block";

    }

}

lines.forEach(line=>{

    line.style.display="none";

});

lines[0].style.display="block";

lines[0].classList.add("active");

setInterval(showNext,3500);

button.onclick=function(){

    window.location="../index.html";

}