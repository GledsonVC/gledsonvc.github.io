// Busca o elemento com a classe "toggle" no HTML e guarda na constante BUTTON
const BUTTON = document.querySelector(".toggle");

// Busca o elemento com id="sync" no HTML (caso exista) e guarda na constante SYNC
const SYNC = document.querySelector("#sync");

// Declara a função TOGGLE que será executada toda vez que o botão for clicado
const TOGGLE = () => {
    // Verifica se o botão já está ativado (aria-pressed="true") e guarda true ou false
    const IS_PRESSED = BUTTON.matches("[aria-pressed=true]");

    // Inverte o valor atual (se era true, vira false; se era false, vira true)
    const NEXT_STATE = !IS_PRESSED;

    // Verifica se o checkbox #sync NÃO existe na página (!SYNC) OU se ele está marcado (SYNC.checked)
    if (!SYNC || SYNC.checked) {
        // Atualiza o atributo data-dark-mode na tag <body> para ativar ou desativar o tema escuro no CSS
        document.body.setAttribute("data-dark-mode", NEXT_STATE);
    }

    // Atualiza o atributo aria-pressed do botão para disparar a animação visual do Sol/Lua
    BUTTON.setAttribute("aria-pressed", NEXT_STATE);
};

// Adiciona um ouvinte de eventos que fica aguardando o clique no botão para rodar a função TOGGLE
BUTTON.addEventListener("click", TOGGLE);
