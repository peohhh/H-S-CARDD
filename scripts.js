/* =====================================
   SYIKIN & HAFIDZ WEDDING INVITATION
===================================== */

// ELEMENTS
const cover = document.getElementById("cover");
const invitation = document.getElementById("invitation");
const openBtn = document.getElementById("openBtn");

const music = document.getElementById("weddingMusic");
const musicBtn = document.getElementById("musicBtn");


// OPEN INVITATION
openBtn.addEventListener("click", async function () {

    cover.classList.add("hidden");

    invitation.classList.remove("hidden");

    musicBtn.classList.remove("hidden");

    // Start music after user interaction
    music.volume = 0.5;

    try {
        await music.play();
        musicBtn.textContent = "♫ MUSIC ON";
    } catch (error) {
        musicBtn.textContent = "♫ PLAY MUSIC";
    }

    // Scroll to invitation
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


// MUSIC ON / OFF
musicBtn.addEventListener("click", async function () {

    if (music.paused) {

        try {
            await music.play();
            musicBtn.textContent = "♫ MUSIC ON";
        } catch (error) {
            musicBtn.textContent = "♫ PLAY MUSIC";
        }

    } else {

        music.pause();
        musicBtn.textContent = "♫ MUSIC OFF";

    }

});


// WEDDING COUNTDOWN

const weddingDate = new Date("December 20, 2026 11:00:00").getTime();

function updateCountdown() {

    const now = new Date().getTime();

    const distance = weddingDate - now;

    const countdown = document.getElementById("countdown");

    if (distance < 0) {
        countdown.innerHTML = "The Wedding Day Has Arrived! ♡";
        return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));

    const hours = Math.floor(
        (distance % (1000 * 60 * 60 * 24)) /
        (1000 * 60 * 60)
    );

    const minutes = Math.floor(
        (distance % (1000 * 60 * 60)) /
        (1000 * 60)
    );

    const seconds = Math.floor(
        (distance % (1000 * 60)) / 1000
    );

    countdown.innerHTML =
        `${days} Days : ${hours} Hours : ${minutes} Minutes : ${seconds} Seconds`;
}


// UPDATE EVERY SECOND
updateCountdown();

setInterval(updateCountdown, 1000);
