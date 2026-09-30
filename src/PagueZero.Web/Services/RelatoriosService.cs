using System.Text.Json.Nodes;

namespace PagueZero.Web.Services;

public class RelatoriosService
{
    public const string Chave = "folheto_relatorios";

    private readonly ArmazenamentoService _armazenamento;

    public RelatoriosService(ArmazenamentoService armazenamento)
    {
        _armazenamento = armazenamento;
    }

    public Task<string?> ObterAsync()
    {
        return _armazenamento.ObterAsync(Chave);
    }

    public async Task ImportarAsync(JsonArray recebidos)
    {
        var json = await _armazenamento.ObterAsync(Chave);
        var registros = json is null ? new JsonArray() : JsonNode.Parse(json)!.AsArray();
        var conhecidos = registros.OfType<JsonObject>().Select(IdentificarRegistro).ToHashSet();

        foreach (var recebido in recebidos.OfType<JsonObject>())
        {
            if (recebido["t"] is JsonValue && conhecidos.Add(IdentificarRegistro(recebido)))
            {
                registros.Add(recebido.DeepClone());
            }
        }

        await _armazenamento.SalvarAsync(Chave, registros.ToJsonString());
    }

    public async Task AcrescentarAsync(JsonArray recebidos, JsonObject ator)
    {
        var json = await _armazenamento.ObterAsync(Chave);
        var registros = json is null ? new JsonArray() : JsonNode.Parse(json)!.AsArray();
        var conhecidos = registros.OfType<JsonObject>().Select(IdentificarRegistro).ToHashSet();

        foreach (var recebido in recebidos.OfType<JsonObject>())
        {
            if (recebido["t"] is not JsonValue || !conhecidos.Add(IdentificarRegistro(recebido)))
            {
                continue;
            }

            recebido["u"] = ator["uid"]!.GetValue<string>();
            recebido["s"] = ator["username"]!.GetValue<string>();
            recebido["n"] = ator["nome"]!.GetValue<string>();
            registros.Add(recebido.DeepClone());
        }

        await _armazenamento.SalvarAsync(Chave, registros.ToJsonString());
    }

    private static string IdentificarRegistro(JsonObject registro)
    {
        return string.Join("|", new[] { "t", "k", "l", "d", "a" }.Select(campo => registro[campo]?.ToJsonString()));
    }
}
