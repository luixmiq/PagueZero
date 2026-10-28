using AspNetCoreHero.ToastNotification.Abstractions;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using PagueZero.Models;

namespace PagueZero.Controllers
{
    public class BeneficiariosController : Controller
    {
        private readonly AppDbContext _context;
        private readonly INotyfService _notyf;

        public BeneficiariosController(AppDbContext context, INotyfService notyf)
        {
            _context = context;
            _notyf = notyf;
        }

        public async Task<IActionResult> Index()
        {
            _notyf.Success("Order archived.");
            return View(await _context.Beneficiarios.ToListAsync());
        }

        public async Task<IActionResult> Details(int? id)
        {
            if (id == null)
            {
                return NotFound();
            }

            var beneficiario = await _context.Beneficiarios.FirstOrDefaultAsync(m => m.Id == id);

            if (beneficiario == null)
            {
                return NotFound();
            }

            return View(beneficiario);
        }

        [AllowAnonymous]
        public IActionResult Create()
        {
            return View();
        }

        [HttpPost]
        [AllowAnonymous]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> Create(Beneficiario beneficiario)
        {
            bool ajax = Request.Headers["X-Requested-With"] == "XMLHttpRequest";

            if (await _context.Beneficiarios.AnyAsync(b => b.NomeUsuario == beneficiario.NomeUsuario))
            {
                ModelState.AddModelError(nameof(Beneficiario.NomeUsuario), "Este nome de usuário já está em uso.");
            }

            if (await _context.Beneficiarios.AnyAsync(b => b.EmailUsuario == beneficiario.EmailUsuario))
            {
                ModelState.AddModelError(nameof(Beneficiario.EmailUsuario), "Este e-mail já está cadastrado.");
            }

            if (ModelState.IsValid)
            {
                beneficiario.SenhalUsuario = BCrypt.Net.BCrypt.HashPassword(beneficiario.SenhalUsuario);

                _context.Add(beneficiario);
                await _context.SaveChangesAsync();

                if (ajax)
                {
                    return Json(new { success = true, redirectUrl = Url.Action("Index", "Home") });
                }

                return RedirectToAction("Index", "Home");
            }

            if (ajax)
            {
                return PartialView("Create", beneficiario);
            }

            return View(beneficiario);
        }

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
                    if (!BeneficiarioExists(beneficiario.Id))
                    {
                        return NotFound();
                    }

                    throw;
                }

                return RedirectToAction(nameof(Index));
            }

            return View(beneficiario);
        }

        public async Task<IActionResult> Delete(int? id)
        {
            if (id == null)
            {
                return NotFound();
            }

            var beneficiario = await _context.Beneficiarios.FirstOrDefaultAsync(m => m.Id == id);

            if (beneficiario == null)
            {
                return NotFound();
            }

            return View(beneficiario);
        }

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

        private bool BeneficiarioExists(int? id)
        {
            return _context.Beneficiarios.Any(e => e.Id == id);
        }
    }
}