/* ===========================
   OUR FOREVER
   Suhani ❤️ Tanu
=========================== */

// Loader

window.addEventListener("load", function () {

setTimeout(function () {

document.getElementById("loader").style.opacity = "0";

setTimeout(function () {

document.getElementById("loader").style.display = "none";

},1000);

},2000);

});

// Typewriter

const text = "Suhani ❤️ Tanu";

let i = 0;

function typingEffect(){

if(i < text.length){

document.querySelector(".typing").innerHTML += text.charAt(i);

i++;

setTimeout(typingEffect,120);

}

}

typingEffect();

// Music + Scroll

document.getElementById("startBtn").addEventListener("click",function(){

document.getElementById("gallery").scrollIntoView({

behavior:"smooth"

});

const music=document.getElementById("music");

music.play().catch(()=>{});

});

// Photo Slideshow

const photos=[

"images/photo1.jpeg",

"images/photo2.jpeg",

"images/photo3.jpeg",

"images/photo4.jpeg",

"images/photo5.jpeg",

"images/photo6.jpeg",

"images/photo7.jpeg",

"images/photo8.jpeg",

"images/photo9.jpeg"

];

let current=0;

setInterval(function(){

current++;

if(current>=photos.length){

current=0;

}

document.getElementById("slide").src=photos[current];

},3000);

// Letter

function openLetter(){

const box=document.getElementById("letterBox");

box.style.display="block";

box.scrollIntoView({

behavior:"smooth"

});

}

// Celebration

function confettiStart(){

for(let i=0;i<60;i++){

let heart=document.createElement("div");

heart.innerHTML=["❤️","💖","💕","🤍"][Math.floor(Math.random()*4)];

heart.style.position="fixed";

heart.style.left=Math.random()*100+"vw";

heart.style.top="-40px";

heart.style.fontSize=(20+Math.random()*25)+"px";

heart.style.zIndex="999";

heart.style.transition="transform 5s linear, opacity 5s linear";

document.body.appendChild(heart);

setTimeout(()=>{

heart.style.transform="translateY(110vh) rotate(720deg)";

heart.style.opacity="0";

},100);

setTimeout(()=>{

heart.remove();

},5200);

}

alert("💖 Happy Friendship Day Tanu! 💖\n\nFrom Your Suhani ❤️");

}

// Secret Surprise

let clickCount=0;

document.querySelector(".ending h1").addEventListener("click",function(){

clickCount++;

if(clickCount==5){

alert("🌸 Secret Unlocked 🌸\n\nSome souls meet by chance,\nbut stay forever by choice.\n\nLove you Bestie ❤️");

clickCount=0;

}

});