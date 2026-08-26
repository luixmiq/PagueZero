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

| ID | Descrição | Prioridade |
|---|---|---|
| **— Requisitos de Alta Prioridade —** | | |
| RF-01 | A aplicação deve permitir que pessoas físicas cadastrem, gerenciem e excluam seus próprios perfis de usuário. | Alta |
| RF-02 | A aplicação deve permitir que os administradores dos estabelecimentos comerciais cadastrem, gerenciem e excluam seus próprios perfis de usuário e perfis de caixas vendedores (doadores). | Alta |
| RF-03 | A aplicação deve permitir que os caixas vendedores gerenciem seus próprios perfis de usuário. | Alta |
| RF-04 | A aplicação deve permitir que ONGs e entidades parceiras cadastrem e gerenciem seus próprios perfis de usuário. | Alta |
| RF-05 | A aplicação deve permitir que o Administrador Mestre cadastre, gerencie e exclua perfis de usuário administrador. | Alta |
| RF-06 | A aplicação deve permitir que administradores gerenciem seus próprios perfis de usuário. | Alta |
| RF-07 | A aplicação deve permitir que os diferentes tipos de usuários (pessoa física, estabelecimento comercial, ONG/entidade parceira e administrador) realizem autenticação para acessar os recursos disponíveis conforme seu perfil de acesso. | Alta |
| RF-08 | A aplicação deve permitir que estabelecimentos comerciais criem anúncios de doação informando de forma obrigatória: nome do produto; unidade de contagem selecionável (kg, un, g, etc.); quantidade (deve ser maior que zero); unidade de medida; categoria (selecionar opções); data de vencimento (selecionar no calendário); local de retirada (extraído do endereço cadastrado na conta do estabelecimento); imagem (no máximo 1, em png, via arquivo); documento exigido (opcional, selecionar opções CPF ou CAD Único, podendo não selecionar nenhuma); quantidade por pessoa física; quantidade por ONG; observações (escrita livre não obrigatória). | Alta |
| RF-09 | A aplicação deve exibir, ao clicar num anúncio, seus detalhes de produto, quantidade disponível, validade, documento exigido, endereço, contato e opção de reserva. | Alta |
| RF-10 | A aplicação deve permitir que pessoas físicas acessem a página de um estabelecimento a partir de um anúncio. | Alta |
| RF-11 | A aplicação deve disponibilizar às pessoas físicas um carrinho contendo os itens reservados. | Alta |
| RF-12 | A aplicação deve gerar um voucher individual para cada reserva realizada por uma pessoa física ou ONG, com data de validade de 24 horas ou menos caso faltar menos de 24 horas para o vencimento. | Alta |
| RF-13 | A aplicação deve permitir que estabelecimentos comerciais confirmem a retirada de uma reserva por meio do voucher. | Alta |
| RF-14 | A aplicação deve atualizar a quantidade disponível do anúncio após a confirmação de uma retirada. | Alta |
| RF-15 | A aplicação deve retirar automaticamente dos anúncios disponíveis os produtos que atingirem a data de vencimento. | Alta |
| RF-16 | A aplicação deve notificar: clientes quando um voucher for criado, estiver próximo de expirar ou for invalidado; administradores sobre denúncias, exclusões de contas e ações críticas de outros administradores; todos, quando ocorrer alteração da senha de sua conta. | Alta |
| RF-17 | A aplicação deve permitir que pessoas físicas denunciem anonimamente um estabelecimento, informando o motivo da denúncia e recebendo confirmação do envio. | Alta |
| RF-18 | A aplicação deve permitir que estabelecimentos comerciais reutilizem dados de anúncios anteriores por meio de um histórico para criar novos anúncios. | Alta |
| RF-19 | A aplicação deve permitir que pessoas físicas pesquisem e filtrem anúncios por: categoria de estabelecimento (mercados ou drogarias); estabelecimento (nome); localização (obter localização atual ou pesquisar endereço); categoria do produto (alimento, higiene, bebida, petshop / medicamentos, curativos e cosméticos); nome do produto; vencimento próximo; documento exigido (CPF, CAD Único ou nenhum). | Alta |
| RF-20 | A aplicação deve permitir que estabelecimentos comerciais criem, gerenciem ou excluam seus anúncios. | Alta |
| **— Requisitos de Média Prioridade —** | | |
| RF-21 | A aplicação deve permitir gerar um único voucher para mais de um produto. | Média |
| RF-22 | A aplicação deve permitir que administradores suspendam e excluam contas de estabelecimentos comerciais e clientes. | Média |
| RF-23 | A aplicação deve permitir que administradores removam anúncios denunciados ou considerados irregulares. | Média |
| RF-24 | A aplicação deve gerar para cada estabelecimento um relatório em PDF com anúncios cadastrados, doações efetivadas, produtos vencidos e respectivos beneficiários, permitindo seleção de período. | Média |
| RF-25 | A aplicação deve gerar para os administradores relatórios de quantidade total de anúncios, usuários e doações. | Média |
| RF-26 | A aplicação deve manter um registro não removível das ações administrativas, contendo administrador responsável, ação realizada, recurso afetado e data e hora. | Média |
| **— Requisitos de Baixa Prioridade —** | | |
| RF-27 | A aplicação deve apresentar um tour inicial para todos os usuários. | Baixa |
| RF-28 | A aplicação deve disponibilizar ao estabelecimento um histórico pesquisável de anúncios ativos, doados e vencidos. | Baixa |
| RF-29 | A aplicação deve destacar visualmente anúncios com validade igual ou inferior a três dias e informar o prazo restante para vencimento. | Baixa |
| RF-30 | A aplicação deve ter a opção de exibir os relatórios de estabelecimento e administrador em forma de gráficos interativos. | Baixa |


