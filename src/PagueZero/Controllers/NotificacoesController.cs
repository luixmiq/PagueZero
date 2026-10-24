using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using PagueZero.Models;
using PagueZero.Web.Models;
using System.Security.Claims;

namespace PagueZero.Controllers
{
    [Authorize(Roles = "Estabelecimento")]
    public class NotificacoesController : Controller
    {
        private readonly AppDbContext _context;

        public NotificacoesController(AppDbContext context)
        {
            _context = context;
        }

        private int EstabelecimentoId()
        {
            return int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier)!);
        }

        private async Task ExcluirVencidas(Estabelecimento estabelecimento)
        {
            var prazo = estabelecimento.PrazoNotificacoes ?? 0;
            var inicio = estabelecimento.PrazoNotificacoesAlteradoEm;

            if (prazo == 0 || inicio == null) return;

            var limite = DateTime.Now.AddDays(-prazo);

            if (inicio > limite) return;

            var vencidas = await _context.Notificacoes
                .Where(n => n.EstabelecimentoId == estabelecimento.Id && n.DataNotificacao < limite)
                .ToListAsync();

            _context.Notificacoes.RemoveRange(vencidas);
            await _context.SaveChangesAsync();
        }

        public async Task<IActionResult> Index()
        {
            var estabelecimentoId = EstabelecimentoId();

            var estabelecimento = await _context.Estabelecimentos
                .FirstOrDefaultAsync(e => e.Id == estabelecimentoId);

            if (estabelecimento == null) return NotFound();

            await ExcluirVencidas(estabelecimento);

            var notificacoes = await _context.Notificacoes
                .Where(n => n.EstabelecimentoId == estabelecimentoId)
                .OrderByDescending(n => n.DataNotificacao)
                .ToListAsync();

            ViewBag.Prazo = estabelecimento.PrazoNotificacoes ?? 0;
            return View(notificacoes);
        }

        [HttpPost]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> SalvarPrazo(int prazo)
        {
            if (prazo != 0 && prazo != 30 && prazo != 90)
                return RedirectToAction("Ajustes", "Estabelecimentos", null, "notificacoes");

            var estabelecimentoId = EstabelecimentoId();

            var estabelecimento = await _context.Estabelecimentos
                .FirstOrDefaultAsync(e => e.Id == estabelecimentoId);

            if (estabelecimento == null) return NotFound();

            if ((estabelecimento.PrazoNotificacoes ?? 0) != prazo)
            {
                estabelecimento.PrazoNotificacoes = prazo;
                estabelecimento.PrazoNotificacoesAlteradoEm = DateTime.Now;

                var titulo = prazo == 0
                    ? "A partir de agora, suas notificações não serão mais excluídas automaticamente"
                    : $"A partir de agora, suas notificações serão excluídas após {prazo} dias";

                _context.Notificacoes.Add(new Notificacao
                {
                    EstabelecimentoId = estabelecimentoId,
                    Titulo = titulo,
                    Categoria = "Ajustes",
                    DataNotificacao = DateTime.Now
                });

                await _context.SaveChangesAsync();
                TempData["Sucesso"] = "Preferência de notificações salva.";
            }

            return RedirectToAction("Ajustes", "Estabelecimentos", null, "notificacoes");
        }
    }
}