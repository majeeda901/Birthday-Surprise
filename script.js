const music = document.getElementById("birthdayMusic");
const gift = document.getElementById("gift");
const giftContainer = document.getElementById("giftContainer");
const message = document.getElementById("message");
const typing = document.getElementById("typing");

const text =
"🎉 Happy Birthday Muni Swamy❤️ 🎉";


gift.addEventListener("click", () => {

    giftContainer.style.display = "none";

    music.play();
    confetti({
        particleCount: 250,
        spread: 100,
        origin: { y: 0.6 }
    });

    message.classList.remove("hidden");
    message.classList.add("show");

    let i = 0;

    function typeWriter(){

        if(i < text.length){

            typing.innerHTML += text.charAt(i);

            i++;

            setTimeout(typeWriter,100);

        }

    }

    typeWriter();

});

function createHeart(){

    const heart = document.createElement("div");

    heart.classList.add("heart");

    heart.innerHTML = "❤️";

    heart.style.left = Math.random()*100+"vw";

    heart.style.animationDuration = (Math.random()*3+3)+"s";

    document.querySelector(".hearts").appendChild(heart);

    setTimeout(()=>{

        heart.remove();

    },6000);

}

setInterval(createHeart,300);

function createBalloon(){

    const balloon = document.createElement("div");

    balloon.classList.add("balloon");

    const colors = [
        "#ff4d6d",
        "#ffbe0b",
        "#3a86ff",
        "#06d6a0",
        "#8338ec",
        "#fb5607"
    ];

    balloon.style.background =
        colors[Math.floor(Math.random()*colors.length)];

    balloon.style.left = Math.random()*100 + "vw";

    balloon.style.animationDuration =
        (Math.random()*4+5) + "s";

    document.querySelector(".balloons").appendChild(balloon);

    setTimeout(()=>{
        balloon.remove();
    },9000);

}
setInterval(createBalloon,700);