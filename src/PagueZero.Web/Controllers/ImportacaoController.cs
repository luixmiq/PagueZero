using System.Text.Json.Nodes;
using PagueZero.Web.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace PagueZero.Web.Controllers;

[ApiController]
[Authorize]
[Route("api/importacao")]
public class ImportacaoController : ControllerBase
{
    private readonly ImportacaoService _importacao;

    public ImportacaoController(ImportacaoService importacao)
    {
        _importacao = importacao;
    }

    [HttpPost]
    public async Task<IActionResult> Importar()
    {
        if (await LeitorDeCorpo.LerJsonAsync(Request) is not JsonObject pacote)
        {
            return BadRequest();
        }

        return Ok(await _importacao.ImportarAsync(pacote));
    }
}
