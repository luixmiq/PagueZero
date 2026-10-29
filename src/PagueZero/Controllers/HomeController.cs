using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using PagueZero.Classes;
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

        public async Task<IActionResult> Index(
            string? buscaNomeProduto,
            string? categoriaProduto,
            string? buscaEstabelecimento,
            Global.Perfil? categoriaEstabelecimento,
            string? localizacao,
            bool? vencimentoProximo,
            RegraRetiradaAnuncio? regraRetirada)
        {
            var hoje = DateTime.Today;

            if (!categoriaEstabelecimento.HasValue && !User.IsInRole("Estabelecimento"))
            {
                categoriaEstabelecimento = Global.Perfil.Mercado;
            }

            IQueryable<Anuncio> query = _context.Anuncios
                .Include(a => a.Estabelecimento)
                .Where(a => a.Status == StatusAnuncio.Ativo && a.Quantidade > 0 && a.DataVencimento >= hoje);

            if (!string.IsNullOrWhiteSpace(buscaNomeProduto))
            {
                query = query.Where(a => a.Nome.Contains(buscaNomeProduto));
            }

            if (!string.IsNullOrWhiteSpace(categoriaProduto))
            {
                query = query.Where(a => a.Categoria == categoriaProduto);
            }

            if (!string.IsNullOrWhiteSpace(buscaEstabelecimento))
            {
                query = query.Where(a => a.Estabelecimento != null &&
                    a.Estabelecimento.NomeEstabelecimento.Contains(buscaEstabelecimento));
            }

            if (categoriaEstabelecimento.HasValue)
            {
                query = query.Where(a => a.Estabelecimento != null &&
                    a.Estabelecimento.Perfil == categoriaEstabelecimento.Value);
            }

            if (!string.IsNullOrWhiteSpace(localizacao))
            {
                query = query.Where(a => a.Estabelecimento != null &&
                    (a.Estabelecimento.Cidade.Contains(localizacao) ||
                     a.Estabelecimento.Bairro.Contains(localizacao) ||
                     a.Estabelecimento.Logradouro.Contains(localizacao)));
            }

            if (vencimentoProximo.HasValue && vencimentoProximo.Value)
            {
                var limiteVencimento = hoje.AddDays(3);
                query = query.Where(a => a.DataVencimento <= limiteVencimento);
            }

            if (regraRetirada.HasValue)
            {
                query = query.Where(a => a.RegraRetirada == regraRetirada.Value);
            }

            var anuncios = await query
                .OrderBy(a => a.DataVencimento)
                .ThenBy(a => a.Id)
                .AsNoTracking()
                .ToListAsync();

            var estabelecimentos = new List<Estabelecimento>();

            if (!string.IsNullOrWhiteSpace(buscaNomeProduto))
            {
                var queryEstabelecimentos = _context.Estabelecimentos
                    .Where(e => e.NomeEstabelecimento != null && e.NomeEstabelecimento.Contains(buscaNomeProduto));

                if (categoriaEstabelecimento.HasValue)
                {
                    queryEstabelecimentos = queryEstabelecimentos.Where(e => e.Perfil == categoriaEstabelecimento.Value);
                }

                estabelecimentos = await queryEstabelecimentos.AsNoTracking().ToListAsync();
            }

            ViewBag.CategoriasProdutos = await _context.Anuncios
                .Where(a => !string.IsNullOrEmpty(a.Categoria))
                .Select(a => a.Categoria)
                .Distinct()
                .ToListAsync();

            ViewBag.Estabelecimentos = estabelecimentos;
            ViewBag.BuscaNomeProduto = buscaNomeProduto;
            ViewBag.CategoriaProduto = categoriaProduto;
            ViewBag.BuscaEstabelecimento = buscaEstabelecimento;
            ViewBag.CategoriaEstabelecimento = categoriaEstabelecimento;
            ViewBag.Localizacao = localizacao;
            ViewBag.VencimentoProximo = vencimentoProximo ?? false;
            ViewBag.RegraRetirada = regraRetirada;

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