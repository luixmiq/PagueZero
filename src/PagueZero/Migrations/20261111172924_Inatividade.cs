using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace PagueZero.Migrations
{
    /// <inheritdoc />
    public partial class Inatividade : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<bool>(
                name: "CodigoMestreDefinido",
                table: "Estabelecimentos",
                type: "bit",
                nullable: false,
                defaultValue: false);

            migrationBuilder.AddColumn<string>(
                name: "CodigoMestreHash",
                table: "Estabelecimentos",
                type: "nvarchar(100)",
                maxLength: 100,
                nullable: true);

            migrationBuilder.CreateTable(
                name: "Inatividades",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    Tipo = table.Column<string>(type: "nvarchar(20)", maxLength: 20, nullable: false),
                    PerfilId = table.Column<int>(type: "int", nullable: false),
                    UltimaAtividade = table.Column<DateTime>(type: "datetime2", nullable: false),
                    PrazoMeses = table.Column<int>(type: "int", nullable: false),
                    AvisoVisto = table.Column<bool>(type: "bit", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Inatividades", x => x.Id);
                });

            migrationBuilder.CreateIndex(
                name: "IX_Inatividades_Tipo_PerfilId",
                table: "Inatividades",
                columns: new[] { "Tipo", "PerfilId" },
                unique: true);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "Inatividades");

            migrationBuilder.DropColumn(
                name: "CodigoMestreDefinido",
                table: "Estabelecimentos");

            migrationBuilder.DropColumn(
                name: "CodigoMestreHash",
                table: "Estabelecimentos");
        }
    }
}
