document.getElementById("sobre").addEventListener("click", abrirCarta);

function abrirCarta() {
    document.getElementById("inicio").style.display = "none";
    document.getElementById("carta").style.display = "block";
    iniciarRosas();
}

function iniciarRosas() {
    setInterval(() => {
        const rosa = document.createElement("div");
        rosa.classList.add("rosa");
        rosa.innerHTML = "🌹";
        rosa.style.left = Math.random() * 100 + "vw";
        rosa.style.animationDuration = Math.random() * 3 + 4 + "s";
        document.body.appendChild(rosa);
        setTimeout(() => rosa.remove(), 7000);
    }, 400);
}
