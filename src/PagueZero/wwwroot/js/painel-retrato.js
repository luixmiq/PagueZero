(function () {
    var campo = document.getElementById('buscaTopo');
    var aba = document.getElementById('abaBusca');
    var conteudo = document.getElementById('conteudoPagina');
    var resultados = document.querySelectorAll('.pz-resultado');
    var vazio = document.getElementById('semResultado');

    function normalizar(texto) {
        return texto.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
    }

    function filtrar() {
        var termo = normalizar(campo.value);
        var buscando = termo !== '';
        var achou = false;

        aba.hidden = !buscando;
        conteudo.hidden = buscando;

        resultados.forEach(function (resultado) {
            var combina = buscando && normalizar(resultado.getAttribute('data-busca')).indexOf(termo) !== -1;

            resultado.hidden = !combina;

            if (combina) {
                achou = true;
            }
        });

        vazio.hidden = !buscando || achou;
    }

    campo.addEventListener('input', filtrar);
    campo.addEventListener('search', filtrar);
})();