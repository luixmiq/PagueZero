(function () {
    var botoes = document.querySelectorAll('.pz-a-opcao[data-aba]');
    var secoes = document.querySelectorAll('.pz-a-secao');
    var telefone = document.querySelector('[data-telefone]');
    var formularios = document.querySelectorAll('form[data-editavel]');

    function abrir(nome) {
        var existe = false;

        secoes.forEach(function (secao) {
            if (secao.dataset.aba === nome) {
                existe = true;
            }
        });

        if (!existe) {
            nome = 'perfil';
        }

        botoes.forEach(function (botao) {
            botao.classList.toggle('ativa', botao.dataset.aba === nome);
        });

        secoes.forEach(function (secao) {
            secao.hidden = secao.dataset.aba !== nome;
        });
    }

    function formatarTelefone(campo) {
        var numeros = campo.value.replace(/\D/g, '').slice(0, 11);
        var texto = numeros;

        if (numeros.length > 10) {
            texto = '(' + numeros.slice(0, 2) + ') ' + numeros.slice(2, 7) + '-' + numeros.slice(7);
        } else if (numeros.length > 6) {
            texto = '(' + numeros.slice(0, 2) + ') ' + numeros.slice(2, 6) + '-' + numeros.slice(6);
        } else if (numeros.length > 2) {
            texto = '(' + numeros.slice(0, 2) + ') ' + numeros.slice(2);
        }

        campo.value = texto;
    }

    function prepararFormulario(form) {
        var conjunto = form.querySelector('fieldset');
        var editar = form.querySelector('[data-editar]');
        var cancelar = form.querySelector('[data-cancelar]');
        var salvar = form.querySelector('[data-salvar]');
        var confirmacao = form.querySelector('[data-confirmacao]');

        function lerValores() {
            var texto = '';

            form.querySelectorAll('fieldset input, fieldset select, fieldset textarea').forEach(function (campo) {
                if (campo.hasAttribute('data-ignorar')) {
                    return;
                }

                if (campo.type === 'file') {
                    texto += '|' + campo.files.length;
                    return;
                }

                texto += '|' + campo.value;
            });

            return texto;
        }

        var inicial = lerValores();

        function verificar() {
            salvar.disabled = lerValores() === inicial;
        }

        editar.addEventListener('click', function () {
            conjunto.disabled = false;
            editar.hidden = true;
            cancelar.hidden = false;
            salvar.hidden = false;

            if (confirmacao) {
                confirmacao.hidden = false;
            }

            verificar();
        });

        cancelar.addEventListener('click', function () {
            window.location.href = window.location.pathname + window.location.hash;
        });

        form.addEventListener('input', verificar);
        form.addEventListener('change', verificar);
    }

    botoes.forEach(function (botao) {
        botao.addEventListener('click', function () {
            abrir(botao.dataset.aba);
        });
    });

    if (telefone) {
        telefone.addEventListener('input', function () {
            formatarTelefone(telefone);
        });
    }

    formularios.forEach(prepararFormulario);

    abrir(window.location.hash.replace('#', ''));
})();