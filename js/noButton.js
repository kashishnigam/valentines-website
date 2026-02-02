const noBtn = document.getElementById("noBtn");

noBtn.addEventListener("mouseenter", () => {
    // Switch to fixed so it's relative to viewport
    noBtn.style.position = "fixed";

    const btnWidth = noBtn.offsetWidth;
    const btnHeight = noBtn.offsetHeight;

    const maxX = window.innerWidth - btnWidth;
    const maxY = window.innerHeight - btnHeight;

    const x = Math.random() * maxX;
    const y = Math.random() * maxY;

    noBtn.style.left = `${x}px`;
    noBtn.style.top = `${y}px`;
});
