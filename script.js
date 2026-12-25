
// Récupération des pages
const pages = document.querySelectorAll(".page");

// État du compte à rebours
let countdownStarted = false;
let countdownInterval = null;


// NAVIGATION ENTRE LES PAGES

function showPage(pageId) {

    // Masquer toutes les pages
    pages.forEach(page => {
        page.classList.remove("active");
    });

    // Afficher la page sélectionnée
    document.getElementById(pageId).classList.add("active");

    // Lancer le compte à rebours si nécessaire
    if (pageId === "regalo") {
        startCountdown();
    }
}


// COMPTE À REBOURS

function startCountdown() {

    // Ne pas recommencer si le compte à rebours a déjà été lancé
    if (countdownStarted) {
        return;
    }

    countdownStarted = true;

    let timeLeft = 10;

    const countdown = document.getElementById("countdown");
    const giftIntro = document.getElementById("gift-intro");
    const giftReveal = document.getElementById("gift-reveal");

    countdown.innerText = timeLeft;

    countdownInterval = setInterval(function() {

        timeLeft--;

        countdown.innerText = timeLeft;

        // Quand le compte à rebours arrive à zéro
        if (timeLeft <= 0) {

            clearInterval(countdownInterval);

            // Masquer le compteur
            countdown.style.display = "none";

            // Masquer le texte d'introduction
            giftIntro.style.display = "none";

            // Afficher la photo et le message
            giftReveal.style.display = "block";

        }

    }, 1000);
}
const music = document.getElementById("background-music");
const musicButton = document.getElementById("music-button");

let musicPlaying = false;

musicButton.addEventListener("click", async () => {
    if (!musicPlaying) {
        try {
            await music.play();
            musicPlaying = true;
            musicButton.textContent = "♫ Musique ON";
        } catch (error) {
            console.error("Impossible de lancer la musique :", error);
        }
    } else {
        music.pause();
        musicPlaying = false;
        musicButton.textContent = "♫ Musique OFF";
    }
});