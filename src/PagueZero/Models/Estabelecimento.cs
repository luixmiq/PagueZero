using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace PagueZero.Web.Models
{

    [Table("Estabelecimentos")]
    public class Estabelecimento
    {
        [Key]
        public int? Id { get; set; }

        public Perfil? Perfil { get; set; }

        [Required(ErrorMessage = "O nome é obrigatório")]
        [Display(Name = "Nome do Estabelecimento")]
        public string? NomeEstabelecimento { get; set; }

        [Required(ErrorMessage = "O CNPJ é obrigatório")]
        public string? CNPJ { get; set; }


        [Required(ErrorMessage = "O email é obrigatório")]
        public string? Email { get; set; }

        [Required(ErrorMessage = "O CEP é obrigatório")]
        public string? Cep { get; set; }
        [Required(ErrorMessage = "O número é obrigatório")]
        public int? Numero { get; set; }

        [Required(ErrorMessage = "O logradouro é obrigatório")]
        public string? Logradouro { get; set; }

        [Required(ErrorMessage = "O bairro é obrigatório")]
        public string? Bairro { get; set; }

        [Required(ErrorMessage = "A cidade é obrigatório")]
        public string? Cidade { get; set; }

        public Estado? Estado { get; set; }

        [Required(ErrorMessage = "A senha é obrigatória")]
        [DataType(DataType.Password)]
        public string? Senha { get; set; }

        [Required(ErrorMessage = "A confirmação da senha é obrigatória.")]
        [DataType(DataType.Password)]
        [Compare("Senha", ErrorMessage = "As senhas não coincidem.")]
        public string? SenhaConfirmacao { get; set; }


    }

    public enum Estado
    {
        AC,
        AL,
        AP,
        AM,
        BA,
        CE,
        DF,
        ES,
        GO,
        MA,
        MT,
        MS,
        MG,
        PA,
        PB,
        PR,
        PE,
        PI,
        RJ,
        RN,
        RS,
        RO,
        RR,
        SC,
        SP,
        SE,
        TO
    }


    public enum Perfil
    {
        Mercado,
        Drogaria
    }
};
