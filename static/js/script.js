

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




// Data for charts
const candidates = ['Ismeal Omar Guelleh ', 'Abiy Ahmed', 'Hassan Cheick', 'Ali'];
const votes = [412, 387, 274, 174];
const colors = ['#0d6efd', '#198754', '#ffc107', '#dc3545']; // Bootstrap primary, success, warning, danger

// Bar Chart
const barCtx = document.getElementById('bar-chart').getContext('2d');
const barChart = new Chart(barCtx, {
    type: 'bar',
    data: {
        labels: candidates,
        datasets: [{
            label: 'Nombre de votes',
            data: votes,
            backgroundColor: colors,
            borderRadius: 5,
        }]
    },
    options: {
        responsive: true,
        scales: {
            y: {
                beginAtZero: true,
                ticks: { stepSize: 50 }
            }
        },
        plugins: {
            legend: { display: false },
            tooltip: { enabled: true }
        }
    }
});

// Pie Chart
const pieCtx = document.getElementById('pie-chart').getContext('2d');
const pieChart = new Chart(pieCtx, {
    type: 'pie',
    data: {
        labels: candidates,
        datasets: [{
            data: votes,
            backgroundColor: colors,
            borderWidth: 1
        }]
    },
    options: {
        responsive: true,
        plugins: {
            legend: { position: 'bottom' },
            tooltip: { enabled: true }
        }
    }
});