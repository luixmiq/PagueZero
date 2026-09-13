# Registro de Testes de Software

<span style="color:red">Pré-requisitos: <a href="3-Projeto de Interface.md"> Projeto de Interface</a></span>, <a href="8-Plano de Testes de Software.md"> Plano de Testes de Software</a>

Para cada caso de teste definido no Plano de Testes de Software, realize o registro das evidências dos testes feitos na aplicação pela equipe, que comprovem que o critério de êxito foi alcançado (ou não!!!). Para isso, utilize uma ferramenta de captura de tela que mostre cada um dos casos de teste definidos (obs.: cada caso de teste deverá possuir um vídeo do tipo _screencast_ para caracterizar uma evidência do referido caso).

| **Caso de Teste** 	| **CT01 – Cadastrar perfil** 	|
|:---:	|:---:	|
|	Requisito Associado 	| RF-00X - A aplicação deve apresentar, na página principal, a funcionalidade de cadastro de usuários para que esses consigam criar e gerenciar seu perfil. |
|Registro de evidência | www.teste.com.br/drive/ct-01 |

| **Caso de Teste** 	| **CT02 – Realizar login** 	|
|:---:	|:---:	|
|	Requisito Associado 	| RF-00Y - A aplicação deve permitir que um usuário previamente cadastrado faça login |
|Registro de evidência | www.teste.com.br/drive/ct-02 |

## Relatório de testes de software

Apresente e discuta detalhadamente os resultados obtidos nos testes realizados, destacando tanto os pontos fortes quanto as fragilidades identificadas na solução. Explique como os aspectos positivos contribuem para o desempenho e a usabilidade do sistema, e como os pontos fracos impactam sua eficácia.

Descreva as principais falhas detectadas durante os testes, fornecendo exemplos concretos e evidências que sustentem essas observações. Explicite os impactos dessas falhas na experiência do usuário, na funcionalidade do sistema e nos objetivos do projeto.

Com base nessas análises, detalhe as estratégias que o grupo pretende adotar para corrigir as deficiências e aprimorar a solução nas próximas iterações. Inclua ações específicas, como ajustes no código, modificações na interface, otimizações de desempenho ou melhorias na acessibilidade e usabilidade.

Por fim, apresente e/ou proponha as melhorias a partir dos testes realizados, destacando os ganhos obtidos e como essas alterações contribuem para a evolução do projeto.

# Casos de Teste (CT)

O plano a seguir detalha a execução passo a passo para a validação sistêmica do protótipo, garantindo a integridade dos fluxos cruzados entre Estabelecimento e Cliente.

---

**RF-01:** A aplicação deve permitir que pessoas físicas cadastrem e gerenciem seus próprios perfis de usuário.

| ID | Título do Teste | Pré-condição | Passos para Execução | Resultado Esperado |
| :--- | :--- | :--- | :--- | :--- |
| CT-01 | Cadastro Cliente PF dados válidos | Nenhuma | 1. Clicar em Criar Conta (quando em modo retrato)<br>2. Preencher dados<br>3. Confirmar | Conta criada, login automático efetuado, Tour Inicial exibido na tela. |
| CT-02 | Cadastro Cliente PF dados inválidos | Nenhuma | 1. Clicar em Criar Conta (quando em modo retrato)<br>2. Preencher CPF<br>3. Confirmar | A aplicação deve informar dados inválidos e rejeitar os dados. |
| CT-03 | Cadastro Cliente PF dados em branco | Nenhuma | 1. Clicar em Criar Conta (quando em modo retrato)<br>2. Selecionar Pessoa Física<br>3. Não Preencher CPF<br>4. Confirmar | A aplicação deve informar para digitar os dados. |
| CT-04 | Fazer login com dados corretos como Cliente PF | Conta cadastrada | 1. Clicar em Login (quando em modo retrato)<br>3. Preencher com dados corretos<br>4. Confirmar | A aplicação deve efetuar o login com sucesso. |
| CT-05 | Fazer login com dados incorretos como Cliente PF | Conta cadastrada | 1. Clicar em Login (quando em modo retrato)<br>3. Preencher com dados incorretos<br>4. Confirmar | A aplicação deve impedir efetuar o login com sucesso. |
| CT-06 | Edição de dados de perfil | Estar logado | 1. Clicar em Editar Conta<br>3. Preencher com novos dados<br>4. Confirmar | A aplicação deve atualizar os dados editados. |
| CT-07 | Exclusão de conta com senha correta | Estar logado | 1. Clicar em Conta<br>3. Clicar em Editar<br>4. Clicar em Excluir Conta<br>5. Digitar senha correta<br>6. Confirmar exclusão | A aplicação deve excluir a conta com sucesso. |
| CT-08 | Exclusão de conta com senha incorreta | Estar logado | 1. Clicar em Conta<br>3. Clicar em Editar<br>4. Clicar em Excluir Conta<br>5. Digitar senha incorreta<br>6. Confirmar exclusão | A aplicação deve informar que a senha está incorreta e impedir a exclusão da conta. |

