using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace PagueZero.Migrations
{
    /// <inheritdoc />
    public partial class DenunciasHistoricosPerfil : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<int>(
                name: "PrazoHistoricos",
                table: "Estabelecimentos",
                type: "int",
                nullable: true);

            migrationBuilder.AddColumn<DateTime>(
                name: "PrazoHistoricosAlteradoEm",
                table: "Estabelecimentos",
                type: "datetime2",
                nullable: true);

            migrationBuilder.AddColumn<DateTime>(
                name: "SuspensoAte",
                table: "Estabelecimentos",
                type: "datetime2",
                nullable: true);

            migrationBuilder.AddColumn<string>(
                name: "ImagemCaminho",
                table: "Beneficiarios",
                type: "nvarchar(max)",
                nullable: true);

            migrationBuilder.CreateTable(
                name: "ComentariosRemovidos",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    BeneficiarioId = table.Column<int>(type: "int", nullable: false),
                    EstabelecimentoId = table.Column<int>(type: "int", nullable: false),
                    Data = table.Column<DateTime>(type: "datetime2", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_ComentariosRemovidos", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "DenunciasComentario",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    AvaliacaoId = table.Column<int>(type: "int", nullable: false),
                    UsuarioId = table.Column<int>(type: "int", nullable: false),
                    Papel = table.Column<string>(type: "nvarchar(20)", maxLength: 20, nullable: false),
                    Data = table.Column<DateTime>(type: "datetime2", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_DenunciasComentario", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "DenunciasEstabelecimento",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    EstabelecimentoId = table.Column<int>(type: "int", nullable: false),
                    BeneficiarioId = table.Column<int>(type: "int", nullable: false),
                    Data = table.Column<DateTime>(type: "datetime2", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_DenunciasEstabelecimento", x => x.Id);
                });

            migrationBuilder.CreateIndex(
                name: "IX_ComentariosRemovidos_BeneficiarioId_Data",
                table: "ComentariosRemovidos",
                columns: new[] { "BeneficiarioId", "Data" });

            migrationBuilder.CreateIndex(
                name: "IX_DenunciasComentario_AvaliacaoId_Papel_UsuarioId",
                table: "DenunciasComentario",
                columns: new[] { "AvaliacaoId", "Papel", "UsuarioId" },
                unique: true);

            migrationBuilder.CreateIndex(
                name: "IX_DenunciasEstabelecimento_EstabelecimentoId_Data",
                table: "DenunciasEstabelecimento",
                columns: new[] { "EstabelecimentoId", "Data" });
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "ComentariosRemovidos");

            migrationBuilder.DropTable(
                name: "DenunciasComentario");

            migrationBuilder.DropTable(
                name: "DenunciasEstabelecimento");

            migrationBuilder.DropColumn(
                name: "PrazoHistoricos",
                table: "Estabelecimentos");

            migrationBuilder.DropColumn(
                name: "PrazoHistoricosAlteradoEm",
                table: "Estabelecimentos");

            migrationBuilder.DropColumn(
                name: "SuspensoAte",
                table: "Estabelecimentos");

            migrationBuilder.DropColumn(
                name: "ImagemCaminho",
                table: "Beneficiarios");
        }
    }
}
