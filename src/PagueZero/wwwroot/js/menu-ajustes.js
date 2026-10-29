(function () {
    var padroes = { ladoMenuRetrato: 'direita', ladoMenuPaisagem: 'esquerda' };
    var radios = document.querySelectorAll('input[data-chave]');

    for (var i = 0; i < radios.length; i++) {
        var chave = radios[i].getAttribute('data-chave');
        var atual = localStorage.getItem(chave) || padroes[chave];

        radios[i].checked = radios[i].value === atual;

        radios[i].addEventListener('change', function () {
            localStorage.setItem(this.getAttribute('data-chave'), this.value);

            if (window.aplicarLadoMenu) window.aplicarLadoMenu();
        });
    }
})();