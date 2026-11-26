using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace PagueZero.Migrations
{
    /// <inheritdoc />
    public partial class Avaliacoes : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.CreateTable(
                name: "Avaliacoes",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    EstabelecimentoId = table.Column<int>(type: "int", nullable: false),
                    BeneficiarioId = table.Column<int>(type: "int", nullable: false),
                    Nota = table.Column<int>(type: "int", nullable: false),
                    Comentario = table.Column<string>(type: "nvarchar(500)", maxLength: 500, nullable: true),
                    DataAvaliacao = table.Column<DateTime>(type: "datetime2", nullable: false),
                    Resposta = table.Column<string>(type: "nvarchar(500)", maxLength: 500, nullable: true),
                    DataResposta = table.Column<DateTime>(type: "datetime2", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Avaliacoes", x => x.Id);
                    table.ForeignKey(
                        name: "FK_Avaliacoes_Beneficiarios_BeneficiarioId",
                        column: x => x.BeneficiarioId,
                        principalTable: "Beneficiarios",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateTable(
                name: "AvaliacoesProduto",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    AnuncioId = table.Column<int>(type: "int", nullable: false),
                    BeneficiarioId = table.Column<int>(type: "int", nullable: false),
                    Nota = table.Column<int>(type: "int", nullable: false),
                    Data = table.Column<DateTime>(type: "datetime2", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_AvaliacoesProduto", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "VisitasPerfil",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    EstabelecimentoId = table.Column<int>(type: "int", nullable: false),
                    Visitante = table.Column<string>(type: "nvarchar(80)", maxLength: 80, nullable: false),
                    Data = table.Column<DateTime>(type: "datetime2", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_VisitasPerfil", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "ReacoesAvaliacao",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    AvaliacaoId = table.Column<int>(type: "int", nullable: false),
                    UsuarioId = table.Column<int>(type: "int", nullable: false),
                    Papel = table.Column<string>(type: "nvarchar(20)", maxLength: 20, nullable: false),
                    Positiva = table.Column<bool>(type: "bit", nullable: false),
                    Data = table.Column<DateTime>(type: "datetime2", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_ReacoesAvaliacao", x => x.Id);
                    table.ForeignKey(
                        name: "FK_ReacoesAvaliacao_Avaliacoes_AvaliacaoId",
                        column: x => x.AvaliacaoId,
                        principalTable: "Avaliacoes",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateIndex(
                name: "IX_Avaliacoes_BeneficiarioId",
                table: "Avaliacoes",
                column: "BeneficiarioId");

            migrationBuilder.CreateIndex(
                name: "IX_Avaliacoes_EstabelecimentoId",
                table: "Avaliacoes",
                column: "EstabelecimentoId");

            migrationBuilder.CreateIndex(
                name: "IX_AvaliacoesProduto_AnuncioId_BeneficiarioId",
                table: "AvaliacoesProduto",
                columns: new[] { "AnuncioId", "BeneficiarioId" },
                unique: true);

            migrationBuilder.CreateIndex(
                name: "IX_ReacoesAvaliacao_AvaliacaoId_Papel_UsuarioId",
                table: "ReacoesAvaliacao",
                columns: new[] { "AvaliacaoId", "Papel", "UsuarioId" },
                unique: true);

            migrationBuilder.CreateIndex(
                name: "IX_VisitasPerfil_EstabelecimentoId_Data",
                table: "VisitasPerfil",
                columns: new[] { "EstabelecimentoId", "Data" });
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "AvaliacoesProduto");

            migrationBuilder.DropTable(
                name: "ReacoesAvaliacao");

            migrationBuilder.DropTable(
                name: "VisitasPerfil");

            migrationBuilder.DropTable(
                name: "Avaliacoes");
        }
    }
}
