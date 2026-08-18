# Especificações do Projeto

Definição do problema e ideia de solução a partir da perspectiva do usuário. É composta pela definição do  diagrama de personas, histórias de usuários, requisitos funcionais e não funcionais além das restrições do projeto.

Apresente uma visão geral do que será abordado nesta parte do documento, enumerando as técnicas e/ou ferramentas utilizadas para realizar a especificações do projeto

## Personas

Identifique, em torno de, 5 personas. Para cada persona, lembre-se de descrever suas angústicas, frustrações e expectativas de vida relacionadas ao problema. Além disso, defina uma "aparência" para a persona. Para isso, você poderá utilizar sites como [https://this-person-does-not-exist.com/pt#google_vignette](https://this-person-does-not-exist.com/pt) ou https://thispersondoesnotexist.com/ 

### Persona 1: Estabelecimento Fornecedor

<img src="https://github.com/ICEI-PUC-Minas-PMV-ADS/pmv-ads-2026-2-e2-proj-int-t1-pmv-ads-2026-e2-pagzero-t1/blob/main/docs/img/Persona1.png" alt="Persona1">

### Persona 2: Cidadã Beneficiária

<img src="https://github.com/ICEI-PUC-Minas-PMV-ADS/pmv-ads-2026-2-e2-proj-int-t1-pmv-ads-2026-e2-pagzero-t1/blob/main/docs/img/Persona2.png" alt="Persona2">

### Persona 3: Entidade Parceira

<img src="https://github.com/ICEI-PUC-Minas-PMV-ADS/pmv-ads-2026-2-e2-proj-int-t1-pmv-ads-2026-e2-pagzero-t1/blob/main/docs/img/Persona3.png" alt="Persona3">

> **Links Úteis**:
> 
> - [Rock Content](https://rockcontent.com/blog/personas/)
> - [Hotmart](https://blog.hotmart.com/pt-br/como-criar-persona-negocio/)
> - [O que é persona?](https://resultadosdigitais.com.br/blog/persona-o-que-e/)
> - [Persona x Público-alvo](https://flammo.com.br/blog/persona-e-publico-alvo-qual-a-diferenca/)
> - [Mapa de Empatia](https://resultadosdigitais.com.br/blog/mapa-da-empatia/)
> - [Mapa de Stalkeholders](https://www.racecomunicacao.com.br/blog/como-fazer-o-mapeamento-de-stakeholders/)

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

> **Links Úteis**:
> - [Histórias de usuários com exemplos e template](https://www.atlassian.com/br/agile/project-management/user-stories)
> - [Como escrever boas histórias de usuário (User Stories)](https://medium.com/vertice/como-escrever-boas-users-stories-hist%C3%B3rias-de-usu%C3%A1rios-b29c75043fac)
> - [User Stories: requisitos que humanos entendem](https://www.luiztools.com.br/post/user-stories-descricao-de-requisitos-que-humanos-entendem/)
> - [Histórias de Usuários: mais exemplos](https://www.reqview.com/doc/user-stories-example.html)
> - [9 Common User Story Mistakes](https://airfocus.com/blog/user-story-mistakes/)

## Requisitos

As tabelas que se seguem apresentam os requisitos funcionais e não funcionais que detalham o escopo do projeto.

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


Enumere as restrições à sua solução. Lembre-se de que as restrições geralmente limitam a solução candidata.

> **Links Úteis**:
> - [O que são Requisitos Funcionais e Requisitos Não Funcionais?](https://codificar.com.br/requisitos-funcionais-nao-funcionais/)
> - [O que são requisitos funcionais e requisitos não funcionais?](https://analisederequisitos.com.br/requisitos-funcionais-e-requisitos-nao-funcionais-o-que-sao/)

## Diagrama de Casos de Uso

O diagrama de casos de uso é o próximo passo após a elicitação de requisitos, que utiliza um modelo gráfico e uma tabela com as descrições sucintas dos casos de uso e dos atores. Ele contempla a fronteira do sistema e o detalhamento dos requisitos funcionais com a indicação dos atores, casos de uso e seus relacionamentos. 

As referências abaixo irão auxiliá-lo na geração do artefato “Diagrama de Casos de Uso”.

> **Links Úteis**:
> - [Criando Casos de Uso](https://www.ibm.com/docs/pt-br/elm/6.0?topic=requirements-creating-use-cases)
> - [Como Criar Diagrama de Caso de Uso: Tutorial Passo a Passo](https://gitmind.com/pt/fazer-diagrama-de-caso-uso.html/)
> - [Lucidchart](https://www.lucidchart.com/)
> - [Astah](https://astah.net/)
> - [Diagrams](https://app.diagrams.net/)
