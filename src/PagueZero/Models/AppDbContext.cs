using Microsoft.EntityFrameworkCore;
using PagueZero.Web.Models;

namespace PagueZero.Models
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options)
        {
        }

        public DbSet<Estabelecimento> Estabelecimentos { get; set; }
        public DbSet<Beneficiario> Beneficiarios { get; set; }
        public DbSet<Anuncio> Anuncios { get; set; }
        public DbSet<Carrinho> Carrinhos { get; set; }
        public DbSet<CarrinhoItem> CarrinhoItens { get; set; }
        public DbSet<Notificacao> Notificacoes { get; set; }
        public DbSet<HistoricoDoacao> HistoricosDoacoes { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            modelBuilder.Entity<CarrinhoItem>()
                .HasIndex(i => new { i.CarrinhoId, i.AnuncioId });
        }
    }
}