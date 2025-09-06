window.addEventListener('scroll', () => {
    const header = document.getElementById('main-header');
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});











const phrases = [
    "Simulation des élections présidentielles",
    "Participez à une élection fictive",
    "Explorez les résultats en temps réel",
    "Découvrez le processus démocratique"
];

let currentPhrase = 0;
let currentChar = 0;
const textElement = document.getElementById("animated-text");

function typePhrase() {
    const currentText = phrases[currentPhrase];
    textElement.textContent = currentText.substring(0, currentChar);

    if (currentChar < currentText.length) {
        currentChar++;
        setTimeout(typePhrase, 80);
    } else {
        setTimeout(erasePhrase, 2000); // Attente avant d'effacer
    }
}

function erasePhrase() {
    const currentText = phrases[currentPhrase];
    textElement.textContent = currentText.substring(0, currentChar);

    if (currentChar > 0) {
        currentChar--;
        setTimeout(erasePhrase, 40);
    } else {
        currentPhrase = (currentPhrase + 1) % phrases.length;
        setTimeout(typePhrase, 500);
    }
}

// Lancer l'animation au chargement
document.addEventListener("DOMContentLoaded", function () {
    typePhrase();
});



const menuIcon = document.getElementById('menu-icon');
const navbar = document.getElementById('main-navbar');

if (menuIcon && navbar) {
    menuIcon.addEventListener('click', () => {
        navbar.classList.toggle('open');
        const icon = menuIcon.querySelector('i');
        icon.classList.toggle('bx-menu');
        icon.classList.toggle('bx-x');
    });
}

