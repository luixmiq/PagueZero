namespace PagueZero.Web.Models;

public class RegistroArmazenado
{
    public required string Chave { get; set; }

    public required string Json { get; set; }

    public DateTime AtualizadoEm { get; set; }
}
