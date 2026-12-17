// Seleciona os botões do menu
const botoes = document.querySelectorAll("nav button");

// Seleciona a área que contém as telas
const telas = document.querySelector("#telas");

// Percorre todos os botões
botoes.forEach((botao, indice) => {

    // Detecta quando um botão é clicado
    botao.addEventListener("click", () => {

        // Move as telas horizontalmente
        telas.style.transform = `translateX(-${indice * 16.6667}%)`;

    });

});
