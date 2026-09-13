# Plano de Testes de Usabilidade

Os testes de usabilidade a seguir permitirão avaliar a qualidade da interface com o usuário da aplicação interativa de doações, garantindo que as jornadas de Estabelecimentos, Clientes (Pessoa Física) e ONGs sejam fluidas.

## Definição do(s) objetivo(s)

Os objetivos principais para os testes de usabilidade deste sistema são:
- Verificar se clientes (Pessoas Físicas e ONGs) conseguem buscar doações, adicionar ao carrinho e gerar o voucher de retirada sem dificuldades.
- Avaliar a facilidade e a eficiência com que os estabelecimentos conseguem cadastrar anúncios, validar vouchers na entrega e gerar relatórios em PDF.
- Identificar possíveis barreiras na navegação e interação com o sistema (ex: uso de filtros, visualização do carrinho e leitura de notificações).
- Avaliar a acessibilidade e a curva de aprendizado da plataforma para usuários com diferentes níveis de familiaridade com tecnologia.

## Seleção dos participantes

Para garantir que o teste reflita o uso real do sistema, selecionaremos entre **9 e 12 participantes**, divididos em três grupos representativos do nosso público-alvo, abrangendo diferentes níveis de familiaridade com tecnologia:

- **Grupo 1: Clientes - Pessoas Físicas (3 a 4 participantes):** Pessoas de diferentes idades e variados níveis de letramento digital. Representam o usuário final que buscará e reservará as doações.
- **Grupo 2: Clientes - ONGs (3 a 4 participantes):** Voluntários ou gestores de entidades parceiras, que possuem necessidades específicas (ex: maior volume por reserva).
- **Grupo 3: Estabelecimentos Comerciais (3 a 4 participantes):** Gerentes, donos ou funcionários de mercados e drogarias (familiarizados ou não com sistemas de gestão corporativa).

## Definição de cenários de teste

Abaixo estão definidos 5 cenários baseados nos fluxos críticos do sistema.

### Cenário 1: Cadastro e Busca de Doações (Perfil: Cliente)
**Objetivo:** Avaliar a facilidade de navegação inicial, o uso de filtros e o processo de reservar um item no carrinho.
**Contexto:** Você é um usuário logado na plataforma e precisa de alimentos para a sua casa. Você decide buscar pela categoria específica, escolher uma opção próxima, reservar e confirmar a retirada para garantir sua doação.
**Tarefa(s):**
- Utilizar o filtro para buscar anúncios da categoria "alimentos".
- Acessar a página de um anúncio desejado e clicar no botão "+" para adicionar o produto ao carrinho.
- Acessar o carrinho, conferir os itens e clicar em "Confirmar retirada".
**Critério(s) de Sucesso(s):**
- O usuário localiza e utiliza os filtros sem pedir ajuda.
- O produto é adicionado ao carrinho e a confirmação é feita com sucesso em menos de 3 minutos.

### Cenário 2: Visualização do Voucher e Avaliação (Perfil: Cliente)
**Objetivo:** Analisar se o cliente compreende o fluxo pós-reserva e consegue localizar notificações e ferramentas de avaliação do estabelecimento.
**Contexto:** Você acabou de voltar do supermercado, onde utilizou seu aplicativo para retirar uma doação. O atendimento foi excelente, e você deseja visualizar o voucher que foi utilizado e, em seguida, avaliar o estabelecimento com nota máxima.
**Tarefa(s):**
- Acessar a aba de vouchers e identificar o voucher recém-utilizado.
- Voltar à aba Home e clicar no ícone de notificações.
- Visualizar a notificação solicitando avaliação do estabelecimento.
- Dar a nota de 5 estrelas para o estabelecimento.
**Critério(s) de Sucesso(s):**
- O usuário compreende onde os vouchers ficam armazenados e o status deles.
- O usuário encontra a aba de notificações de forma intuitiva e conclui a avaliação sem relatar confusão.

### Cenário 3: Criação de Anúncio de Doação (Perfil: Estabelecimento)
**Objetivo:** Verificar a eficiência e clareza da interface administrativa na criação de um anúncio de doação com regras restritas.
**Contexto:** Você é o gerente de um mercado e percebeu que um lote de produtos irá vencer em 48 horas. Para evitar o desperdício, você vai disponibilizar 20 unidades para doação no aplicativo, limitando a 2 unidades por pessoa física.
**Tarefa(s):**
- Acessar a tela administrativa no perfil do Estabelecimento.
- Clicar em "Novo Anúncio".
- Preencher os dados obrigatórios: nome do produto, quantidade (20), categoria, data de vencimento e quantidade por pessoa física (2).
- Clicar em "Postar".
**Critério(s) de Sucesso(s):**
- O usuário preenche todos os dados obrigatórios sem acionar mensagens de erro da plataforma.
- O anúncio é publicado com sucesso de forma ágil (em menos de 4 minutos).

