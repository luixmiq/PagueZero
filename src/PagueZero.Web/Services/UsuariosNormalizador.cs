using System.Text.RegularExpressions;
using System.Text.Json.Nodes;

namespace PagueZero.Web.Services;

public static class UsuariosNormalizador
{
    private const string AcentoPadrao = "#1C9346";
    private const string AcentoAposentado = "#1E9E4B";

    private static readonly string[] Intervalos = { "24h", "7d", "mes", "ano" };
    private static readonly double[] Zooms = { 0.9, 1, 1.15, 1.3, 1.5 };
    private static readonly string[] PosicoesMenu = { "esquerda", "direita", "topo", "rodape" };
    private static readonly string[] TamanhosMenu = { "expanded", "rail" };
    private static readonly string[] TamanhosMenuPaisagem = { "padrao", "expanded", "rail" };

    private static readonly Dictionary<string, string> AcentosAntigos = new()
    {
        ["azul"] = "#1266E0",
        ["verde"] = "#1C9346",
        ["amarelo"] = "#D9A404",
        ["laranja"] = "#E8710A",
        ["vermelho"] = "#D93025",
        ["rosa"] = "#E0368C",
        ["roxo"] = "#7B3FE4",
        ["marrom"] = "#8B5E34",
        ["cinza"] = "#6B7280"
    };

    public static void Normalizar(JsonObject usuario)
    {
        NormalizarBasico(usuario);
        NormalizarTema(usuario);
        NormalizarAcento(usuario);
        NormalizarMenu(usuario);
        NormalizarMenuPaisagem(usuario);
    }

    private static void NormalizarBasico(JsonObject usuario)
    {
        usuario["darkMode"] = Booleano(usuario, "darkMode") ?? false;

        if (!Intervalos.Contains(Texto(usuario, "insightsRange")))
        {
            usuario["insightsRange"] = "7d";
        }

        if (string.IsNullOrEmpty(Texto(usuario, "nome")))
        {
            usuario["nome"] = Texto(usuario, "username");
        }

        if (string.IsNullOrEmpty(Texto(usuario, "foto")))
        {
            usuario["foto"] = null;
        }

        if (Numero(usuario, "editZoom") is not double zoom || !Zooms.Contains(zoom))
        {
            usuario["editZoom"] = 1;
        }
    }

    private static void NormalizarTema(JsonObject usuario)
    {
        var tema = Texto(usuario, "editTheme");

        if (tema is not ("light" or "dark" or "glass"))
        {
            tema = Booleano(usuario, "darkMode") == true ? "dark" : "light";
        }

        usuario["editGlass"] = Booleano(usuario, "editGlass") ?? tema == "glass";
        usuario["editTheme"] = tema == "glass" ? "light" : tema;
    }

    private static void NormalizarAcento(JsonObject usuario)
    {
        var acento = Texto(usuario, "editAccent") ?? "";
        var acentoHex = Texto(usuario, "editAccentHex") ?? "";

        acento = AcentosAntigos.GetValueOrDefault(acento, acento);
        acento = string.Equals(acento, AcentoAposentado, StringComparison.OrdinalIgnoreCase) ? AcentoPadrao : acento;
        acentoHex = string.Equals(acentoHex, AcentoAposentado, StringComparison.OrdinalIgnoreCase) ? AcentoPadrao : acentoHex;
        acento = AcentoValido(acento) ? acento : AcentoPadrao;

        if (acento != "mono")
        {
            acentoHex = acento;
        }
        else if (!AcentoValido(acentoHex) || acentoHex == "mono")
        {
            acentoHex = AcentoPadrao;
        }

        usuario["editAccent"] = acento;
        usuario["editAccentHex"] = acentoHex;
    }

    private static void NormalizarMenu(JsonObject usuario)
    {
        usuario["menuPos"] = PosicoesMenu.Contains(Texto(usuario, "menuPos")) ? Texto(usuario, "menuPos") : "direita";
        usuario["menuSize"] = TamanhosMenu.Contains(Texto(usuario, "menuSize")) ? Texto(usuario, "menuSize") : "rail";

        if (Booleano(usuario, "menuPadraoV2") != true)
        {
            usuario["menuSize"] = "rail";
            usuario["menuAutoMin"] = true;
            usuario["menuPadraoV2"] = true;
        }

        usuario["menuAutoMin"] = Booleano(usuario, "menuAutoMin") ?? true;
    }

    private static void NormalizarMenuPaisagem(JsonObject usuario)
    {
        if (!TamanhosMenuPaisagem.Contains(Texto(usuario, "menuSizeL")))
        {
            var escopo = Texto(usuario, "menuSizeScope");
            var usavaPaisagem = escopo is "paisagem" or "ambos";

            usuario["menuSizeL"] = usavaPaisagem ? Texto(usuario, "menuSize") : "padrao";
            usuario["menuPosL"] = Texto(usuario, "menuPos");
            usuario["menuAutoMinL"] = Booleano(usuario, "menuAutoMin");
        }

        usuario["menuPosL"] = PosicoesMenu.Contains(Texto(usuario, "menuPosL")) ? Texto(usuario, "menuPosL") : "direita";
        usuario["menuAutoMinL"] = Booleano(usuario, "menuAutoMinL") ?? true;
        usuario.Remove("menuSizeScope");
    }

    private static bool AcentoValido(string valor)
    {
        return valor == "mono" || Regex.IsMatch(valor, "^#[0-9a-fA-F]{6}$");
    }

    private static string? Texto(JsonObject objeto, string campo)
    {
        return objeto[campo] is JsonValue valor && valor.TryGetValue<string>(out var texto) ? texto : null;
    }

    private static bool? Booleano(JsonObject objeto, string campo)
    {
        return objeto[campo] is JsonValue valor && valor.TryGetValue<bool>(out var booleano) ? booleano : null;
    }

    private static double? Numero(JsonObject objeto, string campo)
    {
        return objeto[campo] is JsonValue valor && valor.TryGetValue<double>(out var numero) ? numero : null;
    }
}
