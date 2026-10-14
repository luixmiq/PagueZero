# Projeto de Interface

## Diagrama de Fluxo
---

<table width="100%">
  <tr>
    <td><h3>FLUXOGRAMA<br/>PAGUE ZERO — ESTABELECIMENTO</h3></td>
    <td align="right" width="120">
      <img src="img/PagueZero-logo-animado.gif" alt="Ícone animado do Pague Zero" width="100" />
    </td>
  </tr>
</table>

```mermaid
%%{init: {"flowchart": {"nodeSpacing": 28, "rankSpacing": 38, "padding": 8, "useMaxWidth": true, "curve": "basis"}, "themeVariables": {"fontSize": "16px"}}}%%
flowchart TD
    classDef inicio fill:#a3e635,fill-opacity:0.85,stroke:#65a30d,stroke-width:2px
    classDef tela fill:#03A057,fill-opacity:0.55,stroke:#03A057,stroke-width:2px
    classDef acao fill:#34d399,fill-opacity:0.25,stroke:#03A057,stroke-width:1.5px
    classDef junc fill:#22c55e,fill-opacity:0.9,stroke:#15803d,stroke-width:1.5px

    S((" ")):::inicio --> T{{"Tela inicial"}}:::tela
    T --> J1{" "}:::junc

    J1 --> PC{{"Possui<br/>cadastro?"}}:::tela
    J1 --> VA["Visualizar anúncios<br/>em destaque"]:::acao
    VA --> FA["Filtrar<br/>anúncios"]:::acao
    VA --> AC["Adicionar produto<br/>ao carrinho"]:::acao
    AC --> PC

    PC --> J2{" "}:::junc
    J2 -- "Não" --> FC["Fazer o cadastro<br/>no site"]:::acao
    J2 -- "Sim" --> FL["Fazer o<br/>login"]:::acao
    FC --> FL

    FL --> J3{" "}:::junc
    J3 --> MA["Página de<br/>meus anúncios"]:::acao
    J3 --> PCD{{"Página de<br/>confirmação<br/>de doação"}}:::tela
    J3 --> VPC{{"Visualizar página<br/>de cadastro<br/>pra doação"}}:::tela
    J3 --> PR["Página de<br/>relatórios"]:::acao
    J3 --> SP["Sair do<br/>perfil"]:::acao
    J3 --> AJ{{"Ajustes"}}:::tela

    SP --> T

    PCD --> J4{" "}:::junc
    J4 --> CV["Confirmação<br/>de voucher"]:::acao
    J4 --> VH["Visualizar histórico<br/>de doações"]:::acao

    VPC --> J5{" "}:::junc
    J5 --> AH["Acessar o histórico de<br/>produtos cadastrados"]:::acao
    J5 --> AP["Alterar produtos<br/>cadastrados"]:::acao

    AJ <--> NT["Notas"]:::acao
    AJ --> J6{" "}:::junc
    J6 --> GP["Gerenciar<br/>perfil"]:::acao
    J6 --> AA["Alterar aparência<br/>da aplicação"]:::acao
    J6 --> TA["Tutorial de<br/>acesso"]:::acao
```

---

<table width="100%">
  <tr>
    <td><h3>FLUXOGRAMA<br/>PAGUE ZERO — BENEFICIÁRIO</h3></td>
    <td align="right" width="120">
      <img src="img/PagueZero-logo-animado.gif" alt="Ícone animado do Pague Zero" width="100" />
    </td>
  </tr>
</table>

