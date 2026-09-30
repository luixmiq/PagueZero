using System.Text.Json;
using System.Text.Json.Nodes;

namespace PagueZero.Web.Services;

public class AcessosService
{
    public const string Chave = "folheto_acessos";

    private static readonly TimeSpan Retencao = TimeSpan.FromDays(740);

    private readonly ArmazenamentoService _armazenamento;

    public AcessosService(ArmazenamentoService armazenamento)
    {
        _armazenamento = armazenamento;
    }

    public Task<string?> ObterAsync()
    {
        return _armazenamento.ObterAsync(Chave);
    }

    public async Task MesclarAsync(JsonArray recebidos)
    {
        var agora = DateTimeOffset.UtcNow;
        var limiteInferior = agora.Subtract(Retencao).ToUnixTimeMilliseconds();
        var limiteSuperior = agora.AddDays(1).ToUnixTimeMilliseconds();

        var existentes = await LerExistentesAsync();
        var todos = existentes.Concat(LerNumeros(recebidos))
            .Where(t => t > limiteInferior && t < limiteSuperior)
            .Distinct()
            .Order()
            .ToList();

        await _armazenamento.SalvarAsync(Chave, JsonSerializer.Serialize(todos));
    }

    private async Task<IEnumerable<long>> LerExistentesAsync()
    {
        var json = await _armazenamento.ObterAsync(Chave);

        return json is null ? Enumerable.Empty<long>() : LerNumeros(JsonNode.Parse(json)!.AsArray());
    }

    private static IEnumerable<long> LerNumeros(JsonArray itens)
    {
        return itens
            .OfType<JsonValue>()
            .Where(valor => valor.TryGetValue<double>(out _))
            .Select(valor => (long)valor.GetValue<double>());
    }
}
