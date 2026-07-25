// ===============================
// Smooth Scroll
// ===============================

document.querySelectorAll("nav a").forEach(link => {

    link.addEventListener("click", function (e) {

        e.preventDefault();

        const section = document.querySelector(this.getAttribute("href"));

        if (section) {

            section.scrollIntoView({

                behavior: "smooth"

            });

        }

    });

});

// ===============================
// Scroll Reveal
// ===============================

const reveals = document.querySelectorAll(
".section-card,.project,.contact-card,.skills span"
);

function revealOnScroll(){

    reveals.forEach(el=>{

        const top = el.getBoundingClientRect().top;

        if(top < window.innerHeight - 100){

            el.classList.add("reveal","active");

        }

    });

}

window.addEventListener("scroll",revealOnScroll);

revealOnScroll();

// ===============================
// Hero 3D Tilt
// ===============================

const hero = document.querySelector(".hero-card");

if(hero){

hero.addEventListener("mousemove",(e)=>{

const rect = hero.getBoundingClientRect();

const x = e.clientX - rect.left;

const y = e.clientY - rect.top;

const rotateY = ((x / rect.width)-0.5)*20;

const rotateX = ((y / rect.height)-0.5)*-20;

hero.style.transform =
`perspective(1200px)
rotateX(${rotateX}deg)
rotateY(${rotateY}deg)
scale(1.02)`;

});

hero.addEventListener("mouseleave",()=>{

hero.style.transform="perspective(1200px) rotateX(0) rotateY(0)";

});

}

// ===============================
// Project Cards Tilt
// ===============================

document.querySelectorAll(".project").forEach(card=>{

card.addEventListener("mousemove",(e)=>{

const rect = card.getBoundingClientRect();

const x = e.clientX - rect.left;

const y = e.clientY - rect.top;

const rx=((y/rect.height)-0.5)*-16;

const ry=((x/rect.width)-0.5)*16;

card.style.transform=

`perspective(1000px)
rotateX(${rx}deg)
rotateY(${ry}deg)
translateY(-10px)`;

});

card.addEventListener("mouseleave",()=>{

card.style.transform="perspective(1000px) rotateX(0) rotateY(0)";

});

});

// ===============================
// Mouse Parallax
// ===============================

const blobs=document.querySelectorAll(".blob");

document.addEventListener("mousemove",(e)=>{

const x=e.clientX/window.innerWidth;

const y=e.clientY/window.innerHeight;

blobs.forEach((blob,index)=>{

const speed=(index+1)*25;

blob.style.transform=
`translate(${x*speed}px,${y*speed}px)`;

});

});

// ===============================
// Button Ripple
// ===============================

document.querySelectorAll("button").forEach(btn=>{

btn.addEventListener("click",(e)=>{

const circle=document.createElement("span");

const size=Math.max(btn.clientWidth,btn.clientHeight);

circle.style.width=size+"px";

circle.style.height=size+"px";

circle.style.left=e.offsetX-size/2+"px";

circle.style.top=e.offsetY-size/2+"px";

circle.style.position="absolute";

circle.style.borderRadius="50%";

circle.style.background="rgba(255,255,255,.4)";

circle.style.transform="scale(0)";

circle.style.animation="ripple .6s linear";

circle.style.pointerEvents="none";

btn.appendChild(circle);

setTimeout(()=>{

circle.remove();

},600);

});

});

// ===============================
// Ripple Animation
// ===============================

const style=document.createElement("style");

style.innerHTML=`

button{

overflow:hidden;

position:relative;

}

@keyframes ripple{

to{

transform:scale(4);

opacity:0;

}

}

`;

document.head.appendChild(style);
const exploreBtn = document.getElementById("exploreBtn");

if (exploreBtn) {

    exploreBtn.addEventListener("click", () => {

        document.getElementById("about").scrollIntoView({

            behavior: "smooth"

        });

    });

}
document.getElementById("portfolio").addEventListener("click", () => {
    window.open("https://github.com/YOUR_USERNAME/portfolio", "_blank");
});

document.getElementById("weather").addEventListener("click", () => {
    window.open("https://github.com/YOUR_USERNAME/weather-app", "_blank");
});

document.getElementById("task").addEventListener("click", () => {
    window.open("https://github.com/YOUR_USERNAME/task-manager", "_blank");
});
document.getElementById("birthday").addEventListener("click", () => {
    window.open("https://prashant-zuzu.github.io/happybirthdaykashish/", "_blank");
});
const contactBtn = document.getElementById("contactBtn");

const contactDetails = document.getElementById("contactDetails");

contactBtn.addEventListener("click", () => {

    contactDetails.classList.toggle("show");

    if(contactDetails.classList.contains("show")){

        contactBtn.innerText = "Hide Details";

    }else{

        contactBtn.innerText = "Contact Me";

    }

});
