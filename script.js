const firebaseConfig = {
  apiKey: "AIzaSyAW2Fx5BWEa-mUNFAfeNfZLxP1DZGcixts",
  authDomain: "wishingstar-b7bd9.firebaseapp.com",
  databaseURL: "https://wishingstar-b7bd9-default-rtdb.firebaseio.com",
  projectId: "wishingstar-b7bd9",
  storageBucket: "wishingstar-b7bd9.firebasestorage.app",
  messagingSenderId: "210063050431",
  appId: "1:210063050431:web:4b5e4ece7a14411f3be80a"
};

firebase.initializeApp(firebaseConfig);
const sky = document.getElementById("sky");
const notebook = firebase.database().ref("stars");

const count = document.getElementById("count");
const hint = document.getElementById("hint");
const placeButton = document.getElementById("placeButton");
const cancelButton = document.getElementById("cancelButton");

const writeBox = document.getElementById("writeBox");
const form = document.getElementById("form");
const nameInput = document.getElementById("nameInput");
const wishInput = document.getElementById("wishInput");
const formCancel = document.getElementById("formCancel");

const readBox = document.getElementById("readBox");
const readStar = document.getElementById("readStar");
const readName = document.getElementById("readName");
const readWish = document.getElementById("readWish");
const closeButton = document.getElementById("closeButton");

let tapX=0;
let tapY=0;
let starCount=0;
let placing=false;
let pendingWish = null;
let floatingStar = null;

function showStar(star) {
    const image = document.createElement("img");
    image.src = star.picture;
    image.className = "star";
    image.style.left = star.x + "%";
    image.style.top = star.y + "%";
 
    image.addEventListener("click", function () {
        readStar.src = star.picture;
        readWish.textContent = star.message;
        readName.textContent = "from " + star.name;
        readBox.showModal();
    });
 
    sky.appendChild(image);
 
    starCount = starCount + 1;
    count.textContent = "stars: " + starCount;
}

notebook.on("child_added", function (snapshot) {
    showStar(snapshot.val());
});

placeButton.addEventListener("click", function (event) {
    event.stopPropagation();
    writeBox.showModal();
});
 
function stopPlacing() {
    placing = false;
    sky.classList.remove("placing");
    hint.hidden = true;
    placeButton.hidden = false;
    cancelButton.hidden = true;
    pendingWish = null; // Clear saved data
    
    if (floatingStar) {
        floatingStar.remove();
        floatingStar = null;
    }
}
 
cancelButton.addEventListener("click", stopPlacing);

sky.addEventListener("click", function (event) {
    if (!placing || !pendingWish) return;
    
    const box = sky.getBoundingClientRect();
    tapX = Math.round(((event.clientX - box.left) / box.width) * 100);
    tapY = Math.round(((event.clientY - box.top) / box.height) * 100);
    
    notebook.push({
        name: pendingWish.name,
        message: pendingWish.message,
        picture: pendingWish.picture,
        x: tapX,
        y: tapY
    });
    
    stopPlacing();
});

form.addEventListener("submit", function (event) {
    event.preventDefault();
    pendingWish = {
        name: nameInput.value.trim(),
        message: wishInput.value.trim(),
        picture: form.querySelector("input[name='star']:checked").value
    };

    wishInput.value = "";
    writeBox.close();

    placing = true;
    sky.classList.add("placing");
    hint.hidden = false;
    placeButton.hidden = true;
    cancelButton.hidden = false;

    floatingStar = document.createElement("img");
    floatingStar.src = pendingWish.picture;
    floatingStar.className = "star floating-star";
    sky.appendChild(floatingStar);

 
    notebook.push({
        name: nameInput.value.trim(),
        message: wishInput.value.trim(),
        picture: picture,
        x: tapX,
        y: tapY
    });
 
    wishInput.value = "";
    writeBox.close();
});

formCancel.addEventListener("click", function () {
    writeBox.close();
});
 
closeButton.addEventListener("click", function () {
    readBox.close();
});

readBox.addEventListener("click", function (event) {
    if (event.target === readBox) {
        readBox.close();
    }
});

document.addEventListener("mousemove", function (event) {
    if (!placing || !floatingStar) return;
    
    floatingStar.style.left = event.pageX + "px";
    floatingStar.style.top = event.pageY + "px";
});

document.getElementById('returnHome').addEventListener('click', () => {
    window.scrollTo({ top: 0, left: window.innerWidth / 2, behavior: 'smooth' });
});

window.addEventListener('load', () => {
    window.scrollTo({ top: 0, left: window.innerWidth / 2, behavior: 'instant' });
});

let currentX = -100;
let currentY = -100;

document.addEventListener("mousemove", function(event) {
    currentX = event.pageX;
    currentY = event.pageY;
});

setInterval(() => {
    if (currentX < 0) return; 

    const particle = document.createElement("div");
    particle.className = "particle";

    const scatterX = (Math.random() - 0.5) * 16;
    const scatterY = (Math.random() - 0.5) * 16;

    particle.style.left = (currentX + scatterX) + "px";
    particle.style.top = (currentY + scatterY) + "px";

    sky.appendChild(particle);

    setTimeout(() => {
        particle.remove();
    }, 1000);
}, 50);