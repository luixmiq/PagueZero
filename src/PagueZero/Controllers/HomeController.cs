using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using PagueZero.Models;
using PagueZero.Web.Models;
using System.Diagnostics;

namespace PagueZero.Controllers
{
    public class HomeController : Controller
    {
        private readonly AppDbContext _context;

        public HomeController(AppDbContext context) 
        {
            _context = context;
        }

        public async Task<IActionResult> Index()
        {
            var hoje = DateTime.Today;

            var anuncios = await _context.Anuncios
                .Include(a => a.Estabelecimento)
                .Where(a => a.Status == StatusAnuncio.Ativo && a.Quantidade > 0 && a.DataVencimento >= hoje)
                .OrderBy(a => a.DataVencimento)
                .ThenBy(a => a.Id)
                .ToListAsync();

            var homeViewModel = new HomeViewModel
            {
                Destaques = anuncios.Take(10).ToList(),
                Anuncios = anuncios.Skip(10).ToList()
            };

            return View(homeViewModel);
        }

        public IActionResult Privacy()
        {
            return View();
        }

        [ResponseCache(Duration = 0, Location = ResponseCacheLocation.None, NoStore = true)]
        public IActionResult Error()
        {
            return View(new ErrorViewModel { RequestId = Activity.Current?.Id ?? HttpContext.TraceIdentifier });
        }
    }
}