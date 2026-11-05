using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace PagueZero.Models
{
    [Table("DenunciasComentario")]
    public class DenunciaComentario
    {
        [Key]
        public int Id { get; set; }

        public int AvaliacaoId { get; set; }

        public int UsuarioId { get; set; }

        [StringLength(20)]
        public string Papel { get; set; } = string.Empty;

        public DateTime Data { get; set; }
    }
}