$(document).ready(function () {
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

        if (tela !== "carrinho") {
            $("#buscaCarrinho").addClass("d-none").val("");
            filtrarCarrinho();
        }
    }

    function atualizarCarrinho(html) {
        $("#carrinhoConteudo").html(html);
        sincronizarBotoes();
        filtrarCarrinho();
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