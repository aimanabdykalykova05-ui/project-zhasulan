// ======================================
// PROJECT ZHASULAN
// ======================================

// ----------------------------
// LOADER
// ----------------------------

const loader = document.getElementById("loader");
const progressBar = document.querySelector(".progress-bar");

let progress = 0;

const loading = setInterval(() => {

    progress++;

    progressBar.style.width = progress + "%";

    if (progress >= 100) {

        clearInterval(loading);

        setTimeout(() => {

            loader.style.opacity = "0";
            loader.style.visibility = "hidden";

        }, 500);

    }

}, 25);


// ----------------------------
// TYPING TITLE
// ----------------------------

const title = "С Днём рождения,\nЖасулан көке ❤️";

const typingTitle = document.getElementById("typingTitle");

let titleIndex = 0;

function typeTitle() {

    if (titleIndex < title.length) {

        const char = title.charAt(titleIndex);

        if (char === "\n") {

            typingTitle.innerHTML += "<br>";

        } else {

            typingTitle.innerHTML += char;

        }

        titleIndex++;

        setTimeout(typeTitle, 70);

    }

}

setTimeout(typeTitle, 1200);


// ----------------------------
// STARS
// ----------------------------

const stars = document.getElementById("stars");

for (let i = 0; i < 120; i++) {

    const star = document.createElement("div");

    star.classList.add("star");

    const size = Math.random() * 3 + 1;

    star.style.width = size + "px";
    star.style.height = size + "px";

    star.style.left = Math.random() * 100 + "%";
    star.style.top = Math.random() * 100 + "%";

    star.style.animationDuration =
        (Math.random() * 4 + 2) + "s";

    star.style.animationDelay =
        Math.random() * 5 + "s";

    stars.appendChild(star);

}


// ----------------------------
// START BUTTON
// ----------------------------

document
.getElementById("startJourney")
.addEventListener("click", () => {

    document
        .getElementById("story")
        .scrollIntoView({

            behavior: "smooth"

        });

});


// ----------------------------
// SCROLL ANIMATION
// ----------------------------

const hiddenElements = document.querySelectorAll(

    ".section-box, .question-box, .gallery, .cards, .timeline, .video-container, .letter-box, .wish-grid, .quote-box, .final-message, .end-box"

);

hiddenElements.forEach(el => {

    el.classList.add("hidden");

});

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

        }

    });

}, {

    threshold: 0.2

});

hiddenElements.forEach(el => observer.observe(el));
// ======================================
// ANSWERS
// ======================================

const answers = document.querySelectorAll(".answer");

answers.forEach(answer => {

    answer.addEventListener("click", () => {

        const parent = answer.parentElement;

        parent.querySelectorAll(".answer").forEach(btn => {

            btn.disabled = true;

            btn.style.opacity = "0.6";

        });

        answer.style.opacity = "1";
        answer.style.background =
            "linear-gradient(135deg,#22c55e,#16a34a)";

        answer.innerHTML = "❤️ Отличный выбор ❤️";

    });

});


// ======================================
// GIFT POPUP
// ======================================

const giftButton = document.getElementById("giftButton");

const giftPopup = document.getElementById("giftPopup");

giftButton.addEventListener("click", () => {

    giftPopup.classList.add("active");

});


// ======================================
// GIFT OPEN
// ======================================

const giftBox = document.querySelector(".gift-box");

const openLetter =
document.getElementById("openLetter");

openLetter.addEventListener("click", () => {

    giftBox.classList.add("open");

    setTimeout(() => {

        giftPopup.classList.remove("active");

        document
            .getElementById("letterSection")
            .scrollIntoView({

                behavior: "smooth"

            });

    }, 1200);

});


// ======================================
// LETTER
// ======================================

const letter = `

Дорогой Жасулан көке ❤️

Если ты сейчас читаешь эти строки,
значит ты прошёл весь этот небольшой путь.

Я очень долго думала,
что подарить тебе.

И поняла,
что самые дорогие подарки
нельзя купить.

Их можно сделать
только от всего сердца.

Поэтому появился этот сайт.

Спасибо тебе
за заботу.

Спасибо за поддержку.

Спасибо за доброту.

Спасибо
за все счастливые моменты.

Я очень рада,
что именно ты —
мой брат.

Я желаю тебе
крепкого здоровья,
огромного счастья,
любви,
удачи,
исполнения всех желаний
и бесконечно счастливой жизни.

Пусть каждый день
приносит тебе радость.

Я очень тебя люблю.

❤️

С любовью,

твоя сестра Айман ❤️

`;

const letterText =
document.getElementById("letterText");

let index = 0;

let started = false;

