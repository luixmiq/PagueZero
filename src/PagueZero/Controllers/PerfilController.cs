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

        private bool EhRequisicaoAjax()
        {
            return Request.Headers["X-Requested-With"] == "XMLHttpRequest";
        }

        private IActionResult Exibir(Beneficiario modelo)
        {
            ViewData["Editando"] = !ModelState.IsValid;

            if (EhRequisicaoAjax())
            {
                return PartialView("_FormPerfil", modelo);
            }

            return View(modelo);
        }

        public async Task<IActionResult> Index()
        {
            var atual = await ObterLogadoAsync();
            if (atual == null) return RedirectToAction("Login", "Conta");

            atual.SenhalUsuario = string.Empty;
            return Exibir(atual);
        }

        [HttpPost]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> Index(Beneficiario modelo, string? senhaAtual, string? novaSenha, string? confirmarSenha)
        {
            var atual = await ObterLogadoAsync();
            if (atual == null) return RedirectToAction("Login", "Conta");

            ModelState.Remove(nameof(Beneficiario.Id));
            ModelState.Remove(nameof(Beneficiario.NomeUsuario));
            ModelState.Remove(nameof(Beneficiario.SenhalUsuario));

            if (string.IsNullOrEmpty(senhaAtual))
            {
                ModelState.AddModelError(string.Empty, "Informe sua senha atual.");
            }
            else if (!BCrypt.Net.BCrypt.Verify(senhaAtual, atual.SenhalUsuario))
            {
                ModelState.AddModelError(string.Empty, "A senha atual está incorreta.");
            }

            if (await _context.Beneficiarios.AnyAsync(b => b.EmailUsuario == modelo.EmailUsuario && b.Id != atual.Id))
            {
                ModelState.AddModelError(nameof(Beneficiario.EmailUsuario), "Este e-mail já está cadastrado.");
            }

            if (!string.IsNullOrEmpty(novaSenha) && novaSenha.Length < 4)
            {
                ModelState.AddModelError(string.Empty, "A nova senha deve ter ao menos 4 caracteres.");
            }

            if (!string.IsNullOrEmpty(novaSenha) && novaSenha != confirmarSenha)
            {
                ModelState.AddModelError(string.Empty, "As senhas não coincidem.");
            }

            modelo.NomeUsuario = atual.NomeUsuario;

            if (!ModelState.IsValid) return Exibir(modelo);

            atual.NomeCompleto = modelo.NomeCompleto;
            atual.EmailUsuario = modelo.EmailUsuario;

            Notificar(atual.Id, "Os dados do seu perfil foram atualizados", "Perfil", "Perfil");

            if (!string.IsNullOrEmpty(novaSenha))
            {
                atual.SenhalUsuario = BCrypt.Net.BCrypt.HashPassword(novaSenha);
                Notificar(atual.Id, "Sua senha foi alterada", "Segurança", null);
            }

            await _context.SaveChangesAsync();

            TempData["Sucesso"] = "Perfil atualizado com sucesso.";

            if (!EhRequisicaoAjax())
            {
                _notyf.Success("Perfil atualizado com sucesso.");
            }

            return RedirectToAction(nameof(Index));
        }

        private void Notificar(int? beneficiarioId, string titulo, string categoria, string? destino)
        {
            _context.Notificacoes.Add(new Notificacao
            {
                BeneficiarioId = beneficiarioId,
                Titulo = titulo,
                Categoria = categoria,
                TipoDestino = destino,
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