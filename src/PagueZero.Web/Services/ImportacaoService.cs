using System.Text.Json.Nodes;

namespace PagueZero.Web.Services;

public class ImportacaoService
{
    private const string ChaveNotas = "folheto_notas";

    private readonly ArmazenamentoService _armazenamento;
    private readonly UsuariosService _usuarios;
    private readonly AcessosService _acessos;
    private readonly RelatoriosService _relatorios;

    public ImportacaoService(
        ArmazenamentoService armazenamento,
        UsuariosService usuarios,
        AcessosService acessos,
        RelatoriosService relatorios)
    {
        _armazenamento = armazenamento;
        _usuarios = usuarios;
        _acessos = acessos;
        _relatorios = relatorios;
    }

    public async Task<object> ImportarAsync(JsonObject pacote)
    {
        var usuariosImportados = pacote["users"] is JsonArray usuarios ? await _usuarios.ImportarAsync(usuarios) : 0;
        var notasImportadas = await ImportarNotasAsync(pacote["notas"]);

        if (pacote["acessos"] is JsonArray acessos)
        {
            await _acessos.MesclarAsync(acessos);
        }

        if (pacote["relatorios"] is JsonArray relatorios)
        {
            await _relatorios.ImportarAsync(relatorios);
        }

        return new { usuarios = usuariosImportados, notas = notasImportadas };
    }

    private async Task<bool> ImportarNotasAsync(JsonNode? notas)
    {
        var texto = notas is JsonValue valor && valor.TryGetValue<string>(out var conteudo) ? conteudo : null;

        if (string.IsNullOrEmpty(texto) || await _armazenamento.ObterAsync(ChaveNotas) is { Length: > 2 })
        {
            return false;
        }

        await _armazenamento.SalvarAsync(ChaveNotas, notas!.ToJsonString());

        return true;
    }
}
