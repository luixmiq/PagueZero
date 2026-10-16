using Microsoft.EntityFrameworkCore;
using PagueZero.Web.Models;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace PagueZero.Models
{
    [Table("CarrinhoItens")]
    [Index(nameof(CarrinhoId), nameof(AnuncioId), IsUnique = true)]
    public class CarrinhoItem
    {
        [Key]
        public int Id { get; set; }

        public int CarrinhoId { get; set; }
        public Carrinho? Carrinho { get; set; }

        public int AnuncioId { get; set; }
        public Anuncio? Anuncio { get; set; }
    }
}