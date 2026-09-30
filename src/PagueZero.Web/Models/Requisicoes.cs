namespace PagueZero.Web.Models;

public record CredenciaisRequisicao(string Username, string Password);

public record RegistroRequisicao(string Nome, string Username, string Password);

public record ConfirmacaoSenhaRequisicao(string Password);
