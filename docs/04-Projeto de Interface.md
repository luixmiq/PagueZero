# Projeto de Interface

<span style="color:red">Pré-requisitos: <a href="2-Especificação do Projeto.md"> Documentação de Especificação</a></span>

## Projeto de Interface

![Capa do Projeto de Interface](../img/capa%20projeto%20interface.gif)

🔗 [Acesse o Protótipo Interativo no Figma](https://www.figma.com/proto/1oTZHKFJgng8DDe31Nm6lT/Projeto-de-interface-Pague-Zero?node-id=0-1&t=bk8pqPitw8OonUeP-1)

A elaboração da interface da plataforma foi conduzida com o objetivo central de traduzir os requisitos funcionais, não funcionais e as histórias de usuário — mapeados na documentação de especificação — em uma experiência de uso fluida, intuitiva e acessível.

Para atender às necessidades dos diferentes perfis de usuários (Pessoas Físicas, Estabelecimentos e ONGs), o design foi estruturado focando na clareza das informações e na eficiência das jornadas de conversão, como a reserva e retirada de doações. Do ponto de vista técnico e não funcional, toda a aplicação foi projetada sob o princípio do Design Responsivo (Mobile First), garantindo a integridade do layout em diferentes resoluções e dispositivos (RNF-02), além de prever estados de feedback visual claros para o usuário (RNF-10) e opções de acessibilidade visual, como o suporte a temas claro e escuro (RNF-07).

Abaixo, apresentamos as principais telas do sistema e a discussão detalhada de como cada interface foi construída para satisfazer e executar os requisitos estipulados no projeto.

### 1. Lógica de Adaptação de Layouts
![Figura 1: Lógica de adaptação de layouts](../img/Layouts.png)

**Figura 1:** Estrutura de adaptação dos layouts e modos de exibição.
* **[RNF-02]**: O layout foi estruturado com técnicas de design responsivo (grids e flexbox), garantindo a reorganização dos elementos visuais nos modos retrato e paisagem. A interface otimiza o aproveitamento do espaço em dispositivos móveis e desktops, garantindo que não haja sobreposição ou corte de funcionalidades.

### 2. Tela Inicial
![Figura 2: Tela Inicial](../img/Tela%20inicial.png)

**Figura 2:** Interface principal contendo o feed de anúncios e o sistema de busca.
* **[RF-06]**: Implementação do feed principal, estruturado em formato de cards para exibição e interação fluida com os produtos ofertados.
* **[RF-13]**: Aplicação da lógica de filtro automático na interface, que oculta dinamicamente os produtos do feed assim que atingem a data de vencimento.
* **[RF-16]**: Inserção de uma barra de ferramentas com filtros avançados, permitindo ao usuário refinar os resultados por tipo de estabelecimento, endereço, categorias específicas e exigência de documentos.
* **[RF-23]**: Adição de indicadores visuais de urgência (alertas de cor/ícones) nos cards dos anúncios para destacar itens com validade igual ou inferior a três dias, incluindo a contagem do prazo restante.
* **[RNF-02]**: Adequação da grade de anúncios para redimensionamento automático de colunas dependendo da resolução do dispositivo utilizado.

### 3. Detalhes do Anúncio
![Figura 3: Detalhes do Anúncio](../img/Anuncio.png)

**Figura 3:** Detalhamento das informações de um produto específico.
* **[RF-06]**: Interface dedicada para visualização expandida do anúncio selecionado.
* **[RF-07]**: Disposição hierárquica das informações detalhadas do item (quantidade, validade, documento exigido, endereço e contato), acompanhadas dos botões de ação (Call-to-Action) para realizar a reserva e avaliar o local.
* **[RNF-02]**: Componentização dos dados de forma que a leitura e a área de toque dos botões permaneçam ergonômicas tanto em visores pequenos quanto em telas amplas.

### 4. Perfil do Estabelecimento Comercial
![Figura 4: Perfil do Estabelecimento Comercial](../img/perfil%20p%C3%BAblico%20estabelecimento.png)

**Figura 4:** Página pública da loja do estabelecimento parceiro.
* **[RF-08]**: Integração do fluxo de navegação, permitindo que o clique na autoria de um anúncio direcione o usuário para esta tela de perfil.
* **[RF-16]**: Exibição estruturada do cabeçalho institucional (foto principal, contatos, endereço e status de funcionamento), seguida da listagem em grade do catálogo de produtos disponíveis no local.
* **[RNF-02]**: Adaptação dos blocos de informações de contato e catálogo para alinhar verticalmente em telas menores e horizontalmente em telas maiores.

### 5. Cadastro de Pessoa Física
![Figura 5: Cadastro de Pessoa Física](../img/cadastro%20pessoa.png)

**Figura 5:** Formulário de registro para novos usuários (Pessoa Física).
* **[RF-01]**: Interface com os campos necessários para a criação e posterior gestão do perfil pessoal do usuário.
* **[RNF-02]**: Ajuste do tamanho dos campos de formulário e botões para garantir acessibilidade e facilidade de digitação em qualquer dispositivo.
* **[RNF-04]**: Implementação de validações visuais no campo de senha, informando o usuário em tempo real sobre os requisitos mínimos de segurança e criptografia.
* **[RF-09]**: Adição do botão de "Single Sign-On" (SSO), permitindo o fluxo rápido de cadastro e autenticação integrado diretamente à conta Google.

### 6. Cadastro de Estabelecimento
![Figura 6: Cadastro de Estabelecimento](../img/cadastro%20estabelecimento.png)

**Figura 6:** Formulário de registro voltado para parceiros comerciais.
* **[RF-02]**: Layout de entrada de dados otimizado para que administradores de estabelecimentos comerciais criem e gerenciem o perfil empresarial.
* **[RNF-02]**: Disposição dos inputs de dados empresariais de forma fluida, dividindo etapas longas em telas menores ou ajustando o layout para evitar rolagem excessiva.
* **[RNF-04]**: Aplicação das diretrizes visuais de segurança para proteção de dados sensíveis e autenticação da conta administrativa.

### 7. Cadastro de ONG
![Figura 7: Cadastro de ONG](../img/cadastro%20ong.png)

**Figura 7:** Formulário de registro institucional para ONGs.
* **[RF-03]**: Interface dedicada à inserção de dados corporativos e de regularidade para entidades parceiras gerenciarem seus perfis.
* **[RNF-02]**: Garantia de alinhamento e legibilidade do formulário independente da orientação de tela (retrato/paisagem).
* **[RNF-04]**: Inclusão de etapas de validação e requisitos de autenticação segura adaptados ao nível de acesso administrativo.

### 8. Painel do Cliente e Configurações de Interface
![Figura 8: Painel do Cliente](../img/visao%20geral%20conta%20cliente.png)

**Figura 8:** Visão geral da conta do usuário, tutorial e customização de tema.
* **[RF-01] e [RF-03]**: Central de controle unificada contendo menus de acesso aos dados cadastrais e opções de autogestão do perfil.
* **[RNF-02]**: Comportamento dinâmico dos menus (ex: transição para menu hambúrguer em mobile) e painéis de configuração.
* **[RNF-07]**: Incorporação de um controle (toggle) para alternar entre "Tema Claro" e "Tema Escuro", com aplicação imediata de paletas de cores que respeitam regras globais de contraste e legibilidade.

### 9. Gerenciamento de Carrinho
![Figura 9: Carrinho](../img/carrinho.png)

**Figura 9:** Visualização da sacola de itens selecionados e fluxo de checkout.
* **[RF-08]**: Painel lateral ou página exclusiva listando o consolidado de produtos adicionados pelo usuário.
* **[RF-09]**: Botões e fluxo de confirmação (checkout) para assegurar o interesse na retirada dos itens.
* **[RF-10]**: Apresentação visual do voucher gerado logo após a confirmação, com destaque em negrito para a contagem regressiva da validade de 24 horas.
* **[RF-12]**: Lógica assíncrona refletida na interface, decrementando em tempo real o estoque mostrado caso um item seja confirmed no carrinho.
* **[RNF-02]**: Lista de itens expansível e adaptável para evitar sobreposições de texto.
* **[RNF-08]**: Utilização de botões, fontes e espaçamentos padronizados conforme o Design System, mantendo total coerência com o restante da plataforma.

### 10. Central de Notificações
![Figura 10: Notificações](../img/notifica%C3%A7%C3%B5es.png)

**Figura 10:** Painel de avisos, status e avaliações.
* **[RF-14]**: Listagem cronológica de alertas (modais ou list-items) informando os usuários sobre vencimento de vouchers, avaliações recebidas e alterações de segurança.
* **[RF-18] e [RF-23]**: Renderização de um componente interativo de avaliação (5 estrelas), acionado via notificação, permitindo o cômputo da nota e feedback sobre o local de retirada.
* **[RNF-02]**: Menu deslizante (drawer) ou página fluida que exibe as notificações sem obstruir o conteúdo principal.
* **[RNF-10]**: Incorporação de cores semânticas e ícones (verde para sucesso, vermelho para erro, amarelo para alertas) facilitando a compreensão rápida do status da operação.

### 11. Painel Inicial do Estabelecimento
![Figura 11: Home do Estabelecimento](../img/home%20do%20usu%C3%A1rio%20estabelecimento.png)

**Figura 11:** Dashboard principal e vitrine sob a visão do lojista autenticado.
* **[RF-04]**: Mecanismo de roteamento dinâmico que reconhece o perfil autenticado e carrega diretamente a página de controle correspondente ao estabelecimento.
* **[RNF-02]**: Painel estruturado para exibir dados e métricas de forma legível, seja no computador do caixa ou no celular do gerente.

### 12. Cadastro de Produtos e Histórico
![Figura 12: Cadastro de Produtos e Histórico](../img/cadastro%20de%20produtos.png)

**Figura 12:** Ferramentas de criação de anúncios e gestão de histórico.
* **[RF-05]**: Formulário contendo validações específicas de preenchimento obrigatório, upload de imagem, seletores de regras e bloqueio de criação para itens a mais de 48h do vencimento.
* **[RF-20]**: Exibição de uma tabela ou lista interativa contendo o acervo de anúncios da loja, enriquecida com filtros de status (ativos, doados, vencidos) para rápida pesquisa.
* **[RNF-02]**: Tabelas com rolagem horizontal contida ou adaptação para formato de "cards" em telas de smartphones.

### 13. Confirmação de Doação e Relatórios
![Figura 13: Confirmação de Doação e Relatórios](../img/doa%C3%A7%C3%A3o%20e%20hist%C3%B3rico%20de%20doa%C3%A7%C3%B5es.png)

**Figura 13:** Interface para validação de vouchers e extração de dados.
* **[RF-11]**: Funcionalidade de input e verificação de códigos (vouchers) para dar baixa sistêmica na reserva.
* **[RF-12]**: Feedback visual imediato confirmando a atualização e redução da quantidade do estoque.
* **[RF-19]**: Componente para seleção de datas e exportação de dados analíticos gerando um arquivo estruturado em PDF com o balanço do período.
* **[RNF-02]**: Interface simplificada para garantir agilidade na conferência de balcão.

### 14. Perfil Público do Estabelecimento
![Figura 14: Perfil Público do Estabelecimento](../img/perfil%20p%C3%BAblico%20estabelecimento.png)

**Figura 14:** Cabeçalho público com reputação do local.
* **[RF-24]**: Implementação de um componente visual de reputação (score de 5 estrelas), que preenche as cores das estrelas de forma geométrica e proporcional à nota fracionada recebida.
* **[RNF-02]**: Distribuição harmoniosa dos elementos do cabeçalho público evitando truncamento de textos longos.

### 15. Tour Interativo (Onboarding)
![Figura 15: Tour Interativo](../img/tutorial.png)

**Figura 15:** Guia de introdução para primeiros acessos.
* **[RF-21]**: Camada de destaque visual (overlay com tooltips integrados) que guia passo a passo a navegação dos usuários recém-cadastrados, apresentando as funções centrais.
* **[RNF-02]**: Posicionamento inteligente das caixas de explicação, assegurando que o modal não saia da área visível da tela, independentemente do dispositivo.

### 16. Sistema de Feedbacks Visuais
![Figura 16: Sistema de Feedbacks Visuais](../img/feedbacks1.png)
![Figura 16.1: Variações de Feedbacks](../img/Feedbacks2.png)

**Figura 16:** Notificações de sistema e indicadores de carregamento.
* **[RNF-10]**: Padronização da biblioteca de componentes (toasts temporários, barras de progresso e modais de erro/sucesso) para responder imediatamente a cada ação ou indisponibilidade de rede.
* **[RNF-02]**: Ajuste do posicionamento flutuante dos avisos (ex: cantos superiores no PC, fixos na base no celular) para que não interrompam o fluxo do usuário.

## Diagrama de Fluxo

<img width="1587" height="2245" alt="1" src="https://github.com/user-attachments/assets/d719aaf7-c95e-41a0-a822-aba64e2edd3d" />

## Wireframes

![Exemplo de Wireframe](../img/wireframe-example.png)

Os wireframes são protótipos utilizados no design de interfaces para representar a estrutura de um site e o relacionamento entre suas páginas. Eles funcionam como ilustrações do layout e da disposição dos elementos essenciais da interface.

**Nesta seção, é FUNDAMENTAL indicar, para CADA tela/wireframe proposto, QUAIS REQUISITOS estão sendo contemplados por ela.**

> **Links Úteis**:
> - [Protótipos vs Wireframes](https://www.nngroup.com/videos/prototypes-vs-wireframes-ux-projects/)
> - [Ferramentas de Wireframes](https://rockcontent.com/blog/wireframes/)
> - [MarvelApp](https://marvelapp.com/developers/documentation/tutorials/)
> - [Figma](https://www.figma.com/)
> - [Adobe XD](https://www.adobe.com/br/products/xd.html#scroll)
> - [Axure](https://www.axure.com/edu) (Licença Educacional)
> - [InvisionApp](https://www.invisionapp.com/) (Licença Educacional)
