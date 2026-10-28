using iText.Signatures;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using PagueZero.Models;
using PagueZero.Web.Models;
using System.Security.Claims;
using System.Text;

namespace PagueZero.Controllers
{
    [Authorize(Roles = "Estabelecimento")]
    public class InsightsController : Controller
    {
        private readonly AppDbContext _context;

        public InsightsController(AppDbContext context)
        {
            _context = context;
        }

        public async Task<IActionResult> Index(string periodo = "7d")
        {
            var valor = User.FindFirstValue(ClaimTypes.NameIdentifier);
            if (!int.TryParse(valor, out var meuId)) return Challenge();

            if (periodo != "24h" && periodo != "1m" && periodo != "1a")
                periodo = "7d";

            var agora = DateTime.Now;

            var anuncios = await _context.Anuncios
                .Where(a => a.EstabelecimentoId == meuId)
                .AsNoTracking()
                .ToListAsync();


            var doacoes = await _context.CarrinhoItens
                .Where(i => i.Status == StatusProduto.Resgatado
                         && i.DataResgatado != null
                         && i.Anuncio!.EstabelecimentoId == meuId)
                .Select(i => i.DataResgatado!.Value)
                .ToListAsync();

            int Conta(DateTime de, DateTime ate) => doacoes.Count(d => d >= de && d < ate);
            string Tendencia(int atual, int anterior) =>
                atual > anterior ? "up" : atual < anterior ? "down" : "igual";


            var cartoes = new List<(string Periodo, string Titulo, int Atual, string Tendencia)>();
            void AddCartao(string p, string titulo, DateTime inicioAtual, DateTime inicioAnterior)
            {
                int atual = Conta(inicioAtual, agora.AddMinutes(1));
                int anterior = Conta(inicioAnterior, inicioAtual);
                cartoes.Add((p, titulo, atual, Tendencia(atual, anterior)));
            }
            AddCartao("24h", "Doações nas últimas 24 horas", agora.AddHours(-24), agora.AddHours(-48));
            AddCartao("7d", "Doações nos últimos 7 dias", agora.AddDays(-7), agora.AddDays(-14));
            AddCartao("1m", "Doações no último mês", agora.AddMonths(-1), agora.AddMonths(-2));
            AddCartao("1a", "Doações no último ano", agora.AddYears(-1), agora.AddYears(-2));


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
                    valores.Add(Conta(h, h.AddHours(1)));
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
                    valores.Add(Conta(m, m.AddMonths(1)));
                }
            }
            else
            {
                int dias = periodo == "1m" ? 30 : 7;
                inicio = agora.Date.AddDays(-dias);
                for (int i = dias; i >= 0; i--)
                {
                    var d = agora.Date.AddDays(-i);
                    rotulos.Add(d.ToString("dd/MM"));
                    valores.Add(Conta(d, d.AddDays(1)));
                }
            }

            ViewBag.Periodo = periodo;
            ViewBag.Rotulos = rotulos;
            ViewBag.Valores = valores;
            ViewBag.Cartoes = cartoes;

            
            ViewBag.TotalAnuncios = anuncios.Count;
            ViewBag.Ativos = anuncios.Count(a => a.Status == StatusAnuncio.Ativo && a.DataVencimento >= agora);
            ViewBag.CriadosNoPeriodo = anuncios.Count(a => a.DataCadastro >= inicio);
            ViewBag.DoadosNoPeriodo = doacoes.Count(d => d >= inicio);

