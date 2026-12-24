
// Récupération des pages
const pages = document.querySelectorAll(".page");

// Variables du compte à rebours
let countdownInterval = null;
let countdownStarted = false;

// Fonction pour changer de page
function showPage(pageId) {

    // Masquer toutes les pages
    pages.forEach(page => {
        page.classList.remove("active");
    });

    // Afficher la page sélectionnée
    document.getElementById(pageId).classList.add("active");

    // Si on ouvre la page du cadeau
    if (pageId === "regalo") {
        startCountdown();
    }
}

// Fonction du compte à rebours
function startCountdown() {

    // Éviter de relancer le compte à rebours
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

        // Lorsque le compte à rebours arrive à zéro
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
