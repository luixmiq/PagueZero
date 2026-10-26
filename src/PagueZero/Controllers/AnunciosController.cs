using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using PagueZero.Models;
using PagueZero.Web.Models;
using System.Security.Claims;

namespace PagueZero.Controllers
{
    [Authorize(Roles = "Estabelecimento")]
    public class AnunciosController : Controller
    {
        private readonly AppDbContext _context;
        private readonly IWebHostEnvironment _env;
        private readonly IConfiguration _config;

        public AnunciosController(AppDbContext context, IWebHostEnvironment env, IConfiguration config)
        {
            _context = context;
            _env = env;
            _config = config;
        }

        private int? EstabelecimentoLogadoId()
        {
            var valor = User.FindFirstValue(ClaimTypes.NameIdentifier);
            return int.TryParse(valor, out var id) ? id : null;
        }

        private async Task<Anuncio?> BuscarMeuAnuncio(int? id)
        {
            var meuId = EstabelecimentoLogadoId();
            if (id == null || meuId == null) return null;

            return await _context.Anuncios
                .FirstOrDefaultAsync(a => a.Id == id && a.EstabelecimentoId == meuId);
        }

        private void Notificar(int? estabelecimentoId, string titulo)
        {
            _context.Notificacoes.Add(new Notificacao
            {
                EstabelecimentoId = estabelecimentoId,
                Titulo = titulo,
                Categoria = "Anúncio",
                DataNotificacao = DateTime.Now
            });
        }

        private async Task CarregarLocalRetirada()
        {
            var meuId = EstabelecimentoLogadoId();
            var e = await _context.Estabelecimentos.FirstOrDefaultAsync(x => x.Id == meuId);

            ViewBag.LocalRetirada = e == null
                ? ""
                : $"{e.Logradouro}, {e.Numero} - {e.Bairro}, {e.Cidade}/{e.Estado} - CEP {e.Cep}";
        }

        private async Task CarregarHistorico()
        {
            var meuId = EstabelecimentoLogadoId();

            ViewBag.Historico = await _context.Anuncios
                .Where(a => a.EstabelecimentoId == meuId)
                .OrderByDescending(a => a.DataCadastro)
                .ToListAsync();
        }

        private void ValidarRegras(Anuncio a, bool imagemObrigatoria)
        {
            if (a.DataVencimento.Date < DateTime.Today.AddDays(1))
                ModelState.AddModelError(nameof(a.DataVencimento),
                    "O produto não pode vencer nas próximas 24 horas. Informe uma data a partir de amanhã.");

            if (a.QuantidadePorBeneficiario > a.Quantidade)
                ModelState.AddModelError(nameof(a.QuantidadePorBeneficiario),
                    "A quantidade por beneficiário não pode ser maior que a quantidade total.");

            if (a.Imagem == null)
            {
                if (imagemObrigatoria)
                    ModelState.AddModelError(nameof(a.Imagem), "Envie uma imagem do produto.");
            }
            else
            {
                var ext = Path.GetExtension(a.Imagem.FileName).ToLowerInvariant();

                if (ext != ".png" && ext != ".jpg" && ext != ".jpeg")
                    ModelState.AddModelError(nameof(a.Imagem), "A imagem deve ser PNG ou JPG.");
                else if (a.Imagem.Length > 2 * 1024 * 1024)
                    ModelState.AddModelError(nameof(a.Imagem), "A imagem deve ter no máximo 2 MB.");
            }
        }

        private async Task<string> SalvarImagem(IFormFile arquivo)
        {
            var raiz = _config["PastaUploads"] ?? Path.Combine(_env.WebRootPath, "uploads");
            var pasta = Path.Combine(raiz, "anuncios");
            Directory.CreateDirectory(pasta);

            var nome = Guid.NewGuid() + Path.GetExtension(arquivo.FileName).ToLowerInvariant();

            using var stream = new FileStream(Path.Combine(pasta, nome), FileMode.Create);
            await arquivo.CopyToAsync(stream);

            return "/uploads/anuncios/" + nome;
        }

        public async Task<IActionResult> Index()
        {
            var meuId = EstabelecimentoLogadoId();

            var anuncios = await _context.Anuncios
                .Where(a => a.EstabelecimentoId == meuId)
                .OrderBy(a => a.DataVencimento)
                .ToListAsync();

            foreach (var a in anuncios.Where(a => a.Status == StatusAnuncio.Ativo && a.DataVencimento.Date < DateTime.Today))
                a.Status = StatusAnuncio.Vencido;

            await _context.SaveChangesAsync();

            return View(anuncios);
        }

