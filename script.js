// script.js

const messages = [

"Espero que hoy sonrías muchísimo y que todo te salga bonito 🌸",

"Que tengas un día lleno de tranquilidad, alegría y muchas cosas lindas ✨",

"Recuerda que eres alguien muy especial y valiosa 💖",

"Ojalá hoy recibas abrazos, buenas noticias y momentos felices ☀",

"Que hoy tu corazón esté tranquilo y tu sonrisa brille muchísimo 🌷",

"Espero que hoy tengas motivos bonitos para sentirte feliz 💫",

"Solo quería desearle un hermoso día a la niña más linda ✨",

"Que tengas energía, paz y muchos momentos bonitos hoy 💕",

"No olvides lo increíble que eres incluso en los días simples 🌙",

"Espero que hoy el mundo te trate tan bonito como tú mereces 💖"

];

const message = document.getElementById("message");
const changeBtn = document.getElementById("changeBtn");
const musicBtn = document.getElementById("musicBtn");
const music = document.getElementById("music");

let current = 0;
let playing = false;

// Cambiar mensaje
changeBtn.addEventListener("click", () => {

  current++;

  if(current >= messages.length){
    current = 0;
  }

  message.style.opacity = "0";

  setTimeout(() => {

    message.innerText = messages[current];

    message.style.opacity = "1";

  },250);

});

// Música
musicBtn.addEventListener("click", () => {

  if(!playing){

    music.play();

    musicBtn.innerText = "Pausar 🎵";

    playing = true;

  }else{

    music.pause();

    musicBtn.innerText = "Música 🎵";

    playing = false;

  }

});