---

**RF-02:** A aplicação deve permitir que os administradores dos estabelecimentos comerciais cadastrem e gerenciem seus próprios perfis de usuário.

| ID | Título do Teste | Pré-condição | Passos para Execução | Resultado Esperado |
| :--- | :--- | :--- | :--- | :--- |
| CT-09 | Cadastro Administrador com dados válidos | Nenhuma | 1. Clicar em Criar Conta (quando em modo retrato)<br>2. Selecionar Estabelecimento<br>3. Preencher dados e CNPJ<br>4. Confirmar | Conta criada, login automático efetuado, Tour Inicial exibido na tela. |
| CT-10 | Cadastro Administrador com dados inválidos | Nenhuma | 1. Clicar em Criar Conta (quando em modo retrato)<br>2. Selecionar Estabelecimento<br>3. Preencher dados<br>4. Confirmar | A aplicação deve informar os dados inválidos e impedir a criação de contas. |
| CT-11 | Cadastro Administrador com dados em branco | Nenhuma | 1. Clicar em Criar Conta (quando em modo retrato)<br>2. Selecionar Estabelecimento<br>4. Confirmar | A aplicação deve informar para digitar os dados. |
| CT-12 | Fazer login com dados corretos como Administrador | Conta cadastrada | 1. Clicar em Login (quando em modo retrato)<br>3. Preencher com dados corretos<br>4. Confirmar | A aplicação deve efetuar o login com sucesso. |
| CT-13 | Fazer login com dados incorretos como Administrador | Conta cadastrada | 1. Clicar em Login (quando em modo retrato)<br>3. Preencher com dados incorretos<br>4. Confirmar | A aplicação deve impedir efetuar o login com sucesso. |
| CT-14 | Edição de dados de perfil | Estar logado | 1. Clicar em Conta<br>2. Editar Conta<br>3. Preencher com novos dados<br>4. Confirmar | A aplicação deve atualizar os dados editados. |
| CT-15 | Exclusão de conta com senha incorreta | Estar logado | 1. Clicar em Conta<br>3. Clicar em Editar<br>4. Clicar em Excluir Conta<br>5. Digitar senha incorreta<br>6. Confirmar exclusão | A aplicação deve informar que a senha está incorreta e impedir a exclusão da conta. |
| CT-16 | Exclusão de conta com senha correta | Estar logado | 1. Clicar em Conta<br>3. Clicar em Editar<br>4. Clicar em Excluir Conta<br>5. Digitar senha correta<br>6. Confirmar exclusão | A aplicação deve excluir a conta com sucesso. |

---

**RF-03:** A aplicação deve permitir que ONGs e entidades parceiras cadastrem e gerenciem seus próprios perfis de usuário.

| ID | Título do Teste | Pré-condição | Passos para Execução | Resultado Esperado |
| :--- | :--- | :--- | :--- | :--- |
| CT-17 | Cadastro Cliente ONG dados válidos | Nenhuma | 1. Clicar em Criar Conta (quando em modo retrato)<br>2. Selecionar ONG<br>3. Preencher dados<br>4. Confirmar | Conta criada, login automático efetuado, Tour Inicial exibido na tela. |
| CT-18 | Cadastro Cliente ONG dados inválidos | Nenhuma | 1. Clicar em Criar Conta (quando em modo retrato)<br>2. Selecionar ONG<br>3. Preencher dados<br>4. Confirmar | A aplicação deve informar dados inválidos e rejeitar os dados. |
| CT-19 | Cadastro Cliente ONG dados em branco | Nenhuma | 1. Clicar em Criar Conta (quando em modo retrato)<br>2. Selecionar ONG<br>3. Não preencher dados<br>4. Confirmar | A aplicação deve informar para digitar os dados. |
| CT-20 | Fazer login com dados corretos como ONG | Conta cadastrada | 1. Clicar em Login (quando em modo retrato)<br>3. Preencher com dados corretos<br>4. Confirmar | A aplicação deve efetuar o login com sucesso. |
| CT-21 | Fazer login com dados incorretos como ONG | Conta cadastrada | 1. Clicar em Login (quando em modo retrato)<br>3. Preencher com dados incorretos<br>4. Confirmar | A aplicação deve impedir efetuar o login com sucesso. |
| CT-22 | Edição de dados de perfil | Estar logado | 1. Clicar em Conta<br>2. Clicar em Editar Conta<br>3. Preencher com novos dados<br>4. Confirmar | A aplicação deve atualizar os dados editados. |
| CT-23 | Exclusão de conta com senha incorreta | Estar logado | 1. Clicar em Conta<br>2. Clicar em Editar<br>3. Clicar em Excluir Conta<br>4. Digitar senha incorreta<br>5. Confirmar exclusão | A aplicação deve informar que a senha está incorreta e impedir a exclusão da conta. |
| CT-24 | Exclusão de conta com senha correta | Estar logado | 1. Clicar em Conta (quando em modo retrato)<br>2. Clicar em Editar<br>3. Clicar em Excluir Conta<br>4. Digitar senha correta<br>5. Confirmar exclusão | A aplicação deve excluir a conta com sucesso. |

