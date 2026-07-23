// =============================================
// PIXELVAULT IMAGE GALLERY
// Developed by Aneesh Rao S V
// =============================================

// -------------------------------
// ELEMENTS
// -------------------------------

const cards = document.querySelectorAll(".card");
const filters = document.querySelectorAll(".filter");

const searchInput = document.getElementById("searchInput");

const loader = document.getElementById("loader");

const themeBtn = document.getElementById("themeBtn");

const photoCount = document.getElementById("photoCount");
const favCount = document.getElementById("favCount");

const lightbox = document.querySelector(".lightbox");
const lightboxImage = document.getElementById("lightboxImage");

const imgTitle = document.getElementById("imgTitle");
const imgCategory = document.getElementById("imgCategory");
const imgCounter = document.getElementById("imgCounter");

const closeBtn = document.querySelector(".close");
const prevBtn = document.querySelector(".prev");
const nextBtn = document.querySelector(".next");

const downloadBtn = document.getElementById("downloadBtn");
const fullscreenBtn = document.getElementById("fullscreen");

// -------------------------------
// VARIABLES
// -------------------------------

let currentIndex = 0;

let visibleCards = [...cards];

let favorites =
JSON.parse(localStorage.getItem("favorites")) || [];

// -------------------------------
// LOADER
// -------------------------------

window.addEventListener("load",()=>{

setTimeout(()=>{

loader.style.opacity="0";

loader.style.visibility="hidden";

},1800);

});

// -------------------------------
// UPDATE COUNTERS
// -------------------------------

function updateCounters(){

photoCount.textContent=visibleCards.length;

favCount.textContent=favorites.length;

}

// -------------------------------
// UPDATE VISIBLE CARDS
// -------------------------------

function updateVisibleCards(){

visibleCards=[...cards].filter(card=>{

return card.style.display!=="none";

});

updateCounters();

}

// -------------------------------
// RESTORE FAVORITES
// -------------------------------

function restoreFavorites(){

cards.forEach((card,index)=>{

card.dataset.id=index;

const heart=card.querySelector(".favorite");

if(favorites.includes(index)){

heart.classList.remove("fa-regular");

heart.classList.add("fa-solid");

heart.classList.add("active");

}

});

}

restoreFavorites();

updateCounters();
// =============================================
// FAVORITES
// =============================================

cards.forEach((card,index)=>{

const heart=card.querySelector(".favorite");

heart.addEventListener("click",(e)=>{

e.stopPropagation();

toggleFavorite(card,index);

});

});

function toggleFavorite(card,id){

const heart=card.querySelector(".favorite");

if(favorites.includes(id)){

favorites=favorites.filter(item=>item!==id);

heart.classList.remove("fa-solid","active");

heart.classList.add("fa-regular");

}

else{

favorites.push(id);

heart.classList.remove("fa-regular");

heart.classList.add("fa-solid","active");

}

localStorage.setItem(

"favorites",

JSON.stringify(favorites)

);

updateCounters();

}
// =============================================
// LIVE SEARCH
// =============================================

searchInput.addEventListener("keyup",()=>{

const value=searchInput.value.toLowerCase();

cards.forEach(card=>{

const title=card.querySelector("h3").textContent.toLowerCase();

const category=card.querySelector("p").textContent.toLowerCase();

if(

title.includes(value) ||

category.includes(value)

){

card.style.display="block";

}

else{

card.style.display="none";

}

});

updateVisibleCards();

});
// =============================================
// FILTERS
// =============================================

filters.forEach(button=>{

button.addEventListener("click",()=>{

filters.forEach(btn=>btn.classList.remove("active"));

button.classList.add("active");

const filter=button.dataset.filter;

// Clear search when changing filter
searchInput.value="";

cards.forEach(card=>{

if(filter==="all"){

card.style.display="block";

}

else if(filter==="favorites"){

const id=parseInt(card.dataset.id);

card.style.display=favorites.includes(id)

? "block"

: "none";

}

else{

card.style.display=

card.classList.contains(filter)

? "block"

: "none";

}

});

updateVisibleCards();

});

});
// =============================================
// LIGHTBOX
// =============================================

function openLightbox(card){

updateVisibleCards();

currentIndex=visibleCards.indexOf(card);

showCurrentImage();

}

cards.forEach(card=>{

card.addEventListener("click",()=>{

openLightbox(card);

});

const viewBtn=card.querySelector(".viewBtn");

viewBtn.addEventListener("click",(e)=>{

e.stopPropagation();

openLightbox(card);

});

});
function showCurrentImage(){

if(visibleCards.length===0) return;

const card=visibleCards[currentIndex];

const image=card.querySelector("img");

lightboxImage.src=image.src;

imgTitle.textContent=

card.querySelector("h3").textContent;

imgCategory.textContent=

card.querySelector("p").textContent;

imgCounter.textContent=

`${currentIndex+1} / ${visibleCards.length}`;

downloadBtn.href=image.src;

lightbox.classList.add("show");

}
// =============================================
// CLOSE LIGHTBOX
// =============================================

