(function () {
    if (window.pzAvaliacoes) {
        return;
    }

    window.pzAvaliacoes = true;

    var estilo = document.createElement('style');
    estilo.textContent = '.pz-i-denunciar{padding:2px 10px;border:0;border-radius:30px;background:transparent;color:#e5383b;font-size:.85rem;font-weight:600}.pz-i-denunciar:disabled,.pz-loja-denunciar:disabled{opacity:.6}';
    document.head.appendChild(estilo);

    function quadro() {
        return document.getElementById('quadroAvaliacoes');
    }

    function token() {
        var campo = document.querySelector('input[name="__RequestVerificationToken"]');

        return campo ? campo.value : '';
    }

    function aviso(texto, tipo) {
        if (window.pzToast) {
            window.pzToast(texto, tipo);
            return;
        }

        if (typeof Notyf !== 'undefined') {
            var notificador = new Notyf({ duration: 3000, position: { x: 'center', y: 'top' } });

            if (tipo === 'erro') {
                notificador.error(texto);
            } else {
                notificador.success(texto);
            }

            return;
        }

        alert(texto);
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
        var campo = quadro().querySelector('input[name="__RequestVerificationToken"]');

        return fetch(url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/x-www-form-urlencoded', 'RequestVerificationToken': campo.value },
            body: new URLSearchParams(dados).toString()
        }).then(function () {
            return carregar();
        });
    }

    function denunciar(url, id, depois) {
        fetch(url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/x-www-form-urlencoded', 'RequestVerificationToken': token() },
            body: new URLSearchParams({ id: id }).toString()
        })
            .then(function (resposta) {
                return resposta.json().catch(function () { return {}; }).then(function (dados) {
                    return { ok: resposta.ok, dados: dados };
                });
            })
            .then(function (resultado) {
                if (!resultado.ok) {
                    aviso(resultado.dados.mensagem || 'Não foi possível enviar a denúncia.', 'erro');
                    return;
                }

                aviso('Denúncia enviada.', 'sucesso');

                if (depois) {
                    depois(resultado.dados);
                }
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

    document.querySelectorAll('.pz-i-reacao[data-reacao="false"]').forEach(function (botao) {
        var novo = document.createElement('button');

        novo.type = 'button';
        novo.className = 'pz-i-denunciar';
        novo.textContent = '🚩 Denunciar';
        botao.replaceWith(novo);
    });

    document.addEventListener('click', function (e) {
        var ver = e.target.closest('.pz-loja-ver-avaliacoes');

        if (ver) {
            alternar(ver);
            return;
        }

        var loja = e.target.closest('.pz-loja-denunciar');

        if (loja) {
            window.pzConfirmar('Denunciar estabelecimento?', 'Use somente para problemas reais. A denúncia é registrada e analisada automaticamente.', 'Denunciar', function () {
                denunciar('/Denuncias/DenunciarEstabelecimento', loja.getAttribute('data-id'), function () {
                    loja.disabled = true;
                    loja.textContent = 'Estabelecimento denunciado';
                });
            });
            return;
        }

        var painel = e.target.closest('.pz-i-denunciar');

        if (painel) {
            var artigo = painel.closest('.pz-i-comentario');

            window.pzConfirmar('Denunciar comentário?', 'Com 3 denúncias o comentário é excluído automaticamente.', 'Denunciar', function () {
                denunciar('/Denuncias/DenunciarComentario', artigo.getAttribute('data-id'), function (dados) {
                    if (dados.excluido) {
                        artigo.remove();
                    } else {
                        painel.disabled = true;
                        painel.textContent = 'Denunciado';
                    }
                });
            });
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

        alvo = e.target.closest('.pz-av-denunciar');

        if (alvo) {
            window.pzConfirmar('Denunciar comentário?', 'Com 3 denúncias o comentário é excluído automaticamente.', 'Denunciar', function () {
                denunciar('/Denuncias/DenunciarComentario', item.getAttribute('data-id'), function () {
                    carregar();
                });
            });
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