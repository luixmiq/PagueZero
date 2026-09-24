# Especificações do Projeto

## Personas

### Persona 01: Estabelecimento Comercial

| Perfil | Informações Pessoais |
| :--- | :--- |
| <img src="https://github.com/ICEI-PUC-Minas-PMV-ADS/pmv-ads-2026-2-e2-proj-int-t1-pagzero/blob/main/docs/img/persona1.jpeg?raw=true" width="200" alt="Roberto Nunes"> | **Nome:** Roberto Nunes<br>**Idade:** 45 anos<br>**Profissão:** Gerente de operações e estoque<br>**Localização:** Betim - MG<br>**Formação:** Administração<br>**Objetivo:** Reduzir o desperdício de itens no supermercado que supervisiona dando uma destinação solidária. |

| Descrição | Dores | Expectativas |
| :--- | :--- | :--- |
| Roberto gerencia um supermercado de médio porte e lida diariamente com produtos perto da data de expiração. Ele busca uma solução prática para doar esses alimentos e insumos de forma legal e organizada sem comprometer a rotina do caixa e do estoque. | Roberto possui um grande senso de responsabilidade social e gosta de ajudar pessoas necessitadas. Porém, ele se depara com uma burocracia excessiva e falta de tempo para organizar doações manualmente, além do seu receio pelo controle de estoque ao doar itens e a falta de relatórios claros para prestar contas da responsabilidade social da empresa. | Conseguir um meio ágil, seguro e registrado de usar os recursos do seu estabelecimento comercial para ajudar pessoas necessitadas, garantindo que as doações cheguem ao público correto. |

<br>

### Persona 02: Cidadã Beneficiária

| Perfil | Informações Pessoais |
| :--- | :--- |
| <img src="https://github.com/ICEI-PUC-Minas-PMV-ADS/pmv-ads-2026-2-e2-proj-int-t1-pagzero/blob/main/docs/img/persona%202.jpeg?raw=true" width="200" alt="Camila Rocha"> | **Nome:** Camila Rocha<br>**Idade:** 34 anos<br>**Profissão:** Autônoma<br>**Localização:** Ouro Preto - MG<br>**Formação:** Ensino Médio Completo<br>**Objetivo:** Encontrar produtos essenciais e alimentos para complementar seu orçamento. |

| Descrição | Dores | Expectativas |
| :--- | :--- | :--- |
| Camila é uma trabalhadora autônoma e sustenta seu filho Pedro (4 anos). Por estar inscrita no CadÚnico (o que a torna elegível para programas sociais), ela procura alternativas para cobrir a alimentação em sua casa, pois muitas vezes o seu salário não é o suficiente. | A doação de alimentos e produtos é uma das soluções mais práticas e viáveis para o problema da Camila, porém ela tem muita dificuldade em encontrá-las de maneira rápida e confiável em sua região. | Camila quer encontrar doações mais facilmente em sua região para conseguir complementar os mantimentos necessários à sua família de forma digna e sem excesso de burocracia. |

<br>

### Persona 03: Entidade Parceira

| Perfil | Informações Pessoais |
| :--- | :--- |
| <img src="https://github.com/ICEI-PUC-Minas-PMV-ADS/pmv-ads-2026-2-e2-proj-int-t1-pagzero/blob/main/docs/img/persona%203.jpeg?raw=true" width="200" alt="Fernanda Souza"> | **Nome:** Fernanda Souza<br>**Idade:** 42 anos<br>**Profissão:** Veterinária e Coordenadora de Entidade Parceira<br>**Localização:** Campinas - SP<br>**Formação:** Medicina Veterinária<br>**Objetivo:** Arrecadar rações de forma institucional para ajudar animais de rua. |

| Descrição | Dores | Expectativas |
| :--- | :--- | :--- |
| Fernanda atende em sua clínica veterinária e coordena uma entidade parceira (ONG) de proteção animal com CNPJ registrado. Por conta de seu ofício, ela sempre ajuda animais em situação de rua. Em casos mais sensíveis, seu estabelecimento muitas vezes usa dinheiro do próprio caixa. | Fernanda percebe que, por questões financeiras, não pode ajudar sempre usando recursos próprios. Ela enfrenta grande dificuldade para captar um volume consistente de insumos e rações de maneira oficial para a entidade parceira. | Fernanda quer garantir que rações mesmo que próximo da data de vencimento sejam recolhidas por sua entidade parceira e usadas para alimentar animais de rua da sua região, comprovando sua finalidade solidária. |

