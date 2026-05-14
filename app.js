const textArray = [
    "root@portfolio:~#  whoami",
    "Charging...",
    "Hi! I am Filomena Vigliotti.",
    "Cyber Security Engineer"
];

const typingElement = document.getElementById("typing-text");
const projectsSection = document.getElementById("projects-section");
let textIndex = 0;
let charIndex = 0;

function type() {
    if (textIndex < textArray.length) {
        if (charIndex < textArray[textIndex].length) {
            // Aggiunge un carattere
            typingElement.innerHTML += textArray[textIndex].charAt(charIndex);
            charIndex++;
            setTimeout(type, 30); // Abbassato a 30 per scrivere un po' più velocemente
        } else {
            // A capo
            typingElement.innerHTML += "<br>> ";
            textIndex++;
            charIndex = 0;
            setTimeout(type, 400); // Pausa tra le frasi
        }
    } else {
        // QUANDO L'ANIMAZIONE FINISCE, MOSTRA I PROGETTI
        setTimeout(() => {
            projectsSection.classList.remove("nascosto");
            projectsSection.classList.add("mostra");
        }, 500); // Aspetta mezzo secondo prima di mostrarli
    }
}

window.onload = () => {
    type();
};