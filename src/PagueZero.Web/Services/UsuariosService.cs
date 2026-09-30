using System.Text.Json.Nodes;
using Microsoft.AspNetCore.Identity;

namespace PagueZero.Web.Services;

public class UsuariosService
{
    public const string Chave = "folheto_users";

    private readonly ArmazenamentoService _armazenamento;
    private readonly PasswordHasher<string> _hasher = new();

    public UsuariosService(ArmazenamentoService armazenamento)
    {
        _armazenamento = armazenamento;
    }

    public async Task PrepararAsync()
    {
        var usuarios = await LerAsync();

        if (usuarios.Count == 0)
        {
            usuarios.Add(CriarUsuario("admmestre", "Admin mestre", "1234", "master"));
            usuarios.Add(CriarUsuario("admcomum", "Admin comum", "1234", "admin"));
        }

        foreach (var usuario in usuarios.OfType<JsonObject>())
        {
            MigrarUsuario(usuario);
        }

        await GravarAsync(usuarios);
    }

    public async Task<JsonObject?> AutenticarAsync(string username, string senha)
    {
        var usuario = await BuscarPorUsernameAsync(username);

        return usuario is not null && SenhaConfere(usuario, senha) ? usuario : null;
    }

    public async Task<JsonObject?> BuscarPorUidAsync(string? uid)
    {
        var usuarios = await LerAsync();

        return usuarios.OfType<JsonObject>().FirstOrDefault(u => LerTexto(u, "uid") == uid);
    }

    public async Task<bool> ConfirmarSenhaAsync(string? uid, string senha)
    {
        var usuario = await BuscarPorUidAsync(uid);

        return usuario is not null && SenhaConfere(usuario, senha);
    }

    public async Task<(JsonObject? Usuario, string? Erro)> RegistrarAsync(string nome, string username, string senha)
    {
        username = username.Trim();

        if (username.Length == 0 || senha.Length == 0)
        {
            return (null, "Preencha usuário e senha.");
        }

        if (await BuscarPorUsernameAsync(username) is not null)
        {
            return (null, "Já existe uma conta com esse nome de usuário.");
        }

        var usuarios = await LerAsync();
        var novo = CriarUsuario(username, nome.Trim().Length > 0 ? nome.Trim() : username, senha, "admin");
        usuarios.Add(novo);
        await GravarAsync(usuarios);

        return (novo, null);
    }

    public async Task<string> ObterVisaoPublicaAsync()
    {
        var usuarios = (JsonArray)(await LerAsync()).DeepClone();

        foreach (var usuario in usuarios.OfType<JsonObject>())
        {
            usuario.Remove("passwordHash");
            usuario["password"] = "";
        }

        return usuarios.ToJsonString();
    }

    public async Task<int> ImportarAsync(JsonArray recebidos)
    {
        var existentes = await LerAsync();
        var usernames = existentes.OfType<JsonObject>().Select(u => LerTexto(u, "username")).ToHashSet();
        var importados = 0;

        foreach (var recebido in recebidos.OfType<JsonObject>())
        {
            var username = LerTexto(recebido, "username");

            if (string.IsNullOrWhiteSpace(username) || !usernames.Add(username))
            {
                continue;
            }

            var novo = (JsonObject)recebido.DeepClone();
            novo.Remove("uid");
            novo.Remove("passwordHash");
            MigrarUsuario(novo);
            existentes.Add(novo);
            importados++;
        }

        await GravarAsync(existentes);

        return importados;
    }

    public async Task SubstituirAsync(JsonArray recebidos, string? uidAtor)
    {
        var existentes = await LerAsync();
        var ator = existentes.OfType<JsonObject>().FirstOrDefault(u => LerTexto(u, "uid") == uidAtor);
        var atorEhMestre = ator is not null && LerTexto(ator, "role") == "master";
        var resultado = new JsonArray();

        foreach (var recebido in recebidos.OfType<JsonObject>())
        {
            var existente = ProcurarCorrespondente(existentes, recebido);

            if (existente is null)
            {
                continue;
            }

            var mesclado = MesclarUsuario(existente, recebido, atorEhMestre, uidAtor);
            resultado.Add(mesclado);
        }

        foreach (var existente in existentes.OfType<JsonObject>())
        {
            var foiRemovido = !resultado.OfType<JsonObject>().Any(u => LerTexto(u, "uid") == LerTexto(existente, "uid"));
            var remocaoPermitida = atorEhMestre || LerTexto(existente, "uid") == uidAtor;

            if (foiRemovido && !remocaoPermitida)
            {
                resultado.Add(existente.DeepClone());
            }
        }

        await GravarAsync(resultado);
    }

