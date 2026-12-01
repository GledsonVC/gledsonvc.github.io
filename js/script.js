/* ======================================
   CONTROLE DE TEMA (MODO CLARO / ESCURO)
   ======================================= */

// Seleciona o botão principal de alternância de tema
const BUTTON = document.querySelector(".toggle");

// Verifica se o usuário já escolheu um tema anteriormente e se o sistema operacional prefere o modo escuro
const temaSalvo = localStorage.getItem("dark-mode");
const prefereEscuro = window.matchMedia("(prefers-color-scheme: dark)").matches;

// Define o estado inicial: prioriza o que foi salvo no navegador; caso contrário, usa o padrão do sistema
let isDark = temaSalvo !== null ? temaSalvo === "true" : prefereEscuro;

// Atualiza os atributos no HTML para disparar as cores e animações do CSS
const aplicarTema = (dark) => {
    document.body.setAttribute("data-dark-mode", dark);
    BUTTON.setAttribute("aria-pressed", dark);
};

// Aplica o tema logo que a página carrega
aplicarTema(isDark);

// Inverte o tema ao clicar no botão, atualiza a tela e salva a nova escolha no navegador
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

// Atualiza o destaque visual do botão e preenche a caixa com os dados da tecnologia escolhida
const mostrarDetalhes = (botao) => {
    // Interrompe a execução se o usuário interagir com o botão que já está aberto
    if (botao === botaoAtivo) return;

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

/* ===================================
   CONTROLE DE AUDIO
   =================================== */
// Escuta interações de mouse (mouseover), clique/toque (click) e teclado (focusin) no contêiner pai
["mouseover", "click", "focusin"].forEach((evento) => {
    containerTech.addEventListener(evento, (e) => {
        // Identifica se o alvo da interação foi um botão de tecnologia (ou a imagem dentro dele)
        const botao = e.target.closest(".tech-btn");

        // Se encontrou um botão válido, exibe os detalhes correspondentes
        if (botao) mostrarDetalhes(botao);
    });
});

const audio = document.getElementById("musicaFundo");

// Tenta tocar imediatamente ao carregar
audio.play().catch(() => {
    // Se o navegador bloquear, toca no primeiro clique do usuário na página
    document.addEventListener(
        "click",
        () => {
            audio.play();
        },
        { once: true },
    );
});
