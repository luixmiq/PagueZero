using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using PagueZero.Models;
using PagueZero.Web.Models;
using System.Security.Claims;

namespace PagueZero.Controllers
{
    [Authorize]
    public class DenunciasController : Controller
    {
        private const int LimiteSuspensaoDia = 10;
        private const int LimiteSuspensaoSemana = 15;
        private const int LimiteExclusao = 20;
        private const int LimiteComentario = 3;
        private const int LimiteUsuario = 10;
        private const int AvisoUsuario = 5;

        private readonly AppDbContext _context;

        public DenunciasController(AppDbContext context)
        {
            _context = context;
        }

        private int UsuarioId()
        {
            return int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier)!);
        }

        private void Notificar(int? estabelecimentoId, int? beneficiarioId, string titulo, string? texto)
        {
            _context.Notificacoes.Add(new Notificacao
            {
                EstabelecimentoId = estabelecimentoId,
                BeneficiarioId = beneficiarioId,
                Titulo = titulo,
                Texto = texto,
                Categoria = "Denúncia",
                DataNotificacao = DateTime.Now
            });
        }

        [HttpPost]
        [ValidateAntiForgeryToken]
        [Authorize(Roles = "Beneficiario")]
        public async Task<IActionResult> DenunciarEstabelecimento(int id)
        {
            var beneficiarioId = UsuarioId();

            var estabelecimento = await _context.Estabelecimentos.FirstOrDefaultAsync(e => e.Id == id);

            if (estabelecimento == null) return NotFound();

            var agora = DateTime.Now;
            var inicio = agora.AddMonths(-1);

            var jaDenunciou = await _context.DenunciasEstabelecimento
                .AnyAsync(d => d.EstabelecimentoId == id && d.BeneficiarioId == beneficiarioId && d.Data >= inicio);

            if (jaDenunciou) return Conflict(new { mensagem = "Você já denunciou este estabelecimento neste mês." });

            _context.DenunciasEstabelecimento.Add(new DenunciaEstabelecimento
            {
                EstabelecimentoId = id,
                BeneficiarioId = beneficiarioId,
                Data = agora
            });

            await _context.SaveChangesAsync();

            var total = await _context.DenunciasEstabelecimento
                .CountAsync(d => d.EstabelecimentoId == id && d.Data >= inicio);

            if (total >= LimiteExclusao)
            {
                await ExcluirEstabelecimentoAsync(estabelecimento);
                return Ok(new { excluido = true });
            }

            if (total == LimiteSuspensaoSemana)
            {
                estabelecimento.SuspensoAte = agora.AddDays(7);
                Notificar(id, null, "Sua conta foi suspensa por 1 semana", $"Você recebeu {total} denúncias em 1 mês. Com {LimiteExclusao} denúncias a conta será excluída.");
                await _context.SaveChangesAsync();
            }
            else if (total == LimiteSuspensaoDia)
            {
                estabelecimento.SuspensoAte = agora.AddDays(1);
                Notificar(id, null, "Sua conta foi suspensa por 1 dia", $"Você recebeu {total} denúncias em 1 mês. Com {LimiteSuspensaoSemana} a suspensão será de 1 semana e com {LimiteExclusao} a conta será excluída.");
                await _context.SaveChangesAsync();
            }

            return Ok(new { excluido = false });
        }

        [HttpPost]
        [ValidateAntiForgeryToken]
        [Authorize(Roles = "Estabelecimento,Beneficiario")]
        public async Task<IActionResult> DenunciarComentario(int id)
        {
            var papel = User.IsInRole("Estabelecimento") ? "Estabelecimento" : "Beneficiario";
            var usuarioId = UsuarioId();

            var avaliacao = await _context.Avaliacoes
                .Include(a => a.Reacoes)
                .FirstOrDefaultAsync(a => a.Id == id);

            if (avaliacao == null || string.IsNullOrWhiteSpace(avaliacao.Comentario)) return NotFound();
            if (papel == "Beneficiario" && avaliacao.BeneficiarioId == usuarioId) return BadRequest();
            if (papel == "Estabelecimento" && avaliacao.EstabelecimentoId != usuarioId) return Forbid();

            var jaDenunciou = await _context.DenunciasComentario
                .AnyAsync(d => d.AvaliacaoId == id && d.Papel == papel && d.UsuarioId == usuarioId);

            if (jaDenunciou) return Conflict(new { mensagem = "Você já denunciou este comentário." });

            _context.DenunciasComentario.Add(new DenunciaComentario
            {
                AvaliacaoId = id,
                UsuarioId = usuarioId,
                Papel = papel,
                Data = DateTime.Now
            });

            await _context.SaveChangesAsync();

            var total = await _context.DenunciasComentario.CountAsync(d => d.AvaliacaoId == id);

            if (total < LimiteComentario) return Ok(new { excluido = false });

            var agora = DateTime.Now;

            avaliacao.Comentario = null;
            avaliacao.Resposta = null;
            avaliacao.DataResposta = null;

            _context.ReacoesAvaliacao.RemoveRange(avaliacao.Reacoes);
            _context.DenunciasComentario.RemoveRange(await _context.DenunciasComentario.Where(d => d.AvaliacaoId == id).ToListAsync());

            _context.ComentariosRemovidos.Add(new ComentarioRemovido
            {
                BeneficiarioId = avaliacao.BeneficiarioId,
                EstabelecimentoId = avaliacao.EstabelecimentoId,
                Data = agora
            });

            Notificar(avaliacao.EstabelecimentoId, null, "Um comentário foi excluído por denúncias", $"Ele recebeu {LimiteComentario} denúncias.");

            await _context.SaveChangesAsync();

            var removidos = await _context.ComentariosRemovidos
                .CountAsync(c => c.BeneficiarioId == avaliacao.BeneficiarioId && c.Data >= agora.AddMonths(-1));

            if (removidos >= LimiteUsuario)
            {
                await ExcluirBeneficiarioAsync(avaliacao.BeneficiarioId);
                return Ok(new { excluido = true });
            }

            Notificar(null, avaliacao.BeneficiarioId, "Seu comentário foi excluído por denúncias", $"Ele recebeu {LimiteComentario} denúncias.");

            if (removidos >= AvisoUsuario)
            {
                Notificar(null, avaliacao.BeneficiarioId, "Atenção à sua conta", $"Você já teve {removidos} comentários excluídos neste mês. Com {LimiteUsuario} a sua conta será excluída.");
            }

            await _context.SaveChangesAsync();

            return Ok(new { excluido = true });
        }

        private async Task ExcluirEstabelecimentoAsync(Estabelecimento estabelecimento)
        {
            var id = estabelecimento.Id;

            var avaliacoes = await _context.Avaliacoes.Where(a => a.EstabelecimentoId == id).ToListAsync();
            var idsAvaliacoes = avaliacoes.Select(a => a.Id).ToList();

            _context.DenunciasComentario.RemoveRange(await _context.DenunciasComentario.Where(d => idsAvaliacoes.Contains(d.AvaliacaoId)).ToListAsync());
            _context.Avaliacoes.RemoveRange(avaliacoes);
            _context.DenunciasEstabelecimento.RemoveRange(await _context.DenunciasEstabelecimento.Where(d => d.EstabelecimentoId == id).ToListAsync());
            _context.Notificacoes.RemoveRange(await _context.Notificacoes.Where(n => n.EstabelecimentoId == id).ToListAsync());
            _context.Notas.RemoveRange(await _context.Notas.Where(n => n.EstabelecimentoId == id).ToListAsync());
            _context.VisitasPerfil.RemoveRange(await _context.VisitasPerfil.Where(v => v.EstabelecimentoId == id).ToListAsync());
            _context.Estabelecimentos.Remove(estabelecimento);

            await _context.SaveChangesAsync();
        }

        private async Task ExcluirBeneficiarioAsync(int beneficiarioId)
        {
            _context.Notificacoes.RemoveRange(await _context.Notificacoes.Where(n => n.BeneficiarioId == beneficiarioId).ToListAsync());
            _context.AvaliacoesProduto.RemoveRange(await _context.AvaliacoesProduto.Where(p => p.BeneficiarioId == beneficiarioId).ToListAsync());
            _context.ReacoesAvaliacao.RemoveRange(await _context.ReacoesAvaliacao.Where(r => r.Papel == "Beneficiario" && r.UsuarioId == beneficiarioId).ToListAsync());
            _context.DenunciasComentario.RemoveRange(await _context.DenunciasComentario.Where(d => d.Papel == "Beneficiario" && d.UsuarioId == beneficiarioId).ToListAsync());
            _context.DenunciasEstabelecimento.RemoveRange(await _context.DenunciasEstabelecimento.Where(d => d.BeneficiarioId == beneficiarioId).ToListAsync());
            _context.ComentariosRemovidos.RemoveRange(await _context.ComentariosRemovidos.Where(c => c.BeneficiarioId == beneficiarioId).ToListAsync());

            var beneficiario = await _context.Beneficiarios.FirstOrDefaultAsync(b => b.Id == beneficiarioId);

            if (beneficiario != null)
            {
                _context.Beneficiarios.Remove(beneficiario);
            }

            await _context.SaveChangesAsync();
        }
    }
}