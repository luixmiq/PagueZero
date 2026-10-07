using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace PagueZero.Web.Migrations
{
    /// <inheritdoc />
    public partial class K01AddTableEstabelecimentos : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropPrimaryKey(
                name: "PK_RegistroArmazenado",
                table: "RegistroArmazenado");

            migrationBuilder.RenameTable(
                name: "RegistroArmazenado",
                newName: "Registros");

            migrationBuilder.AddPrimaryKey(
                name: "PK_Registros",
                table: "Registros",
                column: "Chave");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropPrimaryKey(
                name: "PK_Registros",
                table: "Registros");

            migrationBuilder.RenameTable(
                name: "Registros",
                newName: "RegistroArmazenado");

            migrationBuilder.AddPrimaryKey(
                name: "PK_RegistroArmazenado",
                table: "RegistroArmazenado",
                column: "Chave");
        }
    }
}
