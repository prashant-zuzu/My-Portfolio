/* ===========================
   GOOGLE FONT & RESET
=========================== */

*{
    margin:0;
    padding:0;
    box-sizing:border-box;
    scroll-behavior:smooth;
}

body{
    font-family:'Poppins',sans-serif;
    background:#050816;
    color:#fff;
    overflow-x:hidden;
    position:relative;
    min-height:100vh;
}

/* ===========================
   ANIMATED BACKGROUND
=========================== */

body::before{
    content:"";
    position:fixed;
    inset:0;
    background:
    radial-gradient(circle at 20% 20%,rgba(0,170,255,.18),transparent 25%),
    radial-gradient(circle at 80% 30%,rgba(255,0,200,.16),transparent 25%),
    radial-gradient(circle at 50% 80%,rgba(0,255,180,.15),transparent 25%);
    z-index:-4;
}

.blob{
    position:fixed;
    border-radius:50%;
    filter:blur(70px);
    animation:float 18s infinite ease-in-out;
    z-index:-3;
}

.blob1{
    width:320px;
    height:320px;
    background:#00d4ff;
    top:-100px;
    left:-100px;
}

.blob2{
    width:260px;
    height:260px;
    background:#ff00c8;
    right:-80px;
    top:120px;
    animation-delay:5s;
}

.blob3{
    width:280px;
    height:280px;
    background:#00ffae;
    bottom:-100px;
    left:40%;
    animation-delay:8s;
}

@keyframes float{

0%{
transform:translateY(0) translateX(0);
}

25%{
transform:translateY(-50px) translateX(40px);
}

50%{
transform:translateY(30px) translateX(-30px);
}

75%{
transform:translateY(-20px) translateX(60px);
}

100%{
transform:translateY(0) translateX(0);
}

}

/* ===========================
      GLASS EFFECT
=========================== */

.glass{

background:rgba(255,255,255,.08);

border:1px solid rgba(255,255,255,.12);

backdrop-filter:blur(25px);

-webkit-backdrop-filter:blur(25px);

box-shadow:
0 8px 40px rgba(0,0,0,.35),
inset 0 1px 1px rgba(255,255,255,.15);

border-radius:25px;

transition:.45s;

}

.glass:hover{

transform:translateY(-8px);

box-shadow:
0 15px 45px rgba(0,0,0,.45);

}

/* ===========================
        NAVBAR
=========================== */

header{

position:fixed;

top:20px;

left:50%;

transform:translateX(-50%);

width:92%;

z-index:1000;

}

nav{

display:flex;

justify-content:space-between;

align-items:center;

padding:18px 40px;

background:rgba(255,255,255,.08);

backdrop-filter:blur(20px);

border:1px solid rgba(255,255,255,.12);

border-radius:60px;

}

.logo{

font-size:30px;

font-weight:700;

letter-spacing:1px;

}

.logo span{

color:#00d4ff;

}

nav ul{

display:flex;

gap:35px;

list-style:none;

}

nav a{

text-decoration:none;

color:white;

font-weight:500;

transition:.3s;

position:relative;

}

nav a::after{

content:"";

position:absolute;

left:0;

bottom:-6px;

width:0;

height:2px;

background:#00d4ff;

transition:.3s;

}

nav a:hover::after{

width:100%;

}

nav a:hover{

color:#00d4ff;

}

/* ===========================
        HERO
=========================== */

/* ================= HERO ================= */

.hero{

    min-height:100vh;

    display:flex;

    justify-content:center;

    align-items:center;

    padding:120px 7%;

}

/* Main Glass Panel */

.hero-card{
    position: relative;

    width: 100%;
    max-width: 1200px;

    display: flex;
    align-items: center;
    justify-content: space-between;

    padding: 60px;
    gap: 40px;

    overflow: visible;   /* hidden नहीं होना चाहिए */
}

/* Left Image */

