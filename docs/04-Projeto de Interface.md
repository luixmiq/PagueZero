# Projeto de Interface

## Diagrama de Fluxo

<img width="1587" height="2245" alt="Diagrama de Fluxo - Beneficiário e Entidade Parceira" src="https://github.com/user-attachments/assets/d719aaf7-c95e-41a0-a822-aba64e2edd3d" />

<img width="1587" height="2245" alt="Fluxograma Pague Zero - Estabelecimento Comercial" src="https://github.com/user-attachments/assets/aefa35b2-e474-469f-b0b7-115a3c03376d" />

Diagrama de fluxo geral de navegação do usuário na aplicação Pague Zero.

---


## Projeto de Interface

![Capa do Projeto de Interface](img/capa%20projeto%20interface.gif)

🔗 [Acesse o Protótipo Interativo no Figma](https://www.figma.com/proto/1oTZHKFJgng8DDe31Nm6lT/Projeto-de-interface-Pague-Zero?node-id=0-1&t=bk8pqPitw8OonUeP-1)

A elaboração da interface da plataforma **Pague Zero** foi conduzida com o objetivo central de traduzir os requisitos funcionais, não funcionais e as histórias de usuário — mapeados na documentação de especificação — em uma experiência de uso fluida, intuitiva e acessível.

Para atender às necessidades dos diferentes perfis de usuários (Beneficiários, Estabelecimentos Comerciais e Entidades Parceiras), o design foi estruturado focando na clareza das informações e na eficiência das jornadas de navegação, como a reserva e a retirada de doações. Do ponto de vista técnico e não funcional, toda a aplicação foi projetada sob o princípio do Design Responsivo (Mobile First), garantindo a integridade do layout em diferentes resoluções e dispositivos (**RNF-02**), além de prever estados de feedback visual claros para o usuário (**RF-23**) e opções de acessibilidade visual, como o suporte a temas claro e escuro (**RF-24** e **RNF-06**).

Abaixo, apresentamos as principais telas do sistema e a discussão detalhada de como cada interface foi construída para satisfazer e executar os requisitos estipulados no projeto.

---

## Wireframes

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

### 10. Painel Inicial do Estabelecimento Comercial
![Figura 10: Home do Estabelecimento](img/home%20do%20usuario%20estabelecimento.png)

**Figura 10:** Dashboard principal sob a visão do lojista autenticado.
* **[RF-04]**: Mecanismo que reconhece o estabelecimento comercial autenticado e exibe diretamente sua página de gerenciamento de forma direta após o login.
* **[RNF-02]**: Painel estruturado para exibir dados e métricas de forma legível em smartphones ou computadores.

### 11. Cadastro de Produtos e Histórico
![Figura 11: Cadastro de Produtos e Histórico](img/cadastro%20de%20produtos.png)

**Figura 11:** Ferramentas de criação de anúncios e gestão de histórico.
* **[RF-05]**: Formulário para criação e gerenciamento de anúncios de doação contendo campos obrigatórios (produto, quantidade, categoria, validade em até 48h, local de retirada, upload de imagem PNG e limites por perfil).
* **[RF-20]**: Exibição de uma lista interativa contendo o histórico de anúncios da loja, com filtros por situação (ativos, doados e vencidos).
* **[RNF-02]**: Adaptação de tabelas e formulários para garantir preenchimento ergonômico em dispositivos móveis.

### 12. Confirmação de Doação e Relatórios
![Figura 12: Confirmação de Doação e Relatórios](img/doa%C3%A7%C3%A3o%20e%20historico%20de%20doa%C3%A7%C3%B5es.png)

**Figura 12:** Interface para validação de vouchers e geração de relatórios.
* **[RF-11]**: Funcionalidade de validação do voucher apresentado pelo beneficiário ou entidade parceira para confirmar a retirada física.
* **[RF-12]**: Atualização imediata do estoque após a confirmação da retirada.
* **[RF-19]**: Componente para seleção de período e geração de relatórios contendo anúncios cadastrados, doações efetivadas e produtos vencidos.
* **[RNF-02]**: Layout simplificado para garantir agilidade na conferência de balcão.

### 13. Perfil Público do Estabelecimento e Reputação
![Figura 13: Perfil Público do Estabelecimento](img/perfil%20publico%20estabelecimento.png)

**Figura 13:** Exibição da nota de avaliação do local.
* **[RF-18]**: Exibição da nota média acumulada de avaliações (escala de 1 a 5 estrelas) recebidas pelo estabelecimento comercial após as retiradas.
* **[RNF-02]**: Distribuição harmoniosa dos elementos visuais evitando truncamento de textos longos em telas menores.

### 14. Tour Interativo (Onboarding)
![Figura 14: Tour Interativo](img/tutorial.png)

**Figura 14:** Guia de orientação inicial.
* **[RF-21]**: Camada de tour inicial de orientação disponibilizada para guiar os usuários recém-cadastrados pelas funções centrais da aplicação.
* **[RNF-02]**: Posicionamento inteligente das caixas explicativas para garantir que permaneçam visíveis em qualquer resolução.

### 15. Sistema de Feedbacks Visuais
![Figura 15: Sistema de Feedbacks Visuais](img/feedbacks1.png)
![Figura 15.1: Variações de Feedbacks](img/Feedbacks2.png)

**Figura 15:** Notificações de sistema e indicadores de estado.
* **[RF-23]**: Apresentação de mensagens e alertas visuais/textuais para notificar o usuário sobre os estados de erro, sucesso, carregamento, expiração e indisponibilidade das operações.
* **[RNF-02]**: Posicionamento responsivo dos avisos para não interromper a navegação principal do usuário.
