using System.ComponentModel.DataAnnotations;

namespace PagueZero.Web.Models;

public class Anuncio
{
    [Key]
    public int Id { get; set; }

    [Required(ErrorMessage = "O nome do produto é obrigatório")]
    [Display(Name = "Nome do produto")]
    public string Nome { get; set; } = string.Empty;

    [Required(ErrorMessage = "Selecione uma categoria")]
    public CategoriaAnuncio? Categoria { get; set; }

    [Range(1, int.MaxValue, ErrorMessage = "A quantidade deve ser maior que zero")]
    public int Quantidade { get; set; }

    [Required(ErrorMessage = "A data de vencimento é obrigatória")]
    [DataType(DataType.DateTime)]
    [Display(Name = "Data de vencimento")]
    public DateTime DataVencimento { get; set; }

    [Range(1, int.MaxValue, ErrorMessage = "Informe a quantidade por beneficiário")]
    [Display(Name = "Quantidade por beneficiário")]
    public int QuantidadePorBeneficiario { get; set; }

    [Display(Name = "Regra de retirada")]
    public RegraRetiradaAnuncio RegraRetirada { get; set; } = RegraRetiradaAnuncio.Nenhuma;

    [Display(Name = "Observações")]
    public string? Observacoes { get; set; }

    public string? ImagemCaminho { get; set; }

    public StatusAnuncio Status { get; set; } = StatusAnuncio.Ativo;

    public DateTime DataCadastro { get; set; } = DateTime.Now;

    // De qual estabelecimento é este anúncio
    public int EstabelecimentoId { get; set; }
}

public enum CategoriaAnuncio { Alimentos, Bebidas, Higiene, Medicamentos, Racao, Outros }
public enum RegraRetiradaAnuncio { Nenhuma, CPF, CadUnico }
public enum StatusAnuncio { Ativo, Doado, Vencido, Cancelado }