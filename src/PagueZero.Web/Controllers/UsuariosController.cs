using System.Security.Claims;
using System.Text.Json.Nodes;
using PagueZero.Web.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace PagueZero.Web.Controllers;

[ApiController]
[Authorize]
[Route("api/users")]
public class UsuariosController : ControllerBase
{
    private readonly UsuariosService _usuarios;

    public UsuariosController(UsuariosService usuarios)
    {
        _usuarios = usuarios;
    }

    [HttpGet]
    [ResponseCache(NoStore = true, Location = ResponseCacheLocation.None)]
    public async Task<IActionResult> Listar()
    {
        return Content(await _usuarios.ObterVisaoPublicaAsync(), "application/json");
    }

    [HttpPut]
    public async Task<IActionResult> Salvar()
    {
        if (await LeitorDeCorpo.LerJsonAsync(Request) is not JsonArray usuarios)
        {
            return BadRequest();
        }

        await _usuarios.SubstituirAsync(usuarios, User.FindFirstValue(ClaimTypes.NameIdentifier));

        return NoContent();
    }
}
