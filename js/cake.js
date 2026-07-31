const blowBtn=document.getElementById("blowBtn");
const flames=document.querySelectorAll(".flame");
const wish=document.getElementById("wishMessage");

let blown=false;

function blowCandles(){

    if(blown) return;

    blown=true;

    flames.forEach(f=>f.classList.add("off"));

    if(typeof confetti!=="undefined"){

        confetti({

            particleCount:300,

            spread:180,

            origin:{y:.6}

        });

    }

    wish.innerHTML="🎉 Happy Birthday Eshu Ji ❤️<br>Wish Granted ✨";

}

if(blowBtn){

    blowBtn.addEventListener("click",blowCandles);

}

// Microphone Support

if(navigator.mediaDevices){

navigator.mediaDevices.getUserMedia({audio:true})

.then(stream=>{

const audioContext=new AudioContext();

const analyser=audioContext.createAnalyser();

const mic=audioContext.createMediaStreamSource(stream);

mic.connect(analyser);

const data=new Uint8Array(analyser.frequencyBinCount);

function detect(){

analyser.getByteFrequencyData(data);

const volume=data.reduce((a,b)=>a+b)/data.length;

if(volume>45){

blowCandles();

}

requestAnimationFrame(detect);

}

detect();

})

.catch(()=>{

console.log("Microphone permission denied.");

});

}