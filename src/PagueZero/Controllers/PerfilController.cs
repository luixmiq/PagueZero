using AspNetCoreHero.ToastNotification.Abstractions;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using PagueZero.Models;
using System.Security.Claims;

namespace PagueZero.Controllers
{
    [Authorize(Roles = "Beneficiario")]
    public class PerfilController : Controller
    {
        private readonly AppDbContext _context;
        private readonly INotyfService _notyf;

        public PerfilController(AppDbContext context, INotyfService notyf)
        {
            _context = context;
            _notyf = notyf;
        }

        public async Task<IActionResult> Index()
        {
            var atual = await ObterLogadoAsync();
            if (atual == null) return RedirectToAction("Login", "Conta");

            atual.SenhalUsuario = string.Empty;
            return View(atual);
        }

        [HttpPost]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> Index(Beneficiario modelo, string? novaSenha)
        {
            var atual = await ObterLogadoAsync();
            if (atual == null) return RedirectToAction("Login", "Conta");

            ModelState.Remove(nameof(Beneficiario.Id));
            ModelState.Remove(nameof(Beneficiario.NomeUsuario));
            ModelState.Remove(nameof(Beneficiario.SenhalUsuario));

            if (await _context.Beneficiarios.AnyAsync(b => b.EmailUsuario == modelo.EmailUsuario && b.Id != atual.Id))
            {
                ModelState.AddModelError(nameof(Beneficiario.EmailUsuario), "Este e-mail já está cadastrado.");
            }

            if (!string.IsNullOrEmpty(novaSenha) && novaSenha.Length < 4)
            {
                ModelState.AddModelError(string.Empty, "A nova senha deve ter ao menos 4 caracteres.");
            }

            modelo.NomeUsuario = atual.NomeUsuario;

            if (!ModelState.IsValid) return View(modelo);

            atual.NomeCompleto = modelo.NomeCompleto;
            atual.EmailUsuario = modelo.EmailUsuario;

            Notificar(atual.Id, "Os dados do seu perfil foram atualizados", "Perfil");

            if (!string.IsNullOrEmpty(novaSenha))
            {
                atual.SenhalUsuario = BCrypt.Net.BCrypt.HashPassword(novaSenha);
                Notificar(atual.Id, "Sua senha foi alterada", "Segurança");
            }

            await _context.SaveChangesAsync();

            TempData["Sucesso"] = "Perfil atualizado com sucesso.";
            _notyf.Success("Perfil atualizado com sucesso.");
            return RedirectToAction(nameof(Index));
        }

        private void Notificar(int? beneficiarioId, string titulo, string categoria)
        {
            _context.Notificacoes.Add(new Notificacao
            {
                BeneficiarioId = beneficiarioId,
                Titulo = titulo,
                Categoria = categoria,
                DataNotificacao = DateTime.Now
            });
        }

        private async Task<Beneficiario?> ObterLogadoAsync()
        {
            if (!int.TryParse(User.FindFirstValue(ClaimTypes.NameIdentifier), out var id)) return null;
            return await _context.Beneficiarios.FirstOrDefaultAsync(b => b.Id == id);
        }
    }
}