using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using PagueZero.Models;
using System.Security.Claims;

namespace PagueZero.Controllers
{
    [Authorize]
    public class AvaliacoesController : Controller
    {
        private const int LimiteNegativas = 10;

        private readonly AppDbContext _context;

        public AvaliacoesController(AppDbContext context)
        {
            _context = context;
        }

        private int UsuarioId()
        {
            return int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier)!);
        }

        [AllowAnonymous]
        public async Task<IActionResult> Quadro(int estabelecimentoId)
        {
            var papel = User.IsInRole("Estabelecimento") ? "Estabelecimento" : User.IsInRole("Beneficiario") ? "Beneficiario" : "";
            var usuarioId = papel == "" ? 0 : UsuarioId();

            var avaliacoes = await _context.Avaliacoes
                .Include(a => a.Beneficiario)
                .Include(a => a.Reacoes)
                .Where(a => a.EstabelecimentoId == estabelecimentoId)
                .AsNoTracking()
                .ToListAsync();

            var modelo = new QuadroAvaliacoes
            {
                EstabelecimentoId = estabelecimentoId,
                Total = avaliacoes.Count,
                PodeReagir = papel != "",
                PodeResponder = papel == "Estabelecimento" && usuarioId == estabelecimentoId
            };

            for (int estrela = 1; estrela <= 5; estrela++)
            {
                modelo.Distribuicao[estrela - 1] = avaliacoes.Count(a => a.Nota == estrela);
            }

            var minha = avaliacoes.FirstOrDefault(a => papel == "Beneficiario" && a.BeneficiarioId == usuarioId);
            modelo.MinhaNota = minha == null ? 0 : minha.Nota;

            modelo.Comentarios = avaliacoes
                .Where(a => !string.IsNullOrWhiteSpace(a.Comentario))
                .OrderByDescending(a => papel == "Beneficiario" && a.BeneficiarioId == usuarioId)
                .ThenByDescending(a => a.DataAvaliacao)
                .Select(a => new ComentarioAvaliacao
                {
                    Id = a.Id,
                    Nome = a.Beneficiario == null ? "Usuário" : a.Beneficiario.NomeCompleto,
                    Nota = a.Nota,
                    Texto = a.Comentario!,
                    Data = a.DataAvaliacao,
                    Resposta = a.Resposta,
                    DataResposta = a.DataResposta,
                    Positivas = a.Reacoes.Count(r => r.Positiva),
                    Negativas = a.Reacoes.Count(r => !r.Positiva),
                    MinhaReacao = a.Reacoes
                        .Where(r => papel != "" && r.Papel == papel && r.UsuarioId == usuarioId)
                        .Select(r => r.Positiva ? 1 : -1)
                        .FirstOrDefault(),
                    Minha = papel == "Beneficiario" && a.BeneficiarioId == usuarioId
                })
                .ToList();

            return PartialView("_Quadro", modelo);
        }

        [HttpPost]
        [ValidateAntiForgeryToken]
        [Authorize(Roles = "Beneficiario")]
        public async Task<IActionResult> Avaliar(int estabelecimentoId, int nota, string? comentario, int[]? anuncioIds, int[]? notasItens)
        {
            var beneficiarioId = UsuarioId();

            if (nota < 1 || nota > 5) return BadRequest();

            comentario = string.IsNullOrWhiteSpace(comentario) ? null : comentario.Trim();
            if (comentario != null && comentario.Length > 100) return BadRequest();

            var anunciosResgatados = await _context.Carrinhos
                .Where(c => c.BeneficiarioId == beneficiarioId)
                .SelectMany(c => c.Itens)
                .Where(i => i.Status == StatusProduto.Resgatado && i.Anuncio!.EstabelecimentoId == estabelecimentoId)
                .Select(i => i.AnuncioId)
                .Distinct()
                .ToListAsync();

            if (anunciosResgatados.Count == 0) return Forbid();

            var agora = DateTime.Now;

            var avaliacao = await _context.Avaliacoes
                .FirstOrDefaultAsync(a => a.EstabelecimentoId == estabelecimentoId && a.BeneficiarioId == beneficiarioId);

            if (avaliacao == null)
            {
                _context.Avaliacoes.Add(new Avaliacao
                {
                    EstabelecimentoId = estabelecimentoId,
                    BeneficiarioId = beneficiarioId,
                    Nota = nota,
                    Comentario = comentario,
                    DataAvaliacao = agora
                });
            }
            else
            {
                avaliacao.Nota = nota;

                if (comentario != null)
                {
                    avaliacao.Comentario = comentario;
                }
            }

            if (anuncioIds != null && notasItens != null)
            {
                var total = Math.Min(anuncioIds.Length, notasItens.Length);

                for (int i = 0; i < total; i++)
                {
                    var anuncioId = anuncioIds[i];
                    var notaItem = notasItens[i];

                    if (notaItem < 1 || notaItem > 5 || !anunciosResgatados.Contains(anuncioId)) continue;

                    var existente = await _context.AvaliacoesProduto
                        .FirstOrDefaultAsync(p => p.AnuncioId == anuncioId && p.BeneficiarioId == beneficiarioId);

                    if (existente == null)
                    {
                        _context.AvaliacoesProduto.Add(new AvaliacaoProduto
                        {
                            AnuncioId = anuncioId,
                            BeneficiarioId = beneficiarioId,
                            Nota = notaItem,
                            Data = agora
                        });
                    }
                    else if (existente.Nota != notaItem)
                    {
                        existente.Nota = notaItem;
                        existente.Data = agora;
                    }
                }
            }

            await _context.SaveChangesAsync();
            return Ok();
        }

        [HttpPost]
        [ValidateAntiForgeryToken]
        [Authorize(Roles = "Beneficiario")]
        public async Task<IActionResult> ExcluirComentario(int estabelecimentoId)
        {
            var beneficiarioId = UsuarioId();

            var avaliacao = await _context.Avaliacoes
                .Include(a => a.Reacoes)
                .FirstOrDefaultAsync(a => a.EstabelecimentoId == estabelecimentoId && a.BeneficiarioId == beneficiarioId);

            if (avaliacao == null) return NotFound();

            avaliacao.Comentario = null;
            avaliacao.Resposta = null;
            avaliacao.DataResposta = null;

            _context.ReacoesAvaliacao.RemoveRange(avaliacao.Reacoes);

            await _context.SaveChangesAsync();
            return Ok();
        }

        [HttpPost]
        [ValidateAntiForgeryToken]
        [Authorize(Roles = "Estabelecimento")]
        public async Task<IActionResult> Responder(int id, string? texto)
        {
            texto = texto?.Trim();
            if (string.IsNullOrEmpty(texto) || texto.Length > 500) return BadRequest();

            var estabelecimentoId = UsuarioId();

            var avaliacao = await _context.Avaliacoes
                .FirstOrDefaultAsync(a => a.Id == id && a.EstabelecimentoId == estabelecimentoId);

            if (avaliacao == null) return NotFound();
            if (avaliacao.Resposta != null) return Conflict();

            avaliacao.Resposta = texto;
            avaliacao.DataResposta = DateTime.Now;

            await _context.SaveChangesAsync();

            return Ok(new { resposta = avaliacao.Resposta, data = avaliacao.DataResposta.Value.ToString("dd/MM/yyyy HH:mm") });
        }

        [HttpPost]
        [ValidateAntiForgeryToken]
        [Authorize(Roles = "Estabelecimento")]
        public async Task<IActionResult> ExcluirResposta(int id)
        {
            var estabelecimentoId = UsuarioId();

            var avaliacao = await _context.Avaliacoes
                .FirstOrDefaultAsync(a => a.Id == id && a.EstabelecimentoId == estabelecimentoId);

            if (avaliacao == null) return NotFound();

            avaliacao.Resposta = null;
            avaliacao.DataResposta = null;

            await _context.SaveChangesAsync();
            return Ok();
        }

        [HttpPost]
        [ValidateAntiForgeryToken]
        [Authorize(Roles = "Beneficiario")]
        public async Task<IActionResult> Excluir(int id)
        {
            var beneficiarioId = UsuarioId();

            var avaliacao = await _context.Avaliacoes
                .FirstOrDefaultAsync(a => a.Id == id && a.BeneficiarioId == beneficiarioId);

            if (avaliacao == null) return NotFound();

            _context.Avaliacoes.Remove(avaliacao);
            await _context.SaveChangesAsync();
            return Ok();
        }

        [HttpPost]
        [ValidateAntiForgeryToken]
        [Authorize(Roles = "Estabelecimento,Beneficiario")]
        public async Task<IActionResult> Reagir(int id, bool positiva)
        {
            var papel = User.IsInRole("Estabelecimento") ? "Estabelecimento" : "Beneficiario";
            var usuarioId = UsuarioId();

            var avaliacao = await _context.Avaliacoes.FirstOrDefaultAsync(a => a.Id == id);

            if (avaliacao == null) return NotFound();
            if (string.IsNullOrWhiteSpace(avaliacao.Comentario)) return BadRequest();
            if (papel == "Beneficiario" && avaliacao.BeneficiarioId == usuarioId) return BadRequest();

            var reacao = await _context.ReacoesAvaliacao
                .FirstOrDefaultAsync(r => r.AvaliacaoId == id && r.Papel == papel && r.UsuarioId == usuarioId);

            var minha = positiva ? 1 : -1;

            if (reacao == null)
            {
                _context.ReacoesAvaliacao.Add(new ReacaoAvaliacao
                {
                    AvaliacaoId = id,
                    UsuarioId = usuarioId,
                    Papel = papel,
                    Positiva = positiva,
                    Data = DateTime.Now
                });
            }
            else if (reacao.Positiva == positiva)
            {
                _context.ReacoesAvaliacao.Remove(reacao);
                minha = 0;
            }
            else
            {
                reacao.Positiva = positiva;
                reacao.Data = DateTime.Now;
            }

            await _context.SaveChangesAsync();

            var positivas = await _context.ReacoesAvaliacao.CountAsync(r => r.AvaliacaoId == id && r.Positiva);
            var negativas = await _context.ReacoesAvaliacao.CountAsync(r => r.AvaliacaoId == id && !r.Positiva);

            if (negativas > LimiteNegativas)
            {
                var agora = DateTime.Now;

                _context.Notificacoes.Add(new Notificacao
                {
                    EstabelecimentoId = avaliacao.EstabelecimentoId,
                    Titulo = "Uma avaliação foi excluída automaticamente",
                    Texto = $"Ela recebeu mais de {LimiteNegativas} reações negativas.",
                    Categoria = "Avaliação",
                    DataNotificacao = agora
                });

                _context.Notificacoes.Add(new Notificacao
                {
                    BeneficiarioId = avaliacao.BeneficiarioId,
                    Titulo = "Seu comentário foi excluído automaticamente",
                    Texto = $"Ele recebeu mais de {LimiteNegativas} reações negativas.",
                    Categoria = "Avaliação",
                    DataNotificacao = agora
                });

                _context.Avaliacoes.Remove(avaliacao);
                await _context.SaveChangesAsync();

                return Ok(new { excluida = true });
            }

            return Ok(new { excluida = false, positivas, negativas, minha });
        }
    }
}