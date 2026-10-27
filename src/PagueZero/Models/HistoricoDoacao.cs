using PagueZero.Web.Models;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace PagueZero.Models
{
    [Table("HistoricoDoacao")]
    public class HistoricoDoacao
    {
        [Key]
        public int Id { get; set; }


        [ForeignKey("BeneficiarioId")]
        public int BeneficiarioId { get; set; }
        public Beneficiario Beneficiario { get; set; }


        [ForeignKey("EstabelecimentoId")]
        public int EstabelecimentoId { get; set; }
        public Estabelecimento Estabelecimento { get; set; }


        public string DescricaoProduto { get; set; }


        public int QuantidadeProduto { get; set; }


        public DateTime DataDoacao { get; set; }
    }
}
