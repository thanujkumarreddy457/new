
const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");

let particles = [];

function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

resize();
window.addEventListener("resize", resize);

function burst(x, y) {

    const colors = [
        "#ff0055",
        "#ffcc00",
        "#00ffff",
        "#ff44ff",
        "#ffffff",
        "#7cff00"
    ];

    for (let i = 0; i < 90; i++) {

        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 6 + 1;

        particles.push({
            x: x,
            y: y,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            life: 80,
            color: colors[
                Math.floor(Math.random() * colors.length)
            ]
        });
    }
}

function animate() {

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particles = particles.filter(p => p.life > 0);

    particles.forEach(p => {

        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.025;
        p.life--;

        ctx.globalAlpha = p.life / 80;
        ctx.fillStyle = p.color;

        ctx.beginPath();
        ctx.arc(p.x, p.y, 3, 0, Math.PI * 2);
        ctx.fill();
    });

    ctx.globalAlpha = 1;
    requestAnimationFrame(animate);
}

animate();

// Celebrate button
document.getElementById("celebrateBtn")
.addEventListener("click", () => {

    for (let i = 0; i < 6; i++) {
        setTimeout(() => {
            burst(
                Math.random() * canvas.width,
                Math.random() * canvas.height * 0.65
            );
        }, i * 300);
    }

    flowers();
});

// Click anywhere
document.addEventListener("click", event => {

    if (event.target.tagName !== "BUTTON") {
        burst(event.clientX, event.clientY);
    }
});

// Flower animation
function flowers() {

    for (let i = 0; i < 15; i++) {

        const flower = document.createElement("div");

        flower.innerHTML = ["🌸", "🌺", "🌷", "✨"][
            Math.floor(Math.random() * 4)
        ];

        flower.style.position = "fixed";
        flower.style.left = Math.random() * 100 + "vw";
        flower.style.top = "-40px";
        flower.style.fontSize = "30px";
        flower.style.zIndex = "5";
        flower.style.pointerEvents = "none";
        flower.style.transition = "transform 4s, opacity 4s";

        document.body.appendChild(flower);

        requestAnimationFrame(() => {
            flower.style.transform =
                "translateY(110vh) rotate(360deg)";
            flower.style.opacity = "0";
        });

        setTimeout(() => flower.remove(), 4100);
    }
}

// Automatic fireworks
setInterval(() => {

    burst(
        Math.random() * canvas.width,
        Math.random() * canvas.height * 0.55
    );

}, 2500);
