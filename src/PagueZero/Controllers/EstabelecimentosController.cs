using System.Security.Claims;
using Microsoft.AspNetCore.Authentication;
using Microsoft.AspNetCore.Authentication.Cookies;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using PagueZero.Models;
using PagueZero.Web.Models;

namespace PagueZero.Controllers
{
    public class EstabelecimentosController : Controller
    {
        private readonly AppDbContext _context;

        public EstabelecimentosController(AppDbContext context)
        {
            _context = context;
        }

        public async Task<IActionResult> Index()
        {
            return View(await _context.Estabelecimentos.ToListAsync());
        }

        [AllowAnonymous]
        public IActionResult AccessDenied()
        {
            return View();
        }

        [AllowAnonymous]
        public IActionResult Login()
        {
            return View();
        }

        [HttpPost]
        [AllowAnonymous]
        public async Task<IActionResult> Login(Estabelecimento estabelecimento)
        {
            bool ajax = Request.Headers["X-Requested-With"] == "XMLHttpRequest";

            var dados = string.IsNullOrWhiteSpace(estabelecimento.Email)
                ? null
                : await _context.Estabelecimentos.FirstOrDefaultAsync(e => e.Email == estabelecimento.Email);

            if (dados == null || !SenhaConfere(estabelecimento.Senha, dados.Senha))
            {
                ViewBag.Message = "Usuário ou senha incorretos";
                if (ajax) return PartialView("Login", estabelecimento);
                return View(estabelecimento);
            }

            await EntrarAsync(dados);

            var destino = Url.Action("Index", "Insights")!;
            if (ajax) return Json(new { success = true, redirectUrl = destino });
            return Redirect(destino);
        }

        [AllowAnonymous]
        public async Task<IActionResult> Logout()
        {
            await HttpContext.SignOutAsync();
            return RedirectToAction("Index", "Home");
        }

        [Authorize(Roles = "Estabelecimento")]
        public async Task<IActionResult> Ajustes()
        {
            var atual = await ObterLogadoAsync();
            if (atual == null) return RedirectToAction(nameof(Login));
            return View(atual);
        }

        [HttpPost]
        [Authorize(Roles = "Estabelecimento")]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> Ajustes(Estabelecimento modelo, string? novaSenha)
        {
            var atual = await ObterLogadoAsync();
            if (atual == null) return RedirectToAction(nameof(Login));

            foreach (var campo in new[] { "Id", "Perfil", "CNPJ", "Senha", "SenhaConfirmacao" })
            {
                ModelState.Remove(campo);
            }

            modelo.CNPJ = atual.CNPJ;

            if (await _context.Estabelecimentos.AnyAsync(e => e.Email == modelo.Email && e.Id != atual.Id))
            {
                ModelState.AddModelError(nameof(Estabelecimento.Email), "Este e-mail já está em uso.");
            }

            if (!string.IsNullOrEmpty(novaSenha) && novaSenha.Length < 6)
            {
                ModelState.AddModelError(string.Empty, "A nova senha deve ter ao menos 6 caracteres.");
            }

            if (!ModelState.IsValid) return View(modelo);

            atual.NomeEstabelecimento = modelo.NomeEstabelecimento;
            atual.Email = modelo.Email;
            atual.Cep = modelo.Cep;
            atual.Numero = modelo.Numero;
            atual.Logradouro = modelo.Logradouro;
            atual.Bairro = modelo.Bairro;
            atual.Cidade = modelo.Cidade;
            atual.Estado = modelo.Estado;

            if (!string.IsNullOrEmpty(novaSenha))
            {
                atual.Senha = BCrypt.Net.BCrypt.HashPassword(novaSenha);
            }

            await _context.SaveChangesAsync();
            await EntrarAsync(atual);

            TempData["Sucesso"] = "Perfil atualizado com sucesso.";
            return RedirectToAction(nameof(Ajustes));
        }

        public async Task<IActionResult> Details(int? id)
        {
            if (id == null)
            {
                return NotFound();
            }

            var estabelecimento = await _context.Estabelecimentos
                .FirstOrDefaultAsync(m => m.Id == id);

            if (estabelecimento == null)
            {
                return NotFound();
            }

            return View(estabelecimento);
        }

