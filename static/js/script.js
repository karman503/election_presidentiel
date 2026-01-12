window.addEventListener('scroll', () => {
    const header = document.getElementById('main-header');
    if (header) {
        header.classList.toggle('scrolled', window.scrollY > 50);
    }
});

document.addEventListener("DOMContentLoaded", function () {

    // Typing animation
    const phrases = [
        "Simulation des élections présidentielles",
        "Participez à une élection fictive",
        "Explorez les résultats en temps réel",
        "Découvrez le processus démocratique"
    ];
    let currentPhrase = 0, currentChar = 0;
    const textElement = document.getElementById("animated-text");

    function typePhrase() {
        const currentText = phrases[currentPhrase];
        if (!textElement) return;
        textElement.textContent = currentText.substring(0, currentChar);
        if (currentChar < currentText.length) {
            currentChar++;
            setTimeout(typePhrase, 80);
        } else {
            setTimeout(erasePhrase, 2000);
        }
    }

    function erasePhrase() {
        const currentText = phrases[currentPhrase];
        if (!textElement) return;
        textElement.textContent = currentText.substring(0, currentChar);
        if (currentChar > 0) {
            currentChar--;
            setTimeout(erasePhrase, 40);
        } else {
            currentPhrase = (currentPhrase + 1) % phrases.length;
            setTimeout(typePhrase, 500);
        }
    }

    typePhrase();

    // Menu toggle
    const menuIcon = document.getElementById('menu-icon');
    const navbar = document.getElementById('main-navbar');
    if (menuIcon && navbar) {
        menuIcon.addEventListener('click', () => {
            navbar.classList.toggle('open');
            const icon = menuIcon.querySelector('i');
            if (icon) {
                icon.classList.toggle('bx-menu');
                icon.classList.toggle('bx-x');
            }
        });
    }

    // Candidates for voting
    const candidates = [
        { id: 1, name: "Ismael Omar Guelleh", party: "Rassemblement pour le progres du peuple", slogan: "Pour une Djibouti moderne et solidaire", img: "https://img2.chinadaily.com.cn/images/202105/17/60a25083a31024adbdc837c2.jpeg" },
        { id: 2, name: "Abiy Ahmed", party: "Alliance Démocratique", slogan: "L'expérience au service du progrès", img: "https://bylinetimes.com/wp-content/uploads/2019/10/ABIY-AHMED.jpg" },
        { id: 3, name: "Hassan Cheick abdi", party: "Mouvement Écologique", slogan: "Ensemble pour l'environnement et l'avenir", img: "https://www.ntp.gov.so/wp-content/uploads/2023/09/hassan-sheakh-abdulkadir-scaled.jpg" },
        { id: 4, name: "Ali kalageye", party: "Parti Social", slogan: "Justice sociale et égalité pour tous", img: "https://upload.wikimedia.org/wikipedia/commons/b/bb/Ali-kalageyeh.png" }
    ];

    const container = document.getElementById('candidates-container');
    if (container) {
        candidates.forEach(c => {
            const col = document.createElement('div');
            col.className = "col-md-6";
            col.innerHTML = `
                <div class="candidate-card border border-2 rounded p-3 h-100">
                    <div class="d-flex align-items-center mb-3">
                        <img src="${c.img}" alt="${c.name}" class="rounded-circle me-3" width="64" height="64">
                        <div>
                            <h5 class="fw-bold mb-0">${c.name}</h5>
                            <p class="text-primary fw-medium mb-0">${c.party}</p>
                        </div>
                    </div>
                    <p class="fst-italic text-secondary mb-3">"${c.slogan}"</p>
                    <button class="btn btn-primary w-100 vote-btn" data-id="${c.id}">Voter pour ${c.name}</button>
                </div>
            `;
            container.appendChild(col);
        });

        // Gestion du vote
        document.querySelectorAll('.vote-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                container.style.display = 'none';
                const confirmation = document.getElementById('vote-confirmation');
                if (confirmation) confirmation.style.display = 'block';
                alert(`Vous avez voté pour le candidat ${candidates.find(c => c.id == btn.dataset.id).name} !`);
            });
        });
    }

    // Nouveau code électeur
    const codeBtn = document.getElementById('generate-code');
    if (codeBtn) {
        codeBtn.addEventListener('click', () => {
            const newCode = `VE-2025-${Math.floor(100000 + Math.random() * 900000)}`;
            const codeEl = document.getElementById('voter-code');
            if (codeEl) codeEl.textContent = newCode;
        });
    }

    // Charts
    const barChartEl = document.getElementById('bar-chart');
    if (barChartEl) {
        const barCtx = barChartEl.getContext('2d');
        new Chart(barCtx, {
            type: 'bar',
            data: {
                labels: ['Ismeal Omar Guelleh', 'Abiy Ahmed', 'Hassan Cheick', 'Ali'],
                datasets: [{ label: 'Nombre de votes', data: [412, 387, 274, 174], backgroundColor: ['#0d6efd', '#198754', '#ffc107', '#dc3545'], borderRadius: 5 }]
            },
            options: { responsive: true, scales: { y: { beginAtZero: true, ticks: { stepSize: 50 } } }, plugins: { legend: { display: false } } }
        });
    }

    const pieChartEl = document.getElementById('pie-chart');
    if (pieChartEl) {
        const pieCtx = pieChartEl.getContext('2d');
        new Chart(pieCtx, {
            type: 'pie',
            data: {
                labels: ['Ismeal Omar Guelleh', 'Abiy Ahmed', 'Hassan Cheick', 'Ali'],
                datasets: [{ data: [412, 387, 274, 174], backgroundColor: ['#0d6efd', '#198754', '#ffc107', '#dc3545'], borderWidth: 1 }]
            },
            options: { responsive: true, plugins: { legend: { position: 'bottom' } } }
        });
    }

});

// Fonction pour voir les résultats
function showResults() {
    alert("Page des résultats (simulation)");
}
