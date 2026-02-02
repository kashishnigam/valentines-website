const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");

function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
resize();
window.addEventListener("resize", resize);

let particles = [];

function firework() {
    const x = Math.random() * canvas.width;
    const y = Math.random() * canvas.height * 0.5;

    const colors = ["#ff4d6d", "#ffd166", "#f72585", "#ffffff"];

    for (let i = 0; i < 40; i++) {
        particles.push({
            x,
            y,
            vx: (Math.random() - 0.5) * 6,
            vy: (Math.random() - 0.5) * 6,
            life: 100,
            color: colors[Math.floor(Math.random() * colors.length)]
        });
    }
}

function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particles.forEach((p, i) => {
        p.x += p.vx;
        p.y += p.vy;
        p.life--;

        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 2, 0, Math.PI * 2);
        ctx.fill();

        if (p.life <= 0) particles.splice(i, 1);
    });

    requestAnimationFrame(animate);
}

let fireworkInterval = 1200;

function startFireworks() {
    setInterval(() => firework(), fireworkInterval);
}

startFireworks();

animate();


// Intensify fireworks on last scene
const lastScene = document.querySelector(".scene:last-child");

const fireObserver = new IntersectionObserver(
    entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                fireworkInterval = 300; // MUCH FASTER 🎆🔥
            }
        });
    },
    { threshold: 0.6 }
);

fireObserver.observe(lastScene);

