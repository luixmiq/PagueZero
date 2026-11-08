# Registro de Testes de Usabilidade

O registro de testes de usabilidade é um documento ou planilha onde são coletadas e organizadas as informações sobre a experiência dos usuários ao interagir com um sistema. Ele inclui dados como tempo de execução de tarefas, taxa de sucesso, dificuldades encontradas, erros cometidos e _feedback_ dos usuários. Esse registro permite identificar padrões de uso, obstáculos/dificuldades encontrados na interface e oportunidades de melhoria, fornecendo _insights_ quantitativos e qualitativos para otimizar a experiência do usuário. Além disso, serve como base para análises, correções e futuras iterações do sistema, garantindo que ele atenda às necessidades do público-alvo de forma eficiente.

## Perfil dos usuários que participaram do teste

### Cenário 1 – Beneficiários

| Código | Idade | Escolaridade | Familiaridade com tecnologia |
| :---: | :---: | :--- | :--- |
| B1 | 24 anos | Ensino médio | Moderada |
| B2 | 23 anos | Ensino médio completo | Bom |
| B3 | 44 anos | Ensino médio completo | Moderada |

### Cenário 2 – Estabelecimentos

| Código | Idade | Escolaridade | Familiaridade com tecnologia |
| :---: | :---: | :--- | :--- |
| E1 | 29 anos | Superior completo | Alta |
| E2 | 50 anos | Superior incompleto | Bom |
| E3 | 48 anos | Ensino médio | Moderada |
| E4 | 26 anos | Pós Graduado | Alta |

## Exemplo de tabela de registro dos testes de usabilidade

Para registrar os indicadores de cada cenário, é preciso manter a coerência com os critérios quantitativos e qualitativos que foram definidos no plano de testes de usabilidade.

### Cenário 1 – Beneficiários

> O usuário deseja se cadastrar na aplicação PagueZero para visualizar os produtos disponíveis, selecionar um produto de interesse e visualizar as informações do estabelecimento. *"Imagine que você vai buscar o produto, precisa ver se está na sua região."*

| **Usuário** | **Tempo Total (min)** | **Tarefa foi concluída?** (Sim/Não) | **Erros Cometidos** | **Feedback do Usuário** | **Observações** |
| :---: | :---: | :---: | :---: | :--- | :--- |
| B1 | 4:00 | Sim | Não | Achou o sistema fácil de navegar, não teve nenhuma dificuldade | Idade: 24 anos, Escolaridade: Ensino médio, Familiaridade com tecnologia: Moderada |
| B2 | 3:00 | Sim | 1 | Muito bem feito, muito cuidado e detalhes muito bons, ponto positivo ao ver o mercado e suas informações, facilidade de navegar e visualização de informações | Idade: 23 anos, Escolaridade: Ensino médio completo, Familiaridade com tecnologia: Bom |
| B3 | 5:00 | Sim | 2 | <ul><li> Dificuldade para encontrar o carrinho. </li><li>Sugestão: mostrar um indicador no carrinho quando um item for adicionado.</li><li>O pop-up de confirmação desaparece rápido e tem a mesma cor da aplicação, o que não deu tempo de ler.</li><li>Confundiu a logo com o campo de pesquisa.</li></ul> | Idade: 44 anos, Escolaridade: Ensino médio, Familiaridade com tecnologia: Moderada |

---

### Cenário 2 – Estabelecimentos

> O estabelecimento deseja se cadastrar na aplicação PagueZero, criar um novo anúncio de produto disponível para doação e concluir a doação do produto para o beneficiário de teste, utilizando o código do carrinho.

| **Usuário** | **Tempo Total (min)** | **Tarefa foi concluída?** (Sim/Não) | **Erros Cometidos** | **Feedback do Usuário** | **Observações** |
| :---: | :---: | :---: | :---: | :--- | :--- |
| E1 | 28:00 | Sim | Sim | Dificuldade para localizar o botão de criação do estabelecimento, demais funcionalidades foram elogiadas, em especial o tour inicial, usuário por conta própria compartilhou o comprovante de doação | Idade: 29 anos, Escolaridade: Superior completo, Familiaridade com tecnologia: Alta |
| E2 | 35:00 | Sim | Sim | Dificuldade para localizar o botão de criação do estabelecimento, demais funcionalidades foram elogiadas, usuário criticou o uso do tour inicial e sugeriu que o mesmo fosse um botão opcional para o usuário, usuário por conta própria compartilhou o comprovante de doação | Idade: 50 anos, Escolaridade: Superior incompleto, Familiaridade com tecnologia: Bom |
| E3 | 23:00 | Sim | 3 | Um pouco difícil, muitas funções desnecessárias, tutorial muito grande, ter menos funções explicadas, melhorar tutorial | Idade: 48 anos, Escolaridade: Ensino médio, Familiaridade com tecnologia: Médio |
| E4 | 14:00 | Sim | 1 | <ul><li>Login após o cadastro e carrinho fáceis de usar.</li><li>Cadastro complicado, sugeriu simplificar.</li><li>Navegação confusa e posicionamento não intuitivo, difícil achar a área de cadastro de produtos.</li><li>Login por pop-up ruim, contraintuitivo e centralizado.</li><li>Senha sem opção de visualizar o que está sendo digitado.</li><li>Falta de cabeçalho com retorno à página principal, de rodapé e de menu de navegação em todo o site, inclusive na área do estabelecimento.</li><li>Ícone da home muito centralizado.</li><li>Pop-ups excessivos e sem sentido, sugeriu reduzi-los.</li><li>Botões da área de doação muito coloridos.</li><li>Erro ao cadastrar um produto, que não ocorreu ao trocar a data para uma mais próxima e refazer.</li></ul> | Idade: 26 anos, Escolaridade: Pós graduado, Familiaridade com tecnologia: Alta |

## Relatório dos testes de usabilidade

O relatório de testes de usabilidade deve ser um documento claro e estruturado, contendo análises dos testes realizados, identificação de problemas, propostas de correção, melhorias e sugestões para a evolução do sistema.
Ele servirá como base para refinamentos no sistema e futuras iterações de testes.
Deve incluir:
- Taxa de sucesso por cenário
- Tempo médio para completar cada cenário
- Número médio de erros cometidos por tarefa
- Taxa de abandono (usuários que não conseguiram concluir a tarefa do cenário)
- Feedback qualitativo

A partir disso, organize os resultados e identifique padrões:
- Principais dificuldades enfrentadas pelos usuários.
- Quais tarefas foram concluídas sem problemas e quais apresentaram falhas.
- Sugestões de melhorias para interface, navegação e acessibilidade.

Dica: Agrupe problemas em níveis de prioridade:
- Crítico: Impede o uso do sistema.
- Moderado: Dificulta a experiência, mas não impede o uso.
- Leve: Pode ser melhorado, mas não compromete a usabilidade.

Apresente propostas de ações para corrigir os problemas críticos e recorrentes identificados e proponha melhorias incrementais para otimizar a experiência do usuário.

As referências abaixo irão auxiliá-lo na geração do artefato “Registro de Testes de Usabilidade”.

> **Links Úteis**:
> - [Ferramentas de Testes de Usabilidade](https://www.usability.gov/how-to-and-tools/resources/templates.html)
