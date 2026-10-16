$(function () {
    function enviar(evento, formulario, aoFalhar, mensagem) {
        evento.preventDefault();
        $.ajax({
            type: "POST",
            url: formulario.attr("action"),
            data: formulario.serialize(),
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

    $(document).on("submit", "#offcanvasCriarConta form", function (e) {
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
        $("#offcanvasCriarConta .offcanvas-body").scrollTop(0);
    });
});