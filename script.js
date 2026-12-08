
/* ===== A Birthday Surprise for mental 🤍 ===== */

// HTML Elements

const openSurprise = document.getElementById("openSurprise");
const welcome = document.getElementById("welcome");
const birthdayPage = document.getElementById("birthdayPage");

const birthdaySong = document.getElementById("birthdaySong");
const musicToggle = document.getElementById("musicToggle");

const openLetter = document.getElementById("openLetter");
const letter = document.getElementById("letter");

const openSecret = document.getElementById("openSecret");
const secretMessage = document.getElementById("secretMessage");

const countdown = document.getElementById("countdown");


// Birthday: 12 December 2026

const birthdayDate = new Date("2026-12-12T00:00:00");


// 1. OPEN THE BIRTHDAY SURPRISE

openSurprise.addEventListener("click", async () => {

    welcome.hidden = true;
    birthdayPage.hidden = false;

    birthdayPage.scrollIntoView({
        behavior: "smooth"
    });

    // Show music button

    musicToggle.hidden = false;

    // Start birthday song

    try {

        await birthdaySong.play();

        musicToggle.textContent = "♫ Pause music";

    } catch (error) {

        musicToggle.textContent = "♫ Play music";

        console.log("Music could not start:", error);

    }

    updateCountdown();

});


// 2. MUSIC PLAY / PAUSE BUTTON

musicToggle.addEventListener("click", async () => {

    if (birthdaySong.paused) {

        try {

            await birthdaySong.play();

            musicToggle.textContent = "♫ Pause music";

        } catch (error) {

            musicToggle.textContent = "♫ Music unavailable";

            console.log("Check your music file:", error);

        }

    } else {

        birthdaySong.pause();

        musicToggle.textContent = "♫ Play music";

    }

});


// Update button when music starts

birthdaySong.addEventListener("play", () => {

    musicToggle.textContent = "♫ Pause music";

});


// Update button when music pauses

birthdaySong.addEventListener("pause", () => {

    musicToggle.textContent = "♫ Play music";

});


// 3. OPEN OR CLOSE THE BIRTHDAY LETTER

openLetter.addEventListener("click", () => {

    letter.hidden = !letter.hidden;

    openLetter.textContent = letter.hidden
        ? "Open your letter 💌"
        : "Close your letter ♡";

});


// 4. REVEAL THE SECRET MESSAGE

openSecret.addEventListener("click", () => {

    secretMessage.hidden = !secretMessage.hidden;

    openSecret.textContent = secretMessage.hidden
        ? "Tap for one last surprise ♡"
        : "Keep this little secret 🤍";

});


// 5. COUNTDOWN TO HIS BIRTHDAY

function updateCountdown() {

    const now = new Date();

    const difference = birthdayDate.getTime() - now.getTime();

    if (difference <= 0) {

        countdown.textContent =
            "It's your special day! Happy Birthday, mental 🤍";

        return;

    }

    const days = Math.floor(
        difference / (1000 * 60 * 60 * 24)
    );

    const hours = Math.floor(
        (difference / (1000 * 60 * 60)) % 24
    );

    const minutes = Math.floor(
        (difference / (1000 * 60)) % 60
    );

    const seconds = Math.floor(
        (difference / 1000) % 60
    );

    countdown.textContent =
        `Your special day is in ${days} days, ` +
        `${hours} hours, ${minutes} minutes and ${seconds} seconds 💜`;

}


// Start countdown

updateCountdown();

setInterval(updateCountdown, 1000);
