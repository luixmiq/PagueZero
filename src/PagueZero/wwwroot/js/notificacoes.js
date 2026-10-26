$(document).ready(function () {
    function atualizarSelo(total) {
        $(".pz-selo").text(total > 99 ? "99+" : total).toggleClass("d-none", total === 0);
    }

    function carregarNotificacoes() {
        $.get("/Notificacao/Painel", function (html) {
            $(".pz-notif-corpo").html(html);
            atualizarSelo(parseInt($(".pz-lista").first().attr("data-nao-lidas")) || 0);
        });
    }

    $(document).on("click", ".pz-sino", function () {
        var pilula = $(this).closest(".pz-pilula");

        $(".pz-pilula").not(pilula).removeClass("aberta");
        pilula.toggleClass("aberta");

        if (pilula.hasClass("aberta") && !$(".pz-selo").first().hasClass("d-none")) {
            $.post("/Notificacao/Visualizar", function () {
                atualizarSelo(0);
            });
        }
    });

    $(document).on("click", function (e) {
        if (!$(e.target).closest(".pz-pilula").length) {
            $(".pz-pilula").removeClass("aberta");
        }
    });

    $(document).on("click", ".pz-limpar", function () {
        $.post("/Notificacao/Limpar", carregarNotificacoes);
    });

    if ($(".pz-notif-corpo").length) {
        carregarNotificacoes();
    }
});