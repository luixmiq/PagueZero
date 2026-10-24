using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace PagueZero.Migrations
{
    /// <inheritdoc />
    public partial class AddPrazoNotificacoes : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<int>(
                name: "PrazoNotificacoes",
                table: "Estabelecimentos",
                type: "int",
                nullable: true);

            migrationBuilder.AddColumn<DateTime>(
                name: "PrazoNotificacoesAlteradoEm",
                table: "Estabelecimentos",
                type: "datetime2",
                nullable: true);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "PrazoNotificacoes",
                table: "Estabelecimentos");

            migrationBuilder.DropColumn(
                name: "PrazoNotificacoesAlteradoEm",
                table: "Estabelecimentos");
        }
    }
}