---

**RF-04:** Ao efetuar login como estabelecimento, a aplicação deve exibir automaticamente, como página inicial (home), a página da loja correspondente ao estabelecimento autenticado.

| ID | Título do Teste | Pré-condição | Passos para Execução | Resultado Esperado |
| :--- | :--- | :--- | :--- | :--- |
| CT-25 | Login estabelecimento | Fazer login como estabelecimento | 1. Clicar em conta (quando em modo retrato)<br>2. Clicar em Login<br>3. Preencher dados de login<br>4. Confirmar | A aba home deve exibir a página da loja do estabelecimento logado. |

---

**RF-05:** A aplicação deve permitir que estabelecimentos comerciais criem e gerenciem anúncios de doação informando de forma obrigatória: nome do produto; quantidade (deve ser maior que zero); categoria (selecionar opções); data de vencimento (faltando no máximo 48 horas para o vencimento); local de retirada (extraído do endereço cadastrado na conta do estabelecimento); imagem (no máximo 1, em png, via arquivo); Regra para retirada do produto (apresentação de documentos como: CPF ou CAD Único, entre outros - opcional); quantidade por pessoa física; quantidade por ONG; observações (escrita livre não obrigatória).

| ID | Título do Teste | Pré-condição | Passos para Execução | Resultado Esperado |
| :--- | :--- | :--- | :--- | :--- |
| CT-26 | Cadastro de anúncios com dados corretos | Estar logado como estabelecimento | 1. Clicar na tela administrativa (quando em modo retrato)<br>2. Clicar em Novo Anúncio<br>3. Preencher dados de anúncio<br>4. Clicar em Postar | A aplicação deve publicar o anúncio. |
| CT-27 | Cadastro de anúncios com dados incorretos | Estar logado como estabelecimento | 1. Clicar na tela administrativa (quando em modo retrato)<br>2. Clicar em Novo Anúncio<br>3. Preencher dados de anúncio<br>4. Clicar em Postar | A aplicação não deve permitir o clique no botão "Postar". |
| CT-28 | Cancelamento de criação de anúncio | Estar logado como estabelecimento | 1. Clicar na tela administrativa (quando em modo retrato)<br>2. Clicar em Novo Anúncio<br>3. Preencher dados de anúncio<br>4. Clicar em Postar | A aplicação deve cancelar o anúncio. |

---

**RF-06:** A aplicação deve exibir, ao clicar no anúncio, os detalhes do produto, quantidade disponível, validade, documento exigido, endereço, contato e opção de reserva e avaliação do estabelecimento.

| ID | Título do Teste | Pré-condição | Passos para Execução | Resultado Esperado |
| :--- | :--- | :--- | :--- | :--- |
| CT-29 | Visualização dos detalhes do anúncio | Existir anúncio já criado | 1. Acessar a categoria de anúncios<br>2. Clicar em anúncio | A aplicação deve exibir os detalhes do produto, quantidade disponível, validade, documento exigido, endereço e contato. |

---

**RF-07:** A aplicação deve permitir que clientes acessem a página de um estabelecimento a partir de um anúncio.

| ID | Título do Teste | Pré-condição | Passos para Execução | Resultado Esperado |
| :--- | :--- | :--- | :--- | :--- |
| CT-30 | Acessar página do Estabelecimento por filtro | Existir estabelecimento | 1. Pesquisar nome do estabelecimento<br>2. Clicar no estabelecimento desejado | A aplicação deve direcionar o cliente para a página do estabelecimento. |
| CT-31 | Acessar página do Estabelecimento por anúncio | Existir estabelecimento e anúncio | 1. Selecionar anúncio<br>2. Clicar no ícone de estabelecimento | A aplicação deve direcionar o cliente para a página do estabelecimento correspondente ao anúncio. |

---

**RF-08:** A aplicação deve disponibilizar aos clientes um carrinho contendo os itens selecionados.