.hero-image{
    flex: 0 0 420px;
height: 500px;
    display: flex;
    justify-content: center;
    align-items: flex-end;

    position: relative;
}
.hero-image img{

    width: 500px;

    height: auto;

    object-fit: contain;

    position: absolute;

    left: -70px;     /* फोटो बाहर निकलेगी */
    top: 0px;
    bottom: 0px;   /* थोड़ा नीचे आएगी */

    z-index: 5;

    filter:
        drop-shadow(0 0 35px rgba(0,212,255,.45))
        drop-shadow(0 20px 40px rgba(0,0,0,.35));

}
.hero-image::before{

    content:"";

    position:absolute;

    width:300px;
    height:300px;

    background:#00d4ff;

    border-radius:50%;

    filter:blur(120px);

    opacity:.35;

    left:40px;
    top:80px;

    z-index:1;

}
/* Right Content */

.hero-content{

    flex:1;

}

.hero-content h1{

    font-size:82px;

    font-weight:800;

    margin-bottom:15px;

}

.hero-content h2{

    font-size:30px;

    color:#8ee9ff;

    margin-bottom:25px;

    font-weight:500;

}

.hero-content p{

    font-size:18px;

    line-height:1.9;

    color:#dddddd;

    margin-bottom:25px;

}

/* Education */

.education{

    display:flex;

    align-items:center;

    gap:12px;

    margin-bottom:35px;

    font-size:18px;

}

.education i{

    color:#00d4ff;

}

/* Buttons */

.buttons{

    display:flex;

    gap:20px;

    flex-wrap:wrap;

}

/* Mobile */

@media(max-width:900px){

.hero-card{

    flex-direction:column;

    text-align:center;

    padding:40px;

}

.hero-content h1{

    font-size:55px;

}

.hero-content h2{

    font-size:24px;

}

.education{

    justify-content:center;

}

.buttons{

    justify-content:center;

}

.hero-image img{

    width:260px;

}

}
/* ===========================
        BUTTONS
=========================== */

.buttons{

margin-top:40px;

display:flex;

justify-content:center;

gap:25px;

flex-wrap:wrap;

}

button{

padding:16px 40px;

font-size:17px;

font-weight:600;

border:none;

cursor:pointer;

border-radius:60px;

transition:.35s;

}

