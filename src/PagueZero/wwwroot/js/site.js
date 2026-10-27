$(document).ready(function () {

    // modo escuro
    const TEMA_KEY = "tema_paguezero";

    function aplicarTemaVisual(ehEscuro) {
        if (ehEscuro) {
            $("body").addClass("dark-mode");
            $("#btn-theme-light")
                .removeClass("bg-success text-white ignore-dark-mode")
                .addClass("bg-transparent");
            $("#btn-theme-dark")
                .removeClass("bg-transparent")
                .addClass("bg-success text-white");
        } else {
            $("body").removeClass("dark-mode");
            $("#btn-theme-light")
                .removeClass("bg-transparent")
                .addClass("bg-success text-white ignore-dark-mode");
            $("#btn-theme-dark")
                .removeClass("bg-success text-white")
                .addClass("bg-transparent");
        }
    }

    // Carrega o estado salvo ao abrir a página
    const temaSalvo = localStorage.getItem(TEMA_KEY);
    aplicarTemaVisual(temaSalvo === "dark");

    // Eventos de clique nos botões Claro e Escuro
    $(document).on("click", "#btn-theme-light", function () {
        localStorage.setItem(TEMA_KEY, "light");
        aplicarTemaVisual(false);
    });

    $(document).on("click", "#btn-theme-dark", function () {
        localStorage.setItem(TEMA_KEY, "dark");
        aplicarTemaVisual(true);
    });


    $(document).on('input', '.mascara-cnpj', function () {
        var v = $(this).val();
        v = v.replace(/\D/g, "");

        if (v.length > 14) v = v.substring(0, 14);

        v = v.replace(/^(\d{2})(\d)/, "$1.$2");
        v = v.replace(/^(\d{2})\.(\d{3})(\d)/, "$1.$2.$3");
        v = v.replace(/\.(\d{3})(\d)/, ".$1/$2");
        v = v.replace(/(\d{4})(\d)/, "$1-$2");

        $(this).val(v);
    });

    document.querySelectorAll('.item-menu').forEach(function (item) {
        item.addEventListener('click', function () {
            document.querySelectorAll('.item-menu.ativo').forEach(function (i) {
                i.classList.remove('ativo');
            });

            item.classList.add('ativo');
        });
    });

    document.querySelectorAll('.card-notas').forEach(function (item) {
        item.addEventListener('click', function () {
            item.classList.add('ativo');
        });
    });

    function sincronizarBotoes() {
        const ids = String($("#carrinhoRaiz").attr("data-ids") || "").split(",");
        $(".btn-adicionar-carrinho").each(function () {
            $(this).toggleClass("d-none", ids.includes(String($(this).data("id"))));
        });
    }

    function filtrarCarrinho() {
        const termo = String($("#buscaCarrinho").val() || "").toLowerCase().trim();
        const perfil = $("input[name='filtroCarrinho']:checked").val();
        let visiveis = 0;

        $(".carrinho-item").each(function () {
            const item = $(this);
            const mostrar = item.attr("data-busca").indexOf(termo) !== -1
                && (perfil === "" || item.attr("data-perfil") === perfil);

            item.toggleClass("d-none", !mostrar);

            if (mostrar) visiveis++;
        });

        $("#carrinhoVazio").toggleClass("d-none", visiveis > 0);
    }

    let telaAtual = "carrinho";

    function aplicarTela(tela) {
        telaAtual = tela;

        $("#menuCarrinho .menu-opcao")
            .removeClass("ativo")
            .filter("[data-tela='" + tela + "']")
            .addClass("ativo");

        $("#menuCarrinho").toggleClass("historico", tela === "historico");
        $("#telaCarrinho").toggleClass("d-none", tela !== "carrinho");
        $("#telaHistorico").toggleClass("d-none", tela !== "historico");
        $("#btnBuscarCarrinho").toggleClass("invisible", tela !== "carrinho");
        $("#btnFiltroCarrinho").toggleClass("invisible", tela !== "carrinho");

        if (tela !== "carrinho") {
            $("#buscaCarrinho").addClass("busca-oculta").val("");
            filtrarCarrinho();
        }
    }

    function chaveHistorico() {
        return "historicoDoacoes:" + ($("#carrinhoRaiz").attr("data-usuario") || "anonimo");
    }

    function lerHistorico() {
        try {
            return JSON.parse(localStorage.getItem(chaveHistorico())) || [];
        } catch (e) {
            return [];
        }
    }

    function salvarHistorico(lista) {
        try {
            localStorage.setItem(chaveHistorico(), JSON.stringify(lista));
        } catch (e) { }
    }

    function renderizarHistorico(lista) {
        const container = $("#historicoLista").empty();

        // agrupa por produto + data da doação
        const grupos = {};
        lista.forEach(function (d) {
            const chave = (d.anuncio || d.nome) + "|" + d.data;

            if (!grupos[chave]) {
                grupos[chave] = { dados: d, qtd: 0 };
            }
            grupos[chave].qtd++;
        });

        const itens = Object.values(grupos).sort(function (a, b) {
            return new Date(b.dados.data) - new Date(a.dados.data);
        });

        $("#historicoVazio").toggleClass("d-none", itens.length > 0);

        itens.forEach(function (g) {
            const d = g.dados;
            const item = $("<div>").addClass("historico-item d-flex align-items-center gap-2 border rounded-4 p-2");

            if (d.img) {
                item.append($("<img>").attr({ src: d.img, alt: d.nome })
                    .addClass("rounded-3 object-fit-cover flex-shrink-0")
                    .css({ width: "56px", height: "56px" }));
            }

            const texto = $("<div>").addClass("flex-grow-1 overflow-hidden");
            texto.append($("<div>").addClass("fw-semibold text-truncate").text(d.nome));
            texto.append($("<div>").addClass("text-muted small text-truncate").text(d.estab));
            texto.append($("<span>").addClass("badge text-bg-success me-1")
                .text("Doado em " + new Date(d.data).toLocaleDateString("pt-BR")));
            texto.append($("<span>").addClass("badge text-bg-secondary")
                .text(g.qtd + (g.qtd === 1 ? " unidade" : " unidades")));

            container.append(item.append(texto));
        });
    }

    function sincronizarHistorico() {
        const lista = lerHistorico();

        $("#historicoOrigem span").each(function () {
            const id = String($(this).attr("data-id"));

            if (!lista.some(function (d) { return d.id === id; })) {
                lista.push({
                    id: id,
                    anuncio: $(this).attr("data-anuncio"),
                    nome: $(this).attr("data-nome"),
                    estab: $(this).attr("data-estab"),
                    img: $(this).attr("data-img"),
                    data: $(this).attr("data-data")
                });
            }
        });

        salvarHistorico(lista);
        renderizarHistorico(lista);
    }

    function atualizarCarrinho(html) {
        $("#carrinhoConteudo").html(html);
        sincronizarBotoes();
        filtrarCarrinho();
        sincronizarHistorico();
        aplicarTela(telaAtual);
    }

    if ($("#carrinhoConteudo").length) {
        $.get("/Carrinho/Painel", atualizarCarrinho);
    }

    $(document).on("click", ".btn-adicionar-carrinho", function () {
        $.post("/Carrinho/Adicionar", { anuncioId: $(this).data("id") }, atualizarCarrinho);
    });

    $(document).on("click", ".btn-remover-carrinho", function () {
        $.post("/Carrinho/Remover", { anuncioId: $(this).data("id") }, atualizarCarrinho);
    });

    $(document).on("click", "#btnTrocarCodigo", function () {
        $.post("/Carrinho/Trocar", atualizarCarrinho);
    });

    $(document).on("click", "#btnCopiarCodigo", function () {
        const botao = $(this);
        navigator.clipboard.writeText(botao.attr("data-codigo")).then(function () {
            botao.text("Copiado");
            setTimeout(function () {
                botao.text("Copiar");
            }, 1500);
        });
    });

    $(document).off("click.busca").on("click.busca", "#btnBuscarCarrinho", function (e) {
        e.preventDefault();
        e.stopImmediatePropagation();

        const campo = $("#buscaCarrinho");

        if (campo.hasClass("busca-oculta")) {
            campo.removeClass("busca-oculta");
            campo.trigger("focus");
        } else {
            campo.addClass("busca-oculta").val("");
            filtrarCarrinho();
        }
    });

    $(document).on("input", "#buscaCarrinho", filtrarCarrinho);
    $(document).on("change", "input[name='filtroCarrinho']", filtrarCarrinho);

    $(document).on("click", "#menuCarrinho .menu-opcao", function () {
        aplicarTela($(this).data("tela"));
    });

});