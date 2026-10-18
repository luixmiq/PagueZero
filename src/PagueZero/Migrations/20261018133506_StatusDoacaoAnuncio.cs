using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace PagueZero.Migrations
{
    /// <inheritdoc />
    public partial class StatusDoacaoAnuncio : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<DateTime>(
                name: "DataDoacao",
                table: "Anuncios",
                type: "datetime2",
                nullable: true);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "DataDoacao",
                table: "Anuncios");
        }
    }
}
