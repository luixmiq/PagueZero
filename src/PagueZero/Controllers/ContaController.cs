using System.Security.Claims;
using Microsoft.AspNetCore.Authentication;
using Microsoft.AspNetCore.Authentication.Cookies;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using PagueZero.Models;

namespace PagueZero.Controllers
{
    [AllowAnonymous]
    public class ContaController : Controller
    {
        private readonly AppDbContext _context;

        public ContaController(AppDbContext context)
        {
            _context = context;
        }

        public IActionResult Login()
        {
            return RedirectToAction("Index", "Home");
        }

        [HttpPost]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> Login(LoginViewModel modelo)
        {
            bool ajax = Request.Headers["X-Requested-With"] == "XMLHttpRequest";
            string? destino = null;

            if (ModelState.IsValid)
            {
                destino = await AutenticarAsync(modelo);
            }

            if (destino == null)
            {
                if (ModelState.IsValid && ViewData["Erro"] == null)
                {
                    ViewData["Erro"] = "Usuário ou senha incorretos";
                }

                return ajax ? PartialView("_Acesso", modelo) : View(modelo);
            }

            return ajax ? Json(new { success = true, redirectUrl = destino }) : Redirect(destino);
        }

        public async Task<IActionResult> Sair()
        {
            await HttpContext.SignOutAsync(CookieAuthenticationDefaults.AuthenticationScheme);
            return RedirectToAction("Index", "Home");
        }

        private bool ContaBloqueada(bool banido, DateTime? suspensoAte)
        {
            if (banido)
            {
                ViewData["Erro"] = "Esta conta foi banida permanentemente.";
                return true;
            }

            if (suspensoAte != null && suspensoAte > DateTime.Now)
            {
                ViewData["Erro"] = $"Esta conta está suspensa até {suspensoAte:dd/MM/yyyy HH:mm}.";
                return true;
            }

            return false;
        }

        private async Task<string?> AutenticarAsync(LoginViewModel modelo)
        {
            var identificador = modelo.Identificador.Trim();

            var estabelecimento = await _context.Estabelecimentos
                .FirstOrDefaultAsync(e => e.Email == identificador || e.CNPJ == identificador);

            if (estabelecimento != null && SenhaConfere(modelo.Senha, estabelecimento.Senha))
            {
                if (ContaBloqueada(estabelecimento.Banido, estabelecimento.SuspensoAte))
                {
                    return null;
                }

                await EntrarAsync(new List<Claim>
                {
                    new(ClaimTypes.Name, estabelecimento.NomeEstabelecimento ?? ""),
                    new(ClaimTypes.NameIdentifier, estabelecimento.Id?.ToString() ?? ""),
                    new(ClaimTypes.Role, "Estabelecimento")
                });

                return Url.Action("Index", "Insights");
            }

            var beneficiario = await _context.Beneficiarios
                .FirstOrDefaultAsync(b => b.EmailUsuario == identificador || b.NomeUsuario == identificador);

            if (beneficiario != null && SenhaConfere(modelo.Senha, beneficiario.SenhalUsuario))
            {
                if (ContaBloqueada(beneficiario.Banido, beneficiario.SuspensoAte))
                {
                    return null;
                }

                await EntrarAsync(new List<Claim>
                {
                    new(ClaimTypes.Name, beneficiario.NomeUsuario),
                    new(ClaimTypes.NameIdentifier, beneficiario.Id.ToString()),
                    new(ClaimTypes.Role, "Beneficiario")
                });

                return Url.Action("Index", "Home");
            }

            return null;
        }

        private async Task EntrarAsync(List<Claim> claims)
        {
            var identidade = new ClaimsIdentity(claims, CookieAuthenticationDefaults.AuthenticationScheme);

            var propriedades = new AuthenticationProperties
            {
                AllowRefresh = true,
                IsPersistent = true,
                ExpiresUtc = DateTimeOffset.UtcNow.AddHours(8)
            };

            await HttpContext.SignInAsync(
                CookieAuthenticationDefaults.AuthenticationScheme,
                new ClaimsPrincipal(identidade),
                propriedades);
        }

        private static bool SenhaConfere(string? informada, string? armazenada)
        {
            if (string.IsNullOrEmpty(informada) || string.IsNullOrEmpty(armazenada)) return false;

            try
            {
                return BCrypt.Net.BCrypt.Verify(informada, armazenada);
            }
            catch (Exception)
            {
                return false;
            }
        }
    }
}