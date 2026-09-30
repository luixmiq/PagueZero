using PagueZero.Web.Models;
using Microsoft.EntityFrameworkCore;

namespace PagueZero.Web.Data;

public class DashboardDbContext : DbContext
{
    public DashboardDbContext(DbContextOptions<DashboardDbContext> opcoes) : base(opcoes)
    {
    }

    public DbSet<RegistroArmazenado> Registros => Set<RegistroArmazenado>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<RegistroArmazenado>().HasKey(registro => registro.Chave);
    }
}
