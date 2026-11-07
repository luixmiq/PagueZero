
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

| **RF-01** 	| **CT01,CT02,CT03,CT03** 	|
|:---:	|:---:	|
|	Requisito Associado 	| RF-01 - A aplicação deve permitir que beneficiários cadastrem e gerenciem seus próprios perfis. |
|Registro de evidência |<img width="480" height="270" alt="video_parte_1" src="https://github.com/user-attachments/assets/e7a08c05-59ba-45ff-b048-0b16bd73fb30" />   <img width="480" height="270" alt="rf01 m" src="https://github.com/user-attachments/assets/d1018800-c890-436b-85a1-5eea363bd689" />|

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
## RF-09: Carrinho (adicionar e remover itens)

| Caso de Teste | CT-32 – Adicionar item ao carrinho |
| :---: | :--- |
| Requisito Associado | RF-09 - A aplicação deve permitir que o beneficiário adicione e remova itens em um carrinho. |
| Registro de evidência | <img width="420" alt="01-rf09-desktop" src="https://github.com/user-attachments/assets/a97685ba-2e9b-4ecc-ba97-bec6b896b002" /> <img width="180" alt="01-rf09-mobile" src="https://github.com/user-attachments/assets/1fb0db45-8cf8-41cc-b3d3-4b8383ae5cd2" /> |

| Caso de Teste | CT-33 – Remover item do carrinho |
| :---: | :--- |
| Requisito Associado | RF-09 - A aplicação deve permitir que o beneficiário adicione e remova itens em um carrinho. |
| Registro de evidência | <img width="420" alt="01-rf09-desktop" src="https://github.com/user-attachments/assets/a97685ba-2e9b-4ecc-ba97-bec6b896b002" /> <img width="180" alt="01-rf09-mobile" src="https://github.com/user-attachments/assets/1fb0db45-8cf8-41cc-b3d3-4b8383ae5cd2" /> |


---

## RF-10: Código individual do carrinho e troca do código

| Caso de Teste | CT-33 – Código do carrinho individual por usuário |
| :---: | :--- |
| Requisito Associado | RF-10 - A aplicação deve gerar um código individual do carrinho para cada usuário e possibilitar a troca do mesmo. |
| Registro de evidência | <img width="420" height="376" alt="01-rf10-desktop" src="https://github.com/user-attachments/assets/08869baa-8c25-4d53-9cbb-7b500315e007" /> <img width="180" alt="01-rf10-mobile" src="https://github.com/user-attachments/assets/cb871c23-e543-4b04-8e26-98c19efe40de" />|

| Caso de Teste | CT-34 – Trocar o código do carrinho |
| :---: | :--- |
| Requisito Associado | RF-10 - A aplicação deve gerar um código individual do carrinho para cada usuário e possibilitar a troca do mesmo. |
| Registro de evidência | <img width="420" height="376" alt="01-rf10-desktop" src="https://github.com/user-attachments/assets/08869baa-8c25-4d53-9cbb-7b500315e007" /> <img width="180" alt="01-rf10-mobile" src="https://github.com/user-attachments/assets/cb871c23-e543-4b04-8e26-98c19efe40de"/> |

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

## RF-14: Notificações

| Caso de Teste | CT-46 – Notificação de doação confirmada (beneficiário) |
| :---: | :--- |
| Requisito Associado | RF-14 - A aplicação deve enviar notificações aos usuários sobre eventos relevantes relacionados a doações, avaliações, segurança da conta e alteração de dados de perfil. |
| Registro de evidência | <img width="420" alt="01-rf14-desktop" src="https://github.com/user-attachments/assets/c22cf7d5-c2bc-4037-9ae6-42385ce4556c" /> <img width="180" alt="01-rf14-mobile" src="https://github.com/user-attachments/assets/0c0ed471-3776-433e-9912-2187964aa1a8" /> |


| Caso de Teste | CT-47 – Notificação de alteração de senha (estabelecimento) |
| :---: | :--- |
| Requisito Associado | RF-14 - A aplicação deve enviar notificações aos usuários sobre eventos relevantes relacionados a doações, avaliações, segurança da conta e alteração de dados de perfil. |
| Registro de evidência | <img width="420" alt="01-rf14-desktop" src="https://github.com/user-attachments/assets/c22cf7d5-c2bc-4037-9ae6-42385ce4556c" /> <img width="180" alt="01-rf14-mobile" src="https://github.com/user-attachments/assets/0c0ed471-3776-433e-9912-2187964aa1a8" /> |

| Caso de Teste | CT-48 – Notificação de doação confirmada (estabelecimento) |
| :---: | :--- |
| Requisito Associado | RF-14 - A aplicação deve enviar notificações aos usuários sobre eventos relevantes relacionados a doações, avaliações, segurança da conta e alteração de dados de perfil. |
| Registro de evidência | <img width="420" alt="01-rf14-desktop" src="https://github.com/user-attachments/assets/c22cf7d5-c2bc-4037-9ae6-42385ce4556c" /> <img width="180" alt="01-rf14-mobile" src="https://github.com/user-attachments/assets/0c0ed471-3776-433e-9912-2187964aa1a8" /> |

| Caso de Teste | CT-49 – Notificação de alteração de perfil (estabelecimento) |
| :---: | :--- |
| Requisito Associado | RF-14 - A aplicação deve enviar notificações aos usuários sobre eventos relevantes relacionados a doações, avaliações, segurança da conta e alteração de dados de perfil. |
| Registro de evidência | <img width="420" alt="01-rf14-desktop" src="https://github.com/user-attachments/assets/c22cf7d5-c2bc-4037-9ae6-42385ce4556c" /> <img width="180" alt="01-rf14-mobile" src="https://github.com/user-attachments/assets/0c0ed471-3776-433e-9912-2187964aa1a8" /> |

