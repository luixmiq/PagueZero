using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace PagueZero.Migrations
{
    /// <inheritdoc />
    public partial class NotificacaoDestino : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<int>(
                name: "IdReferencia",
                table: "Notificacoes",
                type: "int",
                nullable: true);

            migrationBuilder.AddColumn<string>(
                name: "TipoDestino",
                table: "Notificacoes",
                type: "nvarchar(20)",
                maxLength: 20,
                nullable: true);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "IdReferencia",
                table: "Notificacoes");

            migrationBuilder.DropColumn(
                name: "TipoDestino",
                table: "Notificacoes");
        }
    }
}
