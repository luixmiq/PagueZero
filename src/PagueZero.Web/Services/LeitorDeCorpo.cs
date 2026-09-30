using System.Text.Json;
using System.Text.Json.Nodes;

namespace PagueZero.Web.Services;

public static class LeitorDeCorpo
{
    public static async Task<JsonNode?> LerJsonAsync(HttpRequest requisicao)
    {
        using var leitor = new StreamReader(requisicao.Body);
        var texto = await leitor.ReadToEndAsync();

        try
        {
            return JsonNode.Parse(texto);
        }
        catch (JsonException)
        {
            return null;
        }
    }
}
