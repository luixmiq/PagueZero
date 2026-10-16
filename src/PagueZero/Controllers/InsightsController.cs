using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using PagueZero.Models;
using PagueZero.Web.Models;
using System.Security.Claims;

namespace PagueZero.Controllers
{
    [AllowAnonymous]
    //[Authorize]
    public class InsightsController : Controller
    {
        private readonly AppDbContext _context;

        public InsightsController(AppDbContext context)
        {
            _context = context;
        }

        // GET: Insights
        public async Task<IActionResult> Index(string periodo = "7d")
        {
            var valor = User.FindFirstValue(ClaimTypes.NameIdentifier);
            if (!int.TryParse(valor, out var meuId)) return Challenge();

            if (periodo != "24h" && periodo != "1m" && periodo != "1a")
                periodo = "7d";

            var agora = DateTime.Now;


            var anuncios = await _context.Anuncios
                .Where(a => a.EstabelecimentoId == meuId)
                .ToListAsync();

            var rotulos = new List<string>();
            var valores = new List<int>();
            DateTime inicio;

            if (periodo == "24h")
            {
                var horaAtual = new DateTime(agora.Year, agora.Month, agora.Day, agora.Hour, 0, 0);
                inicio = horaAtual.AddHours(-23);
                for (int i = 23; i >= 0; i--)
                {
                    var h = horaAtual.AddHours(-i);
                    rotulos.Add(h.ToString("HH:00"));
                    valores.Add(anuncios.Count(a => a.DataCadastro >= h && a.DataCadastro < h.AddHours(1)));
                }
            }
            else if (periodo == "1a")
            {
                var mesAtual = new DateTime(agora.Year, agora.Month, 1);
                inicio = mesAtual.AddMonths(-11);
                for (int i = 11; i >= 0; i--)
                {
                    var m = mesAtual.AddMonths(-i);
                    rotulos.Add(m.ToString("MM/yyyy"));
                    valores.Add(anuncios.Count(a => a.DataCadastro >= m && a.DataCadastro < m.AddMonths(1)));
                }
            }
            else
            {
                int dias = periodo == "1m" ? 30 : 7;
                inicio = agora.Date.AddDays(-(dias - 1));
                for (int i = dias - 1; i >= 0; i--)
                {
                    var d = agora.Date.AddDays(-i);
                    rotulos.Add(d.ToString("dd/MM"));
                    valores.Add(anuncios.Count(a => a.DataCadastro >= d && a.DataCadastro < d.AddDays(1)));
                }
            }

            var noPeriodo = anuncios.Where(a => a.DataCadastro >= inicio).ToList();

            ViewBag.Periodo = periodo;
            ViewBag.Rotulos = rotulos;
            ViewBag.Valores = valores;
            ViewBag.TotalAnuncios = anuncios.Count;
            ViewBag.Ativos = anuncios.Count(a => a.Status == StatusAnuncio.Ativo && a.DataVencimento >= agora);
            ViewBag.CriadosNoPeriodo = noPeriodo.Count;
            ViewBag.DoadosNoPeriodo = noPeriodo.Count(a => a.Status == StatusAnuncio.Doado);

            return View();
        }
    }
}