let nieveActiva = false;
let estrellasActivas = false;

function activarNieve() {
    if (!nieveActiva) {
        nieveActiva = true;
        setInterval(crearCopo, 300);
    }
}

function activarEstrellas() {
    if (!estrellasActivas) {
        estrellasActivas = true;
        setInterval(crearEstrella, 500);
    }
}

function crearCopo() {
    const copo = document.createElement("div");
    copo.className = "copo";
    copo.textContent = "❄";
    copo.style.left = Math.random() * window.innerWidth + "px";
    copo.style.animationDuration = (Math.random() * 3 + 3) + "s";
    document.body.appendChild(copo);
    setTimeout(() => copo.remove(), 6000);
}

function crearEstrella() {
    const estrella = document.createElement("div");
    estrella.className = "copo";
    estrella.textContent = "⭐";
    estrella.style.left = Math.random() * window.innerWidth + "px";
    estrella.style.animationDuration = (Math.random() * 4 + 2) + "s";
    document.body.appendChild(estrella);
    setTimeout(() => estrella.remove(), 6000);
}

// 🎵 Música
function reproducirMusica() {
    const audio = document.getElementById("musica");
    audio.volume = 0.5; // volumen medio
    audio.play().catch(error => {
        console.log("El navegador bloqueó el audio:", error);
    });
}

function pausarMusica() {
    const audio = document.getElementById("musica");
    audio.pause();
}