---

## Perfis de Usuários

### Perfil 01: Estabelecimentos Comerciais (Supermercados e Drogarias)
**Descrição:** Empresas do setor comercial que desejam doar estoques próximos ao vencimento, evitando o desperdício.

**Necessidades:**
1. Cadastrar produtos, validades, quantidades e regras de retirada.
2. Acompanhar o histórico, os anúncios ativos e o impacto das doações realizadas.
3. Validar a elegibilidade do beneficiário na retirada e ler o voucher para decremento do estoque.
4. Determinar se o produto pode ser retirado por entidade parceira e delimitar a quantidade.

### Perfil 02: Beneficiário (Pessoa Física)
**Descrição:** Pessoas em situação de vulnerabilidade (comprovada por critérios como CadÚnico ou autodeclaração no ato da retirada) que buscam produtos essenciais de forma gratuita.

**Necessidades:**
1. Visualizar um catálogo digital com os itens disponíveis por região.
2. Consultar os requisitos (documentação) e orientações para a retirada segura.
3. Reservar itens e gerenciar seus vouchers ativos, identificando a situação e o prazo limite.

### Perfil 03: Entidade Parceira (ONG)
**Descrição:** Instituições beneficentes com CNPJ e atuação comprovada que recebem cotas de insumos para preparo de refeições ou uso veterinário.

**Necessidades:**
1. Enviar informações e documentos necessários à comprovação de sua finalidade institucional.
2. Solicitar/reservar cotas de doação destinadas a entidades.
3. Receber notificações sobre novos produtos compatíveis com seus interesses.

---

## Histórias de Usuários

Com base na análise das personas e perfis, foram identificadas as seguintes histórias de usuários:

| EU COMO... | QUERO/PRECISO ... | PARA ... |
|---|---|---|
| Roberto Nunes | Doar produtos adequados ao uso, mas próximos da data de vencimento. | Evitar o desperdício e dar um destino solidário aos itens. |
| Camila Rocha | Encontrar doações disponíveis na minha região. | Ter acesso a alimentos e produtos essenciais de forma facilitada. |
| Camila Rocha | Reservar a doação gerando um voucher. | Garantir a disponibilidade do item até o momento do meu deslocamento para retirada. |
| Camila Rocha | Consultar meus vouchers ativos, utilizados e expirados. | Acompanhar os prazos limites para retirada e não perder minhas reservas. |
| Fernanda Souza | Ser notificada quando produtos de pet-shop/ração estiverem disponíveis. | Captar insumos a tempo para a entidade parceira antes que os estoques se esgotem. |
| Fernanda Souza | Enviar a documentação e CNPJ da entidade parceira pela plataforma. | Comprovar a finalidade institucional e ter acesso a cotas de doação maiores. |
| Roberto Nunes | Verificar se o beneficiário atende aos critérios exigidos para a retirada. | Direcionar os produtos ao público definido e cumprir as regras da doação. |
| Roberto Nunes | Consultar o histórico de anúncios (ativos, doados e vencidos). | Acompanhar o impacto solidário do estabelecimento comercial e gerar relatórios. |
| Fernanda Souza | Visualizar a validade e os detalhes dos produtos antes de reservar. | Garantir que os insumos estão adequados para o consumo dos animais. |
| Camila Rocha | Registrar denúncias sobre estabelecimentos comerciais ou anúncios irregulares. | Ter um recurso de proteção contra práticas abusivas na plataforma. |

---

## Requisitos

### Requisitos Funcionais

