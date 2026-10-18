using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using PagueZero.Models;
using PagueZero.Web.Models;
using System.Security.Claims;

namespace PagueZero.Controllers
{
    [Authorize(Roles = "Beneficiario")]
    public class CarrinhoController : Controller
    {
        private readonly AppDbContext _context;

        public CarrinhoController(AppDbContext context)
        {
            _context = context;
        }

        public async Task<IActionResult> Painel()
        {
            return PartialView("_Carrinho", await ObterCarrinhoAsync());
        }

        [HttpPost]
        public async Task<IActionResult> Adicionar(int anuncioId)
        {
            var carrinho = await ObterCarrinhoAsync();
            var hoje = DateTime.Today;

            var anuncio = await _context.Anuncios.FirstOrDefaultAsync(a =>
                a.Id == anuncioId &&
                a.Status == StatusAnuncio.Ativo &&
                a.Quantidade > 0 &&
                a.DataVencimento >= hoje);

            if (anuncio != null)
            {
                var jaNoCarrinho = carrinho.Itens.Count(i => i.AnuncioId == anuncioId && i.Status == StatusProduto.Selecionado);

                // piso 1: evita limite 0 quando o banco tem QuantidadePorBeneficiario = 0
                var limite = Math.Max(1, Math.Min(anuncio.QuantidadePorBeneficiario, anuncio.Quantidade));

                if (jaNoCarrinho < limite)
                {
                    _context.CarrinhoItens.Add(new CarrinhoItem { CarrinhoId = carrinho.Id, AnuncioId = anuncioId });
                    await _context.SaveChangesAsync();
                }
            }

            return await Painel();
        }

        [HttpPost]
        public async Task<IActionResult> Remover(int anuncioId)
        {
            var carrinho = await ObterCarrinhoAsync();
            var item = carrinho.Itens.FirstOrDefault(i => i.AnuncioId == anuncioId && i.Status == StatusProduto.Selecionado);

            if (item != null)
            {
                _context.CarrinhoItens.Remove(item);
                await _context.SaveChangesAsync();
            }

            return await Painel();
        }

        [HttpPost]
        public async Task<IActionResult> Trocar()
        {
            var carrinho = await ObterCarrinhoAsync();
            carrinho.Codigo = await GerarCodigoAsync();
            await _context.SaveChangesAsync();

            return await Painel();
        }

        private async Task<Carrinho> ObterCarrinhoAsync()
        {
            var beneficiarioId = int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier)!);

            var carrinho = await _context.Carrinhos
                .Include(c => c.Itens)
                .ThenInclude(i => i.Anuncio)
                .ThenInclude(a => a!.Estabelecimento)
                .FirstOrDefaultAsync(c => c.BeneficiarioId == beneficiarioId);

            if (carrinho == null)
            {
                carrinho = new Carrinho
                {
                    BeneficiarioId = beneficiarioId,
                    Codigo = await GerarCodigoAsync()
                };

                _context.Carrinhos.Add(carrinho);
                await _context.SaveChangesAsync();
            }

            return carrinho;
        }

        private async Task<string> GerarCodigoAsync()
        {
            const string letras = "ABCDEFGHJKLMNPQRSTUVWXYZ";
            string codigo;

            do
            {
                var prefixo = new string(Enumerable.Range(0, 4)
                    .Select(_ => letras[Random.Shared.Next(letras.Length)])
                    .ToArray());

                codigo = prefixo + Random.Shared.Next(1000, 10000);
            }
            while (await _context.Carrinhos.AnyAsync(c => c.Codigo == codigo));

            return codigo;
        }
    }
}