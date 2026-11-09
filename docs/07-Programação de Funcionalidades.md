# Programação de Funcionalidades

<span style="color:red">Pré-requisitos: <a href="2-Especificação do Projeto.md"> Especificação do Projeto</a></span>, <a href="3-Projeto de Interface.md"> Projeto de Interface</a>, <a href="4-Metodologia.md"> Metodologia</a>, <a href="5-Arquitetura da Solução.md"> Arquitetura da Solução</a>

Nesta seção está descrita a implementação do **Pague Zero**, plataforma web que conecta estabelecimentos comerciais (mercados e drogarias) a beneficiários, permitindo a doação de produtos próximos do vencimento. Cada requisito funcional é relacionado aos artefatos de código produzidos e ao(à) aluno(a) responsável pelo desenvolvimento, conforme o Relatório de Participação e Contribuição da Etapa 4.

## Tecnologias utilizadas

- Microsoft Visual Studio (IDE de codificação)
- HTML, CSS e JavaScript (frontend) com Bootstrap (template responsivo)
- C# com ASP.NET Core MVC e Entity Framework Core (backend)
- SQL Server (base de dados), com versionamento do esquema por *migrations*
- Microsoft Azure (hospedagem do servidor, do banco de dados e do web app)
- GitHub (documentação e controle de versão)

## Estrutura do código-fonte