closeBtn.addEventListener("click",()=>{

lightbox.classList.remove("show");

});

lightbox.addEventListener("click",(e)=>{

if(e.target===lightbox){

lightbox.classList.remove("show");

}

});
// =============================================
// NEXT
// =============================================

nextBtn.addEventListener("click",()=>{

currentIndex++;

if(currentIndex>=visibleCards.length){

currentIndex=0;

}

showCurrentImage();

});
// =============================================
// PREVIOUS
// =============================================

prevBtn.addEventListener("click",()=>{

currentIndex--;

if(currentIndex<0){

currentIndex=visibleCards.length-1;

}

showCurrentImage();

});
// =============================================
// KEYBOARD
// =============================================

document.addEventListener("keydown",(e)=>{

if(!lightbox.classList.contains("show")) return;

switch(e.key){

case "ArrowRight":

nextBtn.click();

break;

case "ArrowLeft":

prevBtn.click();

break;

case "Escape":

closeBtn.click();

break;

}

});
// =============================================
// DOWNLOAD
// =============================================

downloadBtn.addEventListener("click",()=>{

const filename=

imgTitle.textContent
.toLowerCase()
.replace(/\s+/g,"-");

downloadBtn.download=

filename+".jpg";

});
// =============================================
// DARK MODE
// =============================================

const savedTheme = localStorage.getItem("theme");

if(savedTheme==="dark"){

document.body.classList.add("dark");

themeBtn.innerHTML='<i class="fa-solid fa-sun"></i>';

}

themeBtn.addEventListener("click",()=>{

document.body.classList.toggle("dark");

if(document.body.classList.contains("dark")){

localStorage.setItem("theme","dark");

themeBtn.innerHTML='<i class="fa-solid fa-sun"></i>';

}
else{

localStorage.setItem("theme","light");

themeBtn.innerHTML='<i class="fa-solid fa-moon"></i>';

}

});

// =============================================
// FULLSCREEN
// =============================================

fullscreenBtn.addEventListener("click",()=>{

if(!document.fullscreenElement){

lightboxImage.requestFullscreen();

}
else{

document.exitFullscreen();

}

});

// =============================================
// DOUBLE CLICK TO FAVORITE
// =============================================

cards.forEach((card,index)=>{

card.addEventListener("dblclick",(e)=>{

e.stopPropagation();

toggleFavorite(card,index);

});

});

// =============================================
// IMAGE FADE IN
// =============================================

document.querySelectorAll(".card img").forEach(img=>{

img.addEventListener("load",()=>{

img.style.opacity="1";

});

img.style.opacity="0";

img.style.transition=".5s";

});

// =============================================
// SCROLL REVEAL
// =============================================

const observer=new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.style.opacity="1";

entry.target.style.transform="translateY(0)";

}

});

},{
threshold:.15
});

cards.forEach(card=>{

card.style.opacity="0";

card.style.transform="translateY(50px)";

card.style.transition=".6s ease";

observer.observe(card);

});

// =============================================
// ANIMATE COUNTERS
// =============================================

function animateCounter(element,target){

let count=0;

const timer=setInterval(()=>{

count++;

element.textContent=count;

if(count>=target){

clearInterval(timer);

}

},40);

}

window.addEventListener("load",()=>{

animateCounter(photoCount,cards.length);

animateCounter(favCount,favorites.length);

});

// =============================================
// PARALLAX BLOBS
// =============================================

document.addEventListener("mousemove",(e)=>{

const x=e.clientX/window.innerWidth;

const y=e.clientY/window.innerHeight;

const blob1=document.querySelector(".blob1");
const blob2=document.querySelector(".blob2");
const blob3=document.querySelector(".blob3");

blob1.style.transform=
`translate(${x*35}px,${y*35}px)`;

blob2.style.transform=
`translate(${-x*40}px,${-y*40}px)`;

blob3.style.transform=
`translate(${x*25}px,${-y*25}px)`;

});

// =============================================
// PREVENT IMAGE DRAG
// =============================================

document.querySelectorAll(".card img").forEach(img=>{

img.draggable=false;

});

// =============================================
// CONSOLE MESSAGE
// =============================================

console.log(

"%cPixelVault",

"font-size:30px;font-weight:bold;color:#4f46e5"

);

console.log(

"%cDesigned & Developed by Aneesh Rao S V",

"font-size:16px;color:#06b6d4"

);