| ID | Título do Teste | Pré-condição | Passos para Execução | Resultado Esperado |
| :--- | :--- | :--- | :--- | :--- |
| CT-32 | Adicionar item ao carrinho | Cliente logado e item disponível | 1. Acessar anúncio<br>2. Selecionar um item<br>3. Clicar em "Adicionar ao carrinho" | A aplicação adiciona o item no carrinho e fica disponível para visualização. |
| CT-33 | Visualizar itens do carrinho | Cliente logado e com item adicionado | 1. Acessar carrinho | A aplicação permite a visualização dos itens. |
| CT-34 | Adicionar múltiplos itens ao carrinho | Cliente logado e itens disponíveis | 1. Acessar anúncio<br>2. Selecionar itens<br>3. Clicar em "Adicionar ao carrinho" | O carrinho apresenta corretamente todos os itens selecionados. |
| CT-35 | Remover item do carrinho | Cliente logado e com itens no carrinho | 1. Acessar anúncio<br>2. Selecionar itens<br>3. Clicar no ícone da lixeira | O item selecionado deve ser removido do carrinho. |
| CT-36 | Adicionar ao carrinho uma quantidade maior que o permitido do mesmo anúncio | Cliente logado | 1. Clicar em adicionar item pelo botão '+' no card do anúncio | A aplicação mostra um aviso de erro e informa que o usuário já reservou a quantidade máxima permitida para aquele anúncio. |

---

**RF-09:** A aplicação deve permitir que o usuário confirme a retirada dos produtos adicionados ao carrinho.

| ID | Título do Teste | Pré-condição | Passos para Execução | Resultado Esperado |
| :--- | :--- | :--- | :--- | :--- |
| CT-37 | Confirmar retirada dos produtos do carrinho | Cliente logado e com itens no carrinho | 1. Acessar o carrinho.<br>2. Conferir os produtos selecionados.<br>3. Clicar em "Confirmar retirada".<br>4. Confirmar a operação. | O sistema confirma a retirada dos produtos selecionados e registra a solicitação de retirada. |
| CT-38 | Tentar confirmar retirada com carrinho vazio | Cliente logado e com o carrinho vazio | 1. Acessar o carrinho.<br>2. Tentar confirmar a retirada. | O sistema não permite a confirmação e informa que não há produtos no carrinho. |
| CT-39 | Cancelar confirmação da retirada com produtos no carrinho | Cliente logado e com produtos no carrinho | 1. Acessar o carrinho.<br>2. Clicar em "Confirmar retirada".<br>3. Cancelar a confirmação. | A retirada não é confirmada e os produtos permanecem no carrinho. |

---

**RF-10:** A aplicação deve gerar um voucher individual após a confirmação da retirada do produto, com data de validade de 24 horas.

| ID | Título do Teste | Pré-condição | Passos para Execução | Resultado Esperado |
| :--- | :--- | :--- | :--- | :--- |
| CT-40 | Gerar voucher após confirmação da retirada | Cliente logado e com produto no carrinho | 1. Acessar o carrinho.<br>2. Confirmar a retirada do produto.<br>3. Acessar os vouchers.<br>4. Apertar em "Confirmar". | O sistema gera um voucher individual para cada tipo de produto. |
| CT-41 | Verificar validade do voucher | Cliente possui um voucher gerado após a confirmação | 1. Acessar o voucher.<br>2. Verificar a data e horário de validade. | O voucher apresenta validade de 24h. |
| CT-42 | Verificar voucher da retirada | Cliente confirma a retirada de um produto | 1. Confirmar a retirada.<br>2. Consultar o voucher gerado. | O sistema gera um voucher individual, associado à retirada realizada pelo cliente. |
| CT-43 | Voucher após expiração | Cliente possui um voucher cuja validade de 24 horas foi atingida | 1. Acessar o voucher após o prazo de 24 horas. | O voucher é considerado expirado e não pode mais ser utilizado para a retirada. |

---

**RF-11:** A aplicação deve permitir que estabelecimentos comerciais confirmem a retirada de uma reserva por meio do voucher.

