using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace PagueZero.Migrations
{
    /// <inheritdoc />
    public partial class AjustaIndiceCarrinhoItem : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropIndex(
                name: "IX_CarrinhoItens_CarrinhoId_AnuncioId",
                table: "CarrinhoItens");

            migrationBuilder.CreateIndex(
                name: "IX_CarrinhoItens_CarrinhoId_AnuncioId",
                table: "CarrinhoItens",
                columns: new[] { "CarrinhoId", "AnuncioId" },
                unique: true,
                filter: "[Status] = 0");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropIndex(
                name: "IX_CarrinhoItens_CarrinhoId_AnuncioId",
                table: "CarrinhoItens");

            migrationBuilder.CreateIndex(
                name: "IX_CarrinhoItens_CarrinhoId_AnuncioId",
                table: "CarrinhoItens",
                columns: new[] { "CarrinhoId", "AnuncioId" },
                unique: true);
        }
    }
}
