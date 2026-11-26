using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace PagueZero.Migrations
{
    /// <inheritdoc />
    public partial class KaiqueSilveiraadicionadosatributosbeneficiarios : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<string>(
                name: "Bairro",
                table: "Beneficiarios",
                type: "nvarchar(max)",
                nullable: false,
                defaultValue: "");

            migrationBuilder.AddColumn<string>(
                name: "Cep",
                table: "Beneficiarios",
                type: "nvarchar(max)",
                nullable: false,
                defaultValue: "");

            migrationBuilder.AddColumn<string>(
                name: "Cidade",
                table: "Beneficiarios",
                type: "nvarchar(max)",
                nullable: false,
                defaultValue: "");

            migrationBuilder.AddColumn<int>(
                name: "Estado",
                table: "Beneficiarios",
                type: "int",
                nullable: true);

            migrationBuilder.AddColumn<string>(
                name: "Logradouro",
                table: "Beneficiarios",
                type: "nvarchar(max)",
                nullable: false,
                defaultValue: "");

            migrationBuilder.AddColumn<int>(
                name: "Numero",
                table: "Beneficiarios",
                type: "int",
                nullable: false,
                defaultValue: 0);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "Bairro",
                table: "Beneficiarios");

            migrationBuilder.DropColumn(
                name: "Cep",
                table: "Beneficiarios");

            migrationBuilder.DropColumn(
                name: "Cidade",
                table: "Beneficiarios");

            migrationBuilder.DropColumn(
                name: "Estado",
                table: "Beneficiarios");

            migrationBuilder.DropColumn(
                name: "Logradouro",
                table: "Beneficiarios");

            migrationBuilder.DropColumn(
                name: "Numero",
                table: "Beneficiarios");
        }
    }
}
