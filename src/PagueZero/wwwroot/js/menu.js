(function () {
    var cabecalhos = { 'X-Requested-With': 'XMLHttpRequest' };
    var topo = document.querySelector('.pz-topo');
    var usuario = document.querySelector('.pz-usuario');
    var pilula = document.querySelector('.pz-pilula-central');
    var campoBusca = pilula.querySelector('.pz-busca-input');
    var abasCarrinho = document.getElementById('menuCarrinho');

    function aplicarTema() {
        var tema = localStorage.getItem('tema_paguezero') === 'dark' ? 'dark' : 'light';
        var botao = document.getElementById('btn-theme-' + tema);

        if (botao) {
            botao.click();
        }
    }

    function mostrar(corpo, html) {
        corpo.innerHTML = html;
        aplicarTema();
    }

    function carregarPerfil(corpo, depois) {
        fetch('/Perfil/Index', { headers: cabecalhos })
            .then(function (resposta) {
                return resposta.text();
            })
            .then(function (html) {
                mostrar(corpo, html);

                if (depois) {
                    depois();
                }
            });
    }

    function carrinhoAberto() {
        return pilula.classList.contains('carrinho-aberto');
    }

    function textoBusca() {
        if (!carrinhoAberto()) {
            return 'Pesquisar produtos ou estabelecimentos';
        }

        return abasCarrinho.classList.contains('historico') ? 'Pesquisar nas doações' : 'Pesquisar no carrinho';
    }

    function limparErro() {
        campoBusca.classList.remove('erro');
        campoBusca.placeholder = textoBusca();
    }

    function fecharBusca() {
        pilula.classList.remove('pesquisando');
        campoBusca.value = '';
        limparErro();

        if (window.definirBuscaCarrinho) {
            window.definirBuscaCarrinho('');
        }
    }

    function fecharUsuario() {
        usuario.classList.remove('aberto', 'ver-notificacoes', 'ver-perfil', 'ver-acesso');
        topo.classList.remove('usuario-aberto');
    }

    function fecharCarrinho() {
        if (!carrinhoAberto()) {
            return;
        }

        fecharBusca();
        pilula.classList.remove('carrinho-aberto');
    }

    function abrirCarrinho() {
        fecharUsuario();
        fecharBusca();
        pilula.classList.add('carrinho-aberto');
    }

    function abrirUsuario(painel) {
        fecharCarrinho();
        fecharBusca();
        fecharUsuario();
        usuario.classList.add('aberto', 'ver-' + painel);
        topo.classList.add('usuario-aberto');
    }

    function alternarUsuario(painel) {
        if (usuario.classList.contains('ver-' + painel)) {
            fecharUsuario();
        } else {
            abrirUsuario(painel);
        }
    }

    function abrirBusca() {
        fecharUsuario();
        pilula.classList.add('pesquisando');
        campoBusca.placeholder = textoBusca();
        campoBusca.focus();
    }

    function pesquisar() {
        var termo = campoBusca.value.trim();

        if (termo === '') {
            campoBusca.value = '';
            campoBusca.placeholder = 'Digite algo para pesquisar';
            campoBusca.classList.add('erro');
            campoBusca.focus();
            return;
        }

        if (carrinhoAberto()) {
            window.definirBuscaCarrinho(termo);
            return;
        }

        var naHome = /^\/(Home(\/Index)?)?\/?$/i.test(window.location.pathname);
        var parametros = new URLSearchParams(naHome ? window.location.search : '');

        if (!parametros.has('categoriaEstabelecimento')) {
            parametros.set('categoriaEstabelecimento', document.querySelector('.pz-radio:checked').value);
        }

        parametros.set('buscaNomeProduto', termo);
        window.location.href = '/Home/Index?' + parametros.toString();
    }

    function iniciarEdicao(formulario) {
        formulario.querySelector('.pz-campos').disabled = false;

        formulario.querySelectorAll('.pz-edicao').forEach(function (campo) {
            campo.classList.remove('d-none');
        });

        formulario.querySelector('.pz-editar').classList.add('d-none');
        formulario.querySelector('.pz-salvar').classList.remove('d-none');
        formulario.querySelector('.pz-cancelar').classList.remove('d-none');
    }

    document.querySelectorAll('.pz-radio').forEach(function (radio) {
        radio.addEventListener('change', function () {
            var naHome = /^\/(Home(\/Index)?)?\/?$/i.test(window.location.pathname);
            var parametros = new URLSearchParams(naHome ? window.location.search : '');

            parametros.set('categoriaEstabelecimento', radio.value);
            window.location.href = '/Home/Index?' + parametros.toString();
        });
    });

    var botaoCarrinho = document.getElementById('btnCarrinho');

    if (botaoCarrinho) {
        botaoCarrinho.addEventListener('click', function () {
            if (carrinhoAberto()) {
                fecharCarrinho();
            } else {
                abrirCarrinho();
            }
        });
    }

    pilula.querySelector('.pz-lupa').addEventListener('click', abrirBusca);
    pilula.querySelector('.pz-fechar-busca').addEventListener('click', fecharBusca);
    pilula.querySelector('.pz-buscar').addEventListener('click', pesquisar);
    campoBusca.addEventListener('input', limparErro);

    campoBusca.addEventListener('keydown', function (e) {
        if (e.key === 'Enter') {
            pesquisar();
        }

        if (e.key === 'Escape') {
            fecharBusca();
        }
    });

    var sino = document.querySelector('.pz-sino');

    if (sino) {
        sino.addEventListener('click', function () {
            alternarUsuario('notificacoes');
        });
    }

    var botaoAcesso = document.querySelector('.pz-abrir-acesso');

    if (botaoAcesso) {
        botaoAcesso.addEventListener('click', function () {
            alternarUsuario('acesso');
        });
    }

    var botaoPerfil = document.querySelector('.pz-abrir-perfil');

    if (botaoPerfil) {
        botaoPerfil.addEventListener('click', function (e) {
            e.preventDefault();

            if (usuario.classList.contains('ver-perfil')) {
                fecharUsuario();
                return;
            }

            carregarPerfil(usuario.querySelector('.pz-perfil-corpo'), function () {
                abrirUsuario('perfil');
            });
        });
    }

    document.addEventListener('click', function (e) {
        if (!e.target.closest('.pz-pilula, .pz-usuario, .modal')) {
            fecharUsuario();
            fecharCarrinho();
        }

        var formulario = e.target.closest('.pz-form-perfil');

        if (!formulario) {
            return;
        }

        if (e.target.closest('.pz-editar')) {
            iniciarEdicao(formulario);
        }

        if (e.target.closest('.pz-cancelar')) {
            var corpo = formulario.closest('.pz-perfil-corpo');

            if (corpo) {
                carregarPerfil(corpo);
            } else {
                window.location.reload();
            }
        }
    });

    document.addEventListener('input', function (e) {
        if (e.target.name !== 'novaSenha') {
            return;
        }

        e.target.closest('.pz-form-perfil').querySelector('.pz-confirmacao').classList.toggle('d-none', e.target.value === '');
    });

    document.addEventListener('submit', function (e) {
        var corpo = e.target.closest('.pz-perfil-corpo');

        if (!corpo) {
            return;
        }

        e.preventDefault();

        fetch(e.target.action, { method: 'POST', body: new FormData(e.target), headers: cabecalhos })
            .then(function (resposta) {
                return resposta.text();
            })
            .then(function (html) {
                mostrar(corpo, html);
            });
    });

    var modalSair = document.getElementById('modalSair');

    if (modalSair) {
        var janela = new bootstrap.Modal(modalSair);

        document.querySelectorAll('.pz-sair').forEach(function (link) {
            link.addEventListener('click', function (e) {
                e.preventDefault();
                document.getElementById('confirmarSair').href = link.href;
                janela.show();
            });
        });
    }
})();