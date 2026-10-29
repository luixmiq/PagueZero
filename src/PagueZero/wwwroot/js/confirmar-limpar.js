(function () {
    let confirmado = false;

    function abrir(aoConfirmar) {
        const fundo = document.createElement('div');
        fundo.className = 'pz-confirmacao';
        fundo.innerHTML =
            '<div class="pz-confirmacao-caixa" role="dialog" aria-modal="true">' +
            '<h5>Limpar notificações?</h5>' +
            '<p>Deseja realmente limpar suas notificações?</p>' +
            '<div class="pz-confirmacao-acoes">' +
            '<button type="button" class="pz-confirmacao-cancelar">Cancelar</button>' +
            '<button type="button" class="pz-confirmacao-ok">Limpar</button>' +
            '</div>' +
            '</div>';

        function fechar() {
            document.removeEventListener('keydown', aoTeclar);
            fundo.remove();
        }

        function aoTeclar(evento) {
            if (evento.key === 'Escape') {
                fechar();
            }
        }

        fundo.addEventListener('click', function (evento) {
            if (evento.target === fundo) {
                fechar();
            }
        });

        fundo.querySelector('.pz-confirmacao-cancelar').addEventListener('click', fechar);

        fundo.querySelector('.pz-confirmacao-ok').addEventListener('click', function () {
            fechar();
            aoConfirmar();
        });

        document.addEventListener('keydown', aoTeclar);
        document.body.appendChild(fundo);
        fundo.querySelector('.pz-confirmacao-cancelar').focus();
    }

    document.addEventListener('click', function (evento) {
        const botao = evento.target.closest('.pz-limpar');

        if (!botao) {
            return;
        }

        if (confirmado) {
            confirmado = false;
            return;
        }

        evento.preventDefault();
        evento.stopImmediatePropagation();

        abrir(function () {
            confirmado = true;
            botao.click();
        });
    }, true);
})();