(function () {
    if (window.pzAvaliacoes) {
        return;
    }

    window.pzAvaliacoes = true;

    function quadro() {
        return document.getElementById('quadroAvaliacoes');
    }

    function carregar() {
        var area = quadro();

        return fetch('/Avaliacoes/Quadro?estabelecimentoId=' + area.getAttribute('data-id'), { headers: { 'X-Requested-With': 'XMLHttpRequest' } })
            .then(function (resposta) {
                return resposta.text();
            })
            .then(function (html) {
                area.innerHTML = html;
            });
    }

    function enviar(url, dados) {
        var token = quadro().querySelector('input[name="__RequestVerificationToken"]').value;

        return fetch(url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/x-www-form-urlencoded', 'RequestVerificationToken': token },
            body: new URLSearchParams(dados).toString()
        }).then(function () {
            return carregar();
        });
    }

    function alternar(botao) {
        var area = quadro();
        var anuncios = document.querySelector('.pz-loja-anuncios');

        if (area.classList.contains('d-none')) {
            carregar().then(function () {
                area.classList.remove('d-none');
                anuncios.classList.add('d-none');
                botao.textContent = 'Ver anúncios';
            });
        } else {
            area.classList.add('d-none');
            anuncios.classList.remove('d-none');
            botao.textContent = 'Ver avaliações';
        }
    }

    function editarComentario(item) {
        var texto = item.querySelector('.pz-av-texto');
        var linha = document.createElement('div');

        linha.className = 'pz-av-edicao';
        linha.innerHTML = '<input type="text" class="pz-av-campo" maxlength="100"><button type="button" class="pz-av-salvar-comentario">Salvar</button>';
        linha.querySelector('input').value = texto.textContent;

        texto.replaceWith(linha);
        linha.querySelector('input').focus();
    }

    document.addEventListener('click', function (e) {
        var ver = e.target.closest('.pz-loja-ver-avaliacoes');

        if (ver) {
            alternar(ver);
            return;
        }

        var area = quadro();

        if (!area || !area.contains(e.target)) {
            return;
        }

        var estabelecimento = area.getAttribute('data-id');
        var item = e.target.closest('.pz-av-item');
        var minha = area.querySelector('.pz-av-minha');
        var alvo = e.target.closest('.pz-av-editar');

        if (alvo) {
            minha.classList.toggle('editando');
            alvo.textContent = minha.classList.contains('editando') ? 'Cancelar' : 'Editar';
            return;
        }

        alvo = e.target.closest('.pz-av-estrela');

        if (alvo) {
            if (minha.classList.contains('editando')) {
                enviar('/Avaliacoes/Avaliar', { estabelecimentoId: estabelecimento, nota: alvo.getAttribute('data-valor') });
            }

            return;
        }

        alvo = e.target.closest('.pz-av-reacao');

        if (alvo) {
            enviar('/Avaliacoes/Reagir', { id: item.getAttribute('data-id'), positiva: alvo.getAttribute('data-positiva') });
            return;
        }

        alvo = e.target.closest('.pz-av-editar-comentario');

        if (alvo) {
            window.pzConfirmar('Editar comentário?', 'Deseja alterar o comentário que você já enviou?', 'Editar', function () {
                editarComentario(item);
            });
            return;
        }

        alvo = e.target.closest('.pz-av-salvar-comentario');

        if (alvo) {
            var texto = item.querySelector('.pz-av-campo').value.trim();

            if (texto === '') {
                return;
            }

            enviar('/Avaliacoes/Avaliar', { estabelecimentoId: estabelecimento, nota: minha.getAttribute('data-nota'), comentario: texto });
            return;
        }

        alvo = e.target.closest('.pz-av-excluir-comentario');

        if (alvo) {
            window.pzConfirmar('Excluir comentário?', 'Deseja realmente excluir o seu comentário?', 'Excluir', function () {
                enviar('/Avaliacoes/ExcluirComentario', { estabelecimentoId: estabelecimento });
            });
            return;
        }

        alvo = e.target.closest('.pz-av-enviar-resposta');

        if (alvo) {
            var resposta = item.querySelector('.pz-av-campo-resposta').value.trim();

            if (resposta === '') {
                return;
            }

            enviar('/Avaliacoes/Responder', { id: item.getAttribute('data-id'), texto: resposta });
            return;
        }

        alvo = e.target.closest('.pz-av-excluir-resposta');

        if (alvo) {
            window.pzConfirmar('Excluir resposta?', 'Deseja realmente excluir a sua resposta?', 'Excluir', function () {
                enviar('/Avaliacoes/ExcluirResposta', { id: item.getAttribute('data-id') });
            });
        }
    });
})();