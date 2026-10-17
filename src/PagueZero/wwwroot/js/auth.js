$(function () {
    function enviar(evento, formulario, aoFalhar, mensagem) {
        evento.preventDefault();
        $.ajax({
            type: "POST",
            url: formulario.attr("action"),
            data: new FormData(formulario[0]),
            processData: false,
            contentType: false,
            success: function (resposta) {
                if (resposta.success) {
                    window.location.href = resposta.redirectUrl;
                } else {
                    aoFalhar(resposta);
                }
            },
            error: function () {
                alert(mensagem);
            }
        });
    }

    function mostrarVista(exibir, ocultar) {
        $(ocultar).addClass("d-none");
        $(exibir).removeClass("d-none");
        $("#painelLateral .offcanvas-body").scrollTop(0);
    }

    $(document).on("submit", "#vistaCadastro form", function (e) {
        const formulario = $(this);
        enviar(e, formulario, function (html) {
            formulario.closest(".pane-conta").html(html);
        }, "Não foi possível criar a conta.");
    });

    $(document).on("submit", "#formLogin", function (e) {
        const formulario = $(this);
        enviar(e, formulario, function (html) {
            formulario.closest(".login-conteudo").replaceWith(html);
        }, "Não foi possível realizar o login.");
    });

    $(document).on("click", "[data-trocar-conta]", function (e) {
        e.preventDefault();
        const alvo = $(this).data("trocar-conta");
        $(".grupo-conta").addClass("d-none");
        $('.grupo-conta[data-grupo="' + alvo + '"]').removeClass("d-none");
        $("#painelLateral .offcanvas-body").scrollTop(0);
    });

    $(document).on("click", "[data-abrir-cadastro]", function (e) {
        e.preventDefault();
        mostrarVista("#vistaCadastro", "#vistaLogin");
    });

    $(document).on("click", "[data-mostrar-login]", function (e) {
        e.preventDefault();
        mostrarVista("#vistaLogin", "#vistaCadastro");
    });
});