using System.Text.Json.Nodes;
using PagueZero.Web.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace PagueZero.Web.Controllers;

[ApiController]
[Route("api/notas")]
public class NotasController : ControllerBase
{
    private const string Chave = "folheto_notas";
    private const int LimiteDeCaracteres = 200_000;

    private readonly ArmazenamentoService _armazenamento;

    public NotasController(ArmazenamentoService armazenamento)
    {
        _armazenamento = armazenamento;
    }

    [HttpGet]
    [ResponseCache(NoStore = true, Location = ResponseCacheLocation.None)]
    public async Task<IActionResult> Obter()
    {
        var json = await _armazenamento.ObterAsync(Chave);

        return json is null ? NotFound() : Content(json, "application/json");
    }

    [Authorize]
    [HttpPut]
    public async Task<IActionResult> Salvar()
    {
        var corpo = await LeitorDeCorpo.LerJsonAsync(Request);
        var texto = corpo is JsonValue valor && valor.TryGetValue<string>(out var conteudo) ? conteudo : null;

        if (texto is null || texto.Length > LimiteDeCaracteres)
        {
            return BadRequest();
        }

        await _armazenamento.SalvarAsync(Chave, corpo!.ToJsonString());

        return NoContent();
    }
}
