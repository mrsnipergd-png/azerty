const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const message = document.getElementById("message");
const question = document.getElementById("question");

let clickCount = 0;
let yesWidth = 100;
let yesHeight = 50;
let escapeMode = false;

const noMessages = [
    "T'es sûre ? 🥺",
    "Genre vraiment sûre ? 😭",
    "Réfléchis encore...",
    "Je vais être triste 😢",
    "Ok là tu abuses...",
    "Maintenant je bouge 😈"
];

yesBtn.addEventListener("click", () => {
    question.textContent = "";
    message.textContent = "WAOUH 😍 Merci !! Je t'aime trop 💖";
    yesBtn.style.display = "none";
    noBtn.style.display = "none";
});

noBtn.addEventListener("click", () => {
    clickCount++;

    // Agrandir Oui
    yesWidth += 40;
    yesHeight += 10;
    yesBtn.style.width = yesWidth + "%";
    yesBtn.style.height = yesHeight + "px";
    yesBtn.style.fontSize = (20 + clickCount * 3) + "px";

    if (clickCount < noMessages.length) {
        noBtn.textContent = noMessages[clickCount - 1];
    }

    if (clickCount >= 5) {
        escapeMode = true;
        noBtn.style.position = "fixed"; 
    }
});

// Fuite contrôlée (reste toujours visible)
document.addEventListener("mousemove", (e) => {
    if (!escapeMode) return;

    const rect = noBtn.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const distance = Math.hypot(e.clientX - centerX, e.clientY - centerY);

    if (distance < 100) {

        const padding = 20;

        const maxX = window.innerWidth - rect.width - padding;
        const maxY = window.innerHeight - rect.height - padding;

        const randomX = Math.random() * maxX;
        const randomY = Math.random() * maxY;

        noBtn.style.left = randomX + "px";
        noBtn.style.top = randomY + "px";
    }
});