| ID | Título do Teste | Pré-condição | Passos para Execução | Resultado Esperado |
| :--- | :--- | :--- | :--- | :--- |
| CT-44 | Confirmar retirada com voucher válido | Estar logado como estabelecimento e cliente deve possuir voucher válido | 1. Clicar em gerência (perfil do estabelecimento)<br>2. Clicar na aba 'Doar'<br>3. Digitar o número do voucher no campo de preenchimento<br>4. Clicar em 'Doar' para finalizar | O sistema valida o voucher e confirma a retirada da reserva. |
| CT-45 | Confirmar retirada com voucher inválido | Estar logado como estabelecimento e cliente possuir um voucher inválido | 1. Clicar em gerência (perfil do estabelecimento)<br>2. Clicar na aba 'Doar'<br>3. Digitar o número do voucher no campo de preenchimento<br>4. Clicar em 'Doar' para finalizar | O sistema não valida o voucher e informa que é inválido. |
| CT-46 | Confirmar retirada com voucher expirado | Estar logado como estabelecimento e cliente possui um voucher fora do prazo de validade | 1. Clicar em gerência (perfil do estabelecimento)<br>2. Clicar na aba 'Doar'<br>3. Digitar o número do voucher no campo de preenchimento<br>4. Clicar em 'Doar' para finalizar | O sistema não valida o voucher e informa que está expirado. |
| CT-47 | Confirmação da retirada com o voucher já utilizado | Estar logado como Estabelecimento e o cliente possuir um voucher já utilizado | 1. Clicar em gerência (perfil do estabelecimento)<br>2. Clicar na aba 'Doar'<br>3. Digitar o número do voucher no campo de preenchimento<br>4. Clicar em 'Doar' para finalizar | O sistema não valida o voucher e informa como "voucher incorreto". |

---

**RF-12:** A aplicação deve atualizar a quantidade disponível do anúncio após a confirmação de uma reserva.

| ID | Título do Teste | Pré-condição | Passos para Execução | Resultado Esperado |
| :--- | :--- | :--- | :--- | :--- |
| CT-48 | Atualização da quantidade disponível do anúncio | Estar logado como cliente | 1. Adicionar produto ao carrinho clicando no botão '+'<br>2. Abrir o carrinho (se estiver em modo retrato)<br>3. Reservar o produto, clicando no botão 'reservar'. | A quantidade de produtos para o anúncio específico diminui na mesma quantidade que foi reservada. |

---

**RF-13:** A aplicação deve retirar automaticamente dos anúncios disponíveis os produtos que atingirem a data de vencimento.

| ID | Título do Teste | Pré-condição | Passos para Execução | Resultado Esperado |
| :--- | :--- | :--- | :--- | :--- |
| CT-49 | Exclusão de anúncio de produto vencido | Anúncio ser criado | 1. A data de validade mencionada no produto já passou | A aplicação remove o anúncio permanentemente. |

---

**RF-14:** A aplicação deve notificar: Clientes: quando um voucher for criado, estiver próximo de expirar ou for invalidado; Estabelecimentos: quando um produto for cadastrado; Todos: quando ocorrer alteração da senha de sua conta.

| ID | Título do Teste | Pré-condição | Passos para Execução | Resultado Esperado |
| :--- | :--- | :--- | :--- | :--- |
| CT-50 | Notificação de criação de voucher | Login como cliente | 1. Adicionar um produto ao carrinho<br>2. Acessar o carrinho<br>3. Clicar no botão 'reservar' no anúncio desejado | A aplicação notifica que o produto do anúncio foi reservado e o voucher foi gerado. |
| CT-51 | Notificação de voucher expirando | Login como cliente | 1. Adicionar um produto ao carrinho<br>2. Acessar o carrinho<br>3. Clicar no botão 'reservar' no anúncio desejado<br>4. Faltar menos de 6 horas pro voucher expirar | A aplicação notifica que o voucher está expirando. |
| CT-52 | Notificação de voucher invalidado ou deletado | Login como cliente | 1. Adicionar um produto ao carrinho<br>2. Acessar o carrinho<br>3. Clicar no botão 'reservar' no anúncio desejado<br>4. O voucher ser invalidado por algum dos motivos a seguir:<br>- Tempo de validade do voucher (24h) expirado;<br>- Voucher removido pelo estabelecimento | A aplicação notifica o nome do produto do anúncio e notifica que o voucher foi invalidado ou excluído. |
| CT-53 | Notificação de cadastramento de produto | Login como estabelecimento | 1. Clicar na tela administrativa (quando em modo retrato)<br>2. Clicar em Novo Anúncio<br>3. Preencher dados de anúncio<br>4. Clicar em 'Postar' | A aplicação notifica que o anúncio foi criado e informa o nome do mesmo. |
| CT-54 | Notificação de alteração de senha | Login como usuário | 1. Clicar em Conta<br>2. Clicar em Editar Conta<br>3. Digitar a nova senha<br>4. Digitar a senha atual<br>5. Confirmar | A aplicação notifica que a senha foi alterada. |

---

**RF-15:** A aplicação deve exibir a página do estabelecimento contendo foto de perfil principal, informações de contato e endereço, horário de funcionamento e catálogo de produtos.

