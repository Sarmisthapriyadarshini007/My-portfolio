// ===============================
// Sidebar Toggle
// ===============================
const menuBtn = document.querySelector(".menu-btn");
const sidebar = document.querySelector(".sidebar");

menuBtn.addEventListener("click", () => {

    if (sidebar.style.left === "0px") {
        sidebar.style.left = "-250px";
    } else {
        sidebar.style.left = "0px";
    }

});

// ===============================
// Play / Pause Button
// ===============================
const playBtn = document.querySelector(".play");

let playing = false;

playBtn.addEventListener("click", () => {

    if (!playing) {
        playBtn.classList.remove("fa-circle-play");
        playBtn.classList.add("fa-circle-pause");
        playing = true;
    } else {
        playBtn.classList.remove("fa-circle-pause");
        playBtn.classList.add("fa-circle-play");
        playing = false;
    }

});

// ===============================
// Progress Bar Demo
// ===============================
const progress = document.querySelector(".progress input");

let value = 0;

setInterval(() => {

    if (playing) {

        value++;

        if (value > 100) {
            value = 0;
        }

        progress.value = value;
    }

}, 1000);

// ===============================
// Song Cards Click Effect
// ===============================
const cards = document.querySelectorAll(".card");

cards.forEach(card => {

    card.addEventListener("click", () => {

        card.style.transform = "scale(0.95)";

        setTimeout(() => {
            card.style.transform = "scale(1)";
        }, 150);

    });

});

// ===============================
// Search Box
// ===============================
const searchInput = document.querySelector(".search-box input");

searchInput.addEventListener("keypress", function(e){

    if(e.key === "Enter"){

        alert("Searching for: " + searchInput.value);

    }

});

// ===============================
// Hero Buttons
// ===============================
const buttons = document.querySelectorAll(".hero button");

buttons[0].addEventListener("click", () => {

    alert("Playing Featured Playlist 🎵");

});

buttons[1].addEventListener("click", () => {

    alert("Browse Music Categories");

});  