```mermaid
%%{init: {"flowchart": {"nodeSpacing": 28, "rankSpacing": 38, "padding": 8, "useMaxWidth": true, "curve": "basis"}, "themeVariables": {"fontSize": "16px"}}}%%
flowchart TD
    classDef inicio fill:#a3e635,fill-opacity:0.85,stroke:#65a30d,stroke-width:2px
    classDef tela fill:#03A057,fill-opacity:0.55,stroke:#03A057,stroke-width:2px
    classDef acao fill:#34d399,fill-opacity:0.25,stroke:#03A057,stroke-width:1.5px
    classDef junc fill:#22c55e,fill-opacity:0.9,stroke:#15803d,stroke-width:1.5px

    S((" ")):::inicio --> T{{"Tela inicial"}}:::tela
    T --> J1{" "}:::junc

    J1 --> PC{{"Possui<br/>cadastro?"}}:::tela
    J1 --> VA["Visualizar anúncios<br/>em destaque"]:::acao
    VA --> FA["Filtrar<br/>anúncios"]:::acao
    VA --> AC["Adicionar produto<br/>ao carrinho"]:::acao
    AC --> PC

    PC --> J2{" "}:::junc
    J2 -- "Não" --> FC["Fazer o cadastro<br/>no site"]:::acao
    FC --> TA["Tutorial de<br/>acesso"]:::acao
    FC --> FL
    J2 -- "Sim" --> FL["Fazer o<br/>login"]:::acao
    TA --> J3

    FL --> J3{" "}:::junc
    J3 --> VAN{{"Visualizar anúncios<br/>em destaque"}}:::tela
    J3 --> PP["Pesquisar<br/>produto"]:::acao
    J3 --> VN["Visualizar<br/>notificação"]:::acao
    J3 --> AJ{{"Ajustes"}}:::tela

    VAN --> J7{" "}:::junc
    J7 --> CP["Consultar página do<br/>estabelecimento"]:::acao
    J7 --> APC1["Adicionar produto<br/>no carrinho"]:::acao
    PP --> APC1
    APC1 --> VC["Visualizar o código do carrinho<br/>e os produtos no carrinho"]:::acao
    VC --> RS["Retirar produto no<br/>supermercado"]:::acao
    RS --> T

    VN --> AE["Avaliar<br/>estabelecimentos"]:::acao

    AJ --> J6{" "}:::junc
    J6 --> EP["Editar<br/>perfil"]:::acao
    J6 --> SP["Sair do<br/>perfil"]:::acao
    J6 --> EC["Excluir<br/>conta"]:::acao
    SP --> T
    EC --> T
```

---

## Wireframes

![Capa do Projeto de Interface](img/capa%20projeto%20interface.gif)

