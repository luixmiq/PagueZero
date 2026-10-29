(function () {
    var painel = document.getElementById('painel');
    var coluna = document.querySelector('.pz-coluna-menu');
    var barra = document.getElementById('barraInferior');
    var botaoMenu = document.getElementById('botaoMenu');
    var botaoBusca = document.getElementById('botaoBusca');
    var botaoBuscaMenu = document.getElementById('botaoBuscaMenu');
    var botaoFecharBusca = document.getElementById('botaoFecharBusca');
    var campoBusca = document.getElementById('campoBuscaInferior');
    var buscaMenu = document.getElementById('buscaMenu');
    var retrato = window.matchMedia('(orientation: portrait)');

    function aplicarLado() {
        var chave = retrato.matches ? 'ladoMenuRetrato' : 'ladoMenuPaisagem';
        var padrao = retrato.matches ? 'direita' : 'esquerda';
        painel.setAttribute('data-lado', localStorage.getItem(chave) || padrao);
    }

    function abrirBusca() {
        painel.classList.add('busca-aberta');
        campoBusca.focus();
    }

    function fecharBusca() {
        painel.classList.remove('busca-aberta');
        campoBusca.value = '';
        buscaMenu.value = '';
        buscaMenu.dispatchEvent(new Event('input', { bubbles: true }));
    }

    window.aplicarLadoMenu = aplicarLado;

    aplicarLado();

    if (retrato.addEventListener) {
        retrato.addEventListener('change', aplicarLado);
    }

    if (sessionStorage.getItem('menuFechado') === '1') {
        painel.classList.add('menu-fechado');
    }

    botaoMenu.addEventListener('click', function () {
        var fechado = painel.classList.toggle('menu-fechado');
        sessionStorage.setItem('menuFechado', fechado ? '1' : '0');
    });

    botaoBusca.addEventListener('click', abrirBusca);
    botaoBuscaMenu.addEventListener('click', abrirBusca);
    botaoFecharBusca.addEventListener('click', fecharBusca);

    campoBusca.addEventListener('input', function () {
        buscaMenu.value = campoBusca.value;
        buscaMenu.dispatchEvent(new Event('input', { bubbles: true }));
    });

    document.addEventListener('click', function (e) {
        if (!retrato.matches) return;
        if (painel.classList.contains('menu-fechado')) return;
        if (coluna.contains(e.target) || barra.contains(e.target)) return;

        painel.classList.add('menu-fechado');
        sessionStorage.setItem('menuFechado', '1');
    });
})();