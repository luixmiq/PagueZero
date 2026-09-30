using System.Security.Claims;
using PagueZero.Web.Models;
using PagueZero.Web.Services;
using Microsoft.AspNetCore.Authentication;
using Microsoft.AspNetCore.Authentication.Cookies;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace PagueZero.Web.Controllers;

[ApiController]
[Route("api/auth")]
public class AuthController : ControllerBase
{
    private readonly UsuariosService _usuarios;

    public AuthController(UsuariosService usuarios)
    {
        _usuarios = usuarios;
    }

    [HttpPost("login")]
    public async Task<IActionResult> Entrar(CredenciaisRequisicao requisicao)
    {
        var usuario = await _usuarios.AutenticarAsync(requisicao.Username.Trim(), requisicao.Password);

        if (usuario is null)
        {
            return Unauthorized();
        }

        await IniciarSessaoAsync(usuario["uid"]!.GetValue<string>());

        return Ok(ResumoDaSessao(usuario));
    }

    [HttpPost("registrar")]
    public async Task<IActionResult> Registrar(RegistroRequisicao requisicao)
    {
        var (usuario, erro) = await _usuarios.RegistrarAsync(requisicao.Nome, requisicao.Username, requisicao.Password);

        if (usuario is null)
        {
            return BadRequest(new { erro });
        }

        await IniciarSessaoAsync(usuario["uid"]!.GetValue<string>());

        return Ok(ResumoDaSessao(usuario));
    }

    [Authorize]
    [HttpGet("sessao")]
    [ResponseCache(NoStore = true, Location = ResponseCacheLocation.None)]
    public async Task<IActionResult> Sessao()
    {
        var usuario = await _usuarios.BuscarPorUidAsync(User.FindFirstValue(ClaimTypes.NameIdentifier));

        if (usuario is null)
        {
            await HttpContext.SignOutAsync(CookieAuthenticationDefaults.AuthenticationScheme);
            return Unauthorized();
        }

        return Ok(ResumoDaSessao(usuario));
    }

    [HttpPost("logout")]
    public async Task<IActionResult> Sair()
    {
        await HttpContext.SignOutAsync(CookieAuthenticationDefaults.AuthenticationScheme);

        return NoContent();
    }

    [Authorize]
    [HttpPost("confirmar-senha")]
    public async Task<IActionResult> ConfirmarSenha(ConfirmacaoSenhaRequisicao requisicao)
    {
        var confere = await _usuarios.ConfirmarSenhaAsync(User.FindFirstValue(ClaimTypes.NameIdentifier), requisicao.Password);

        return confere ? NoContent() : Unauthorized();
    }

    private Task IniciarSessaoAsync(string uid)
    {
        var identidade = new ClaimsIdentity(
            new[] { new Claim(ClaimTypes.NameIdentifier, uid) },
            CookieAuthenticationDefaults.AuthenticationScheme);

        return HttpContext.SignInAsync(
            CookieAuthenticationDefaults.AuthenticationScheme,
            new ClaimsPrincipal(identidade),
            new AuthenticationProperties { IsPersistent = true });
    }

    private static object ResumoDaSessao(System.Text.Json.Nodes.JsonObject usuario)
    {
        return new
        {
            username = usuario["username"]!.GetValue<string>(),
            role = usuario["role"]!.GetValue<string>()
        };
    }
}
