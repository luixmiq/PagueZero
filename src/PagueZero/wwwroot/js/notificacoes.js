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
        if ($(".pz-usuario").hasClass("ver-notificacoes") && !$(".pz-selo").first().hasClass("d-none")) {
            $.post("/Notificacao/Visualizar", function () {
                atualizarSelo(0);
            });
        }
    });

    $(document).on("click", ".pz-limpar", function () {
        $.post("/Notificacao/Limpar", carregarNotificacoes);
    });

    if ($(".pz-notif-corpo").length) {
        carregarNotificacoes();
    }
});