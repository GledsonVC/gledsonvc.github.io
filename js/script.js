/* ======================================
   CONTROLE DE TEMA (MODO CLARO / ESCURO)
   ======================================= */

// Seleciona o botão principal de alternância de tema
const BUTTON = document.querySelector(".toggle");

// Lê o estado que já foi definido pelo script do <head>
let isDark = document.documentElement.getAttribute("data-dark-mode") === "true";

// Atualiza os atributos no <html> e no botão
const aplicarTema = (dark) => {
    document.documentElement.setAttribute("data-dark-mode", dark);
    BUTTON.setAttribute("aria-pressed", dark);
};

// Sincroniza o estado visual do botão assim que o script carrega
aplicarTema(isDark);
requestAnimationFrame(() => {
    document.documentElement.classList.remove("sem-transicao");
});

BUTTON.addEventListener("click", () => {
    isDark = !isDark;
    aplicarTema(isDark);
    localStorage.setItem("dark-mode", isDark);
});

/* ===================================
   EXIBIÇÃO INTERATIVA DAS TECNOLOGIAS
   =================================== */

// Seleciona o contêiner dos ícones e os elementos internos da caixa de descrição
const containerTech = document.querySelector(".tecnologias");
const caixaDetalhes = document.getElementById("tech-detalhes");
const tituloTech = document.getElementById("tech-titulo");
const resumoTech = document.getElementById("tech-resumo");
const descritivoTech = document.getElementById("tech-descritivo");

// Armazena qual botão está selecionado no momento para evitar percorrer toda a lista a cada troca
let botaoAtivo = null;

// Fecha a caixa de detalhes e remove o destaque do botão ativo
const fecharDetalhes = () => {
    if (!botaoAtivo) return;
    botaoAtivo.classList.remove("ativo");
    caixaDetalhes.hidden = true;
    botaoAtivo = null;
};

// Atualiza o destaque visual do botão e alterna a exibição da caixa de detalhes
const mostrarDetalhes = (botao, permitirFechar = false) => {
    // Se clicou no botão que já está ativo, fecha a caixa
    if (botao === botaoAtivo) {
        if (permitirFechar) fecharDetalhes();
        return;
    }

    // Remove o destaque do botão anterior (se existir) e aplica ao novo
    botaoAtivo?.classList.remove("ativo");
    botao.classList.add("ativo");
    botaoAtivo = botao;

    // Extrai os textos dos atributos data-* do botão e exibe na caixa de detalhes
    const { nome, resumo, descritivo } = botao.dataset;
    tituloTech.textContent = nome;
    resumoTech.textContent = resumo;
    descritivoTech.textContent = descritivo;
    caixaDetalhes.hidden = false;
};

// Controla se o botão acabou de receber foco via clique para evitar fechar na mesma hora
let ignorarProximoClick = false;

containerTech.addEventListener("focusin", (e) => {
    const botao = e.target.closest(".tech-btn");
    if (!botao) return;

    // Se o botão não estava ativo, o focusin abre e avisa o click para não fechar
    if (botao !== botaoAtivo) {
        mostrarDetalhes(botao, false);
        ignorarProximoClick = true;
    }
});

containerTech.addEventListener("click", (e) => {
    const botao = e.target.closest(".tech-btn");
    if (!botao) return;

    // Ignora o primeiro click causado pelo foco do próprio clique
    if (ignorarProximoClick) {
        ignorarProximoClick = false;
        return;
    }

    mostrarDetalhes(botao, true);
});

// Fecha a caixa de detalhes ao pressionar a tecla Escape
document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") fecharDetalhes();
});

/* ===================================
   EFEITO NEON NO PLAYER DE ÁUDIO
   =================================== */

const playerWrapper = document.querySelector(".player-neon");
const audioPlayer = playerWrapper?.querySelector("audio");

if (playerWrapper && audioPlayer) {
    audioPlayer.addEventListener("play", () => {
        playerWrapper.classList.add("tocando");
    });

    ["pause", "ended"].forEach((evento) => {
        audioPlayer.addEventListener(evento, () => {
            playerWrapper.classList.remove("tocando");
        });
    });
}
