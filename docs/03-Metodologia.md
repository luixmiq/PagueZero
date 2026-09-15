# Metodologia


A metodologia adotada neste projeto baseia-se em princípios ágeis, focando em entregas contínuas e na organização estruturada das tarefas. Utilizamos práticas de gestão à vista através de quadros Kanban e controle de versão rigoroso para o desenvolvimento colaborativo. O ambiente de trabalho é totalmente remoto e integrado por meio de plataformas digitais de comunicação, versionamento de código e prototipagem.

## Controle de Versão

A ferramenta de controle de versão adotada no projeto foi o
[Git](https://git-scm.com/), sendo que o [Github](https://github.com)
foi utilizado para hospedagem do repositório.

O projeto segue a seguinte convenção para o nome de branches:

- `main`: versão testada e validada do software.
- `dev(nome)`: cada developer tem sua branch individual para trabalhar na aplicação.

Quanto à gerência de issues, o projeto adota a seguinte convenção para
etiquetas:

- `documentation`: melhorias ou acréscimos à documentação
- `feature`: uma nova funcionalidade precisa ser introduzida
- `bug`: uma funcionalidade encontra-se com problemas

**Configuração e Fluxo de Trabalho (Workflow):**
A configuração do projeto no GitHub foi realizada a partir da criação de um repositório central. O fluxo de trabalho colaborativo baseia-se em ramificações (*branches*). Toda nova funcionalidade, correção ou documentação é iniciada a partir da branch `dev`do membro responsável. Os *commits* seguem um padrão descritivo para facilitar o rastreio das alterações (ex: "Fix typos and enhance clarity in project documentation").

O processo de *merge* (integração) para a branch `main` ocorre apenas após a validação do grupo (Code Review informal e verificação dos requisitos). A gerência de *issues* é feita diretamente no painel do GitHub, onde cada tarefa é etiquetada conforme a convenção acima e atribuída ao membro responsável, refletindo imediatamente no quadro de acompanhamento do projeto.

## Gerenciamento de Projeto

### Divisão de Papéis

A equipe está organizada de forma multidisciplinar, dividindo as responsabilidades para cobrir todas as frentes (Documentação, Design, Dados e Front-end). A divisão de papéis é a seguinte:

* **Emily Alves Costa:** Reformulação da Introdução / Referências Bibliográficas / Co-desenvolvimento do Diagrama do Sistema.
* **Gustavo Henrique Carvalho Ferreira:** Documentação da ideia da aplicação e do README / Documentação dos Requisitos Funcionais e Não Funcionais / Designer de Interface (UI/UX) / Protótipo Figma e WireFrames / Diagrama de Banco de Dados / Gestão do Repositório.
* **Kaique Gabriel da Silva Paiva:** Definição do Escopo da Plataforma (Inclusão de ONGs) / Documentação de Requisitos Não Funcionais.
* **Kaique Silveira Sampaio:** Histórias de Usuário (User Stories) / Casos de Uso / Co-desenvolvimento do Diagrama do Sistema.
* **Kauan de Sousa Vilaça:** Documentação de Requisitos Não Funcionais / Revisão e elaboração do Diagrama do Sistema.
* **Luiz Miguel de Lira Sá:** Criação de Personas / Histórias de Usuário (User Stories) / Casos de Uso / Atualização e versionamento da Documentação no GitHub.

*(Nota: Como a metodologia ágil promove colaboração, todos os membros também atuam de forma cruzada em discussões gerais de codificação e escrita da documentação de contexto).*

### Processo

O grupo adotou práticas ágeis inspiradas no Scrum e organizadas através do **Kanban**, utilizando o **GitHub Projects** para o acompanhamento do andamento, a execução das tarefas e o status de desenvolvimento da solução.

O fluxo de trabalho foi estruturado em um quadro (board) com as seguintes colunas:
- **Backlog:** Etapas futuras do projeto (ex: Etapa 3, 4, 5). Reúne os macro-entregáveis que serão desenvolvidos ao longo do semestre.
- **Backlog da Sprint:** Representa a etapa atual de trabalho focado (ex: Etapa 2).
- **A fazer:** Atividades específicas e priorizadas da etapa atual que estão prontas para serem iniciadas (ex: a escrita de Planos de Testes e Documentação da Metodologia).
- **Em progresso:** Atividades que os membros da equipe já assumiram e estão desenvolvendo no momento (ex: modelagem de Diagrama de Fluxo).
- **Pronto para validação:** Atividades que já foram desenvolvidas pelos seus responsáveis e estão prontas para serem avaliadas e validadas pelo resto da equipe (ex: Diagrama de classes, diagrama de fluxo). 
- **Pronto:** Atividades totalmente concluídas, validadas pela equipe e prontas para entrega (ex: Wireframes Interativos, Diagramas UML e Projeto da Base de Dados).

A equipe realiza reuniões de alinhamento periodicamente para discutir o progresso das tarefas no quadro, revisar diagramas e apontar possíveis impedimentos.

### Ferramentas

As ferramentas empregadas no projeto são:

- Editor de código.
- Ferramentas de comunicação.
- Ferramentas de desenho de tela (*wireframing*).

O editor de código foi escolhido porque ele possui uma integração com o sistema de versão. As ferramentas de comunicação utilizadas possuem integração semelhante e por isso foram selecionadas. Por fim, para criar diagramas utilizamos essas ferramentas por melhor captar as necessidades da nossa solução.

**Relação de ferramentas utilizadas:**
* **Editor de Código - Visual Studio Code (VS Code):** Escolhido por sua leveza, vasta biblioteca de extensões (como o *Live Server*, fundamental para emular o ambiente de testes do `localStorage` sem backend próprio) e forte integração nativa com o Git/GitHub.
* **Ferramentas de Comunicação - Discord e WhatsApp:** Utilizados para reuniões de alinhamento por áudio/vídeo, compartilhamento de tela para *pair programming* e decisões rápidas no dia a dia.
* **Desenho de Tela e Prototipagem - Figma:** Utilizado por permitir trabalho colaborativo simultâneo e em nuvem. Foi essencial para a construção do protótipo interativo de alta fidelidade.
* **Diagramação e Arquitetura - Lucidchart / Draw.io:** Escolhidos pela facilidade técnica na elaboração dos Diagramas de Fluxo, Diagrama de Classes UML e Modelo Entidade-Relacionamento (MER).
* **Gestão do Projeto - GitHub Projects:** Utilizado para concentrar o código (repositório) e a gestão das tarefas (Issues e Quadro Kanban) em uma única plataforma unificada, garantindo a rastreabilidade das entregas.