### Cenário 4: Validação de Retirada com Voucher (Perfil: Estabelecimento)
**Objetivo:** Avaliar a agilidade do sistema no momento "físico" da entrega do produto ao cliente.
**Contexto:** Um cliente chegou ao balcão do seu mercado com o celular em mãos mostrando o número do voucher de uma doação reservada. Você precisa validar este código no sistema para efetivar a entrega do produto.
**Tarefa(s):**
- Acessar a aba "Gerência" no perfil do estabelecimento.
- Acessar a aba "Doar".
- Digitar o número do voucher informado pelo cliente no campo de preenchimento.
- Clicar no botão "Doar" para finalizar e confirmar a retirada.
**Critério(s) de Sucesso(s):**
- O usuário encontra o caminho "Gerência > Doar" intuitivamente.
- O processo é concluído em menos de 1 minuto, garantindo que não haverá lentidão no atendimento presencial da loja.

### Cenário 5: Geração de Relatórios PDF (Perfil: Estabelecimento)
**Objetivo:** Avaliar a usabilidade da funcionalidade de histórico e extração de relatórios gerenciais.
**Contexto:** Chegou o fim do mês e a contabilidade solicitou um relatório em PDF de todas as doações efetivadas pelo seu estabelecimento no último mês.
**Tarefa(s):**
- Acessar a aba "Gerência" e depois "Doar".
- Rolar a tela para baixo para acessar a seção "Histórico de doações".
- Verificar se o período selecionado é de "1 mês".
- Clicar em "Gerar PDF" e verificar se o arquivo foi baixado.
**Critério(s) de Sucesso(s):**
- O usuário localiza a área de relatórios e compreende os filtros de período rapidamente.
- O arquivo PDF é gerado e baixado sem complicações e sem necessidade de suporte técnico.

## Métodos de coleta de dados

Os testes serão conduzidos utilizando a técnica de observação direta aliada ao protocolo *Think Aloud* (onde o usuário narra em voz alta o que está pensando/procurando enquanto usa o sistema). 

Os dados serão registrados visando analisar as seguintes métricas:

- **Métricas quantitativas:**
  - Taxa de sucesso (concluiu sem ajuda, com ajuda ou não concluiu).
  - Tempo gasto para concluir cada tarefa (Time on Task).
  - Quantidade de cliques/toques e número de erros (ex: tentar preencher um campo com formato inválido ou clicar no botão errado).
- **Métricas qualitativas:**
  - Observações físicas de comportamento (expressões de dúvida, frustração ou satisfação).
  - Comentários e dúvidas emitidas pelo usuário durante as tarefas.
- **Questionário pós-teste:**
  - A interface foi fácil de entender (escala de 1 a 5)?
  - Você encontrou dificuldades em alguma etapa específica?
  - O vocabulário utilizado na interface (ex: "Voucher", "Gerência") fez sentido para você?
  - O que poderia ser melhorado no visual ou no fluxo?

**Atenção à LGPD:** Em conformidade com a Lei Geral de Proteção de Dados, os resultados e relatórios do teste não apresentarão nenhum dado sensível ou que permita identificar os voluntários. Os participantes serão referenciados por códigos de identificação (ex: PF-01, EST-02, ONG-01).

> **Links Úteis**:
> - [Teste De Usabilidade: O Que É e Como Fazer Passo a Passo (neilpatel.com)](https://neilpatel.com/br/blog/teste-de-usabilidade/)
> - [Teste de usabilidade: tudo o que você precisa saber! | by Jon Vieira | Aela.io | Medium](https://medium.com/aela/teste-de-usabilidade-o-que-voc%C3%AA-precisa-saber-39a36343d9a6/)
> - [Planejando testes de usabilidade: o que (e o que não) fazer | iMasters](https://imasters.com.br/design-ux/planejando-testes-de-usabilidade-o-que-e-o-que-nao-fazer/)
> - [Ferramentas de Testes de Usabilidade](https://www.usability.gov/how-to-and-tools/resources/templates.html)