| Caso de Teste | CT-50 – Notificação de novo anúncio (estabelecimento) |
| :---: | :--- |
| Requisito Associado | RF-14 - A aplicação deve enviar notificações aos usuários sobre eventos relevantes relacionados a doações, avaliações, segurança da conta e alteração de dados de perfil. |
| Registro de evidência | <img width="420" alt="01-rf14-desktop" src="https://github.com/user-attachments/assets/c22cf7d5-c2bc-4037-9ae6-42385ce4556c" /> <img width="180" alt="01-rf14-mobile" src="https://github.com/user-attachments/assets/0c0ed471-3776-433e-9912-2187964aa1a8" /> |

---

**RF-15:** A aplicação deve exibir a página do estabelecimento contendo foto de perfil principal, informações de contato e endereço, horário de funcionamento e catálogo de produtos.

| ID | Título do Teste | Pré-condição | Passos para Execução | Resultado Esperado |
| :--- | :--- | :--- | :--- | :--- |
| CT-55 | Exibição da página de anúncios do estabelecimento | A aplicação ter algum estabelecimento cadastrado | 1. Clicar num anúncio<br>2. Clicar no ícone da loja<br>ou<br>1. Pesquisar o nome de algum estabelecimento<br>2. Clicar na opção que aparecer | A aplicação exibe a página do estabelecimento contendo foto de perfil principal, informações de contato e endereço, horário de funcionamento e catálogo de produtos. |

---

| **RF-16** 	| **CT55,CT56,CT57,CT58,CT59** 	|
|:---:	|:---:	|
|	Requisito Associado 	| RF-16 - A aplicação deve permitir que os beneficiários filtrem anúncios |
|Registro de evidência |<img width="320" height="180" alt="rf16" src="https://github.com/user-attachments/assets/f3138c6c-47aa-4ff1-b7e9-f9f4bcb56fc9" /> <img width="480" height="270" alt="rf016 m" src="https://github.com/user-attachments/assets/dc7674f4-6d05-40e5-abe8-fc0d76e189a3" />|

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

| **RF-21** 	| **CT65,CT66,CT67** 	|
|:---:	|:---:	|
|	Requisito Associado 	| RF-21 - A aplicação deve permitir que o estabelecimento comercial gere relatórios de doações. |
|Registro de evidência |<img width="480" height="270" alt="rf21" src="https://github.com/user-attachments/assets/53940ecb-9bd0-4fae-9aa6-59f46d9192c8" /> <img width="480" height="270" alt="rf21 m" src="https://github.com/user-attachments/assets/59630276-0255-45c9-b4e3-a3d4761d7e05" />|


---

| **RF-22** 	| **CT68** 	|
|:---:	|:---:	|
|	Requisito Associado 	| RF-22 - Histórico de anúncios doados. |
|Registro de evidência |<img width="480" height="270" alt="rf22" src="https://github.com/user-attachments/assets/bd66d846-0a5b-4a71-899c-dd052054f76c" /> <img width="480" height="270" alt="rf22 m" src="https://github.com/user-attachments/assets/945003f0-1180-47b7-9579-42da1301feea" />|

---

## RF-23: Tour inicial

| Caso de Teste | CT-67 – Exibir tour inicial |
| :---: | :--- |
| Requisito Associado | RF-23 - A aplicação deve disponibilizar um tour inicial de orientação de uso para todos os estabelecimentos recém-cadastrados. |
| Registro de evidência | <img width="420" alt="01-rf23-desktop" src="https://github.com/user-attachments/assets/5e0165e2-368c-4264-81a6-47d13f238906" /> <img width="180" alt="01-rf23-mobile" src="https://github.com/user-attachments/assets/6cbe58b4-6896-43ed-a8f2-d0dd1a04aba6" /> |

---

## RF-24: Repetir o tour

| Caso de Teste | CT-68 – Repetir o tour inicial |
| :---: | :--- |
| Requisito Associado | RF-24 - A aplicação deve ter uma tela para que o estabelecimento repita o tour inicial. |
| Registro de evidência | <img width="420" height="376" alt="01-rf24-desktop" src="https://github.com/user-attachments/assets/a4903e3f-d809-4fc0-a090-7ad38a7a8f5e" /> <img width="180" alt="01-rf24-mobile" src="https://github.com/user-attachments/assets/4d75d868-9dcd-42c9-af88-7e0df32b3823" />

 |

---

| **RF-28** 	| **CT78,CT79** 	|
|:---:	|:---:	|
|	Requisito Associado 	| RF-28 - A aplicação deve exibir para o beneficiário o histórico de produtos recebidos. |
|Registro de evidência |<img width="320" height="180" alt="rf28" src="https://github.com/user-attachments/assets/9097f56f-98ba-4b9b-9bbb-d13d11c2ddcf" /> <img width="480" height="270" alt="rf28 m" src="https://github.com/user-attachments/assets/1d035b7a-2982-4e00-8b1d-a900e373e547" />|

---
## RF-30: Comprovante de doação

| Caso de Teste | CT-83 – Comprovante de doação exibido ao estabelecimento |
| :---: | :--- |
| Requisito Associado | RF-30 - A aplicação deve gerar um comprovante de doação e exibir para o estabelecimento e para o beneficiário. |
| Registro de evidência | <img width="420" height="376" alt="01-rf30-desktop" src="https://github.com/user-attachments/assets/5defcedc-384a-43c4-946d-51614280ef80" /> <img width="180" alt="01-rf30-mobile" src="https://github.com/user-attachments/assets/5adb3e47-f306-45b7-a8df-710079f16cf4" />

 |

---


> **Links Úteis**:
> - [Ferramentas de Test para Java Script](https://geekflare.com/javascript-unit-testing/)