.primary{

background:linear-gradient(135deg,#00d4ff,#0066ff);

color:#fff;

box-shadow:0 0 25px rgba(0,212,255,.45);

}

.primary:hover{

transform:translateY(-5px) scale(1.05);

box-shadow:0 0 40px rgba(0,212,255,.75);

}

.secondary{

background:rgba(255,255,255,.08);

color:white;

border:1px solid rgba(255,255,255,.2);

backdrop-filter:blur(15px);

}

.secondary:hover{

background:rgba(255,255,255,.18);

transform:translateY(-5px);

}
.github-btn{
    display:inline-flex;
    align-items:center;
    justify-content:center;
    padding:16px 40px;
    border-radius:50px;
    text-decoration:none;
    color:#fff;
    background:rgba(255,255,255,.08);
    border:1px solid rgba(255,255,255,.2);
    backdrop-filter:blur(15px);
    transition:.3s;
}

.github-btn:hover{
    transform:translateY(-5px);
    background:rgba(255,255,255,.18);
}
/* ===========================
      SECTION COMMON
=========================== */

section{

padding:100px 8%;

}

.title{

font-size:42px;

text-align:center;

margin-bottom:60px;

font-weight:700;

}
/* ===========================
      ABOUT SECTION
=========================== */

.section-card{
    max-width:900px;
    margin:auto;
    padding:60px;
    text-align:center;
}

.section-card h2{
    font-size:42px;
    margin-bottom:25px;
}

.section-card p{
    color:#d6d6d6;
    font-size:18px;
    line-height:1.8;
}

/* ===========================
      PROJECTS
=========================== */

.project-grid{
    display:grid;
    grid-template-columns:repeat(auto-fit,minmax(280px,1fr));
    gap:35px;
}

.project{
    padding:40px 30px;
    text-align:center;
    cursor:pointer;
}

.project i{
    font-size:60px;
    margin-bottom:20px;
    color:#66d9ff;
}

.project h3{
    font-size:28px;
    margin-bottom:15px;
}

.project p{
    color:#cccccc;
    line-height:1.7;
}

.project:hover{
    transform:translateY(-12px) scale(1.03);
}

/* ===========================
      SKILLS
=========================== */

.skills{
    display:flex;
    flex-wrap:wrap;
    justify-content:center;
    gap:20px;
}

.skills span{
    padding:15px 28px;
    border-radius:50px;
    background:rgba(255,255,255,.08);
    border:1px solid rgba(255,255,255,.15);
    backdrop-filter:blur(15px);
    transition:.3s;
    font-weight:500;
}

.skills span:hover{
    background:#00bfff;
    color:#fff;
    transform:translateY(-5px);
    box-shadow:0 0 20px rgba(0,191,255,.5);
}

/* ===========================
      CONTACT
=========================== */

.contact-card{
    max-width:750px;
    margin:auto;
    padding:60px;
    text-align:center;
}

.contact-card h2{
    font-size:40px;
    margin-bottom:20px;
}

.contact-card p{
    color:#d7d7d7;
    margin-bottom:30px;
    line-height:1.8;
}
.contact-details{

    max-height:0;

    overflow:hidden;

    opacity:0;

    transition:all .5s ease;

    margin-top:20px;

}

.contact-details.show{

    max-height:350px;

    opacity:1;

}

.contact-details p{

    margin:15px 0;

}

.contact-details a{

    color:#7ee8ff;

    text-decoration:none;

}

.contact-details a:hover{

    text-decoration:underline;

}
/* ===========================
      FOOTER
=========================== */

footer{
    padding:30px;
    text-align:center;
    color:#bcbcbc;
    font-size:15px;
}

/* ===========================
      SCROLL ANIMATION
=========================== */

.reveal{
    opacity:0;
    transform:translateY(80px);
    transition:all .8s ease;
}

.reveal.active{
    opacity:1;
    transform:translateY(0);
}

/* ===========================
      CUSTOM SCROLLBAR
=========================== */

::-webkit-scrollbar{
    width:10px;
}

::-webkit-scrollbar-track{
    background:#09111f;
}

::-webkit-scrollbar-thumb{
    background:linear-gradient(#00d4ff,#0066ff);
    border-radius:30px;
}

/* ===========================
      GLOW EFFECT
=========================== */

.hero-card::before,
.project::before,
.section-card::before,
.contact-card::before{
    content:"";
    position:absolute;
    inset:0;
    border-radius:25px;
    padding:1px;
    background:linear-gradient(135deg,
    rgba(255,255,255,.4),
    transparent,
    rgba(0,212,255,.4));
    -webkit-mask:
        linear-gradient(#fff 0 0) content-box,
        linear-gradient(#fff 0 0);
    -webkit-mask-composite:xor;
            mask-composite:exclude;
    pointer-events:none;
}

.hero-card,
.project,
.section-card,
.contact-card{
    position:relative;
    overflow:hidden;
}

/* ===========================
      HOVER LIGHT
=========================== */

.hero-card::after,
.project::after{
    content:"";
    position:absolute;
    width:200px;
    height:200px;
    background:rgba(255,255,255,.12);
    border-radius:50%;
    filter:blur(50px);
    top:-100px;
    left:-100px;
    transition:.6s;
}

.hero-card:hover::after,
.project:hover::after{
    top:60%;
    left:70%;
}

/* ===========================
      RESPONSIVE
=========================== */

@media(max-width:992px){

.hero-card{
    width:100%;
    padding:50px;
}

.hero-card h1{
    font-size:50px;
}

nav{
    padding:18px 25px;
}

nav ul{
    gap:20px;
}

}

@media(max-width:768px){

header{
    width:96%;
}

nav{
    flex-direction:column;
    gap:18px;
    border-radius:25px;
}

nav ul{
    flex-wrap:wrap;
    justify-content:center;
}

.hero{
    padding-top:180px;
}

.hero-card{
    padding:35px;
}

.hero-card h1{
    font-size:40px;
}

.hero-card p{
    font-size:16px;
}

.buttons{
    flex-direction:column;
}

button{
    width:100%;
}

.section-card,
.contact-card{
    padding:35px;
}

.title{
    font-size:34px;
}

.section-card h2,
.contact-card h2{
    font-size:34px;
}

}

@media(max-width:500px){

.hero-card h1{
    font-size:32px;
}

.logo{
    font-size:24px;
}

.project i{
    font-size:48px;
}

.project h3{
    font-size:24px;
}

.skills span{
    width:100%;
    text-align:center;
}

}
