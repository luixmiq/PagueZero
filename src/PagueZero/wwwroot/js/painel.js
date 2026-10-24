(function () {
    var painel = document.getElementById('painel');
    var botao = document.getElementById('botaoMenu');

    botao.addEventListener('click', function () {
        painel.classList.toggle('menu-fechado');
    });
})();