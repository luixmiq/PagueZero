(function () {
    var formulario = document.getElementById('formFiltros');

    document.querySelectorAll('[data-campo]').forEach(function (opcao) {
        opcao.addEventListener('click', function () {
            document.getElementById(opcao.getAttribute('data-campo')).value = opcao.getAttribute('data-valor');
            formulario.submit();
        });
    });

    var seta = document.getElementById('setaDestaques');
    var lista = document.getElementById('listaDestaques');

    if (seta && lista) {
        seta.addEventListener('click', function () {
            lista.scrollBy({ left: lista.clientWidth / 2, behavior: 'smooth' });
        });
    }
})();