using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace PagueZero.Migrations
{
    /// <inheritdoc />
    public partial class Moderacao : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_Carrinhos_Beneficiarios_BeneficiarioId",
                table: "Carrinhos");

            migrationBuilder.DropIndex(
                name: "IX_DenunciasComentario_AvaliacaoId_Papel_UsuarioId",
                table: "DenunciasComentario");

            migrationBuilder.DropIndex(
                name: "IX_Carrinhos_BeneficiarioId",
                table: "Carrinhos");

            migrationBuilder.AddColumn<bool>(
                name: "Banido",
                table: "Estabelecimentos",
                type: "bit",
                nullable: false,
                defaultValue: false);

            migrationBuilder.AddColumn<int>(
                name: "Suspensoes",
                table: "Estabelecimentos",
                type: "int",
                nullable: false,
                defaultValue: 0);

            migrationBuilder.AddColumn<string>(
                name: "Alvo",
                table: "DenunciasComentario",
                type: "nvarchar(20)",
                maxLength: 20,
                nullable: false,
                defaultValue: "Comentario");

            migrationBuilder.AddColumn<string>(
                name: "Motivos",
                table: "DenunciasComentario",
                type: "nvarchar(120)",
                maxLength: 120,
                nullable: false,
                defaultValue: "");

            migrationBuilder.AddColumn<string>(
                name: "Alvo",
                table: "ComentariosRemovidos",
                type: "nvarchar(20)",
                maxLength: 20,
                nullable: false,
                defaultValue: "Comentario");

            migrationBuilder.AlterColumn<int>(
                name: "BeneficiarioId",
                table: "Carrinhos",
                type: "int",
                nullable: true,
                oldClrType: typeof(int),
                oldType: "int");

            migrationBuilder.AddColumn<bool>(
                name: "Banido",
                table: "Beneficiarios",
                type: "bit",
                nullable: false,
                defaultValue: false);

            migrationBuilder.AddColumn<DateTime>(
                name: "SuspensoAte",
                table: "Beneficiarios",
                type: "datetime2",
                nullable: true);

            migrationBuilder.AddColumn<int>(
                name: "Suspensoes",
                table: "Beneficiarios",
                type: "int",
                nullable: false,
                defaultValue: 0);

            migrationBuilder.AddColumn<DateTime>(
                name: "ExclusaoComentarioEm",
                table: "Avaliacoes",
                type: "datetime2",
                nullable: true);

            migrationBuilder.AddColumn<DateTime>(
                name: "ExclusaoRespostaEm",
                table: "Avaliacoes",
                type: "datetime2",
                nullable: true);

            migrationBuilder.CreateIndex(
                name: "IX_DenunciasComentario_AvaliacaoId_Papel_UsuarioId_Alvo",
                table: "DenunciasComentario",
                columns: new[] { "AvaliacaoId", "Papel", "UsuarioId", "Alvo" },
                unique: true);

            migrationBuilder.CreateIndex(
                name: "IX_Carrinhos_BeneficiarioId",
                table: "Carrinhos",
                column: "BeneficiarioId",
                unique: true,
                filter: "[BeneficiarioId] IS NOT NULL");

            migrationBuilder.AddForeignKey(
                name: "FK_Carrinhos_Beneficiarios_BeneficiarioId",
                table: "Carrinhos",
                column: "BeneficiarioId",
                principalTable: "Beneficiarios",
                principalColumn: "Id");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_Carrinhos_Beneficiarios_BeneficiarioId",
                table: "Carrinhos");

            migrationBuilder.DropIndex(
                name: "IX_DenunciasComentario_AvaliacaoId_Papel_UsuarioId_Alvo",
                table: "DenunciasComentario");

            migrationBuilder.DropIndex(
                name: "IX_Carrinhos_BeneficiarioId",
                table: "Carrinhos");

            migrationBuilder.DropColumn(
                name: "Banido",
                table: "Estabelecimentos");

            migrationBuilder.DropColumn(
                name: "Suspensoes",
                table: "Estabelecimentos");

            migrationBuilder.DropColumn(
                name: "Alvo",
                table: "DenunciasComentario");

            migrationBuilder.DropColumn(
                name: "Motivos",
                table: "DenunciasComentario");

            migrationBuilder.DropColumn(
                name: "Alvo",
                table: "ComentariosRemovidos");

            migrationBuilder.DropColumn(
                name: "Banido",
                table: "Beneficiarios");

            migrationBuilder.DropColumn(
                name: "SuspensoAte",
                table: "Beneficiarios");

            migrationBuilder.DropColumn(
                name: "Suspensoes",
                table: "Beneficiarios");

            migrationBuilder.DropColumn(
                name: "ExclusaoComentarioEm",
                table: "Avaliacoes");

            migrationBuilder.DropColumn(
                name: "ExclusaoRespostaEm",
                table: "Avaliacoes");

            migrationBuilder.AlterColumn<int>(
                name: "BeneficiarioId",
                table: "Carrinhos",
                type: "int",
                nullable: false,
                defaultValue: 0,
                oldClrType: typeof(int),
                oldType: "int",
                oldNullable: true);

            migrationBuilder.CreateIndex(
                name: "IX_DenunciasComentario_AvaliacaoId_Papel_UsuarioId",
                table: "DenunciasComentario",
                columns: new[] { "AvaliacaoId", "Papel", "UsuarioId" },
                unique: true);

            migrationBuilder.CreateIndex(
                name: "IX_Carrinhos_BeneficiarioId",
                table: "Carrinhos",
                column: "BeneficiarioId",
                unique: true);

            migrationBuilder.AddForeignKey(
                name: "FK_Carrinhos_Beneficiarios_BeneficiarioId",
                table: "Carrinhos",
                column: "BeneficiarioId",
                principalTable: "Beneficiarios",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);
        }
    }
}
