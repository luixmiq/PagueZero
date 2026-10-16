
using Microsoft.AspNetCore.Authentication;
using Microsoft.AspNetCore.Authentication.Cookies;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using PagueZero.Models;
using PagueZero.Web.Models;
using System.Security.Claims;

public class BeneficiariosController : Controller
{
    private readonly AppDbContext _context;

    public BeneficiariosController(AppDbContext context)
    {
        _context = context;
    }

    // GET: Beneficiarios
    public async Task<IActionResult> Index()    
    {
        return View(await _context.Beneficiarios.ToListAsync());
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
    public async Task<IActionResult> Login(Beneficiario beneficiario)
    {  //Verifica se e AJAX
        bool isAjax = Request.Headers["X-Requested-With"] == "XMLHttpRequest";

        // Se os campos vierem vazios (erros de validação como "O email é obrigatório")
        if (!ModelState.IsValid && string.IsNullOrEmpty(beneficiario.EmailUsuario) && string.IsNullOrEmpty(beneficiario.SenhalUsuario))
        {
            if (isAjax) return PartialView("Login", beneficiario);
            return View(beneficiario);
        }

        var dados = await _context.Beneficiarios
            .FirstOrDefaultAsync(b => b.EmailUsuario == beneficiario.EmailUsuario);

        if (dados == null || string.IsNullOrEmpty(beneficiario.SenhalUsuario) || string.IsNullOrEmpty(dados.SenhalUsuario))
        {
            ViewBag.Message = "Usuário ou senha incorretos";
            if (isAjax) return PartialView("Login", beneficiario);

            TempData["Message"] = "Usuário ou senha incorretos";
            return RedirectToAction("Index", "Home");
        }

        try
        {
            bool senhaValida = BCrypt.Net.BCrypt.Verify(beneficiario.SenhalUsuario, dados.SenhalUsuario);

            if (senhaValida)
            {
                var claims = new List<Claim>
                    {
                        new Claim(ClaimTypes.Name, dados.NomeUsuario ?? ""),
                        new Claim(ClaimTypes.NameIdentifier, dados.NomeUsuario?.ToString() ?? ""),
                        new Claim(ClaimTypes.Role, "Beneficiario")
                    };

                // Substituímos "login" pelo esquema oficial de Cookies do ASP.NET
                var estabelecimentoIdentity = new ClaimsIdentity(claims, CookieAuthenticationDefaults.AuthenticationScheme);
                ClaimsPrincipal principal = new ClaimsPrincipal(estabelecimentoIdentity);

                var props = new AuthenticationProperties
                {
                    AllowRefresh = true,
                    ExpiresUtc = DateTime.UtcNow.ToLocalTime().AddHours(8),
                    IsPersistent = true,
                };

                // ---> A LINHA QUE FALTAVA PARA FAZER O LOGIN REAL <---
                await HttpContext.SignInAsync(CookieAuthenticationDefaults.AuthenticationScheme, principal, props);

                if (isAjax) return Json(new { success = true, redirectUrl = Url.Action("Index", "Insights") });

                return RedirectToAction("Index", "Insights");
            }
            else
            {
                ViewBag.Message = "Usuário ou senha incorretos";
                if (isAjax) return PartialView("Login", beneficiario);

                TempData["Message"] = "Usuário ou senha incorretos";
                return RedirectToAction("Index", "Home");
            }
        }
        catch (Exception)
        {
            TempData["Message"] = "Usuário ou senha incorretos";
            return RedirectToAction("Index", "Home");
        }


    }

    [AllowAnonymous]
    public async Task<IActionResult> Logout()
    {
        await HttpContext.SignOutAsync();

        return RedirectToAction("Index", "Home");
    }



    // GET: Beneficiarios/Details/5
    public async Task<IActionResult> Details(int? id)
    {
        if (id == null)
        {
            return NotFound();
        }

        var beneficiario = await _context.Beneficiarios
            .FirstOrDefaultAsync(m => m.Id == id);
        if (beneficiario == null)
        {
            return NotFound();
        }

        return View(beneficiario);
    }

    // GET: Beneficiarios/Create
    public IActionResult Create()
    {
        return View();
    }

    // POST: Beneficiarios/Create
    // To protect from overposting attacks, enable the specific properties you want to bind to.
    // For more details, see http://go.microsoft.com/fwlink/?LinkId=317598.
    [HttpPost]
    [ValidateAntiForgeryToken]
    public async Task<IActionResult> Create(Beneficiario beneficiario)
    {
        if (ModelState.IsValid)
        {
            beneficiario.SenhalUsuario = BCrypt.Net.BCrypt.HashPassword(beneficiario.SenhalUsuario);

            _context.Add(beneficiario);
            await _context.SaveChangesAsync();
            return RedirectToAction(nameof(Index));
        }
        return View(beneficiario);
    }

    // GET: Beneficiarios/Edit/5
    public async Task<IActionResult> Edit(int? id)
    {
        if (id == null)
        {
            return NotFound();
        }

        var beneficiario = await _context.Beneficiarios.FindAsync(id);
        if (beneficiario == null)
        {
            return NotFound();
        }
        return View(beneficiario);
    }

    // POST: Beneficiarios/Edit/5
    // To protect from overposting attacks, enable the specific properties you want to bind to.
    // For more details, see http://go.microsoft.com/fwlink/?LinkId=317598.
    [HttpPost]
    [ValidateAntiForgeryToken]
    public async Task<IActionResult> Edit(int? id, Beneficiario beneficiario)
    {
        if (id != beneficiario.Id)
        {
            return NotFound();
        }

        if (ModelState.IsValid)
        {
            try
            {
                beneficiario.SenhalUsuario = BCrypt.Net.BCrypt.HashPassword(beneficiario.SenhalUsuario);
                _context.Update(beneficiario);
                await _context.SaveChangesAsync();
            }
            catch (DbUpdateConcurrencyException)
            {
                if (!beneficiarioExists(beneficiario.Id))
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
        return View(beneficiario);
    }

    // GET: Beneficiarios/Delete/5
    public async Task<IActionResult> Delete(int? id)
    {
        if (id == null)
        {
            return NotFound();
        }

        var beneficiario = await _context.Beneficiarios
            .FirstOrDefaultAsync(m => m.Id == id);
        if (beneficiario == null)
        {
            return NotFound();
        }

        return View(beneficiario);
    }

    // POST: Beneficiarios/Delete/5
    [HttpPost, ActionName("Delete")]
    [ValidateAntiForgeryToken]
    public async Task<IActionResult> DeleteConfirmed(int? id)
    {
        var beneficiario = await _context.Beneficiarios.FindAsync(id);
        if (beneficiario != null)
        {
            _context.Beneficiarios.Remove(beneficiario);
        }

        await _context.SaveChangesAsync();
        return RedirectToAction(nameof(Index));
    }

    private bool beneficiarioExists(int? id)
    {
        return _context.Beneficiarios.Any(e => e.Id == id);
    }
}
