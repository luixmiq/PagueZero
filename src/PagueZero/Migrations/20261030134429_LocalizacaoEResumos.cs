using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace PagueZero.Migrations
{
    /// <inheritdoc />
    public partial class LocalizacaoEResumos : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<double>(
                name: "Latitude",
                table: "Estabelecimentos",
                type: "float",
                nullable: true);

            migrationBuilder.AddColumn<double>(
                name: "Longitude",
                table: "Estabelecimentos",
                type: "float",
                nullable: true);

            migrationBuilder.AddColumn<bool>(
                name: "ResumosAutomaticos",
                table: "Estabelecimentos",
                type: "bit",
                nullable: false,
                defaultValue: true);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "Latitude",
                table: "Estabelecimentos");

            migrationBuilder.DropColumn(
                name: "Longitude",
                table: "Estabelecimentos");

            migrationBuilder.DropColumn(
                name: "ResumosAutomaticos",
                table: "Estabelecimentos");
        }
    }
}
