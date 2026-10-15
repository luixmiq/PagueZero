using PagueZero.Classes;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace PagueZero.Models
{
    [Table("Beneficiarios")]
    public class Beneficiario
    {
        [Key]
        public int Id { get; set; }

        [Required(ErrorMessage = "É obrigatório informar o seu nome completo")]
        [Display(Name = "Nome completo")]
        public string NomeCompleto { get; set; } = string.Empty;


        [Required(ErrorMessage = "É obrigatório informar o nome de usuário")]
        [Display(Name = "Nome de usuário")]
        public string NomeUsuario { get; set; } = string.Empty;


        [Required(ErrorMessage = "É obrigatório informar o e-mail de usuário")]
        [Display(Name = "E-mail")]
        public string EmailUsuario { get; set; } = string.Empty;


        [Required(ErrorMessage = "O CEP é obrigatório")]
        [RegularExpression(@"^\d{5}-\d{3}$", ErrorMessage = "O CEP deve estar no formato 00000-000")]
        public string? Cep { get; set; }


        [Required(ErrorMessage = "O número é obrigatório")]
        public int? Numero { get; set; }


        [Required(ErrorMessage = "O logradouro é obrigatório")]
        public string? Logradouro { get; set; }


        [Required(ErrorMessage = "O bairro é obrigatório")]
        public string? Bairro { get; set; }


        [Required(ErrorMessage = "A cidade é obrigatório")]
        public string? Cidade { get; set; }

        public Global.Estado? Estado { get; set; }


        [Required(ErrorMessage = "A senha é obrigatória")]
        [DataType(DataType.Password)]
        [Display(Name = "Senha")]
        public string SenhalUsuario { get; set; } = string.Empty;
    }
}