### Requisitos Não Funcionais

| ID | Descrição | Prioridade |
|---|---|---|
| RNF-01 | A aplicação deve ser desenvolvida utilizando C#. | Alta |
| RNF-02 | A aplicação deve possuir interface responsiva, adaptando a disposição dos elementos aos modos retrato e paisagem e às diferentes proporções de tela em dispositivos mobile e desktops, sem sobreposição, corte ou perda de funcionalidades essenciais. | Alta |
| RNF-03 | A aplicação deve manter compatibilidade com versões atuais dos principais navegadores suportados, incluindo Chrome, Safari e Edge. | Alta |
| RNF-04 | A aplicação deve adotar mecanismos de segurança para autenticação e autorização, incluindo proteção de ações administrativas críticas, requisitos mínimos de senha e autenticação adicional para recuperação do perfil de Administrador Mestre. | Alta |
| RNF-05 | A aplicação deve preservar a confidencialidade dos dados pessoais e impedir que a identidade do denunciante seja exposta ao estabelecimento denunciado ou a usuários não autorizados. | Alta |
| RNF-06 | A aplicação deve utilizar persistência estruturada em banco de dados não relacional para usuários, anúncios, reservas, vouchers, denúncias, notificações, relatórios e registros administrativos. | Alta |
| RNF-07 | A interface da aplicação deve oferecer tema claro e tema escuro, mantendo contraste e legibilidade adequados nos dois modos. | Média |
| RNF-08 | A aplicação deve manter consistência visual e hierarquia de informações nas telas de anúncios, detalhes, sacola, conta, histórico e áreas administrativas. | Média |
| RNF-09 | A aplicação deve reorganizar cabeçalhos, filtros, cards, barras de navegação, modais e áreas de conteúdo de acordo com o espaço disponível em telas estreitas e largas. | Média |
| RNF-10 | A aplicação deve integrar autenticação por conta Google ao fluxo de cadastro e login de pessoas físicas, importando somente os dados necessários para a criação do perfil. | Baixa |
| RNF-11 | A aplicação deve oferecer integração com leitores de código de barras compatíveis e manter a entrada manual como alternativa. | Baixa |
| RNF-12 | A aplicação deve apresentar feedback visual ou textual para estados de sucesso, erro, carregamento, expiração e indisponibilidade das operações. | Baixa |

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