    private JsonObject MesclarUsuario(JsonObject existente, JsonObject recebido, bool atorEhMestre, string? uidAtor)
    {
        var podeEditar = atorEhMestre || LerTexto(existente, "uid") == uidAtor;

        if (!podeEditar)
        {
            return (JsonObject)existente.DeepClone();
        }

        var mesclado = (JsonObject)recebido.DeepClone();
        mesclado["uid"] = LerTexto(existente, "uid");
        mesclado["passwordHash"] = LerTexto(existente, "passwordHash");
        mesclado.Remove("password");

        if (!atorEhMestre)
        {
            mesclado["role"] = LerTexto(existente, "role");
        }

        var novaSenha = LerTexto(recebido, "password");

        if (!string.IsNullOrEmpty(novaSenha) && !SenhaConfere(existente, novaSenha))
        {
            mesclado["passwordHash"] = _hasher.HashPassword("", novaSenha);
        }

        UsuariosNormalizador.Normalizar(mesclado);

        return mesclado;
    }

    private static JsonObject? ProcurarCorrespondente(JsonArray existentes, JsonObject recebido)
    {
        var uid = LerTexto(recebido, "uid");
        var porUid = existentes.OfType<JsonObject>().FirstOrDefault(u => !string.IsNullOrEmpty(uid) && LerTexto(u, "uid") == uid);

        return porUid ?? existentes.OfType<JsonObject>().FirstOrDefault(u => LerTexto(u, "username") == LerTexto(recebido, "username"));
    }

    private async Task<JsonObject?> BuscarPorUsernameAsync(string username)
    {
        var usuarios = await LerAsync();

        return usuarios.OfType<JsonObject>().FirstOrDefault(u => LerTexto(u, "username") == username);
    }

    private bool SenhaConfere(JsonObject usuario, string senha)
    {
        var hash = LerTexto(usuario, "passwordHash");

        return !string.IsNullOrEmpty(hash)
            && _hasher.VerifyHashedPassword("", hash, senha) != PasswordVerificationResult.Failed;
    }

    private void MigrarUsuario(JsonObject usuario)
    {
        if (string.IsNullOrEmpty(LerTexto(usuario, "uid")))
        {
            usuario["uid"] = NovoUid();
        }

        var senhaAntiga = LerTexto(usuario, "password");

        if (!string.IsNullOrEmpty(senhaAntiga) && string.IsNullOrEmpty(LerTexto(usuario, "passwordHash")))
        {
            usuario["passwordHash"] = _hasher.HashPassword("", senhaAntiga);
        }

        usuario.Remove("password");
        UsuariosNormalizador.Normalizar(usuario);
    }

    private JsonObject CriarUsuario(string username, string nome, string senha, string papel)
    {
        var usuario = new JsonObject
        {
            ["uid"] = NovoUid(),
            ["username"] = username,
            ["nome"] = nome,
            ["passwordHash"] = _hasher.HashPassword("", senha),
            ["role"] = papel,
            ["darkMode"] = false,
            ["editTheme"] = "light",
            ["editGlass"] = true,
            ["editZoom"] = 1,
            ["editAccent"] = "verde",
            ["menuPos"] = "direita",
            ["menuSize"] = "rail",
            ["menuAutoMin"] = true,
            ["menuPadraoV2"] = true,
            ["foto"] = null,
            ["menuSizeL"] = "padrao",
            ["menuPosL"] = "direita",
            ["menuAutoMinL"] = true,
            ["insightsRange"] = "7d"
        };

        UsuariosNormalizador.Normalizar(usuario);

        return usuario;
    }

    private async Task<JsonArray> LerAsync()
    {
        var json = await _armazenamento.ObterAsync(Chave);

        return json is null ? new JsonArray() : JsonNode.Parse(json)!.AsArray();
    }

    private Task GravarAsync(JsonArray usuarios)
    {
        return _armazenamento.SalvarAsync(Chave, usuarios.ToJsonString());
    }

    private static string NovoUid() => Guid.NewGuid().ToString("N");

    private static string? LerTexto(JsonObject objeto, string campo)
    {
        return objeto[campo] is JsonValue valor && valor.TryGetValue<string>(out var texto) ? texto : null;
    }
}
