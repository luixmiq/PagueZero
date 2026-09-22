# Arquitetura da Solução

## Diagrama de Classes

O diagrama de classes é o artefato fundamental que dita a estrutura orientada a objetos do sistema. A construção deste diagrama seguiu um processo iterativo e validado pela equipe:

1. **Análise e Extração:** Inicialmente, extraímos as entidades principais a partir da leitura e interpretação dos Requisitos Funcionais, delegando quais classes, métodos e atributos seriam o núcleo da aplicação.
2. **Modelagem:** Utilizamos o Lucidchart para transpor essas ideias para a notação UML, adicionando atributos e comportamentos complementares visando facilitar o desenvolvimento das regras de negócio.
3. **Validação de Relacionamentos:** Após a primeira versão, fizemos um repasse crítico de todas as classes. Interligamos as entidades e questionamos a necessidade real de cada método/atributo, refinando o modelo para que ficasse enxuto, preciso e livre de ambiguidades.

Abaixo, apresentamos o resultado final desta modelagem:

<img width="1046" height="1687" alt="Classe UML" src="https://github.com/user-attachments/assets/0a3e7ce5-ae5d-4ba3-a242-484ee807ab58" />


## Modelo ER (Projeto Conceitual)

O Diagrama ER representa como as entidades (coisas, objetos) se relacionam entre si na aplicação interativa, como guia para a criação do Banco de Dados.

<img alt="Diagrama Entidade Relacionamento" src=./img/diagramaMER.jpeg/>

## Projeto da Base de Dados (Projeto Lógico)

O projeto da base de dados corresponde à representação das entidades e relacionamentos identificadas no Modelo ER, no formato de tabelas, com colunas e chaves primárias/estrangeiras necessárias para representar corretamente as restrições de integridade.

<img width="7088" height="8028" alt="Projeto da Base de Dados - Pague Zero (1)" src="https://github.com/user-attachments/assets/2ef5b4df-0d0e-47c8-b350-c8a9d440c5c1" />

## Tecnologias Utilizadas

### Linguagens
C#, HTML, CSS, Java Script, SQL

### Serviços Web
Pinterest, Google Imagens, IA`s (Gemini e ChatGPT para documentação)

### Frameworks
Bootstrap

### Bibliotecas
Chart.js

### IDEs de Desenvolvimento
Visual Studio

### Ferramentas
VS Code, Figma, Canvas e Google Vids

## Instruções

FALTA: Apresente também uma figura explicando como as tecnologias estão relacionadas ou como uma interação do usuário com o sistema vai ser conduzida, por onde ela passa até retornar uma resposta ao usuário.

