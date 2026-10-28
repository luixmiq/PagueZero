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

            // Query base com filtros iniciais obrigatórios
            IQueryable<Anuncio> query = _context.Anuncios
                .Include(a => a.Estabelecimento)
                .Where(a => a.Status == StatusAnuncio.Ativo && a.Quantidade > 0 && a.DataVencimento >= hoje);

            // 1. Filtro por Nome do Produto
            if (!string.IsNullOrWhiteSpace(buscaNomeProduto))
            {
                query = query.Where(a => a.Nome.Contains(buscaNomeProduto));
            }

            // 2. Filtro por Categoria do Produto
            if (!string.IsNullOrWhiteSpace(categoriaProduto))
            {
                query = query.Where(a => a.Categoria == categoriaProduto);
            }

            // 3. Filtro por Nome do Estabelecimento
            if (!string.IsNullOrWhiteSpace(buscaEstabelecimento))
            {
                query = query.Where(a => a.Estabelecimento != null &&
                    (a.Estabelecimento.NomeEstabelecimento.Contains(buscaEstabelecimento)));
            }

            // 4. Filtro por Categoria do Estabelecimento
            if (categoriaEstabelecimento.HasValue)
            {
                query = query.Where(a => a.Estabelecimento != null &&
                    a.Estabelecimento.Perfil == categoriaEstabelecimento.Value);
            }

            // 5. Filtro por Localização (Cidade / Bairro / Endereço)
            if (!string.IsNullOrWhiteSpace(localizacao))
            {
                query = query.Where(a => a.Estabelecimento != null &&
                    (a.Estabelecimento.Cidade.Contains(localizacao) ||
                     a.Estabelecimento.Bairro.Contains(localizacao) ||
                     a.Estabelecimento.Logradouro.Contains(localizacao)));
            }

            // 6. Filtro por Vencimento Próximo (produtos vencendo nos próximos 3 dias)
            if (vencimentoProximo.HasValue && vencimentoProximo.Value)
            {
                var limiteVencimento = hoje.AddDays(3);
                query = query.Where(a => a.DataVencimento <= limiteVencimento);
            }

            // 7. Filtro por Requisito de Retirada (CPF, CadUnico, Nenhuma)
            if (regraRetirada.HasValue)
            {
                query = query.Where(a => a.RegraRetirada == regraRetirada.Value);
            }

            // Ordenação mantida conforme o seu padrão original
            var anuncios = await query
                .OrderBy(a => a.DataVencimento)
                .ThenBy(a => a.Id)
                .AsNoTracking()
                .ToListAsync();

            // Preenche as listas distintas para alimentar os selects da View
            ViewBag.CategoriasProdutos = await _context.Anuncios
                .Where(a => !string.IsNullOrEmpty(a.Categoria))
                .Select(a => a.Categoria)
                .Distinct()
                .ToListAsync();

            ViewBag.CategoriasEstabelecimentos = await _context.Estabelecimentos
                .Where(e => e.Perfil.HasValue)
                .Select(e => e.Perfil.Value)
                .Distinct()
                .ToListAsync();

            // Preserva os filtros selecionados na página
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