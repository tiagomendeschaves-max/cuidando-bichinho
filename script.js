let felicidade = 0;

const botaoLanche = document.getElementById('btn-lanche');
const botaoBrincar = document.getElementById('btn-brincar');
const botaoRecomecar = document.getElementById('btn-recomecar');
const contadorTexto = document.getElementById('contador');
const mensagemTexto = document.getElementById('mensagem');

function atualizarJogo() {
    contadorTexto.textContent = 'Felicidade: ' + felicidade;

    if (felicidade >= 5) {
        mensagemTexto.textContent = '🎉 Seu bichinho está feliz!';
        botaoLanche.disabled = true;
        botaoBrincar.disabled = true;
    }
}

botaoLanche.addEventListener('click', function() {
    felicidade = felicidade + 1;
    atualizarJogo();
});

botaoBrincar.addEventListener('click', function() {
    felicidade = felicidade + 2;
    atualizarJogo();
});

botaoRecomecar.addEventListener('click', function() {
    felicidade = 0;
    contadorTexto.textContent = 'Felicidade: 0';
    mensagemTexto.textContent = '';
    botaoLanche.disabled = false;
    botaoBrincar.disabled = false;
});