| ID | Título do Teste | Pré-condição | Passos para Execução | Resultado Esperado |
| :--- | :--- | :--- | :--- | :--- |
| CT-55 | Exibição da página de anúncios do estabelecimento | A aplicação ter algum estabelecimento cadastrado | 1. Clicar num anúncio<br>2. Clicar no ícone da loja<br>ou<br>1. Pesquisar o nome de algum estabelecimento<br>2. Clicar na opção que aparecer | A aplicação exibe a página do estabelecimento contendo foto de perfil principal, informações de contato e endereço, horário de funcionamento e catálogo de produtos. |

---

**RF-16:** A aplicação deve permitir que clientes filtrem anúncios por: categoria de estabelecimento (mercados ou drogarias); estabelecimento (nome); localização (pesquisar endereço); categoria do produto (alimento, higiene, bebida, petshop / medicamentos, curativos e cosméticos); nome do produto; vencimento próximo; documento exigido (CPF, CAD Único, etc.).

| ID | Título do Teste | Pré-condição | Passos para Execução | Resultado Esperado |
| :--- | :--- | :--- | :--- | :--- |
| CT-56 | Filtragem de anúncios | Terem anúncios cadastrados no sistema | 1. Clicar em algum filtro<br>2. Selecionar a opção de filtragem na lista em popup que abrir | A aplicação irá filtrar a exibição de anúncios para exibir apenas os que corresponderem ao filtro selecionado. |

---

**RF-17:** A aplicação deve permitir que estabelecimentos comerciais reutilizem dados de anúncios anteriores por meio de um histórico para criar novos anúncios.

| ID | Título do Teste | Pré-condição | Passos para Execução | Resultado Esperado |
| :--- | :--- | :--- | :--- | :--- |
| CT-57 | Reutilização de dados de anúncios para novos cadastramentos | Login como estabelecimento e ter cadastrado um ou mais anúncios | 1. Acessar a aba 'Gerência' e, consequentemente a aba 'Adicionar'<br>2. Na seção 'Histórico', clicar no anúncio que deseja reutilizar os dados | A aplicação irá adicionar a foto de capa do anúncio e preencher automaticamente todos os campos de preenchimento do novo cadastro de anúncio, exceto a data de validade. |

---

**RF-18:** A aplicação deve permitir que clientes avaliem os estabelecimentos com notas de 1 a 5 estrelas após a retirada das doações, sendo 1 péssimo e 5 excelente.

| ID | Título do Teste | Pré-condição | Passos para Execução | Resultado Esperado |
| :--- | :--- | :--- | :--- | :--- |
| CT-58 | Avaliar estabelecimentos com nota válida | Cliente recebeu a confirmação do voucher | 1. Adicionar produto ao carrinho<br>2. Abrir o carrinho clicando no seu ícone<br>3. Reservar produto, clicando no ícone correspondente<br>4. Ir até o estabelecimento e receber a doação (estabelecimento loga, acessa a aba 'Gerência', acessa a aba 'Doar', digita o número do voucher e clica no botão 'Doar', efetivando a doação.)<br>5. Voltar à aba Home (caso em modo retrato)<br>6. Clicar no ícone de notificações no menu da Home<br>7. Visualizar a notificação solicitando a avaliação ao estabelecimento e clicar na nota ('ícone de estrela') desejada | O sistema permite a avaliação e registra a nota adicionada, atualizando a nota geral do estabelecimento. |
| CT-59 | Avaliar antes da retirada de doação | Cliente possui uma reserva | 1. Adicionar produto ao carrinho<br>2. Abrir o carrinho clicando no seu ícone<br>3. Reservar produto, clicando no ícone correspondente<br>4. Ir até o estabelecimento e receber a doação (estabelecimento loga, acessa a aba 'Gerência', acessa a aba 'Doar', digita o número do voucher e clica no botão 'Doar', efetivando a doação.)<br>5. Voltar à aba Home (caso em modo retrato)<br>6. Clicar no ícone de notificações no menu da Home<br>7. Visualizar a notificação solicitando a avaliação ao estabelecimento e clicar na nota ('ícone de estrela') desejada | O sistema não permite a avaliação antes da retirada do item. |

---

**RF-19:** A aplicação deve gerar para cada estabelecimento um relatório em PDF com anúncios cadastrados, doações efetivadas, produtos vencidos, permitindo seleção de período.

