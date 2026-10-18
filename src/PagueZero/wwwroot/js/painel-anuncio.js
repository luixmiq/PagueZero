// Painel do anúncio (Views/Shared/_PainelAnuncio.cshtml)
// 1) Detalhes: o botão "Ver detalhes" do card abre o anúncio ao lado da lista, dividindo a tela (RF-07)
// 2) Prévia: na tela de cadastro, o painel acompanha o que é digitado no formulário
(function () {
    function campo(painel, nome) {
        return painel.querySelector('[data-campo="' + nome + '"]');
    }

    function textoVencimento(dias) {
        if (dias === 0) return 'Vence hoje';
        if (dias === 1) return 'Vence amanhã';
        return 'Vence em ' + dias + ' dias';
    }

    // ---------- Detalhes (Home e Perfil do estabelecimento) ----------
    var area = document.getElementById('areaDetalhes');
    var painelDetalhes = document.getElementById('painelDetalhesAnuncio');

    if (area && painelDetalhes) {
        var conteudo = painelDetalhes.querySelector('.card-body');
        var atual = null;

        function marcarCard(id) {
            document.querySelectorAll('.card-anuncio.selecionado').forEach(function (c) {
                c.classList.remove('selecionado');
            });

            if (id) {
                document.querySelectorAll('.card-anuncio[data-id="' + id + '"]').forEach(function (c) {
                    c.classList.add('selecionado');
                });
            }
        }

        function esconderSeNoCarrinho() {
            var raiz = document.getElementById('carrinhoRaiz');
            if (!raiz) return;

            var ids = String(raiz.getAttribute('data-ids') || '').split(',');
            conteudo.querySelectorAll('.btn-adicionar-carrinho').forEach(function (b) {
                b.classList.toggle('d-none', ids.indexOf(String(b.getAttribute('data-id'))) !== -1);
            });
        }

        function fechar() {
            atual = null;
            painelDetalhes.classList.add('d-none');
            conteudo.innerHTML = '';
            area.classList.remove('dividida');
            marcarCard(null);
        }

        function abrir(id) {
            if (atual === id) {
                fechar();
                return;
            }

            atual = id;

            fetch('/Anuncios/Painel/' + id)
                .then(function (resposta) {
                    if (!resposta.ok) throw new Error(resposta.status);
                    return resposta.text();
                })
                .then(function (html) {
                    if (atual !== id) return;

                    conteudo.innerHTML = html;
                    painelDetalhes.scrollTop = 0;
                    painelDetalhes.classList.remove('d-none');
                    area.classList.add('dividida');
                    marcarCard(id);
                    esconderSeNoCarrinho();
                })
                .catch(function () {
                    if (atual === id) fechar();
                });
        }

        document.addEventListener('click', function (e) {
            var botao = e.target.closest('.btn-detalhes-anuncio');
            if (botao) {
                abrir(botao.getAttribute('data-id'));
                return;
            }

            if (e.target.closest('.btn-fechar-detalhes')) fechar();
        });

        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape' && atual) fechar();
        });
    }

    // ---------- Prévia (cadastro de anúncio) ----------
    var painelPrevia = document.getElementById('painelPrevia');
    var painelHistorico = document.getElementById('painelHistorico');
    var formAnuncio = document.querySelector('form[enctype="multipart/form-data"]');

    if (painelPrevia && formAnuncio) {
        var textosRegra = { '0': 'Sem exigência', '1': 'Apresentar CPF', '2': 'Apresentar CAD Único' };
        var fotoInput = document.getElementById('fotoInput');
        var urlFoto = null;

        function valor(id) {
            var el = document.getElementById(id);
            return el ? el.value : '';
        }

        function atualizarPrevia() {
            if (painelHistorico) painelHistorico.classList.add('d-none');
            painelPrevia.classList.remove('d-none');

            campo(painelPrevia, 'nome').textContent = valor('Nome') || 'Nome do produto';
            campo(painelPrevia, 'categoria').textContent = valor('Categoria') || '—';
            campo(painelPrevia, 'quantidade').textContent = valor('Quantidade') || '0';
            campo(painelPrevia, 'porBeneficiario').textContent = valor('QuantidadePorBeneficiario') || '0';

            var regra = formAnuncio.querySelector('input[name="RegraRetirada"]:checked');
            campo(painelPrevia, 'regra').textContent = textosRegra[regra ? regra.value : '0'];

            var obs = valor('Observacoes').trim();
            campo(painelPrevia, 'obs').textContent = obs;
            campo(painelPrevia, 'obsLinha').classList.toggle('d-none', obs === '');

            var imagem = campo(painelPrevia, 'imagem');
            var arquivo = fotoInput && fotoInput.files[0];
            if (arquivo) {
                if (urlFoto) URL.revokeObjectURL(urlFoto);
                urlFoto = URL.createObjectURL(arquivo);
                imagem.src = urlFoto;
            }
            var temImagem = !!arquivo || imagem.getAttribute('src');
            imagem.classList.toggle('d-none', !temImagem);
            campo(painelPrevia, 'semFoto').classList.toggle('d-none', !!temImagem);

            var badge = campo(painelPrevia, 'badge');
            var data = valor('DataVencimento');
            if (data) {
                var p = data.split('-');
                var venc = new Date(+p[0], +p[1] - 1, +p[2]);
                var hoje = new Date();
                hoje.setHours(0, 0, 0, 0);
                var dias = Math.round((venc - hoje) / 86400000);

                badge.textContent = textoVencimento(dias);
                badge.className = 'badge rounded-pill mb-3 ' + (dias <= 5 ? 'text-bg-danger' : 'text-bg-warning');
                campo(painelPrevia, 'validade').textContent = p[2] + '/' + p[1] + '/' + p[0];
            } else {
                badge.classList.add('d-none');
                campo(painelPrevia, 'validade').textContent = '—';
            }
        }

        formAnuncio.addEventListener('input', atualizarPrevia);
        formAnuncio.addEventListener('change', atualizarPrevia);
    }
})();
