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

    let notaEditando = null;

    function usuarioNotas() {
        return $("#cardAnotacao").attr("data-usuario") || "anonimo";
    }

    function chaveNotas() {
        return "anotacoes:" + usuarioNotas();
    }

    function chaveRascunho() {
        return "anotacaoRascunho:" + usuarioNotas();
    }

    function lerNotas() {
        try {
            return JSON.parse(localStorage.getItem(chaveNotas())) || [];
        } catch (e) {
            return [];
        }
    }

    function salvarNotas(lista) {
        try {
            localStorage.setItem(chaveNotas(), JSON.stringify(lista));
        } catch (e) { }
    }

    function migrarNotaAntiga() {
        try {
            const chaveAntiga = "anotacao:" + usuarioNotas();
            const texto = localStorage.getItem(chaveAntiga);

            if (texto && texto.trim()) {
                const lista = lerNotas();
                lista.push({ id: Date.now().toString(), texto: texto.trim(), data: new Date().toISOString() });
                salvarNotas(lista);
            }

            localStorage.removeItem(chaveAntiga);
        } catch (e) { }
    }

    function renderizarNotas() {
        const container = $("#listaNotas").empty();
        const lista = lerNotas().sort(function (a, b) { return new Date(b.data) - new Date(a.data); });

        if (!lista.length) {
            container.append($("<p>").addClass("anotacao-vazia").text("Nenhuma anotação salva ainda."));
            return;
        }

        lista.forEach(function (n) {
            const item = $("<div>").addClass("anotacao-item").attr("data-id", n.id);
            const rodape = $("<div>").addClass("anotacao-item-rodape");

            item.append($("<div>").addClass("anotacao-item-texto").text(n.texto));
            rodape.append($("<span>").text(new Date(n.data).toLocaleDateString("pt-BR")));
            rodape.append($("<button>").attr({ type: "button", "aria-label": "Excluir anotação" })
                .addClass("anotacao-item-excluir").text("Excluir"));

            container.append(item.append(rodape));
        });
    }

    function iniciarNotas() {
        if (!$("#cardAnotacao").length) return;

        migrarNotaAntiga();

        try {
            $("#anotacaoTexto").val(localStorage.getItem(chaveRascunho()) || "");
        } catch (e) { }

        renderizarNotas();
    }

    $(document).on("click", "#cardAnotacao", function (e) {
        const card = $(this);

        if (!card.hasClass("aberto")) {
            card.addClass("aberto");
            setTimeout(function () {
                card.find(".anotacao-campo")[0].focus({ preventScroll: true });
            }, 550);
            return;
        }

        if ($(e.target).closest(".anotacao-icone, .anotacao-titulo").length) {
            if (card.hasClass("expandido")) {
                card.removeClass("expandido");
            } else {
                card.removeClass("aberto");
            }
        }
    });

    $(document).on("click", "#btnExpandirNotas", function (e) {
        e.stopPropagation();
        renderizarNotas();
        $("#cardAnotacao").toggleClass("expandido");
    });

    $(document).on("input", "#anotacaoTexto", function () {
        try {
            localStorage.setItem(chaveRascunho(), $(this).val());
        } catch (e) { }
    });

    $(document).on("click", "#btnSalvarNota", function (e) {
        e.stopPropagation();

        const campo = $("#anotacaoTexto");
        const texto = String(campo.val() || "").trim();
        if (!texto) return;

        const lista = lerNotas();

        if (notaEditando) {
            const nota = lista.find(function (n) { return n.id === notaEditando; });
            if (nota) {
                nota.texto = texto;
                nota.data = new Date().toISOString();
            }
        } else {
            lista.push({ id: Date.now().toString(), texto: texto, data: new Date().toISOString() });
        }

        notaEditando = null;
        salvarNotas(lista);
        campo.val("");

        try {
            localStorage.removeItem(chaveRascunho());
        } catch (err) { }

        renderizarNotas();

        const botao = $(this).text("Salvo");
        setTimeout(function () { botao.text("Salvar"); }, 1200);
    });

    $(document).on("click", ".anotacao-item-texto", function (e) {
        e.stopPropagation();

        const id = String($(this).closest(".anotacao-item").attr("data-id"));
        const nota = lerNotas().find(function (n) { return n.id === id; });
        if (!nota) return;

        notaEditando = id;
        $("#anotacaoTexto").val(nota.texto);
        $("#cardAnotacao").removeClass("expandido");

        setTimeout(function () {
            $("#anotacaoTexto")[0].focus({ preventScroll: true });
        }, 550);
    });

    $(document).on("click", ".anotacao-item-excluir", function (e) {
        e.stopPropagation();

        if (!confirm("Excluir esta anotação?")) return;

        const id = String($(this).closest(".anotacao-item").attr("data-id"));
        salvarNotas(lerNotas().filter(function (n) { return n.id !== id; }));

        if (notaEditando === id) notaEditando = null;

        renderizarNotas();
    });

    iniciarNotas();


});