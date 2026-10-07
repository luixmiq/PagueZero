using Microsoft.EntityFrameworkCore;

namespace PagueZero.Web.Models
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options)
        { }

        public DbSet<Estabelecimento> Estabelecimentos { get; set; }

    }
}
