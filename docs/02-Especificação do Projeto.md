# Especificações do Projeto

## Personas

Identifique, em torno de, 5 personas. Para cada persona, lembre-se de descrever suas angústicas, frustrações e expectativas de vida relacionadas ao problema. Além disso, defina uma "aparência" para a persona. Para isso, você poderá utilizar sites como [https://this-person-does-not-exist.com/pt#google_vignette](https://this-person-does-not-exist.com/pt) ou https://thispersondoesnotexist.com/ 

### Persona 01: Estabelecimento Fornecedor

<img src="https://github.com/ICEI-PUC-Minas-PMV-ADS/pmv-ads-2026-2-e2-proj-int-t1-pmv-ads-2026-e2-pagzero-t1/blob/main/docs/img/Persona1.png" alt="Persona1">

### Persona 02: Cidadã Beneficiária

<img src="https://github.com/ICEI-PUC-Minas-PMV-ADS/pmv-ads-2026-2-e2-proj-int-t1-pmv-ads-2026-e2-pagzero-t1/blob/main/docs/img/Persona2.png" alt="Persona2">

### Persona 03: Entidade Parceira

<img src="https://github.com/ICEI-PUC-Minas-PMV-ADS/pmv-ads-2026-2-e2-proj-int-t1-pmv-ads-2026-e2-pagzero-t1/blob/main/docs/img/Persona3.png" alt="Persona3">


## Perfis de Usuários

### Perfil 01: Estabelecimento (Supermercado / Farmácia / Pet-shop)

**Descrição:** Empresas do setor comercial que desejam doar estoques próximos ao vencimento.

**Necessidades:**
1. Cadastrar produtos, validades, quantidades e regras de retirada.
2. Acompanhar o histórico e o impacto das doações realizadas.
3. Gerenciar o status dos anúncios ativos na plataforma.
4. Ler o voucher para decremento do estoque.
5. Determinar se o produto pode ser retirado por ONG e delimitar quantidade.

### Perfil 02: Cidadão Beneficiário

**Descrição:** Pessoas físicas que buscam produtos essenciais de forma gratuita.

**Necessidades:**
1. Visualizar um folheto digital com os itens disponíveis por região.
2. Consultar os requisitos e orientações para a retirada segura.
3. Filtrar itens por categoria (alimentação ou farmácia).
4. Ver os vouchers ativos e o prazo limite para retirada.
5. Fazer filtro de localização.

### Perfil 03: Entidade Parceira (Estabelecimentos / ONG Animal)

**Descrição:** Instituições que recebem uma porcentagem controlada de insumos para preparo de refeições ou uso veterinário.

**Necessidades:**
1. Preencher a ficha de cadastro e comprovar finalidade solidária.
2. Solicitar cotas de doação destinadas a refeições ou animais.
3. Acompanhar o aproveitamento e a destinação dos insumos.

## Histórias de Usuários

Com base na análise das personas forma identificadas as seguintes histórias de usuários:

|EU COMO... `PERSONA`| QUERO/PRECISO ... `FUNCIONALIDADE` |PARA ... `MOTIVO/VALOR`                 |
|--------------------|------------------------------------|----------------------------------------|
|Roberto Nunes  | Cadastrar produtos disponíveis para doação | Evitar a burocracia de organizar doações individualmente e disponibilizar itens de forma rápida |
|Camila Rocha| Visualizar todas as doações disponíveis na minha região de forma fácil | Encontrar alimentos e produtos essenciais facilmente em um único lugar, sem perder tempo procurando bons doadores. |
| Camila Rocha | Reservar a retirada dos produtos previamente | Garantir a minha reserva e ter clareza sobre o prazo e o processo de retirada do estabelecimento. |
| Camila Rocha | Encontrar produtos específicos agrupados por data de validade e localização | Encontrar doações dos produtos que preciso na minha região e garantir que eles estão dentro de uma data de expiração que atenda as minhas necessidades. |
| Fernanda Souza | Receber notificações quando novos produtos ficam disponíveis | Ser comunicada assim que fornecedores disponibilizam grandes quantidades de doações. |
| Fernanda Souza | Produzir uma ficha de comprovação solidária para a validação da minha entidade parceira. | Comprovar o bom uso dos mantimentos e passar credibilidade aos fornecedores para fechar parcerias de longo prazo. |
| Roberto Nunes | Que a administração do aplicativo modere e exclua perfis de usuários e entidades fantasma ou irregulares. | Garantir que os produtos doados cheguem à pessoa certa e a instituições sérias e válidas. |
| Camila Rocha | Ter certeza que os produtos doados estão dentro do prazo de validade | Não correr o risco de reservar alimentos impróprios para o consumo da minha família. |
| Camila Rocha | Ter uma forma de denunciar estabelecimentos agindo de má fé ou de forma irregular | Ter um recurso para me proteger de práticas abusivas e estabelecimentos pouco confiáveis. |

## Requisitos

### Requisitos Funcionais

|ID    | Descrição do Requisito  | Prioridade |
|------|-----------------------------------------|----|
|RF-01| O sistema deve permitir o cadastro de estabelecimentos comerciais (supermercados e farmácias), usuários beneficiários e ONGS. | ALTA | 
|RF-02| O sistema deve permitir que os estabelecimentos cadastrem produtos informando nome, quantidade, data de validade, local de retirada e requisitos exigidos.| ALTA |
|RF-03| O sistema deve exibir uma interface estilo food to save (sem opção de compra) funcionando como um folheto digital de visualização de doações disponíveis | ALTA |
|RF-04| O sistema irá exbir os produtos reservados num carrinho e criar um voucher com uma data limite de retirada para cada um deles, ele servirá para ligar a solicitação do usuário à retirada do produto.| ALTA |
|RF-05| O sistema deve permitir o usuário denunciar o estabelecimento por motivos relevantes (como oferecer produtos vencidos ou cobrar algum valor por produtos anunciados como gratuitos). | ALTA |
|RF-06| O sistema deve suspender automaticamente a exibição de anuncios de produtos já vencidos. | ALTA |
|RF-07| O sistema deve exigir o preenchimento de uma ficha de comprovação solidária para validação das entidades parceiras. | MÉDIA |
|RF-08| O sistema deve permitir o cadastro de ONGs de proteção animal para receber uma porcentagem controlada de medicamentos doados pelas farmácias para uso veterinário e rações por pet-shops. | MÉDIA |
|RF-09| O sistema deve permitir que administradores moderem e excluam perfis de estabelecimentos e entidades que descumprirem as regras ou forem fantasmas.| MÉDIA |
|RF-10| O sistema deve permitir ao usuário pesquisar produtos e estabelecimentos e filtrar a exibição por localização, data de validade (vencimento próximo ou iminente) e categorias dos produtos. | MÉDIA |
|RF-11| O sistema deve criar cards de urgência, ou seja, exibindo em destaque os produtos que estão com menor validade. | MÉDIA |
|RF-12| O sistema deve mostrar notificações e exibi-las numa lista acessada por um botão no cabeçalho. | BAIXA |

### Requisitos não Funcionais

|ID     | Descrição do Requisito  |Prioridade |
|-------|-------------------------|----|
|RNF-01| O sistema deve ser desenvolvido utilizando C#. | ALTA | 
|RNF-02| O sistema deve estar disponível na WEB | ALTA | 
|RNF-03| O sistema deve apresentar uma exibição responsiva compativel com com os principais navegadores do mercado (Chrome, Safari e Edge) em desktops ou dispositivos móveis e em modo retrato ou paisagem. | ALTA |
|RNF-04| O sistema deve utilizar armazenamento local ou banco de dados estruturado para persistência das informações de cadastro e anúncios. | ALTA |
|RNF-05| O sistema deve ter opção de alterar entre o tema claro e e o tema escuro. | MÉDIA |
|RNF-01| O sistema deve ter a opção de ser baixado em APK | MÉDIA | 
|RNF-07| O sistema deve ter um widget para dispositivos moveis. | BAIXA |

## Restrições

O projeto está restrito pelos itens apresentados na tabela a seguir.

|ID| Restrição                                             |
|--|-------------------------------------------------------|
|01| O projeto deverá ser entregue até o final do semestre |
|02| Não pode ser desenvolvido um módulo de backend        |

## Diagrama de Casos de Uso

O diagrama de casos de uso é o próximo passo após a elicitação de requisitos, que utiliza um modelo gráfico e uma tabela com as descrições sucintas dos casos de uso e dos atores. Ele contempla a fronteira do sistema e o detalhamento dos requisitos funcionais com a indicação dos atores, casos de uso e seus relacionamentos. 

As referências abaixo irão auxiliá-lo na geração do artefato “Diagrama de Casos de Uso”.

> **Links Úteis**:
> - [Criando Casos de Uso](https://www.ibm.com/docs/pt-br/elm/6.0?topic=requirements-creating-use-cases)
> - [Como Criar Diagrama de Caso de Uso: Tutorial Passo a Passo](https://gitmind.com/pt/fazer-diagrama-de-caso-uso.html/)
> - [Lucidchart](https://www.lucidchart.com/)
> - [Astah](https://astah.net/)
> - [Diagrams](https://app.diagrams.net/)
