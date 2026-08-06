// ===== Live Clock =====
function updateClock() {
    const now = new Date();

    const time = now.toLocaleTimeString("en-US", {
        hour12: true
    });

    document.getElementById("clock").innerHTML = "🕒 " + time;
}

setInterval(updateClock, 1000);
updateClock();

// ===== Music Toggle =====
const music = document.getElementById("bgmusic");

function musicToggle() {
    if (music.paused) {
        music.play();
    } else {
        music.pause();
    }
}

// ===== Welcome Animation =====
window.onload = function () {
    document.querySelector("h1").style.animation =
        "glow 2s infinite alternate";
};

// ===== Mouse Glow Effect =====
document.addEventListener("mousemove", (e) => {
    document.body.style.backgroundPosition =
        (e.clientX / 30) + "px " + (e.clientY / 30) + "px";
});

// ===== Button Animation =====
const buttons = document.querySelectorAll(".btn");

buttons.forEach(btn => {
    btn.addEventListener("mouseenter", () => {
        btn.style.transform = "scale(1.07)";
    });

    btn.addEventListener("mouseleave", () => {
        btn.style.transform = "scale(1)";
    });
});

// ===== Console Message =====
console.log("🔥 VIP Profile Loaded Successfully!");
