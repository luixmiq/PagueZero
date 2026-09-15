# Arquitetura da Solução

## Diagrama de Classes

O diagrama de classes é o artefato fundamental que dita a estrutura orientada a objetos do sistema. A construção deste diagrama seguiu um processo iterativo e validado pela equipe:

1. **Análise e Extração:** Inicialmente, extraímos as entidades principais a partir da leitura e interpretação dos Requisitos Funcionais, delegando quais classes, métodos e atributos seriam o núcleo da aplicação.
2. **Modelagem:** Utilizamos o Lucidchart para transpor essas ideias para a notação UML, adicionando atributos e comportamentos complementares visando facilitar o desenvolvimento das regras de negócio.
3. **Validação de Relacionamentos:** Após a primeira versão, fizemos um repasse crítico de todas as classes. Interligamos as entidades e questionamos a necessidade real de cada método/atributo, refinando o modelo para que ficasse enxuto, preciso e livre de ambiguidades.

Abaixo, apresentamos o resultado final desta modelagem:

<img width="2518" height="3465" alt="Classe UML - Classe UML" src="./img/UML.jpeg" />

## Modelo ER (Projeto Conceitual)

O Diagrama ER representa como as entidades (coisas, objetos) se relacionam entre si na aplicação interativa, como guia para a criação do Banco de Dados.

<img alt="Diagrama Entidade Relacionamento" src=./img/diagramaMER.jpeg/>

## Projeto da Base de Dados (Projeto Lógico)

O projeto da base de dados corresponde à representação das entidades e relacionamentos identificadas no Modelo ER, no formato de tabelas, com colunas e chaves primárias/estrangeiras necessárias para representar corretamente as restrições de integridade.

<img width="7088" height="8028" alt="Projeto da Base de Dados - Pague Zero (1)" src="https://github.com/user-attachments/assets/2ef5b4df-0d0e-47c8-b350-c8a9d440c5c1" />

 
Para mais informações, consulte o microfundamento "Modelagem de Dados".

## ATENÇÃO!!!

Os três artefatos — **Diagrama de Classes, Modelo ER e Projeto da Base de Dados** — devem ser desenvolvidos de forma sequencial e integrada, garantindo total coerência e compatibilidade entre eles. O diagrama de classes orienta a estrutura e o comportamento do software; o modelo ER traduz essa estrutura para o nível conceitual dos dados; e o projeto da base de dados materializa essas definições no formato físico (tabelas, colunas, chaves e restrições). A construção isolada ou desconexa desses elementos pode gerar inconsistências, dificultar a implementação e comprometer a qualidade do sistema.

## Tecnologias Utilizadas

Descreva aqui qual(is) tecnologias você vai usar para resolver o seu problema, ou seja, implementar a sua solução. Liste todas as tecnologias envolvidas, linguagens a serem utilizadas, serviços web, frameworks, bibliotecas, IDEs de desenvolvimento, e ferramentas.

Apresente também uma figura explicando como as tecnologias estão relacionadas ou como uma interação do usuário com o sistema vai ser conduzida, por onde ela passa até retornar uma resposta ao usuário.

## Hospedagem

Explique como a hospedagem e o lançamento da plataforma foi feita.

> **Links Úteis**:
>
> - [Website com GitHub Pages](https://pages.github.com/)
> - [Programação colaborativa com Repl.it](https://repl.it/)
> - [Getting Started with Heroku](https://devcenter.heroku.com/start)
> - [Publicando Seu Site No Heroku](http://pythonclub.com.br/publicando-seu-hello-world-no-heroku.html)
