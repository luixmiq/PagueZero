using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using PagueZero.Web.Models;
using PagueZero.Models;
using System.Security.Claims;
using Microsoft.AspNetCore.Authentication;
using System.Linq.Expressions;
using Microsoft.AspNetCore.Authorization;

namespace PagueZero.Controllers
{

   // [Authorize(Roles = "Estabelecimento")]
    public class EstabelecimentosController : Controller
    {
        private readonly AppDbContext _context;

        public EstabelecimentosController(AppDbContext context)
        {
            _context = context;
        }

        // GET: ESTABELECIMENTOS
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
            var dados = await _context.Estabelecimentos
                .FirstOrDefaultAsync(e => e.Email == estabelecimento.Email);

            if (dados == null || string.IsNullOrEmpty(estabelecimento.Senha))
            {
                return View(estabelecimento);
            }

            if (string.IsNullOrEmpty(dados.Senha))
            {
                return View(estabelecimento);
            }

            try
            {
                bool senhaValida = BCrypt.Net.BCrypt.Verify(estabelecimento.Senha, dados.Senha);

                if (senhaValida)
                {
                    var claims = new List<Claim>
                {
                    new Claim(ClaimTypes.Name, dados.NomeEstabelecimento ?? ""),
                    new Claim(ClaimTypes.NameIdentifier, dados.Id?.ToString()?? ""),
                    new Claim(ClaimTypes.Role, dados.Perfil?.ToString()?? "")
                };

                    var estabelecimentoIdentity = new ClaimsIdentity(claims, "login");
                    ClaimsPrincipal principal = new ClaimsPrincipal(estabelecimentoIdentity);

                    var props = new AuthenticationProperties
                    {
                        AllowRefresh = true,
                        ExpiresUtc = DateTime.UtcNow.ToLocalTime().AddHours(8),
                        IsPersistent = true,
                    };

                    await HttpContext.SignInAsync(principal, props);

                    return Redirect("/");
                }

                else
                {
                    TempData["Message"] = "Usuário ou senha incorretos";
                    return RedirectToAction("Index", "Home");
                }
            }
            catch (Exception)
            {
                TempData["Message"] = "Usuário ou senha incorretos";
                return RedirectToAction("Index", "Home");
            }

            return View(estabelecimento);
        }

        [AllowAnonymous]
        public async Task<IActionResult> Logout()
        {
            await HttpContext.SignOutAsync();

            return RedirectToAction("Index","Home");
        }


        // GET: ESTABELECIMENTOS/Details/5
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

        // GET: ESTABELECIMENTOS/Create
        public IActionResult Create()
        {
            return View();
        }

        // POST: ESTABELECIMENTOS/Create
        // To protect from overposting attacks, enable the specific properties you want to bind to.
        // For more details, see http://go.microsoft.com/fwlink/?LinkId=317598.
        [HttpPost]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> Create([Bind("Id,Perfil,NomeEstabelecimento,CNPJ,Email,Cep,Numero,Logradouro,Bairro,Cidade,Estado,Senha,SenhaConfirmacao")] Estabelecimento estabelecimento)
        {
            if (ModelState.IsValid)
            {
                estabelecimento.Senha = BCrypt.Net.BCrypt.HashPassword(estabelecimento.Senha);

                _context.Add(estabelecimento);
                await _context.SaveChangesAsync();

                if (Request.Headers["X-Requested-With"] == "XMLHttpRequest")
                {
                    return Json(new { success = true, redirectUrl = Url.Action("Index", "Home") });
                }

                return RedirectToAction("Index", "Home");
            }
            if (Request.Headers["X-Requested-With"] == "XMLHttpRequest")
            {
                return PartialView("Create", estabelecimento);
            }

            return View(estabelecimento);
        }

        // GET: ESTABELECIMENTOS/Edit/5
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

        // POST: ESTABELECIMENTOS/Edit/5
        // To protect from overposting attacks, enable the specific properties you want to bind to.
        // For more details, see http://go.microsoft.com/fwlink/?LinkId=317598.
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
                    else
                    {
                        throw;
                    }
                }
                return RedirectToAction(nameof(Index));
            }
            return View(estabelecimento);
        }

        // GET: ESTABELECIMENTOS/Delete/5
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

        // POST: ESTABELECIMENTOS/Delete/5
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
    }
}