using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace PagueZero.Migrations
{
    /// <inheritdoc />
    public partial class CorrigirAlteracoesPendentes : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.CreateIndex(
                name: "IX_HistoricoDoacao_BeneficiarioId",
                table: "HistoricoDoacao",
                column: "BeneficiarioId");

            migrationBuilder.CreateIndex(
                name: "IX_HistoricoDoacao_EstabelecimentoId",
                table: "HistoricoDoacao",
                column: "EstabelecimentoId");

            migrationBuilder.AddForeignKey(
                name: "FK_HistoricoDoacao_Beneficiarios_BeneficiarioId",
                table: "HistoricoDoacao",
                column: "BeneficiarioId",
                principalTable: "Beneficiarios",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);

            migrationBuilder.AddForeignKey(
                name: "FK_HistoricoDoacao_Estabelecimentos_EstabelecimentoId",
                table: "HistoricoDoacao",
                column: "EstabelecimentoId",
                principalTable: "Estabelecimentos",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_HistoricoDoacao_Beneficiarios_BeneficiarioId",
                table: "HistoricoDoacao");

            migrationBuilder.DropForeignKey(
                name: "FK_HistoricoDoacao_Estabelecimentos_EstabelecimentoId",
                table: "HistoricoDoacao");

            migrationBuilder.DropIndex(
                name: "IX_HistoricoDoacao_BeneficiarioId",
                table: "HistoricoDoacao");

            migrationBuilder.DropIndex(
                name: "IX_HistoricoDoacao_EstabelecimentoId",
                table: "HistoricoDoacao");
        }
    }
}
