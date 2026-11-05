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
        private readonly IWebHostEnvironment _env;
        private readonly IConfiguration _config;

        public PerfilController(AppDbContext context, INotyfService notyf, IWebHostEnvironment env, IConfiguration config)
        {
            _context = context;
            _notyf = notyf;
            _env = env;
            _config = config;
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

            ValidarImagem(modelo.Imagem);

            modelo.NomeUsuario = atual.NomeUsuario;
            modelo.ImagemCaminho = atual.ImagemCaminho;

            if (!ModelState.IsValid) return Exibir(modelo);

            atual.NomeCompleto = modelo.NomeCompleto;
            atual.EmailUsuario = modelo.EmailUsuario;

            if (modelo.Imagem != null)
            {
                atual.ImagemCaminho = await SalvarImagem(modelo.Imagem);
            }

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

        private void ValidarImagem(IFormFile? imagem)
        {
            if (imagem == null) return;

            var extensao = Path.GetExtension(imagem.FileName).ToLowerInvariant();

            if (extensao != ".png" && extensao != ".jpg" && extensao != ".jpeg")
                ModelState.AddModelError(nameof(Beneficiario.Imagem), "A imagem deve ser PNG ou JPG.");
            else if (imagem.Length > 2 * 1024 * 1024)
                ModelState.AddModelError(nameof(Beneficiario.Imagem), "A imagem deve ter no máximo 2 MB.");
        }

        private async Task<string> SalvarImagem(IFormFile arquivo)
        {
            var raiz = _config["PastaUploads"] ?? Path.Combine(_env.WebRootPath, "uploads");
            var pasta = Path.Combine(raiz, "beneficiarios");
            Directory.CreateDirectory(pasta);

            var nome = Guid.NewGuid() + Path.GetExtension(arquivo.FileName).ToLowerInvariant();

            using var stream = new FileStream(Path.Combine(pasta, nome), FileMode.Create);
            await arquivo.CopyToAsync(stream);

            return "/uploads/beneficiarios/" + nome;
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