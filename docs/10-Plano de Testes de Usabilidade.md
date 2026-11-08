# Plano de Testes de Usabilidade

Os testes de usabilidade a seguir permitirão avaliar a qualidade da interface com o usuário da aplicação interativa de doações, garantindo que as jornadas de Estabelecimentos, Clientes (Pessoa Física) e ONGs sejam fluidas.

## Definição do(s) objetivo(s)

Os objetivos principais para os testes de usabilidade deste sistema são:
- Verificar se beneficiários conseguem se cadastrar, entrar no sistema, encontrar um anúncio específico e adicioná-lo ao carrinho sem dificuldades.
- Avaliar a facilidade com que estabelecimentos conseguem se cadastrar, publicar um anúncio de doação e concluir a doação de um produto com o código do carrinho do beneficiário.
- Identificar barreiras de navegação e interação (busca, carrinho, preenchimento de formulários e confirmação da doação).
- Avaliar a clareza dos textos e a curva de aprendizado para pessoas com diferentes níveis de familiaridade com tecnologia.

## Seleção dos participantes

| Grupo | Perfil |
| :--- | :--- |
| 1 | Beneficiários (pessoas de diferentes idades e níveis de letramento digital) |
| 2 | Estabelecimentos comerciais (pessoas com idade superior a 18 anos) |


## Cenários de teste

Os participantes se cadastraram de forma anônima, com informações fictícias, sem nenhum dado pessoal real.

### Cenário 1 – Perfil Beneficiário

**Objetivo:** avaliar o cadastro, o login, a busca de um anúncio específico e a adição de produtos ao carrinho.

**Tarefas:**
1. Realizar o cadastro como beneficiário.
2. Fazer login no sistema.
3. Encontrar o anúncio *Arroz Prato Fino*, do estabelecimento *Mercearia Mineira*.
4. Adicionar 2 unidades ao carrinho.

**Critérios de sucesso:**
- O participante conclui as tarefas sem pedir ajuda.
- Foi realizado de forma clara.

### Cenário 2 – Perfil Estabelecimento

**Objetivo:** avaliar o cadastro, a publicação de um anúncio de doação e a conclusão da doação com o código do carrinho.

**Tarefas:**
1. Realizar o cadastro do tipo estabelecimento.
2. Criar um novo anúncio de produto disponível para doação.
3. Concluir o processo de doação do produto para o usuário beneficiário de teste, utilizando o código do carrinho fornecido pela equipe.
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

**Atenção à LGPD:** Em conformidade com a Lei Geral de Proteção de Dados, os resultados e relatórios do teste não apresentarão nenhum dado sensível ou que permita identificar os voluntários. Os participantes serão referenciados por códigos de identificação (ex: PF-01, EST-02).