| ID | Descrição | Prioridade |
| :--- | :--- | :--- |
| **RF-01** | A aplicação deve permitir que beneficiários (pessoas físicas) cadastrem e gerenciem seus próprios perfis. | Alta |
| **RF-02** | A aplicação deve permitir que representantes de estabelecimentos comerciais (supermercados e drogarias) cadastrem e gerenciem os perfis de seus respectivos estabelecimentos. | Alta |
| **RF-03** | A aplicação deve permitir que entidades parceiras (ONGs) cadastrem e gerenciem seus próprios perfis. | Alta |
| **RF-04** | A aplicação deve permitir que o estabelecimento comercial autenticado acesse sua página de gerenciamento de forma direta após o login. | Alta |
| **RF-05** | A aplicação deve permitir que estabelecimentos comerciais criem e gerenciem anúncios de doação informando: nome do produto, quantidade (maior que zero), categoria, data de vencimento (máximo de 48 horas para o vencimento), local de retirada (extraído do endereço do estabelecimento), imagem (máximo 1, formato PNG), regra para retirada (opcional), limite por beneficiário, limite por entidade parceira e observações. | Alta |
| **RF-06** | A aplicação deve permitir que o usuário (beneficiário ou entidade parceira) visualize os detalhes de um anúncio de doação, incluindo: produto, quantidade, validade, documento exigido, endereço, contato, avaliação do estabelecimento e a opção de realizar a reserva. | Alta |
| **RF-07** | A aplicação deve permitir que o usuário (beneficiário ou entidade parceira) acesse a página do estabelecimento comercial a partir de um anúncio. | Alta |
| **RF-08** | A aplicação deve permitir que o usuário (beneficiário ou entidade parceira) reúna os itens selecionados para reserva adicionando-os ao carrinho. | Alta |
| **RF-09** | A aplicação deve permitir que o usuário confirme a reserva dos itens selecionados no carrinho. | Alta |
| **RF-10** | A aplicação deve gerar um voucher individual após a confirmação da reserva do produto, contendo data de validade de 24 horas. | Alta |
| **RF-11** | A aplicação deve permitir que estabelecimentos comerciais confirmem a retirada física de uma reserva validando o voucher gerado. | Alta |
| **RF-12** | A aplicação deve atualizar a quantidade disponível do anúncio após a confirmação da reserva ou da retirada física, conforme as regras de controle de estoque. | Alta |
| **RF-13** | A aplicação deve remover automaticamente da listagem de doações os anúncios de produtos cuja data de validade tenha sido atingida. | Alta |
| **RF-14** | A aplicação deve enviar notificações aos usuários sobre eventos relevantes, como: criação, expiração ou invalidação de vouchers; cadastro de novos produtos por estabelecimentos comerciais; e alertas de segurança de conta (como alteração de senha). | Alta |
| **RF-15** | A aplicação deve disponibilizar a página do estabelecimento comercial contendo: imagem de identificação (logo/fachada), informações de contato, endereço, horário de funcionamento e catálogo de produtos ativos. | Alta |
| **RF-16** | A aplicação deve permitir que os usuários (beneficiários e entidades parceiras) filtrem anúncios por: categoria do estabelecimento, nome, localização, categoria do produto, nome do produto, vencimento próximo e documento exigido. | Alta |
| **RF-17** | A aplicação deve permitir que estabelecimentos comerciais reutilizem dados de anúncios anteriores por meio de um histórico para criar novos anúncios. | Média |
| **RF-18** | A aplicação deve permitir que usuários (beneficiários e entidades parceiras) avaliem o estabelecimento comercial, APÓS a confirmação da retirada física, utilizando uma escala de 1 (péssimo) a 5 (ótimo) estrelas. | Média |
| **RF-19** | A aplicação deve permitir que o estabelecimento comercial gere relatórios, selecionando o período desejado, contendo o total de anúncios cadastrados, doações efetivadas e produtos vencidos. | Média |
| **RF-20** | A aplicação deve permitir que o estabelecimento comercial consulte o histórico de anúncios, filtrando-os pela situação: ativos, doados ou vencidos. | Média |
| **RF-21** | A aplicação deve disponibilizar um tour inicial de orientação de uso para todos os usuários recém-cadastrados. | Baixa |
| **RF-22** | A aplicação deve destacar anúncios com validade igual ou inferior a três dias, informando o prazo restante para o vencimento. | Baixa |
| **RF-23** | A aplicação deve notificar o usuário de forma visual e textual sobre os estados das operações processadas (sucesso, erro, carregamento, expiração e indisponibilidade). | Baixa |
| **RF-24** | A aplicação deve permitir que o usuário alterne a exibição da interface entre os modos claro e escuro. | Baixa |

