using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace PagueZero.Migrations
{
    /// <inheritdoc />
    public partial class Fase3DenunciasTermo : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<DateTime>(
                name: "TermoAceitoEm",
                table: "Estabelecimentos",
                type: "datetime2",
                nullable: true);

            migrationBuilder.AddColumn<string>(
                name: "TermoAceitoVersao",
                table: "Estabelecimentos",
                type: "nvarchar(10)",
                maxLength: 10,
                nullable: true);

            migrationBuilder.AddColumn<string>(
                name: "Motivos",
                table: "DenunciasEstabelecimento",
                type: "nvarchar(120)",
                maxLength: 120,
                nullable: false,
                defaultValue: "");

            migrationBuilder.CreateTable(
                name: "DenunciasAnuncio",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    AnuncioId = table.Column<int>(type: "int", nullable: false),
                    BeneficiarioId = table.Column<int>(type: "int", nullable: false),
                    Motivos = table.Column<string>(type: "nvarchar(80)", maxLength: 80, nullable: false),
                    Data = table.Column<DateTime>(type: "datetime2", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_DenunciasAnuncio", x => x.Id);
                });

            migrationBuilder.CreateIndex(
                name: "IX_DenunciasAnuncio_AnuncioId_Data",
                table: "DenunciasAnuncio",
                columns: new[] { "AnuncioId", "Data" });
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "DenunciasAnuncio");

            migrationBuilder.DropColumn(
                name: "TermoAceitoEm",
                table: "Estabelecimentos");

            migrationBuilder.DropColumn(
                name: "TermoAceitoVersao",
                table: "Estabelecimentos");

            migrationBuilder.DropColumn(
                name: "Motivos",
                table: "DenunciasEstabelecimento");
        }
    }
}
