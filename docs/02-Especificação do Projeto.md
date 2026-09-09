# Especificações do Projeto

## Personas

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
| Roberto Nunes | Doar produtos próximos da data de vencimento. | Não desperdiçar nada e ajudar as pessoas da minha comunidade. |
| Camila Rocha | Encontrar doações na minha região de forma fácil. | Encontrar alimentos e produtos essenciais de um jeito fácil, sem perder tempo procurando por bons doadores. |
| Camila Rocha | Reservar a retirada dos produtos com antecedência. | Garantir a minha reserva e ter clareza sobre como a doação será feita. |
| Fernanda Souza | Ser notificada quando novos produtos ficam disponíveis. | Saber quando os fornecedores liberam grandes quantidades de doações para a ONG. |
| Camila Rocha | Saber quais produtos estão sendo doados por um mercado. | Encontrar doações exatamente dos produtos que preciso. |
| Roberto Nunes | Uma forma de validar as pessoas que recebem as doações. | Ter certeza que as doações estão chegando em pessoas que realmente precisam. |
| Fernanda Souza | Ter certeza que os produtos doados estão dentro do prazo de validade. | Não correr o risco de alimentar algum animal com rações vencidas. |
| Fernanda Souza | Poder denunciar estabelecimentos agindo de má fé ou de forma irregular | Ter um recurso para me proteger de práticas abusivas e estabelecimentos pouco confiáveis. |

## Requisitos

### Requisitos Funcionais

| ID | Descrição | Prioridade |
|---|---|---|
| RF-01 | A aplicação deve permitir que pessoas físicas cadastrem e gerenciem seus próprios perfis de usuário. | Alta |
| RF-02 | A aplicação deve permitir que os administradores dos estabelecimentos comerciais cadastrem e gerenciem seus próprios perfis de usuário. | Alta |
| RF-03 | A aplicação deve permitir que ONGs e entidades parceiras cadastrem e gerenciem seus próprios perfis de usuário. | Alta |
| RF-04 | A aplicação deve permitir que os diferentes tipos de usuários (pessoa física, estabelecimento comercial, ONG/entidade parceira realizem autenticação para acessar os recursos disponíveis conforme seu perfil de acesso. | Alta |
| RF-05 | A aplicação deve permitir que estabelecimentos comerciais criem e gerenciem anúncios de doação informando de forma obrigatória: nome do produto; quantidade (deve ser maior que zero); categoria (selecionar opções); data de vencimento (faltando no maximo 48 horas para o vencimento); local de retirada (extraído do endereço cadastrado na conta do estabelecimento); imagem (no máximo 1, em png, via arquivo); Regra para retirada do produto (apresentação de documentos como: CPF ou CAD Único entre outros - opcional); quantidade por pessoa física; quantidade por ONG; observações (escrita livre não obrigatória). | Alta |
| RF-06 | A aplicação deve exibir, ao clicar no anúncio, os detalhes de produto, quantidade disponível, validade, documento exigido, endereço, contato e opção de reserva e avaliação do estabelecimento | Alta |
| RF-07 | A aplicação deve permitir que clientes acessem a página de um estabelecimento a partir de um anúncio. | Alta |
| RF-08 | A aplicação deve disponibilizar aos clientes um carrinho contendo os itens selecionados. | Alta |
| RF-09 | A aplicação deve pemitir que o usuário confirme a retirada dos produtos adicionados ao carrinho. | Alta |
| RF-10 | A aplicação deve gerar um voucher individual após a confirmação da retirada do produto, com data de validade de 24 horas. | Alta |
| RF-11 | A aplicação deve permitir que estabelecimentos comerciais confirmem a retirada de uma reserva por meio do voucher. | Alta |
| RF-12 | A aplicação deve atualizar a quantidade disponível do anúncio após a confirmação de uma retirada. | Alta |
| RF-13 | A aplicação deve retirar automaticamente dos anúncios disponíveis os produtos que atingirem a data de vencimento. | Alta |
| RF-14 | A aplicação deve notificar: <br> Clientes: quando um voucher for criado, estiver próximo de expirar ou for invalidado; <br> Estabelecimentos: quando forem avaliados por clientes, quando um produto for cadastrado <br> Todos: quando ocorrer alteração da senha de sua conta. | Alta |
| RF-15 | A aplicação deve exibir a página do estabelecimento contendo foto de perfil principal, informações de contato e endereço, horário de funcionamen e catálogo de produtos. | Alta |
| RF-16 | A aplicação deve permitir que clientes filtrem anúncios por: categoria de estabelecimento (mercados ou drogarias); estabelecimento (nome); localização (pesquisar endereço); categoria do produto (alimento, higiene, bebida, petshop / medicamentos, curativos e cosméticos); nome do produto; vencimento próximo; documento exigido (CPF, CAD Único e ETC). | Alta |
| RF-17 | A aplicação deve permitir que estabelecimentos comerciais reutilizem dados de anúncios anteriores por meio de um histórico para criar novos anúncios. | Média |
| RF-18 | A aplicação deve permitir que clientes avaliam os estabelecimentos com notas de 1 a 5 estrelas após a retirada das doações | Média |
| RF-19 | A aplicação deve gerar para cada estabelecimento um relatório em PDF com anúncios cadastrados, doações efetivadas, produtos vencidos, permitindo seleção de período. | Média |
| RF-20 | A aplicação deve disponibilizar ao estabelecimento um histórico pesquisável de anúncios ativos, doados e vencidos. | Média |
| RF-21 | A aplicação deve apresentar um tour inicial para todos os usuários. | Baixa |
| RF-22 | A aplicação deve destacar visualmente anúncios com validade igual ou inferior a três dias e informar o prazo restante para vencimento. | Baixa |
| RF-23 | A aplicação deve permitir que pessoas físicas avaliem o estabelecimento com nota de atendimento d 1 a 5 estrelas, sendo 1 péssimo e 5 excelente. | Baixa |
| RF-24 | A aplicação deve exibir na página do estabelecimento a nota geral do local no formato visual de 5 estrelas, preenchendo proporcionalmente à pontuação média (estrelas coloridas representam a nota obtida e estrelas sem cor representam os pontos restantes) | Baixa |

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

![Diagrama de Casos de Uso](./img/diagrama-casos-de-uso.png)