🔗 [Acesse o Protótipo Interativo no Figma](https://www.figma.com/proto/1oTZHKFJgng8DDe31Nm6lT/Projeto-de-interface-Pague-Zero?node-id=0-1&t=bk8pqPitw8OonUeP-1)

A elaboração de protótipos da interface da plataforma **Pague Zero** foi conduzida com o objetivo central de traduzir os requisitos funcionais, não funcionais e as histórias de usuário — mapeados na documentação de especificação — em uma experiência de uso fluida, intuitiva e acessível.

Para atender às necessidades dos diferentes perfis de usuários (Beneficiários, Estabelecimentos Comerciais e Entidades Parceiras), o design foi estruturado focando na clareza das informações e na eficiência das jornadas de navegação, como a reserva e a retirada de doações. Do ponto de vista técnico e não funcional, toda a aplicação foi projetada sob o princípio do Design Responsivo, garantindo a integridade do layout em diferentes resoluções e dispositivos (**RNF-02**), além de prever estados de feedback visual claros para o usuário (**RF-23**) e opções de acessibilidade visual, como o suporte a temas claro e escuro (**RF-24** e **RNF-06**).

Abaixo, apresentamos as principais telas do sistema e a discussão detalhada de como cada interface foi construída para satisfazer e executar os requisitos estipulados no projeto.

---

### Lógica de Adaptação de Layouts
![Lógica de adaptação de layouts](img/Layouts.png)

**Estrutura de Layout:** Adaptação dos layouts e modos de exibição.
* **[RNF-02]**: O layout foi estruturado com técnicas de design responsivo, garantindo a reorganização dos elementos visuais nos modos retrato e paisagem. A interface otimiza o aproveitamento do espaço em dispositivos móveis e desktops, garantindo que não haja sobreposição ou corte de funcionalidades.

---

## Protótipo de Alta Fidelidade

### 1. Tela Inicial
![Figura 1: Tela Inicial](img/Tela%20inicial.png)

**Figura 1:** Interface principal contendo o feed de anúncios e o sistema de busca.
* **[RF-06]**: Implementação do feed principal, estruturado em formato de cards para exibição e interação fluida com os produtos ofertados.
* **[RF-13]**: Aplicação da lógica de filtro automático na interface, que oculta dinamicamente os produtos do feed assim que atingem a data de vencimento.
* **[RF-16]**: Inserção de uma barra de ferramentas com filtros avançados, permitindo ao usuário refinar os resultados por categoria de estabelecimento, endereço, categorias específicas de produtos e exigência de documentos.
* **[RF-22]**: Adição de indicadores visuais de urgência (alertas de cor/ícones) nos cards dos anúncios para destacar itens com validade igual ou inferior a três dias, incluindo a contagem do prazo restante.
* **[RNF-02]**: Adequação da grade de anúncios para redimensionamento automático de colunas dependendo da resolução do dispositivo utilizado.

### 2. Detalhes do Anúncio
![Figura 2: Detalhes do Anúncio](img/Anuncio.png)

**Figura 2:** Detalhamento das informações de um produto específico.
* **[RF-06]**: Interface dedicada para visualização expandida do anúncio selecionado, contendo informações do produto, quantidade disponível, validade, documento exigido e contato.
* **[RF-07]**: Disposição de links de atalho para que o usuário possa acessar diretamente a página do estabelecimento comercial autor do anúncio.
* **[RNF-02]**: Componentização dos dados de forma que a leitura e a área de toque dos botões permaneçam ergonômicas tanto em visores pequenos quanto em telas amplas.

### 3. Perfil do Estabelecimento Comercial
![Figura 3: Perfil do Estabelecimento Comercial](img/perfil%20publico%20estabelecimento.png)

**Figura 3:** Página pública da loja do estabelecimento parceiro.
* **[RF-07]**: Integração do fluxo de navegação, permitindo que o clique na autoria de um anúncio direcione o usuário para esta tela de perfil.
* **[RF-15]**: Exibição estruturada do cabeçalho institucional (imagem de identificação, contatos, endereço e status de funcionamento), seguida da listagem em catálogo de produtos ativos no local.
* **[RNF-02]**: Adaptação dos blocos de informações de contato e catálogo para alinhar verticalmente em telas menores e horizontalmente em telas maiores.

### 4. Cadastro de Beneficiário (Pessoa Física)
![Figura 4: Cadastro de Pessoa Física](img/cadastro%20pessoa.png)

**Figura 4:** Formulário de registro para novos beneficiários.
* **[RF-01]**: Interface com os campos necessários para a criação e posterior gestão do perfil pessoal do beneficiário.
* **[RNF-02]**: Ajuste do tamanho dos campos de formulário e botões para garantir acessibilidade e facilidade de digitação em qualquer dispositivo.
* **[RNF-03]**: Implementação de validações visuais no campo de senha, informando o usuário em tempo real sobre os requisitos de segurança e armazenamento em hash.

### 5. Cadastro de Estabelecimento Comercial
![Figura 5: Cadastro de Estabelecimento](img/cadastro%20estabelecimento.png)

**Figura 5:** Formulário de registro voltado para parceiros comerciais.
* **[RF-02]**: Layout de entrada de dados otimizado para que representantes de estabelecimentos comerciais (supermercados e drogarias) criem e gerenciem o perfil empresarial.
* **[RNF-02]**: Disposição dos inputs de dados empresariais de forma fluida, dividindo etapas longas para evitar rolagem excessiva.
* **[RNF-03]**: Aplicação das diretrizes visuais de segurança para proteção de dados sensíveis e autenticação da conta.

### 6. Cadastro de Entidade Parceira (ONG)
![Figura 6: Cadastro de ONG](img/cadastro%20ong.png)

**Figura 6:** Formulário de registro institucional para entidades parceiras.
* **[RF-03]**: Interface dedicada à inserção de dados corporativos e de regularidade (CNPJ) para entidades parceiras gerenciarem seus perfis.
* **[RNF-02]**: Garantia de alinhamento e legibilidade do formulário independente da orientação de tela (retrato/paisagem).
* **[RNF-03]**: Inclusão de requisitos de autenticação e armazenamento seguro de credenciais.

### 7. Painel do Cliente e Configurações de Interface
![Figura 7: Painel do Cliente](img/visao%20geral%20conta%20cliente.png)

**Figura 7:** Visão geral da conta do usuário e customização de tema.
* **[RF-01] e [RF-03]**: Central de controle unificada contendo menus de acesso aos dados cadastrais e opções de autogestão do perfil.
* **[RF-24]**: Incorporação de um controle (toggle) para permitir que o usuário alterne a exibição da interface entre os modos claro e escuro.
* **[RNF-02]**: Comportamento dinâmico dos menus em dispositivos móveis e desktops.
* **[RNF-06]**: Aplicação de paletas de cores que mantêm níveis adequados de contraste e legibilidade tanto no tema claro quanto no tema escuro.

### 8. Gerenciamento de Carrinho
![Figura 8: Carrinho](img/carrinho.png)

**Figura 8:** Visualização da sacola de itens selecionados e fluxo de confirmação de reserva.
* **[RF-08]**: Painel exclusivo listando o consolidado de produtos selecionados pelo usuário para reserva.
* **[RF-09]**: Botões e fluxo de confirmação para assegurar a reserva dos itens no carrinho.
* **[RF-10]**: Apresentação visual do voucher individual gerado logo após a confirmação, com destaque para a validade de 24 horas.
* **[RF-12]**: Atualização em tempo real do estoque do anúncio refletida na interface após a confirmação da reserva.
* **[RNF-02]**: Lista de itens expansível e adaptável para evitar sobreposições de texto.

### 9. Central de Notificações
![Figura 9: Notificações](img/notifica%C3%A7%C3%B5es.png)

**Figura 9:** Painel de avisos, alertas e avaliações.
* **[RF-14]**: Listagem cronológica de notificações informando os usuários sobre vencimento de vouchers, novos produtos cadastrados e alertas de segurança.
* **[RF-18]**: Renderização de um componente interativo de avaliação (1 a 5 estrelas), permitindo o cômputo da nota sobre a experiência de retirada no estabelecimento comercial.
* **[RF-23]**: Incorporação de avisos visuais claros e informativos sobre o status das operações processadas pelo sistema.
* **[RNF-02]**: Painel fluido que exibe as notificações adaptando-se às dimensões da tela.

### 10. Pagina Inicial do Estabelecimento Comercial
<img width="7680" height="3532" alt="oi (3)" src="https://github.com/user-attachments/assets/b6ae649c-4414-4445-8cb1-cc9d8b5a535e" />

**Figura 10:** Dashboard principal sob a visão do lojista autenticado.
* **[RF-04]**: Mecanismo que reconhece o estabelecimento comercial autenticado e exibe diretamente sua página de gerenciamento de forma direta após o login.
* **[RNF-02]**: Painel estruturado para exibir dados e métricas de forma legível em smartphones ou computadores.

### 11. Painel de Atualizar dados do Estabelecimento Comercial
<img width="7680" height="3532" alt="ajustes (1)" src="https://github.com/user-attachments/assets/73eba7dd-1075-426f-a60f-824f41188004" />

**Figura 11:** Painel para alterar dados cadastrais.
* **[RF-01]**: A aplicação deve permitir que beneficiários (pessoas físicas) cadastrem e gerenciem seus próprios perfis.
* **[RNF-02]**: Interface resposiva na alteração de dados

### 12. Alterar senha
<img width="7680" height="3532" alt="alterar senha" src="https://github.com/user-attachments/assets/4a2cc96e-b8e6-4156-88d5-152e678254f8" />

**Figura 12:** Atualização de senha da conta do Estabelecimento Comercial.
* **[RF-01]**: A aplicação deve permitir que beneficiários (pessoas físicas) cadastrem e gerenciem seus próprios perfis.
* **[RNF-03]**: As senhas dos usuários devem ser armazenadas de forma segura no banco de dados, utilizando algoritmo de hash adequado, sendo proibido o armazenamento em texto puro.

### 13. Modo Claro e Escuro
<img width="7680" height="3532" alt="CORES" src="https://github.com/user-attachments/assets/439c0987-c175-497a-a137-59fa79a7e77c" />

**Figura 13:** Alternância entre os modos de exibição claro e escuro.
* **[RF-24]**: A aplicação deve permitir que o usuário alterne a exibição da interface entre os modos claro e escuro.
* **[RNF-06]**: A interface da aplicação deve manter níveis adequados de contraste e legibilidade em todas as telas, contemplando tanto o tema claro quanto o tema escuro.

### 14. Menu de Ajustes
<img width="7680" height="3532" alt="AJUSTES (2)" src="https://github.com/user-attachments/assets/dcdf4b37-14cf-47d2-94a2-ace2f9e87fb9" />

**Figura 14:** Ferramentas de personalização da interface.
* **[RNF-02]**: Interface responsiva, adaptando-se a dispositivos móveis e desktops, nos modos retrato e paisagem, sem sobreposição, corte ou perda de funcionalidades essenciais.
* **[RNF-06]**: A interface da aplicação deve manter níveis adequados de contraste e legibilidade em todas as telas, contemplando tanto o tema claro quanto o tema escuro.

### 15. Guia da aplicação
<img width="7680" height="3532" alt="Guia" src="https://github.com/user-attachments/assets/b0820a19-c1f8-4491-927a-b37dfdc9c5d8" />

* **[RF-23]**: A aplicação deve ter uma tela para que o usuário repita o tour inicial.

### 16. Painel de Relatório do Estabelecimento Comercial
<img width="7680" height="3532" alt="relatorio" src="https://github.com/user-attachments/assets/be11e00b-67f4-4e45-9bd5-134a8365d4c6" />

**Figura 16:** Relatorios das ações na conta e das doações
* **[RF-19]**: Gere relatórios, selecionando o período desejado, contendo o total de anúncios cadastrados, doações efetivadas e produtos vencidos.
* **[RF-20]**: Exibição de uma lista interativa contendo o histórico de anúncios da loja, com filtros por situação (ativos, doados e vencidos).


### 17. Cadastro de Produtos e Histórico
<img width="7680" height="3532" alt="cadastrar anuncio" src="https://github.com/user-attachments/assets/23fc1874-80a6-4213-a5e1-e9ae565ed7f3" />

**Figura 17:** Ferramentas de criação de anúncios e gestão de histórico.
* **[RF-05]**: Formulário para criação e gerenciamento de anúncios de doação contendo campos obrigatórios (produto, quantidade, categoria, validade em até 48h, local de retirada, upload de imagem PNG e limites por perfil).
* **[RF-17]**: Reutilizar dados de anúncios anteriores por meio de um histórico para criar novos anúncios.
* **[RF-20]**: Exibição de uma lista interativa contendo o histórico de anúncios da loja, com filtros por situação (ativos, doados e vencidos).
* **[RNF-02]**: Adaptação de tabelas e formulários para garantir preenchimento ergonômico em dispositivos móveis.


### 18. Confirmação de Doação e Relatórios
<img width="7680" height="3532" alt="doar" src="https://github.com/user-attachments/assets/c944978d-5b10-46ce-8030-978ec8393d47" />

**Figura 18:** Interface para validação de vouchers e geração de relatórios.
* **[RF-11]**: Funcionalidade de validação do voucher apresentado pelo beneficiário ou entidade parceira para confirmar a retirada física.
* **[RF-12]**: Atualização imediata do estoque após a confirmação da retirada.
* **[RF-19]**: Componente para seleção de período e geração de relatórios contendo anúncios cadastrados, doações efetivadas e produtos vencidos.
* **[RNF-02]**: Layout simplificado para garantir agilidade na conferência de balcão.


### 19. Perfil Público do Estabelecimento e Reputação
![Figura 13: Perfil Público do Estabelecimento](img/perfil%20publico%20estabelecimento.png)

**Figura 19:** Exibição da nota de avaliação do local.
* **[RF-18]**: Exibição da nota média acumulada de avaliações (escala de 1 a 5 estrelas) recebidas pelo estabelecimento comercial após as retiradas.
* **[RNF-02]**: Distribuição harmoniosa dos elementos visuais evitando truncamento de textos longos em telas menores.

### 20. Tour Interativo (Onboarding)
![Figura 14: Tour Interativo](img/tutorial.png)

**Figura 20:** Guia de orientação inicial.
* **[RF-21]**: Camada de tour inicial de orientação disponibilizada para guiar os usuários recém-cadastrados pelas funções centrais da aplicação.
* **[RNF-02]**: Posicionamento inteligente das caixas explicativas para garantir que permaneçam visíveis em qualquer resolução.

### 21. Sistema de Feedbacks Visuais
![Figura 15: Sistema de Feedbacks Visuais](img/feedbacks1.png)
![Figura 15.1: Variações de Feedbacks](img/Feedbacks2.png)

**Figura 21:** Notificações de sistema e indicadores de estado.
* **[RF-23]**: Apresentação de mensagens e alertas visuais/textuais para notificar o usuário sobre os estados de erro, sucesso, carregamento, expiração e indisponibilidade das operações.
* **[RNF-02]**: Posicionamento responsivo dos avisos para não interromper a navegação principal do usuário.
