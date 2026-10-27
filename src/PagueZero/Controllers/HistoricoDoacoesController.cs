using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using PagueZero.Models;
using System.Security.Claims;

namespace PagueZero.Controllers
{
    public class HistoricoDoacoesController : Controller
    {
        private readonly AppDbContext _context;

        public HistoricoDoacoesController(AppDbContext context)
        {
            _context = context;
        }

        public async Task<IActionResult> Index()
        {
            return View(await _context.HistoricosDoacoes.ToListAsync());
        }

        public async Task<IActionResult> IndexFiltrado()
        {
            var userIdStr = User.FindFirstValue(ClaimTypes.NameIdentifier);

            if (string.IsNullOrEmpty(userIdStr) || !int.TryParse(userIdStr, out int userId))
            {
                return RedirectToAction("Login", "Account");
            }

            // Checa as roles do usuário
            bool ehBeneficiario = User.IsInRole("Beneficiario");
            bool ehEstabelecimento = User.IsInRole("Estabelecimento");

            // Se não for nenhum dos dois perfis válidos
            if (!ehBeneficiario && !ehEstabelecimento)
            {
                TempData["Erro"] = "Seu perfil não tem permissão para acessar o histórico de doações.";
                return RedirectToAction("Index", "Home");
            }

            IQueryable<HistoricoDoacao> query = _context.HistoricosDoacoes
                .Include(h => h.Beneficiario)
                .Include(h => h.Estabelecimento);

            // Aplica o filtro de acordo com o perfil confirmado
            if (ehBeneficiario)
            {
                query = query.Where(h => h.BeneficiarioId == userId);
            }
            else if (ehEstabelecimento)
            {
                query = query.Where(h => h.EstabelecimentoId == userId);
            }

            var lista = await query
                .OrderByDescending(h => h.DataDoacao)
                .AsNoTracking()
                .ToListAsync();

            ViewBag.EhBeneficiario = ehBeneficiario;
            ViewBag.EhEstabelecimento = ehEstabelecimento;

            return View(lista);
        }
    }
}