        [AllowAnonymous]
        public async Task<IActionResult> Details(int? id)
        {
            if (id == null) return NotFound();

            var anuncio = await _context.Anuncios
                .Include(a => a.Estabelecimento)
                .FirstOrDefaultAsync(a => a.Id == id);

            if (anuncio == null) return NotFound();

            return View(anuncio);
        }

        [AllowAnonymous]
        public async Task<IActionResult> Painel(int id)
        {
            var anuncio = await _context.Anuncios
                .Include(a => a.Estabelecimento)
                .FirstOrDefaultAsync(a => a.Id == id);

            if (anuncio == null) return NotFound();

            return PartialView("_PainelAnuncio", anuncio);
        }

        public async Task<IActionResult> Create()
        {
            await CarregarLocalRetirada();
            await CarregarHistorico();

            return View(new Anuncio());
        }

        [HttpPost]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> Create([Bind("Nome,Categoria,Quantidade,DataVencimento,QuantidadePorBeneficiario,RegraRetirada,Observacoes,Imagem")] Anuncio anuncio)
        {
            var meuId = EstabelecimentoLogadoId();
            if (meuId == null) return Challenge();

            ValidarRegras(anuncio, imagemObrigatoria: true);

            if (ModelState.IsValid)
            {
                anuncio.EstabelecimentoId = meuId.Value;
                anuncio.Status = StatusAnuncio.Ativo;
                anuncio.DataCadastro = DateTime.Now;
                anuncio.ImagemCaminho = await SalvarImagem(anuncio.Imagem!);

                _context.Add(anuncio);
                Notificar(meuId, $"Você publicou o anúncio \"{anuncio.Nome}\"");
                await _context.SaveChangesAsync();

                TempData["Sucesso"] = "Anúncio publicado com sucesso!";
                return RedirectToAction(nameof(Create));
            }

            await CarregarLocalRetirada();
            await CarregarHistorico();
            return View(anuncio);
        }

        public async Task<IActionResult> Edit(int? id)
        {
            var anuncio = await BuscarMeuAnuncio(id);
            if (anuncio == null) return NotFound();

            await CarregarLocalRetirada();
            await CarregarHistorico();
            return View("Create", anuncio);
        }

        [HttpPost]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> Edit([Bind("Id,Nome,Categoria,Quantidade,DataVencimento,QuantidadePorBeneficiario,RegraRetirada,Observacoes,Imagem")] Anuncio form)
        {
            var anuncio = await BuscarMeuAnuncio(form.Id);
            if (anuncio == null) return NotFound();

            ValidarRegras(form, imagemObrigatoria: false);

            if (!ModelState.IsValid)
            {
                form.ImagemCaminho = anuncio.ImagemCaminho;
                await CarregarLocalRetirada();
                await CarregarHistorico();
                return View("Create", form);
            }

            anuncio.Nome = form.Nome;
            anuncio.Categoria = form.Categoria;
            anuncio.Quantidade = form.Quantidade;
            anuncio.DataVencimento = form.DataVencimento;
            anuncio.QuantidadePorBeneficiario = form.QuantidadePorBeneficiario;
            anuncio.RegraRetirada = form.RegraRetirada;
            anuncio.Observacoes = form.Observacoes;

            if (form.Imagem != null)
                anuncio.ImagemCaminho = await SalvarImagem(form.Imagem);

            Notificar(anuncio.EstabelecimentoId, $"Você editou o anúncio \"{anuncio.Nome}\"");
            await _context.SaveChangesAsync();

            return RedirectToAction("Perfil", "Estabelecimentos");
        }

        public async Task<IActionResult> Delete(int? id)
        {
            var anuncio = await BuscarMeuAnuncio(id);
            if (anuncio == null) return NotFound();

            return View(anuncio);
        }

        [HttpPost, ActionName("Delete")]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> DeleteConfirmed(int? id)
        {
            var anuncio = await BuscarMeuAnuncio(id);

            if (anuncio != null)
            {
                anuncio.Status = StatusAnuncio.Cancelado;
                Notificar(anuncio.EstabelecimentoId, $"Você excluiu o anúncio \"{anuncio.Nome}\"");
                await _context.SaveChangesAsync();
            }

            return RedirectToAction("Perfil", "Estabelecimentos");
        }
    }
}