function typeLetter() {

    if (index < letter.length) {

        letterText.innerHTML +=
            letter.charAt(index);

        index++;

        setTimeout(typeLetter, 35);

    }

}

const letterObserver = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting && !started) {

            started = true;

            letterText.innerHTML = "";

            typeLetter();

        }

    });

}, {

    threshold: 0.45

});

letterObserver.observe(

    document.getElementById("letterSection")

);
// ======================================
// HERO PARALLAX
// ======================================

const heroBox = document.querySelector(".hero-box");

document.addEventListener("mousemove", (e) => {

    if (!heroBox) return;

    const x = (window.innerWidth / 2 - e.clientX) / 45;
    const y = (window.innerHeight / 2 - e.clientY) / 45;

    heroBox.style.transform =
        `rotateY(${x}deg) rotateX(${-y}deg)`;

});

document.addEventListener("mouseleave", () => {

    if (!heroBox) return;

    heroBox.style.transform =
        "rotateY(0deg) rotateX(0deg)";

});


// ======================================
// PHOTO FULLSCREEN
// ======================================

const photos = document.querySelectorAll(".photo img");

photos.forEach(photo => {

    photo.addEventListener("click", () => {

        if (photo.requestFullscreen) {

            photo.requestFullscreen();

        }

    });

});


// ======================================
// FINISH BUTTON
// ======================================

const finishButton =
document.getElementById("finishButton");

finishButton.addEventListener("click", () => {

    launchConfetti();

    finishButton.innerHTML =
    "❤️ Спасибо, Жасулан көке ❤️";

});


// ======================================
// HEARTS
// ======================================

function createHeart(){

    const heart = document.createElement("div");

    heart.innerHTML = "❤️";

    heart.style.position = "fixed";
    heart.style.left = Math.random()*100 + "vw";
    heart.style.bottom = "-40px";
    heart.style.fontSize =
        (20 + Math.random()*20) + "px";
    heart.style.pointerEvents = "none";
    heart.style.zIndex = "9999";
    heart.style.transition = "4s linear";

    document.body.appendChild(heart);

    requestAnimationFrame(()=>{

        heart.style.transform =
            `translateY(-110vh) rotate(${Math.random()*360}deg)`;

        heart.style.opacity = "0";

    });

    setTimeout(()=>{

        heart.remove();

    },4000);

}

setInterval(createHeart,1500);


// ======================================
// CONFETTI
// ======================================

const canvas =
document.getElementById("confettiCanvas");

const ctx =
canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

window.addEventListener("resize",()=>{

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

});

let confetti = [];

function random(min,max){

    return Math.random()*(max-min)+min;

}

function launchConfetti(){

    confetti = [];

    for(let i=0;i<220;i++){

        confetti.push({

            x:random(0,canvas.width),

            y:random(-canvas.height,0),

            w:random(6,12),

            h:random(8,18),

            speed:random(2,7),

            angle:random(0,360),

            rotate:random(-8,8)

        });

    }

    animateConfetti();

}

function animateConfetti(){

    ctx.clearRect(0,0,canvas.width,canvas.height);

    confetti.forEach(piece=>{

        piece.y += piece.speed;

        piece.x += Math.sin(piece.angle)*0.5;

        piece.angle += 0.03;

        ctx.save();

        ctx.translate(piece.x,piece.y);

        ctx.rotate(piece.angle);

        ctx.fillStyle =
        `hsl(${piece.x%360},90%,65%)`;

        ctx.fillRect(

            -piece.w/2,

            -piece.h/2,

            piece.w,

            piece.h

        );

        ctx.restore();

    });

    confetti =
    confetti.filter(

        p=>p.y<canvas.height+30

    );

    if(confetti.length){

        requestAnimationFrame(

            animateConfetti

        );

    }

}
// ======================================
// FLOATING PARTICLES
// ======================================

function createParticle(){

    const particle = document.createElement("div");

    particle.style.position = "fixed";

    particle.style.width =
        (2 + Math.random()*4) + "px";

    particle.style.height =
        particle.style.width;

    particle.style.borderRadius = "50%";

    particle.style.background =
        "rgba(255,255,255,.7)";

    particle.style.left =
        Math.random()*100 + "vw";

    particle.style.top = "100vh";

    particle.style.pointerEvents = "none";

    particle.style.zIndex = "-1";

    particle.style.transition =
        (6 + Math.random()*5) + "s linear";

    document.body.appendChild(particle);

    requestAnimationFrame(()=>{

        particle.style.transform =
            `translateY(-120vh) translateX(${Math.random()*120-60}px)`;

        particle.style.opacity = "0";

    });

    setTimeout(()=>{

        particle.remove();

    },11000);

}

