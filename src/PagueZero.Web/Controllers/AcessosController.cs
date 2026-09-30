using System.Text.Json.Nodes;
using PagueZero.Web.Services;
using Microsoft.AspNetCore.Mvc;

namespace PagueZero.Web.Controllers;

[ApiController]
[Route("api/acessos")]
public class AcessosController : ControllerBase
{
    private readonly AcessosService _acessos;

    public AcessosController(AcessosService acessos)
    {
        _acessos = acessos;
    }

    [HttpGet]
    [ResponseCache(NoStore = true, Location = ResponseCacheLocation.None)]
    public async Task<IActionResult> Obter()
    {
        var json = await _acessos.ObterAsync();

        return json is null ? NotFound() : Content(json, "application/json");
    }

    [HttpPut]
    public async Task<IActionResult> Registrar()
    {
        if (await LeitorDeCorpo.LerJsonAsync(Request) is not JsonArray acessos)
        {
            return BadRequest();
        }

        await _acessos.MesclarAsync(acessos);

        return NoContent();
    }
}