        public async Task<IActionResult> Perfil(int? id)
        {
            Estabelecimento? estabelecimento;

            if(id == null)
            {
                if (!User.IsInRole("Estabelecimento"))
                    return NotFound();
                else
                    estabelecimento = await ObterLogadoAsync();
            }

            else
            {
                estabelecimento = await _context.Estabelecimentos.FirstOrDefaultAsync(e => e.Id == id);
            }

            if (estabelecimento == null) return NotFound();

            return View(estabelecimento);
        }

        [AllowAnonymous]
        public IActionResult Create()
        {
            return View();
        }

        [HttpPost]
        [AllowAnonymous]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> Create([Bind("Id,Perfil,NomeEstabelecimento,CNPJ,Email,Cep,Numero,Logradouro,Bairro,Cidade,Estado,Senha,SenhaConfirmacao")] Estabelecimento estabelecimento)
        {
            bool ajax = Request.Headers["X-Requested-With"] == "XMLHttpRequest";

            if (ModelState.IsValid)
            {
                estabelecimento.Senha = BCrypt.Net.BCrypt.HashPassword(estabelecimento.Senha);

                _context.Add(estabelecimento);
                await _context.SaveChangesAsync();

                if (ajax)
                {
                    return Json(new { success = true, redirectUrl = Url.Action("Index", "Home") });
                }

                return RedirectToAction("Index", "Home");
            }

            if (ajax)
            {
                return PartialView("Create", estabelecimento);
            }

            return View(estabelecimento);
        }

        public async Task<IActionResult> Edit(int? id)
        {
            if (id == null)
            {
                return NotFound();
            }

            var estabelecimento = await _context.Estabelecimentos.FindAsync(id);

            if (estabelecimento == null)
            {
                return NotFound();
            }

            return View(estabelecimento);
        }

        [HttpPost]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> Edit(int? id, [Bind("Id,Perfil,NomeEstabelecimento,CNPJ,Email,Cep,Numero,Logradouro,Bairro,Cidade,Estado,Senha,SenhaConfirmacao")] Estabelecimento estabelecimento)
        {
            if (id != estabelecimento.Id)
            {
                return NotFound();
            }

            if (ModelState.IsValid)
            {
                try
                {
                    estabelecimento.Senha = BCrypt.Net.BCrypt.HashPassword(estabelecimento.Senha);
                    _context.Update(estabelecimento);
                    await _context.SaveChangesAsync();
                }
                catch (DbUpdateConcurrencyException)
                {
                    if (!EstabelecimentoExists(estabelecimento.Id))
                    {
                        return NotFound();
                    }

                    throw;
                }

                return RedirectToAction(nameof(Index));
            }

            return View(estabelecimento);
        }

        public async Task<IActionResult> Delete(int? id)
        {
            if (id == null)
            {
                return NotFound();
            }

            var estabelecimento = await _context.Estabelecimentos
                .FirstOrDefaultAsync(m => m.Id == id);

            if (estabelecimento == null)
            {
                return NotFound();
            }

            return View(estabelecimento);
        }

        [HttpPost, ActionName("Delete")]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> DeleteConfirmed(int? id)
        {
            var estabelecimento = await _context.Estabelecimentos.FindAsync(id);

            if (estabelecimento != null)
            {
                _context.Estabelecimentos.Remove(estabelecimento);
            }

            await _context.SaveChangesAsync();
            return RedirectToAction(nameof(Index));
        }

        private bool EstabelecimentoExists(int? id)
        {
            return _context.Estabelecimentos.Any(e => e.Id == id);
        }

        private async Task<Estabelecimento?> ObterLogadoAsync()
        {
            if (!int.TryParse(User.FindFirstValue(ClaimTypes.NameIdentifier), out var id)) return null;
            return await _context.Estabelecimentos.FirstOrDefaultAsync(e => e.Id == id);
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

        private async Task EntrarAsync(Estabelecimento dados)
        {
            var claims = new List<Claim>
            {
                new(ClaimTypes.Name, dados.NomeEstabelecimento ?? ""),
                new(ClaimTypes.NameIdentifier, dados.Id?.ToString() ?? ""),
                new(ClaimTypes.Role, dados.Perfil?.ToString() ?? ""),
                new(ClaimTypes.Role, "Estabelecimento")
            };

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
    }
}