---

### Requisitos Não Funcionais

| ID | Descrição | Categoria | Prioridade |
| :--- | :--- | :--- | :--- |
| **RNF-01** | A aplicação deverá ser desenvolvida utilizando a linguagem C#. | Tecnologia | Alta |
| **RNF-02** | A aplicação deve possuir interface responsiva, adaptando-se a dispositivos móveis e desktops, nos modos retrato e paisagem, sem sobreposição, corte ou perda de funcionalidades essenciais. | Usabilidade | Alta |
| **RNF-03** | As senhas dos usuários devem ser armazenadas de forma segura no banco de dados, utilizando algoritmo de hash adequado, sendo proibido o armazenamento em texto puro. | Segurança | Alta |
| **RNF-04** | A aplicação deve restringir o acesso aos dados pessoais aos usuários autorizados e garantir o anonimato da identidade do usuário no momento da avaliação perante o estabelecimento comercial. | Segurança | Alta |
| **RNF-05** | A aplicação deverá utilizar banco de dados não relacional para persistência de todas as informações do sistema. | Banco de Dados | Alta |
| **RNF-06** | A interface da aplicação deve manter níveis adequados de contraste e legibilidade em todas as telas, contemplando tanto o tema claro quanto o tema escuro. | Usabilidade | Média |

---

## Restrições

O projeto está restrito pelos itens apresentados na tabela a seguir, que delimitam o escopo de atuação da plataforma.

| ID | Restrição |
|---|---|
| **01** | O projeto deverá ser concluído e entregue dentro do período letivo da disciplina. |
| **02** | A aplicação não deverá realizar pagamentos ou qualquer tipo de transação financeira, pois os produtos disponibilizados serão destinados exclusivamente à doação. |
| **03** | A aplicação não deverá realizar a entrega ou o transporte dos produtos, ficando a retirada física sob total responsabilidade do beneficiário ou entidade parceira no endereço do estabelecimento comercial. |
| **04** | A aplicação não garantirá a disponibilidade contínua dos produtos para os usuários, uma vez que o catálogo depende exclusivamente dos itens excedentes cadastrados pelos estabelecimentos comerciais. |

---

## Diagrama de Casos de Uso

```mermaid
flowchart LR
    %% Atores
    B([Beneficiário])
    EP([Entidade Parceira])
    EC([Estabelecimento Comercial])

    subgraph PagZero [Plataforma PagZero]
        direction TB
        UC1(Autenticar-se)
        UC2(Gerenciar perfil)
        UC3(Comprovar finalidade institucional)
        UC4(Gerenciar anúncios de doação)
        UC5(Pesquisar doações)
        UC6(Consultar doação)
        UC7(Consultar estabelecimento)
        UC8(Reservar doação)
        UC9(Emitir voucher)
        UC10(Confirmar retirada)
        UC11(Consultar histórico de anúncios)
        UC12(Gerar relatórios de doações)
        UC13(Receber notificações)
        UC14(Avaliar estabelecimento comercial)
        UC15(Registrar denúncia)
        UC16(Consultar orientações iniciais)
    end

    %% Relações Beneficiário
    B --- UC1
    B --- UC2
    B --- UC5
    B --- UC6
    B --- UC7
    B --- UC8
    B --- UC13
    B --- UC14
    B --- UC15
    B --- UC16

    %% Relações Entidade Parceira
    EP --- UC1
    EP --- UC2
    EP --- UC3
    EP --- UC5
    EP --- UC6
    EP --- UC7
    EP --- UC8
    EP --- UC13
    EP --- UC14
    EP --- UC15
    EP --- UC16

    %% Relações Estabelecimento
    EC --- UC1
    EC --- UC2
    EC --- UC4
    EC --- UC10
    EC --- UC11
    EC --- UC12
    EC --- UC13
    EC --- UC16

    %% Includes / Relações Internas
    UC8 -. include .-> UC9