| ID | Título do Teste | Pré-condição | Passos para Execução | Resultado Esperado |
| :--- | :--- | :--- | :--- | :--- |
| CT-60 | Gerar relatório em PDF | Estabelecimento logado, possui doações e produtos | 1. Acessar a aba 'Gerência', clicando em seu ícone<br>2. Acessar a aba 'Doar', clicando em seu ícone<br>3. Rolar pra baixo pra acessar a seção 'Histórico de doações'<br>4. Clicar em 'Gerar PDF' | A aplicação fornece um relatório das doações do período selecionado no formato PDF para o usuário. |
| CT-61 | Verificar informações do relatório | Estabelecimento possui anúncios, doações e produtos vencidos | 1. Acessar a aba 'Gerência', clicando em seu ícone<br>2. Acessar a aba 'Doar', clicando em seu ícone<br>3. Rolar pra baixo pra acessar a seção 'Histórico de doações'<br>4. Clicar em 'Gerar PDF'<br>5. Abrir o gerenciador de arquivos do dispositivo<br>6. Acessar a pasta 'Downloads'<br>7. Clicar no arquivo correspondente ao relatório em PDF baixado | O PDF deve abrir corretamente exibindo a logo e nome da aplicação, o nome do estabelecimento e o relatório das doações. |
| CT-62 | Trocar período do relatório | Estabelecimento possui anúncios, doações e produtos vencidos | 1. Acessar a aba 'Gerência', clicando em seu ícone<br>2. Acessar a aba 'Doar', clicando em seu ícone<br>3. Rolar pra baixo pra acessar a seção 'Histórico de doações'<br>4. Por padrão está selecionado '1 mês', clicar em '1 ano' para trocar. | A aplicação fornece um relatório das doações no novo período selecionado. |
| CT-63 | Gerar relatórios sem registrar período | Estabelecimento forneceu diferentes períodos | 1. Acessar a aba 'Gerência', clicando em seu ícone<br>2. Acessar a aba 'Doar', clicando em seu ícone<br>3. Rolar pra baixo pra acessar a seção 'Histórico de doações'<br>4. Clicar em 'Gerar PDF' | O estabelecimento mostra o último período de 30 dias atrás. |

---

**RF-20:** A aplicação deve disponibilizar ao estabelecimento um histórico pesquisável de anúncios ativos, doados e vencidos.

| ID | Título do Teste | Pré-condição | Passos para Execução | Resultado Esperado |
| :--- | :--- | :--- | :--- | :--- |
| CT-64 | Consultar histórico de anúncios | Estabelecimento logado e possui anúncios ativos, histórico de doados e vencidos | 1. Acessar a aba 'Gerência', clicando em seu ícone (caso em modo retrato)<br>2. Acessar a aba 'Doar', clicando em seu ícone<br>3. Rolar pra baixo pra acessar a seção 'Histórico de doações' | O sistema apresenta o histórico contendo os anúncios ativos, doados e vencidos. |
| CT-65 | Pesquisar anúncio no histórico | Estabelecimento logado e possui anúncios ativos, histórico de doados e vencidos | 1. Acessar a aba 'Gerência', clicando em seu ícone (caso em modo retrato)<br>2. Acessar a aba 'Doar', clicando em seu ícone<br>3. Rolar pra baixo pra acessar a seção 'Histórico de doações'<br>4. Clicar em 'Buscar'<br>5. Digitar o nome do anúncio que quer encontrar | O sistema apresenta o anúncio correspondente ao que foi pesquisado. |
| CT-66 | Pesquisar anúncio inexistente | Estabelecimento logado e possui anúncios ativos, histórico de doados e vencidos | 1. Acessar a aba 'Gerência', clicando em seu ícone (caso em modo retrato)<br>2. Acessar a aba 'Doar', clicando em seu ícone<br>3. Rolar pra baixo pra acessar a seção 'Histórico de doações'<br>4. Clicar em 'Buscar'<br>5. Digitar o nome do anúncio que quer encontrar | O sistema informa que nenhum anúncio foi encontrado. |

---

**RF-21:** A aplicação deve apresentar um tour inicial para todos os usuários.

| ID | Título do Teste | Pré-condição | Passos para Execução | Resultado Esperado |
| :--- | :--- | :--- | :--- | :--- |
| CT-67 | Exibir tour inicial | Usuário realiza o primeiro acesso. | Nenhum, aparece automaticamente. | A aplicação apresenta um tour inicial para o usuário. |
| CT-68 | Navegar pelas telas do tour pelo usuário | Tour iniciado | 1. Acessar a aba Conta<br>2. Clicar em 'Repetir tour' | A aplicação possibilita navegar corretamente pelo tour. |
| CT-69 | Pular / cancelar o tour | Usuário realizar o primeiro acesso | 1. Clicar no botão 'pular' | A aplicação encerra o tour e permite que o usuário utilize normalmente. |
| CT-70 | Exibir tour para diferentes usuários | Usuário realizar o primeiro acesso | A aplicação filtra qual o tipo de usuário e exibe o tour correspondente. | O tour inicial é apresentado para todos os tipos de usuários. |

