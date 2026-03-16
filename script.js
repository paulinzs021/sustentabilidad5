// Selecionando o botão do HTML
const botao = document.getElementById('botaoInterativo');

// Lista de dicas sustentáveis
const dicas = [
    "Economize água: feche a torneira ao escovar os dentes!",
    "Reduza o plástico: use sacolas reutilizáveis.",
    "Apague as luzes ao sair de um cômodo.",
    "Plante uma árvore ou cuide de uma planta em casa."
];

// Função que acontece ao clicar
botao.addEventListener('click', () => {
    // Escolhe uma dica aleatória
    const dicaAleatoria = dicas[Math.floor(Math.random() * dicas.length)];
    
    // Mostra um alerta com a dica
    alert("Dica Sustentável: " + dicaAleatoria);
    
    // Muda a cor do botão para mostrar que houve interação
    botao.style.backgroundColor = "#90e0ef";
    botao.textContent = "Ver outra dica!";
});