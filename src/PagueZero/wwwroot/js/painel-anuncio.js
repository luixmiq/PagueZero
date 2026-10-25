(function () {
    var atual = null;

    function fechar() 
    {
        var popup = document.getElementById('popupAnuncio');

        if (popup) {
            popup.remove();
        }

        atual = null;
    }

    function confirmacao() 
    {
        return document.getElementById('confirmarExclusao');
    }

    function mostrarConfirmacao(mostrar) 
    {
        var aviso = confirmacao();

        if (aviso) 
            aviso.classList.toggle('d-none', !mostrar);
    }

    function confirmacaoAberta() 
    {
        var aviso = confirmacao();

        return !!aviso && !aviso.classList.contains('d-none');
    }

    function esconderSeNoCarrinho(popup) {
        var raiz = document.getElementById('carrinhoRaiz');

        if (!raiz) {
            return;
        }

        var ids = String(raiz.getAttribute('data-ids') || '').split(',');

        popup.querySelectorAll('.btn-adicionar-carrinho').forEach(function (botao) {
            botao.classList.toggle('d-none', ids.indexOf(String(botao.getAttribute('data-id'))) !== -1);
        });
    }

    function abrir(id) {
        fechar();
        atual = id;

        fetch('/Anuncios/Painel/' + id)
            .then(function (resposta) {
                if (!resposta.ok) {
                    throw new Error(resposta.status);
                }

                return resposta.text();
            })
            .then(function (html) {
                if (atual !== id) {
                    return;
                }

                document.body.insertAdjacentHTML('beforeend', html);
                esconderSeNoCarrinho(document.getElementById('popupAnuncio'));
            })
            .catch(function () {
                fechar();
            });
    }

    document.addEventListener('click', function (e) {
        var botao = e.target.closest('.btn-detalhes-anuncio');

        if (botao && !e.target.closest('.btn-adicionar-carrinho')) {
            abrir(botao.getAttribute('data-id'));
            return;
        }

        if (e.target.closest('.btn-excluir-anuncio')) 
        {
            mostrarConfirmacao(true);
            return;
        }

        if (e.target.closest('.btn-voltar-exclusao') || e.target.id === 'confirmarExclusao') 
        {
            mostrarConfirmacao(false);
            return;
        }

        if (e.target.closest('.btn-fechar-detalhes') || e.target.id === 'popupAnuncio') 
        {
            fechar();
        }
    });

    document.addEventListener('keydown', function (e) 
    {
        if (e.key === 'Escape' && confirmacaoAberta()) 
        {
            mostrarConfirmacao(false);
        } 
        else if (e.key === 'Escape' && atual) 
        { 
            fechar(); 
        }
    });
})();