---

**RF-22:** A aplicação deve destacar visualmente anúncios com validade igual ou inferior a três dias e informar o prazo restante para vencimento.

| ID | Título do Teste | Pré-condição | Passos para Execução | Resultado Esperado |
| :--- | :--- | :--- | :--- | :--- |
| CT-71 | Destacar anúncio com validade de até três dias | Existem anúncios com validade inferior a três dias | Visualizar os anúncios na aba home ou em alguma página de estabelecimento da seguinte maneira:<br>1. Clicar no card do anúncio<br>2. Clicar no ícone da loja<br>ou<br>1. Pesquisar o nome de algum estabelecimento existente na barra de pesquisa da Home<br>2. Clicar na opção correspondente que aparecer na lista de pesquisas encontradas | O anúncio é destacado (aparecendo no topo da tela em vermelho) e informa o prazo restante. |
| CT-72 | Não destacar anúncio com validade superior a três dias | Existem anúncios com validade superior a três dias | Visualizar os anúncios na aba home ou em alguma página de estabelecimento da seguinte maneira:<br>1. Clicar no card do anúncio<br>2. Clicar no ícone da loja<br>ou<br>1. Pesquisar o nome de algum estabelecimento existente na barra de pesquisa da Home<br>2. Clicar na opção correspondente que aparecer na lista de pesquisas encontradas | O anúncio não recebe destaque. |
| CT-73 | Destacar anúncio com validade exatamente de três dias | Existem anúncios com validade exatamente de 3 dias | Visualizar os anúncios na aba home ou em alguma página de estabelecimento da seguinte maneira:<br>1. Clicar no card do anúncio<br>2. Clicar no ícone da loja<br>ou<br>1. Pesquisar o nome de algum estabelecimento existente na barra de pesquisa da Home<br>2. Clicar na opção correspondente que aparecer na lista de pesquisas encontradas | O anúncio é destacado e informa o prazo restante. |

---

**RF-23:** A aplicação deve exibir cards informando quanto tempo falta para os produtos vencerem.

| ID | Título do Teste | Pré-condição | Passos para Execução | Resultado Esperado |
| :--- | :--- | :--- | :--- | :--- |
| CT-74 | Exibir tempo restante do card | Existem produtos disponíveis com data definida | Visualizar os anúncios na aba home ou em alguma página de estabelecimento da seguinte maneira:<br>1. Clicar no card do anúncio<br>2. Clicar no ícone da loja<br>ou<br>1. Pesquisar o nome de algum estabelecimento existente na barra de pesquisa da Home<br>2. Clicar na opção correspondente que aparecer na lista de pesquisas encontradas | O card do produto exibe corretamente quanto tempo falta para o vencimento. |
| CT-75 | Exibir e ordenar cards próximos ao vencimento | Existem produtos disponíveis com tempo de vencimento | Visualizar os anúncios na aba home ou em alguma página de estabelecimento da seguinte maneira:<br>1. Clicar no card do anúncio<br>2. Clicar no ícone da loja<br>ou<br>1. Pesquisar o nome de algum estabelecimento existente na barra de pesquisa da Home<br>2. Clicar na opção correspondente que aparecer na lista de pesquisas encontradas | Os cards com vencimento mais próximo aparecem primeiro na lista. |

---

**RF-24:** A aplicação deve gerar um relatório de doações realizadas para o estabelecimento.

| ID | Título do Teste | Pré-condição | Passos para Execução | Resultado Esperado |
| :--- | :--- | :--- | :--- | :--- |
| CT-76 | Gerar relatórios de doações realizadas | Estabelecimento logado e possuir doações realizadas | 1. Abrir a aba 'Gerência' (se em modo retrato)<br>2. Abrir a aba 'Doar'<br>3. Acessar o relatório rolando a tela para baixo na seção 'Histórico' | O sistema gera o relatório contendo as doações realizadas para o estabelecimento. |
| CT-77 | Gerar relatórios sem doações | Estabelecimento logado sem doações | 1. Abrir a aba 'Gerência' (se em modo retrato)<br>2. Abrir a aba 'Doar'<br>3. Acessar o relatório rolando a tela para baixo na seção 'Histórico' | O sistema gera relatórios informando que não existem doações realizadas. |
| CT-78 | Verificar dados do relatório | Estabelecimento logado e possuir doações | 1. Abrir a aba 'Gerência' (se em modo retrato)<br>2. Abrir a aba 'Doar'<br>3. Acessar o relatório rolando a tela para baixo na seção 'Histórico' | O relatório apresenta corretamente os dados das doações. |

> **Links Úteis**:
> - [Ferramentas de Test para Java Script](https://geekflare.com/javascript-unit-testing/)
