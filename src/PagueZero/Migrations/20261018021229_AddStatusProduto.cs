using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace PagueZero.Migrations
{
    /// <inheritdoc />
    public partial class AddStatusProduto : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<DateTime>(
                name: "DataResgatado",
                table: "CarrinhoItens",
                type: "datetime2",
                nullable: true);

            migrationBuilder.AddColumn<int>(
                name: "Status",
                table: "CarrinhoItens",
                type: "int",
                nullable: false,
                defaultValue: 0);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "DataResgatado",
                table: "CarrinhoItens");

            migrationBuilder.DropColumn(
                name: "Status",
                table: "CarrinhoItens");
        }
    }
}
