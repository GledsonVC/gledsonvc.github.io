const BUTTON = document.querySelector(".toggle");

const aplicarTema = (isDark) => {
    document.body.setAttribute("data-dark-mode", isDark);
    BUTTON.setAttribute("aria-pressed", isDark);
};

// Carrega o tema salvo ou usa a preferência do sistema operacional
const temaSalvo = localStorage.getItem("dark-mode");
const prefereEscuro = window.matchMedia("(prefers-color-scheme: dark)").matches;
const estadoInicial = temaSalvo !== null ? temaSalvo === "true" : prefereEscuro;

aplicarTema(estadoInicial);

BUTTON.addEventListener("click", () => {
    const isPressed = BUTTON.matches("[aria-pressed=true]");
    const nextState = !isPressed;

    aplicarTema(nextState);
    localStorage.setItem("dark-mode", nextState);
});
