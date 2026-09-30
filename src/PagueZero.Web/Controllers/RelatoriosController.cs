using System.Security.Claims;
using System.Text.Json.Nodes;
using PagueZero.Web.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace PagueZero.Web.Controllers;

[ApiController]
[Authorize]
[Route("api/relatorios")]
public class RelatoriosController : ControllerBase
{
    private readonly RelatoriosService _relatorios;
    private readonly UsuariosService _usuarios;

    public RelatoriosController(RelatoriosService relatorios, UsuariosService usuarios)
    {
        _relatorios = relatorios;
        _usuarios = usuarios;
    }

    [HttpGet]
    [ResponseCache(NoStore = true, Location = ResponseCacheLocation.None)]
    public async Task<IActionResult> Obter()
    {
        var ator = await ObterAtorAsync();

        if (ator is null || ator["role"]!.GetValue<string>() != "master")
        {
            return StatusCode(StatusCodes.Status403Forbidden);
        }

        var json = await _relatorios.ObterAsync();

        return json is null ? NotFound() : Content(json, "application/json");
    }

    [HttpPut]
    public async Task<IActionResult> Registrar()
    {
        var ator = await ObterAtorAsync();

        if (ator is null || await LeitorDeCorpo.LerJsonAsync(Request) is not JsonArray registros)
        {
            return BadRequest();
        }

        await _relatorios.AcrescentarAsync(registros, ator);

        return NoContent();
    }

    private Task<JsonObject?> ObterAtorAsync()
    {
        return _usuarios.BuscarPorUidAsync(User.FindFirstValue(ClaimTypes.NameIdentifier));
    }
}
