using System.Text.Json;
using PagueZero.Web.Data;
using PagueZero.Web.Models;
using Microsoft.EntityFrameworkCore;

namespace PagueZero.Web.Services;

public class ArmazenamentoService
{
    private readonly DashboardDbContext _contexto;

    public ArmazenamentoService(DashboardDbContext contexto)
    {
        _contexto = contexto;
    }

    public async Task<string?> ObterAsync(string chave)
    {
        var registro = await _contexto.Registros
            .AsNoTracking()
            .FirstOrDefaultAsync(r => r.Chave == chave);

        return registro?.Json;
    }

    public async Task SalvarAsync(string chave, string json)
    {
        var registro = await _contexto.Registros.FindAsync(chave);

        if (registro is null)
        {
            _contexto.Registros.Add(new RegistroArmazenado
            {
                Chave = chave,
                Json = json,
                AtualizadoEm = DateTime.UtcNow
            });
        }
        else
        {
            registro.Json = json;
            registro.AtualizadoEm = DateTime.UtcNow;
        }

        await _contexto.SaveChangesAsync();
    }

    public static bool JsonEhValido(string json)
    {
        try
        {
            using var documento = JsonDocument.Parse(json);
            return true;
        }
        catch (JsonException)
        {
            return false;
        }
    }
}