setInterval(createParticle,350);


// ======================================
// BUTTON RIPPLE
// ======================================

document.querySelectorAll("button").forEach(button=>{

    button.addEventListener("click",(e)=>{

        const ripple =
        document.createElement("span");

        const size =
        Math.max(button.clientWidth,button.clientHeight);

        ripple.style.width =
        ripple.style.height =
        size+"px";

        ripple.style.position="absolute";

        ripple.style.borderRadius="50%";

        ripple.style.background=
        "rgba(255,255,255,.35)";

        ripple.style.left=
        (e.offsetX-size/2)+"px";

        ripple.style.top=
        (e.offsetY-size/2)+"px";

        ripple.style.transform="scale(0)";

        ripple.style.transition=".6s";

        ripple.style.pointerEvents="none";

        button.appendChild(ripple);

        requestAnimationFrame(()=>{

            ripple.style.transform="scale(4)";
            ripple.style.opacity="0";

        });

        setTimeout(()=>{

            ripple.remove();

        },600);

    });

});


// ======================================
// GIFT WINDOW ESC
// ======================================

document.addEventListener("keydown",(e)=>{

    if(e.key==="Escape"){

        giftPopup.classList.remove("active");

    }

});

giftPopup.addEventListener("click",(e)=>{

    if(e.target===giftPopup){

        giftPopup.classList.remove("active");

    }

});


// ======================================
// SMOOTH IMAGE APPEAR
// ======================================

const images =
document.querySelectorAll(".photo img");

images.forEach(img=>{

    img.loading="lazy";

});


// ======================================
// TITLE BLINK
// ======================================

setInterval(()=>{

    typingTitle.style.textShadow=

    "0 0 20px rgba(120,170,255,.8)";

    setTimeout(()=>{

        typingTitle.style.textShadow="none";

    },500);

},4000);


// ======================================
// SMALL GREETING
// ======================================

setTimeout(()=>{

    console.log(

"❤️ Добро пожаловать в Project Zhasulan ❤️"

    );

},1500);


// ======================================
// END
// ======================================
// ======================================
// FINAL OPTIMIZATION
// ======================================

// Убираем выделение кнопок после клика
document.querySelectorAll("button").forEach(button => {

    button.addEventListener("mouseup", () => {

        button.blur();

    });

});


// ======================================
// PHOTO ANIMATION
// ======================================

document.querySelectorAll(".photo").forEach((photo, index) => {

    photo.style.animation =
        `fadePhoto .8s ease ${index * 0.15}s forwards`;

});


// ======================================
// SECTION PARALLAX
// ======================================

window.addEventListener("scroll", () => {

    const scroll = window.scrollY;

    document.querySelectorAll(".gradient").forEach((item, i) => {

        item.style.transform =
            `translateY(${scroll * (0.03 + i * 0.02)}px)`;

    });

});


// ======================================
// HERO GLOW
// ======================================

setInterval(() => {

    heroBox.animate([

        {
            boxShadow:
            "0 20px 60px rgba(0,0,0,.35)"
        },

        {
            boxShadow:
            "0 20px 80px rgba(111,160,255,.45)"
        },

        {
            boxShadow:
            "0 20px 60px rgba(0,0,0,.35)"
        }

    ], {

        duration:2500

    });

},3500);


// ======================================
// RANDOM STAR FLASH
// ======================================

setInterval(()=>{

    const stars =
    document.querySelectorAll(".star");

    if(stars.length===0) return;

    const star =
    stars[Math.floor(Math.random()*stars.length)];

    star.animate([

        {

            transform:"scale(1)",

            opacity:.5

        },

        {

            transform:"scale(3)",

            opacity:1

        },

        {

            transform:"scale(1)",

            opacity:.5

        }

    ],{

        duration:800

    });

},500);


// ======================================
// THANK YOU MESSAGE
// ======================================

window.addEventListener("load",()=>{

    console.log(

`❤️
Project Zhasulan

Создано специально
для Жасулан көке

С любовью,
Айман ❤️`

    );

});


// ======================================
// FINISH BUTTON EFFECT
// ======================================

finishButton.addEventListener("mouseenter",()=>{

    finishButton.animate([

        {

            transform:"translateY(0)"

        },

        {

            transform:"translateY(-8px)"

        },

        {

            transform:"translateY(0)"

        }

    ],{

        duration:700

    });

});


// ======================================
// FINAL MESSAGE
// ======================================

setTimeout(()=>{

    console.log(

"✨ Спасибо, что посмотрел Project Zhasulan ❤️"

    );

},6000);


// ======================================
// END PROJECT
// ======================================

console.log("Project Zhasulan loaded successfully.");