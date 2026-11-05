(function () {
    var topo = document.querySelector('.pz-topo');
    var usuario = document.querySelector('.pz-usuario');
    var pilula = document.querySelector('.pz-pilula-central');
    var abas = document.getElementById('menuCarrinho');
    var campo = document.querySelector('.pz-busca-topo');
    var botaoBusca = document.querySelector('.pz-busca-topo-botao');
    var sinoTopo = document.querySelector('.pz-topo-sino');
    var itens = document.querySelectorAll('.pz-nav-item');
    var botoesModo = document.querySelectorAll('[data-menu-modo]');
    var botoesCabecalho = document.querySelectorAll('[data-cabecalho]');
    var termoHome = new URLSearchParams(window.location.search).get('buscaNomeProduto') || '';
    var noCarrinho = false;

    function naHome() {
        return /^\/(Home(\/Index)?)?\/?$/i.test(window.location.pathname);
    }

    function carrinhoAberto() {
        return pilula.classList.contains('carrinho-aberto');
    }

    function noHistorico() {
        return !!abas && abas.classList.contains('historico');
    }

    function textoBusca() {
        if (!carrinhoAberto()) {
            return 'Pesquisar produtos ou lojas';
        }

        return noHistorico() ? 'Pesquisar nas doações' : 'Pesquisar no carrinho';
    }

    function itemAtivo() {
        if (topo.classList.contains('sobre-aberto')) {
            return '';
        }

        if (usuario.classList.contains('ver-notificacoes')) {
            return 'notificacoes';
        }

        if (usuario.classList.contains('ver-perfil') || usuario.classList.contains('ver-acesso')) {
            return 'voce';
        }

        if (carrinhoAberto()) {
            return noHistorico() ? 'recebidos' : 'carrinho';
        }

        return 'inicio';
    }

    function modoSalvo() {
        try {
            return localStorage.getItem('pzMenuModo') === 'fixo' ? 'fixo' : 'flutuante';
        } catch (e) {
            return 'flutuante';
        }
    }

    function cabecalhoSalvo() {
        try {
            return localStorage.getItem('pzCabecalho') === 'claro' ? 'claro' : 'verde';
        } catch (e) {
            return 'verde';
        }
    }

    function aplicarModo(modo) {
        document.body.classList.toggle('menu-fixo', modo === 'fixo' && !!sinoTopo);

        botoesModo.forEach(function (botao) {
            botao.classList.toggle('ativo', botao.getAttribute('data-menu-modo') === modo);
        });
    }

    function aplicarCabecalho(valor) {
        document.body.classList.toggle('cabecalho-claro', valor === 'claro');

        botoesCabecalho.forEach(function (botao) {
            botao.classList.toggle('ativo', botao.getAttribute('data-cabecalho') === valor);
        });
    }

    function atualizar() {
        var ativo = itemAtivo();

        itens.forEach(function (item) {
            item.classList.toggle('ativo', item.getAttribute('data-nav') === ativo);
        });

        if (sinoTopo) {
            sinoTopo.classList.toggle('ativo', ativo === 'notificacoes');
        }

        if (carrinhoAberto() !== noCarrinho) {
            noCarrinho = carrinhoAberto();
            campo.value = noCarrinho ? '' : termoHome;

            if (window.definirBuscaCarrinho) {
                window.definirBuscaCarrinho('');
            }
        }

        campo.classList.remove('erro');
        campo.placeholder = textoBusca();
    }

    function abrirCarrinho(tela) {
        if (!carrinhoAberto()) {
            document.getElementById('btnCarrinho').click();
        }

        abas.querySelector('[data-tela="' + tela + '"]').click();
    }

    var acoes = {
        inicio: function () {
            if (naHome()) {
                document.body.click();
                window.scrollTo({ top: 0, behavior: 'smooth' });
                return;
            }

            window.location.href = '/Home/Index';
        },
        carrinho: function () {
            abrirCarrinho('carrinho');
        },
        recebidos: function () {
            abrirCarrinho('historico');
        },
        voce: function () {
            if (usuario.classList.contains('ver-perfil') || usuario.classList.contains('ver-acesso')) {
                return;
            }

            (document.querySelector('.pz-abrir-perfil') || document.querySelector('.pz-abrir-acesso')).click();
        }
    };

    function pesquisar() {
        var termo = campo.value.trim();

        if (termo === '') {
            campo.value = '';
            campo.placeholder = 'Digite algo para pesquisar';
            campo.classList.add('erro');
            campo.focus();
            return;
        }

        if (carrinhoAberto()) {
            window.definirBuscaCarrinho(termo);
            return;
        }

        var parametros = new URLSearchParams(naHome() ? window.location.search : '');

        if (!parametros.has('categoriaEstabelecimento')) {
            parametros.set('categoriaEstabelecimento', document.querySelector('.pz-radio:checked').value);
        }

        parametros.set('buscaNomeProduto', termo);
        window.location.href = '/Home/Index?' + parametros.toString();
    }

    itens.forEach(function (item) {
        item.addEventListener('click', function () {
            var acao = acoes[item.getAttribute('data-nav')];

            if (acao) {
                acao();
            }
        });
    });

    botoesModo.forEach(function (botao) {
        botao.addEventListener('click', function () {
            var modo = botao.getAttribute('data-menu-modo');

            try {
                localStorage.setItem('pzMenuModo', modo);
            } catch (e) {
            }

            aplicarModo(modo);
        });
    });

    botoesCabecalho.forEach(function (botao) {
        botao.addEventListener('click', function () {
            var valor = botao.getAttribute('data-cabecalho');

            try {
                localStorage.setItem('pzCabecalho', valor);
            } catch (e) {
            }

            aplicarCabecalho(valor);
        });
    });

    if (sinoTopo) {
        sinoTopo.addEventListener('click', function () {
            document.querySelector('.pz-sino').click();
        });
    }

    campo.addEventListener('input', function () {
        campo.classList.remove('erro');
        campo.placeholder = textoBusca();

        if (carrinhoAberto() && window.definirBuscaCarrinho) {
            window.definirBuscaCarrinho(campo.value);
        }
    });

    campo.addEventListener('keydown', function (e) {
        if (e.key === 'Enter') {
            pesquisar();
        }
    });

    botaoBusca.addEventListener('click', pesquisar);

    var observador = new MutationObserver(atualizar);

    [topo, usuario, pilula, abas].forEach(function (elemento) {
        if (elemento) {
            observador.observe(elemento, { attributes: true, attributeFilter: ['class'] });
        }
    });

    aplicarModo(modoSalvo());
    aplicarCabecalho(cabecalhoSalvo());
    campo.value = termoHome;
    atualizar();
})();