| Pasta | Conteúdo |
|-------|----------|
| `Controllers/` | Regras de negócio e rotas da aplicação (C#) |
| `Models/` | Entidades e `AppDbContext` (acesso ao banco) |
| `Views/` | Páginas e componentes Razor (HTML) |
| `Services/` | Serviços em segundo plano (resumos automáticos e exclusão automática) |
| `Classes/` | Criptografia, migração de segurança e enumerações globais |
| `Migrations/` | Histórico de alterações do banco de dados |
| `wwwroot/css`, `wwwroot/js` | Estilos e scripts do frontend |
| `wwwroot/manifest.json`, `service-worker.js` | Instalação como aplicativo (PWA) |

## Equipe

| Sigla | Aluno(a) |
|-------|----------|
| Emily | Emily Alves Costa |
| Gustavo | Gustavo Henrique Carvalho Ferreira |
| Kaique P | Kaique Gabriel da Silva Paiva |
| Kaique S | Kaique Silveira Sampaio |
| Kauan | Kauan de Sousa Vilaça |
| Luiz | Luiz Miguel de Lira Sá |

## Requisitos funcionais

| ID | Descrição do Requisito | Artefatos produzidos | Aluno(a) responsável |
|----|------------------------|----------------------|----------------------|
| RF-01 | A aplicação deve permitir que beneficiários cadastrem e gerenciem seus próprios perfis. | `Controllers/BeneficiariosController.cs`, `Controllers/PerfilController.cs`, `Models/Beneficiario.cs`, `Views/Beneficiarios/Create.cshtml`, `Views/Perfil/_FormPerfil.cshtml` | Kaique S |
| RF-02 | A aplicação deve permitir que representantes de estabelecimentos comerciais cadastrem e gerenciem seus próprios perfis. | `Controllers/EstabelecimentosController.cs`, `Models/Estabelecimento.cs`, `Views/Estabelecimentos/Create.cshtml`, `Views/Estabelecimentos/Ajustes.cshtml`, `wwwroot/js/mascaras.js` | Kauan |
| RF-03 | A aplicação deve permitir que beneficiários e estabelecimentos comerciais realizem autenticação (login) no sistema. | `Controllers/ContaController.cs`, `Models/LoginViewModel.cs`, `Views/Conta/Login.cshtml`, `Views/Beneficiarios/Login.cshtml`, `Views/Estabelecimentos/Login.cshtml`, `wwwroot/js/auth.js` | Kauan |
| RF-04 | A aplicação deve dividir a Home em duas páginas, uma que exiba apenas anúncios de mercados e outra que exiba apenas anúncios de drogarias. | `Controllers/HomeController.cs`, `Models/HomeViewModel.cs`, `Classes/Global.cs`, `Views/Home/Index.cshtml`, `wwwroot/css/home.css`, `wwwroot/js/home.js` | Emily |
| RF-05 | A aplicação deve permitir que estabelecimentos comerciais criem e gerenciem anúncios de doação com os campos obrigatórios definidos (produto, quantidade, categoria, vencimento, local de retirada, imagem, regra de retirada, quantidade por beneficiário e observações). | `Controllers/AnunciosController.cs`, `Models/Anuncio.cs`, `Views/Anuncios/Create.cshtml`, `Views/Anuncios/Edit.cshtml`, `Views/Anuncios/Delete.cshtml`, `Views/Anuncios/_FormAnuncio.cshtml`, `Views/Anuncios/_FormAnuncioScripts.cshtml`, `wwwroot/js/anuncio-form.js`, `wwwroot/css/anuncio.css` | Emily |
| RF-06 | A aplicação deve exibir o anúncio (incluindo as informações de retirada) criado pelo estabelecimento. | `Views/Shared/_CardAnuncio.cshtml`, `Views/Home/Index.cshtml`, `wwwroot/css/home.css` | Emily |
| RF-07 | A aplicação deve permitir que o beneficiário visualize um anúncio e seus detalhes (produto, quantidade, validade, regra de retirada, endereço, contato e avaliação do estabelecimento). | `Views/Anuncios/_AnuncioExpandido.cshtml`, `Views/Anuncios/Details.cshtml`, `Controllers/AnunciosController.cs` (`Details`), `wwwroot/js/painel-anuncio.js` | Luiz |
| RF-08 | A aplicação deve permitir que o beneficiário acesse a página do estabelecimento (imagem de perfil, contato, endereço, horário, catálogo de produtos ativos e nota) a partir de um anúncio ou pela barra de pesquisa da Home. | `Controllers/EstabelecimentosController.cs` (`Perfil`), `Views/Estabelecimentos/Perfil.cshtml`, `Views/Estabelecimentos/_FotoEstabelecimento.cshtml`, `Views/Anuncios/_PerfilEmbutido.cshtml`, `Views/Shared/_BarraBusca.cshtml` | Luiz |
| RF-09 | A aplicação deve permitir que o beneficiário adicione e remova itens em um carrinho. | `Controllers/CarrinhoController.cs` (`Adicionar`, `Remover`, `Painel`), `Models/Carrinho.cs`, `Models/CarrinhoItem.cs`, `Models/StatusItemCarrinho.cs`, `Views/Carrinho/_Carrinho.cshtml`, `wwwroot/js/carrinho.js`, `wwwroot/css/carrinho.css` | Gustavo |
| RF-10 | A aplicação deve gerar um código individual do carrinho para cada usuário e possibilitar a troca do mesmo. | `Controllers/CarrinhoController.cs` (`Trocar`, `GerarCodigoAsync`), `Models/Carrinho.cs` | Gustavo |
| RF-11 | A aplicação deve permitir que estabelecimentos comerciais confirmem a retirada de um produto validando o código do carrinho do usuário. | `Controllers/DoacaoController.cs` (`Index`, `Confirmar`), `Views/Doacao/Index.cshtml`, `Views/Doacao/_Doar.cshtml` | Emily |
| RF-12 | A aplicação deve atualizar a quantidade disponível do anúncio após a retirada do produto. | `Controllers/DoacaoController.cs` (`Confirmar`), `Models/Anuncio.cs` | Emily |
| RF-13 | A aplicação deve remover automaticamente da aplicação os anúncios de produtos cuja data de validade tenha sido atingida. | `Controllers/AnunciosController.cs` (marcação de anúncios vencidos), `Controllers/HistoricosController.cs` (`LimparAsync`), `Models/StatusProduto.cs` | Kauan |
| RF-14 | A aplicação deve enviar notificações aos usuários sobre eventos relevantes (doações, avaliações, segurança da conta e alteração de dados de perfil). | `Controllers/NotificacaoController.cs`, `Controllers/NotificacoesController.cs`, `Models/Notificacao.cs`, `Views/Notificacoes/Index.cshtml`, `Views/Shared/_Notificacoes.cshtml`, `Views/Shared/_PainelNotificacoes.cshtml`, `wwwroot/js/notificacoes.js`, `wwwroot/css/notificacoes.css` | Gustavo |
| RF-15 | A aplicação deve disponibilizar uma aba de relatórios individuais das ações do estabelecimento, com mecanismo de filtro. | `Controllers/NotificacoesController.cs`, `Views/Notificacoes/Index.cshtml`, `wwwroot/js/notificacoes-estabelecimento.js` | Luiz |
| RF-16 | A aplicação deve permitir que os beneficiários filtrem anúncios por categoria do estabelecimento, nome, localização, categoria do produto, nome do produto, vencimento próximo e requisito de retirada na Home, e por tipo de estabelecimento no carrinho e nas doações recebidas. | `Controllers/HomeController.cs`, `Views/Home/Index.cshtml`, `Views/Shared/_BarraBusca.cshtml`, `wwwroot/css/filtros.css`, `wwwroot/js/home.js`, `wwwroot/js/carrinho.js` | Kaique S |
| RF-17 | A aplicação deve ter uma tela para que o estabelecimento visualize o gráfico dos itens doados. | `Controllers/InsightsController.cs` (`Index`), `Views/Insights/Index.cshtml`, `wwwroot/js/insights.js`, `wwwroot/css/insights.css` | Kaique P |
| RF-18 | A aplicação deve permitir que beneficiários avaliem o estabelecimento após a confirmação da retirada, com nota de 1 a 5 estrelas e mensagem de texto. | `Controllers/AvaliacoesController.cs` (`Avaliar`), `Models/Avaliacao.cs`, `Models/AvaliacaoProduto.cs`, `wwwroot/js/avaliacoes.js`, `wwwroot/css/avaliacoes.css` | Kaique P |
| RF-19 | A aplicação deve exibir as avaliações individuais para o estabelecimento. | `Controllers/AvaliacoesController.cs` (`Quadro`), `Models/QuadroAvaliacoes.cs`, `Views/Avaliacoes/_Quadro.cshtml` | Kaique P |
| RF-20 | A aplicação deve permitir que estabelecimentos utilizem dados de anúncios anteriores para cadastrar novos anúncios por meio de um histórico. | `Controllers/AnunciosController.cs` (`Create` com `copiarDe`), `Views/Anuncios/_FormAnuncio.cshtml`, `wwwroot/js/anuncio-form.js` | Kauan |
| RF-21 | A aplicação deve permitir que o estabelecimento gere relatórios de doações por período, com total de anúncios cadastrados, doações efetivadas e produtos vencidos (exportação em PDF). | `Controllers/InsightsController.cs` (`GerarRelatorio`), `Views/Insights/Index.cshtml` | Kaique S |
| RF-22 | A aplicação deve exibir um histórico de anúncios doados. | `Controllers/DoacaoController.cs` (`Index`, carrega o histórico), `Views/Doacao/Index.cshtml`, `Models/CarrinhoItem.cs` | Kaique S |
| RF-23 | A aplicação deve disponibilizar um tour inicial de orientação de uso para todos os usuários recém-cadastrados. | `Views/Shared/_Introducao.cshtml`, `wwwroot/js/tour.js`, `wwwroot/js/introducao.js`, `wwwroot/css/tour.css`, `wwwroot/css/introducao.css` | Gustavo |
| RF-24 | A aplicação deve ter uma tela para que o usuário repita o tour inicial. | `Views/Estabelecimentos/Ajustes.cshtml` (aba Guia), `wwwroot/js/ajustes.js`, `wwwroot/js/tour.js` | Gustavo |
| RF-25 | A aplicação deve destacar anúncios em ordem crescente de vencimento. | `Views/Shared/_CardDestaque.cshtml`, `Controllers/HomeController.cs` (`Destaques`), `Views/Home/Index.cshtml`, `wwwroot/css/setas.css` | Luiz |
| RF-26 | A aplicação deve ter uma tela de ajustes para que o usuário modifique a exibição da interface (modos claro e escuro). | `Views/Estabelecimentos/Ajustes.cshtml` (aba Aparência), `wwwroot/js/tema-barra.js`, `wwwroot/js/ajustes.js`, `wwwroot/css/ajustes.css` | Kauan |
| RF-27 | A aplicação deve exibir no menu do Dashboard do estabelecimento um bloco de notas para anotações rápidas. | `Controllers/NotasController.cs`, `Models/Nota.cs`, `Views/Notas/Index.cshtml`, `wwwroot/js/notas.js`, `wwwroot/css/notas.css` | Kaique P |
| RF-28 | A aplicação deve exibir para o beneficiário o histórico de produtos recebidos. | `Controllers/CarrinhoController.cs` (`Doacao`), `Views/Carrinho/_DoacaoDetalhe.cshtml` | Kaique S |
| RF-29 | A aplicação deve ter integração com uma API para obter a localização atual do beneficiário para o filtro de local dos anúncios na Home, sempre requisitando a permissão do usuário. | `Controllers/HomeController.cs` (`Distancia`), `wwwroot/js/home.js`, `Views/Home/Index.cshtml`, `Models/Estabelecimento.cs` (latitude e longitude) | Luiz |
| RF-30 | A aplicação deve gerar um comprovante de doação e exibir para o estabelecimento e para o beneficiário. | `Views/Shared/_Comprovante.cshtml`, `Controllers/DoacaoController.cs` | Gustavo |
| RF-31 | A aplicação deve possibilitar o compartilhamento ou impressão do comprovante de doação. | `Views/Shared/_Comprovante.cshtml` (compartilhar e imprimir), `wwwroot/js/carrinho.js` | Emily |
| RF-32 | A aplicação deve exibir um gráfico de anúncios ativos permitindo filtrar a exibição por período. | `Controllers/InsightsController.cs`, `Views/Insights/Index.cshtml`, `wwwroot/js/insights.js` | Kaique P |

## Funcionalidades extras

Funcionalidades propostas e implementadas além do escopo inicial da especificação, ou que alteraram requisitos existentes. Todas foram desenvolvidas por **Gustavo**.

| ID | Funcionalidade | Requisito de referência | Artefatos produzidos | Aluno(a) responsável |
|----|----------------|-------------------------|----------------------|----------------------|
| EX-01 | Histórico para novos anúncios | RF-20 | `Controllers/AnunciosController.cs`, `Views/Anuncios/_FormAnuncio.cshtml` | Gustavo |
| EX-02 | Exportação em PDF nos Insights | RF-21 | `Controllers/InsightsController.cs`, `Views/Insights/Index.cshtml` | Gustavo |
| EX-03 | Histórico de doações | RF-22 | `Controllers/DoacaoController.cs`, `Views/Doacao/Index.cshtml` | Gustavo |
| EX-04 | Comprovante de doação (estabelecimento, data, hora, ID da transação e itens) | RF-30 | `Views/Shared/_Comprovante.cshtml` | Gustavo |
| EX-05 | Compartilhamento e impressão do comprovante | RF-31 | `Views/Shared/_Comprovante.cshtml` | Gustavo |
| EX-06 | Gráfico de anúncios ativos com filtro por período | RF-32 | `Controllers/InsightsController.cs`, `Views/Insights/Index.cshtml`, `wwwroot/js/insights.js` | Gustavo |
| EX-07 | Expansão dos filtros (tipo de estabelecimento no carrinho e nas doações recebidas) | RF-16 | `Controllers/HomeController.cs`, `wwwroot/js/carrinho.js`, `Views/Doacao/Index.cshtml` | Gustavo |
| EX-08 | Tela de introdução (tour) ao abrir a aplicação e acesso pela logo | RF-23 / RF-24 | `Views/Shared/_Introducao.cshtml`, `wwwroot/js/introducao.js`, `wwwroot/js/tour.js`, `wwwroot/css/introducao.css` | Gustavo |
| EX-09 | Aviso de cookies e aba institucional (Política de Privacidade, LGPD e contato) | - | `Views/Shared/_CookieConsentPartial.cshtml`, `Views/Shared/_Privacidade.cshtml`, `Views/Home/Privacy.cshtml`, `wwwroot/js/aviso-dados.js`, `wwwroot/css/aviso-dados.css` | Gustavo |
| EX-10 | Agrupamento de doações por transação efetivada | RF-28 | `Controllers/CarrinhoController.cs`, `Views/Carrinho/_DoacaoDetalhe.cshtml` | Gustavo |
| EX-11 | Comentários em avaliações (editar, responder e reagir com "Gostei") | RF-18 / RF-19 | `Controllers/AvaliacoesController.cs`, `Models/ReacaoAvaliacao.cs`, `Views/Avaliacoes/_Quadro.cshtml`, `wwwroot/js/avaliacoes.js` | Gustavo |
| EX-12 | Denúncias e penalidades (exclusão automática, suspensão de 7 dias e banimento) | - | `Controllers/DenunciasController.cs`, `Services/ExclusaoAutomaticaService.cs`, `Models/DenunciaComentario.cs`, `Models/DenunciaEstabelecimento.cs`, `Models/ComentarioRemovido.cs` | Gustavo |
| EX-13 | Filtros de avaliações (respondidas/não respondidas e por nota) | RF-19 | `Controllers/AvaliacoesController.cs`, `Models/QuadroAvaliacoes.cs`, `Views/Avaliacoes/_Quadro.cshtml` | Gustavo |
| EX-14 | Sub-abas de Insights (Doações, Anúncios, Acessos e Avaliações) com período padrão configurável | RF-04 / RF-17 | `Controllers/InsightsController.cs`, `Views/Insights/Index.cshtml`, `wwwroot/js/insights.js`, `wwwroot/css/insights.css` | Gustavo |
| EX-15 | Layout "Meus Anúncios" alternável entre Perfil e Lista | - | `Views/Anuncios/Index.cshtml`, `Views/Anuncios/_PainelAnuncio.cshtml`, `wwwroot/css/anuncio.css` | Gustavo |
| EX-16 | Notas com sub-notas e criptografia de dados sensíveis | RF-27 / RNF-03 | `Controllers/NotasController.cs`, `Classes/Criptografia.cs`, `Classes/MigracaoSeguranca.cs`, `Migrations/20261108173419_CriptografiaDados.cs`, `Migrations/20261108014749_Hash-Senha-Confirmada.cs` | Gustavo |
| EX-17 | Geolocalização dinâmica (navegador e preenchimento manual de latitude e longitude) | RF-29 | `Controllers/HomeController.cs`, `wwwroot/js/home.js`, `Views/Estabelecimentos/Create.cshtml`, `Views/Estabelecimentos/Ajustes.cshtml` | Gustavo |
| EX-18 | Confirmação de senha para editar dados do perfil | - | `Controllers/PerfilController.cs`, `Controllers/EstabelecimentosController.cs`, `Views/Perfil/_FormPerfil.cshtml` | Gustavo |
| EX-19 | Configurações avançadas de menu (fixo/flutuante, esquerda/direita e quadro de notas) | RF-26 | `Views/Shared/_Menu.cshtml`, `Views/Shared/_LayoutPainel.cshtml`, `wwwroot/js/menu.js`, `wwwroot/js/menu-ajustes.js`, `wwwroot/js/menu-retrato.js`, `wwwroot/css/menu.css`, `wwwroot/css/paisagem.css` | Gustavo |
| EX-20 | Limpeza automática de históricos (30 dias, 90 dias ou nunca) | - | `Controllers/HistoricosController.cs`, `Controllers/NotificacoesController.cs` (`SalvarPrazo`) | Gustavo |
| EX-21 | Resumos automáticos (diário, semanal, mensal e anual) em notificações | - | `Services/ResumoInsightsService.cs` | Gustavo |
| EX-22 | Instalação multiplataforma (PWA e executável para Windows) | - | `wwwroot/manifest.json`, `wwwroot/service-worker.js`, `wwwroot/offline.html`, `wwwroot/js/instalar.js`, `wwwroot/downloads/PagueZero.exe` | Gustavo |
| EX-23 | Pesquisa global em todas as abas (modo paisagem) | - | `Views/Shared/_LayoutPainel.cshtml`, `wwwroot/js/painel.js` | Gustavo |
| EX-24 | Hospedagem e integração com o Microsoft Azure | - | `Dockerfile`, `Program.cs`, `appsettings.json` | Gustavo |
| EX-25 | Alertas em pop-ups visuais para notificações e ações críticas | RNF-07 | `Program.cs` (Notyf), `wwwroot/css/popups.css`, `wwwroot/js/confirmar-limpar.js` | Gustavo |
| EX-26 | Ações rápidas externas (endereço abre o Google Maps e telefone abre o discador) | - | `Views/Estabelecimentos/Perfil.cshtml`, `Views/Anuncios/_PerfilEmbutido.cshtml` | Gustavo |
| EX-27 | Foto de perfil para beneficiários | RF-01 | `Models/Beneficiario.cs`, `Controllers/PerfilController.cs`, `Views/Perfil/_FormPerfil.cshtml` | Gustavo |
| EX-28 | Botão "Limpar notificações" (com confirmação) no painel do beneficiário | - | `Controllers/NotificacaoController.cs` (`Limpar`), `Views/Shared/_PainelNotificacoes.cshtml` | Gustavo |

# Instruções de acesso

**Link da aplicação:** https://paguezero.azurewebsites.net

**Usuários de teste**

| Perfil | Usuário (login) | Senha |
|--------|-----------------|-------|
| Estabelecimento (Supermercados Brasil) | doacao@supermercadosbrasil.com | abc.1234 |
| Estabelecimento (Farmácia Mineira) | doacao@farmaciamineira.com | abc.1234 |
| Beneficiário | usuarioteste ou teste@usuario.com | 1234 |