            return View();
        }

        [HttpPost]
        [HttpPost]
        public async Task<IActionResult> GerarRelatorio(string periodo = "7d")
        {
            var valor = User.FindFirstValue(ClaimTypes.NameIdentifier);
            if (!int.TryParse(valor, out var meuId)) return Challenge();

            if (periodo != "24h" && periodo != "1m" && periodo != "1a")
                periodo = "7d";

            var agora = DateTime.Now;

            // 1. Busca anúncios e notificações do estabelecimento
            var anuncios = await _context.Anuncios
                .Where(a => a.EstabelecimentoId == meuId)
                .AsNoTracking()
                .ToListAsync();

            var notificacoes = await _context.Notificacoes
                .Where(n => n.EstabelecimentoId == meuId && n.Categoria == "Doação")
                .AsNoTracking()
                .ToListAsync();

            DateTime inicio;

            if (periodo == "24h")
            {
                inicio = agora.AddHours(-24);
            }
            else if (periodo == "1a")
            {
                inicio = agora.AddYears(-1);
            }
            else
            {
                int dias = periodo == "1m" ? 30 : 7;
                inicio = agora.Date.AddDays(-dias);
            }

            // 2. Réplica idêntica dos cálculos da tela de Insights
            int totalAnuncios = anuncios.Count;
            int ativosAgora = anuncios.Count(a => a.Status == StatusAnuncio.Ativo && a.DataVencimento >= agora);

            // Cadastrados no período
            var criadosNoPeriodo = anuncios.Where(a => a.DataCadastro >= inicio).ToList();
            int totalCriados = criadosNoPeriodo.Count;

            // Notificações de doação disparadas no período
            var notificacoesNoPeriodo = notificacoes
                .Where(n => n.DataNotificacao >= inicio)
                .OrderByDescending(n => n.DataNotificacao)
                .ToList();

            int totalDoados = notificacoesNoPeriodo.Count;

            var estabelecimento = await _context.Estabelecimentos
                .AsNoTracking()
                .FirstOrDefaultAsync(e => e.Id == meuId);

            string nomeEmpresa = estabelecimento?.NomeEstabelecimento ?? "Estabelecimento";

            // 3. Montagem do HTML para Impressão / PDF
            StringBuilder sb = new StringBuilder();
            sb.AppendLine("<!DOCTYPE html>");
            sb.AppendLine("<html lang=\"pt-BR\">");
            sb.AppendLine("<head>");
            sb.AppendLine("    <meta charset=\"UTF-8\">");
            sb.AppendLine("    <title>Relatório de Insights e Doações - PagueZero</title>");
            sb.AppendLine("    <link href=\"https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css\" rel=\"stylesheet\">");
            sb.AppendLine("    <style>");
            sb.AppendLine("        body { font-family: Arial, sans-serif; padding: 30px; background-color: #fff; }");
            sb.AppendLine("        @media print { .no-print { display: none !important; } }");
            sb.AppendLine("    </style>");
            sb.AppendLine("</head>");
            sb.AppendLine("<body onload=\"window.print()\">");

            // Botões de Ação
            sb.AppendLine("    <div class=\"no-print mb-4 d-flex justify-content-between align-items-center\">");
            sb.AppendLine("        <button onclick=\"window.print()\" class=\"btn btn-sm btn-success\">Imprimir / Salvar PDF</button>");
            sb.AppendLine("    </div>");

            // Cabeçalho
            sb.AppendLine("    <div class=\"border-bottom pb-3 mb-4 d-flex justify-content-between align-items-center\">");
            sb.AppendLine("        <div>");
            sb.AppendLine("            <h2 class=\"fw-bold text-success mb-1\">PagueZero</h2>");
            sb.AppendLine("            <h4 class=\"mb-0\">Relatório de Insights e Doações</h4>");
            sb.AppendLine($"            <p class=\"text-muted small mb-0\">Estabelecimento: <strong>{nomeEmpresa}</strong></p>");
            sb.AppendLine("        </div>");
            sb.AppendLine("        <div class=\"text-end\">");
            sb.AppendLine($"            <p class=\"small text-muted mb-0\">Emissão: {agora:dd/MM/yyyy HH:mm}</p>");
            sb.AppendLine($"            <p class=\"small text-muted mb-0\">Período: <strong>{periodo.ToUpper()}</strong></p>");
            sb.AppendLine("        </div>");
            sb.AppendLine("    </div>");

            // Cards resumo (idênticos à tela)
            sb.AppendLine("    <div class=\"row g-3 mb-4\">");
            sb.AppendLine("        <div class=\"col-3\">");
            sb.AppendLine("            <div class=\"p-3 border rounded text-center bg-light\">");
            sb.AppendLine("                <span class=\"text-muted small d-block\">TOTAL ANÚNCIOS</span>");
            sb.AppendLine($"                <span class=\"fs-3 fw-bold\">{totalAnuncios}</span>");
            sb.AppendLine("            </div>");
            sb.AppendLine("        </div>");
            sb.AppendLine("        <div class=\"col-3\">");
            sb.AppendLine("            <div class=\"p-3 border rounded text-center bg-light\">");
            sb.AppendLine("                <span class=\"text-muted small d-block\">ATIVOS AGORA</span>");
            sb.AppendLine($"                <span class=\"fs-3 fw-bold text-success\">{ativosAgora}</span>");
            sb.AppendLine("            </div>");
            sb.AppendLine("        </div>");
            sb.AppendLine("        <div class=\"col-3\">");
            sb.AppendLine("            <div class=\"p-3 border rounded text-center bg-light\">");
            sb.AppendLine("                <span class=\"text-muted small d-block\">CRIADOS NO PERÍODO</span>");
            sb.AppendLine($"                <span class=\"fs-3 fw-bold\">{totalCriados}</span>");
            sb.AppendLine("            </div>");
            sb.AppendLine("        </div>");
            sb.AppendLine("        <div class=\"col-3\">");
            sb.AppendLine("            <div class=\"p-3 border rounded text-center bg-light\">");
            sb.AppendLine("                <span class=\"text-muted small d-block\">DOADOS NO PERÍODO</span>");
            sb.AppendLine($"                <span class=\"fs-3 fw-bold text-primary\">{totalDoados}</span>");
            sb.AppendLine("            </div>");
            sb.AppendLine("        </div>");
            sb.AppendLine("    </div>");

            // Tabela detalhada baseada no histórico de notificações de doação do período
            sb.AppendLine("    <h6 class=\"fw-bold mb-3\">Histórico de Confirmadas no Período</h6>");
            sb.AppendLine("    <table class=\"table table-bordered align-middle\">");
            sb.AppendLine("        <thead class=\"table-light\">");
            sb.AppendLine("            <tr>");
            sb.AppendLine("                <th style=\"width: 180px;\">Data e Hora</th>");
            sb.AppendLine("                <th>Título / Confirmação</th>");
            sb.AppendLine("            </tr>");
            sb.AppendLine("        </thead>");
            sb.AppendLine("        <tbody>");

            if (notificacoesNoPeriodo.Any())
            {
                foreach (var item in notificacoesNoPeriodo)
                {
                    sb.AppendLine("            <tr>");
                    sb.AppendLine($"                <td>{item.DataNotificacao:dd/MM/yyyy HH:mm}</td>");
                    sb.AppendLine($"                <td class=\"fw-bold\">{item.Titulo}</td>");
                    sb.AppendLine("            </tr>");
                }
            }
            else
            {
                sb.AppendLine("            <tr>");
                sb.AppendLine("                <td colspan=\"2\" class=\"text-center text-muted py-3\">Nenhuma notificação de doação encontrada para este período.</td>");
                sb.AppendLine("            </tr>");
            }

            sb.AppendLine("        </tbody>");
            sb.AppendLine("    </table>");

            sb.AppendLine("</body>");
            sb.AppendLine("</html>");

            return Content(sb.ToString(), "text/html", Encoding.UTF8);
        }
    }
}