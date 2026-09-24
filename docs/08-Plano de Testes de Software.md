# Plano de Testes de Software

Este documento detalha o plano de execução passo a passo para a validação sistêmica da aplicação. O objetivo principal é atestar o correto funcionamento das regras de negócio e garantir a integridade dos fluxos cruzados entre os diferentes tipos de usuários (Estabelecimentos, Clientes e ONGs).

---


# Plano de Testes de Software

Este documento detalha o plano de execução passo a passo para a validação sistêmica da aplicação. O objetivo principal é atestar o correto funcionamento das regras de negócio e garantir a integridade dos fluxos cruzados entre os diferentes tipos de usuários (Estabelecimentos, Clientes e ONGs).

---

| Caso de Teste | CT-01 - Cadastro Cliente PF dados válidos |
| :--- | :--- |
| Requisito Associado | RF-01 - A aplicação deve permitir que beneficiários cadastrem e gerenciem seus próprios perfis. |
| Objetivo do Teste | Verificar: Cadastro Cliente PF dados válidos |
| Passos | - Clicar em Criar Conta (quando em modo retrato)<br>- Preencher dados<br>- Confirmar |
| Critério de Êxito | - Conta criada, login automático efetuado, Tour Inicial exibido na tela. |

| Caso de Teste | CT-02 - Cadastro Cliente PF dados inválidos |
| :--- | :--- |
| Requisito Associado | RF-01 - A aplicação deve permitir que beneficiários cadastrem e gerenciem seus próprios perfis.|
| Objetivo do Teste | Verificar: Cadastro Cliente PF dados inválidos |
| Passos | - Clicar em Criar Conta (quando em modo retrato)<br>- Preencher CPF<br>- Confirmar |
| Critério de Êxito | - A aplicação deve informar dados inválidos e rejeitar os dados. |

| Caso de Teste | CT-03 - Cadastro Cliente PF dados em branco |
| :--- | :--- |
| Requisito Associado | RF-01 - A aplicação deve permitir que beneficiários cadastrem e gerenciem seus próprios perfis. |
| Objetivo do Teste | Verificar: Cadastro Cliente PF dados em branco |
| Passos | - Clicar em Criar Conta (quando em modo retrato)<br>- Selecionar Pessoa Física<br>- Não Preencher CPF<br>- Confirmar |
| Critério de Êxito | - A aplicação deve informar para digitar os dados. |

| Caso de Teste | CT-04 - Fazer login com dados corretos como Cliente PF |
| :--- | :--- |
| Requisito Associado | RF-01 - A aplicação deve permitir que beneficiários cadastrem e gerenciem seus próprios perfis. |
| Objetivo do Teste | Verificar: Fazer login com dados corretos como Cliente PF |
| Passos | - **Pré-condição:** Conta cadastrada<br>- Clicar em Login (quando em modo retrato)<br>- Preencher com dados corretos<br>- Confirmar |
| Critério de Êxito | - A aplicação deve efetuar o login com sucesso. |

| Caso de Teste | CT-05 - Fazer login com dados incorretos como Cliente PF |
| :--- | :--- |
| Requisito Associado | RF-01 - A aplicação deve permitir que beneficiários cadastrem e gerenciem seus próprios perfis. |
| Objetivo do Teste | Verificar: Fazer login com dados incorretos como Cliente PF |
| Passos | - **Pré-condição:** Conta cadastrada<br>- Clicar em Login (quando em modo retrato)<br>- Preencher com dados incorretos<br>- Confirmar |
| Critério de Êxito | - A aplicação deve impedir efetuar o login com sucesso. |

| Caso de Teste | CT-06 - Edição de dados de perfil |
| :--- | :--- |
| Requisito Associado | RF-01 - A aplicação deve permitir que beneficiários cadastrem e gerenciem seus próprios perfis.|
| Objetivo do Teste | Verificar: Edição de dados de perfil |
| Passos | - **Pré-condição:** Estar logado<br>- Clicar em Editar Conta<br>- Preencher com novos dados<br>- Confirmar |
| Critério de Êxito | - A aplicação deve atualizar os dados editados. |

| Caso de Teste | CT-07 - Exclusão de conta com senha correta |
| :--- | :--- |
| Requisito Associado | RF-01 - A aplicação deve permitir que beneficiários cadastrem e gerenciem seus próprios perfis. |
| Objetivo do Teste | Verificar: Exclusão de conta com senha correta |
| Passos | - **Pré-condição:** Estar logado<br>- Clicar em Conta<br>- Clicar em Editar<br>- Clicar em Excluir Conta<br>- Digitar senha correta<br>- Confirmar exclusão |
| Critério de Êxito | - A aplicação deve excluir a conta com sucesso. |

| Caso de Teste | CT-08 - Exclusão de conta com senha incorreta |
| :--- | :--- |
| Requisito Associado | RF-01 - A aplicação deve permitir que beneficiários cadastrem e gerenciem seus próprios perfis. |
| Objetivo do Teste | Verificar: Exclusão de conta com senha incorreta |
| Passos | - **Pré-condição:** Estar logado<br>- Clicar em Conta<br>- Clicar em Editar<br>- Clicar em Excluir Conta<br>- Digitar senha incorreta<br>- Confirmar exclusão |
| Critério de Êxito | - A aplicação deve informar que a senha está incorreta e impedir a exclusão da conta. |

| Caso de Teste | CT-09 - Cadastro Administrador com dados válidos |
| :--- | :--- |
| Requisito Associado | RF-02 - A aplicação deve permitir que representantes de estabelecimentos comerciais cadastrem e gerenciem seus próprios perfis. |
| Objetivo do Teste | Verificar: Cadastro Administrador com dados válidos |
| Passos | - Clicar em Criar Conta (quando em modo retrato)<br>- Selecionar Estabelecimento<br>- Preencher dados e CNPJ<br>- Confirmar |
| Critério de Êxito | - Conta criada, login automático efetuado, Tour Inicial exibido na tela. |

| Caso de Teste | CT-10 - Cadastro Administrador com dados inválidos |
| :--- | :--- |
| Requisito Associado | RF-02 - A aplicação deve permitir que representantes de estabelecimentos comerciais cadastrem e gerenciem seus próprios perfis. |
| Objetivo do Teste | Verificar: Cadastro Administrador com dados inválidos |
| Passos | - Clicar em Criar Conta (quando em modo retrato)<br>- Selecionar Estabelecimento<br>- Preencher dados<br>- Confirmar |
| Critério de Êxito | - A aplicação deve informar os dados inválidos e impedir a criação de contas. |

| Caso de Teste | CT-11 - Cadastro Administrador com dados em branco |
| :--- | :--- |
| Requisito Associado | RF-02 - A aplicação deve permitir que representantes de estabelecimentos comerciais cadastrem e gerenciem seus próprios perfis. |
| Objetivo do Teste | Verificar: Cadastro Administrador com dados em branco |
| Passos | - Clicar em Criar Conta (quando em modo retrato)<br>- Selecionar Estabelecimento<br>- Confirmar |
| Critério de Êxito | - A aplicação deve informar para digitar os dados. |

| Caso de Teste | CT-12 - Fazer login com dados corretos como Administrador |
| :--- | :--- |
| Requisito Associado | RF-02 - A aplicação deve permitir que representantes de estabelecimentos comerciais cadastrem e gerenciem seus próprios perfis. |
| Objetivo do Teste | Verificar: Fazer login com dados corretos como Administrador |
| Passos | - **Pré-condição:** Conta cadastrada<br>- Clicar em Login (quando em modo retrato)<br>- Preencher com dados corretos<br>- Confirmar |
| Critério de Êxito | - A aplicação deve efetuar o login com sucesso. |

| Caso de Teste | CT-13 - Fazer login com dados incorretos como Administrador |
| :--- | :--- |
| Requisito Associado | RF-02 - A aplicação deve permitir que representantes de estabelecimentos comerciais cadastrem e gerenciem seus próprios perfis. |
| Objetivo do Teste | Verificar: Fazer login com dados incorretos como Administrador |
| Passos | - **Pré-condição:** Conta cadastrada<br>- Clicar em Login (quando em modo retrato)<br>- Preencher com dados incorretos<br>- Confirmar |
| Critério de Êxito | - A aplicação deve impedir efetuar o login com sucesso. |

| Caso de Teste | CT-14 - Edição de dados de perfil |
| :--- | :--- |
| Requisito Associado | RF-02 - A aplicação deve permitir que representantes de estabelecimentos comerciais cadastrem e gerenciem seus próprios perfis. |
| Objetivo do Teste | Verificar: Edição de dados de perfil |
| Passos | - **Pré-condição:** Estar logado<br>- Clicar em Conta<br>- Editar Conta<br>- Preencher com novos dados<br>- Confirmar |
| Critério de Êxito | - A aplicação deve atualizar os dados editados. |

| Caso de Teste | CT-15 - Exclusão de conta com senha incorreta |
| :--- | :--- |
| Requisito Associado | RF-02 - A aplicação deve permitir que representantes de estabelecimentos comerciais cadastrem e gerenciem seus próprios perfis. |
| Objetivo do Teste | Verificar: Exclusão de conta com senha incorreta |
| Passos | - **Pré-condição:** Estar logado<br>- Clicar em Conta<br>- Clicar em Editar<br>- Clicar em Excluir Conta<br>- Digitar senha incorreta<br>- Confirmar exclusão |
| Critério de Êxito | - A aplicação deve informar que a senha está incorreta e impedir a exclusão da conta. |

| Caso de Teste | CT-16 - Exclusão de conta com senha correta |
| :--- | :--- |
| Requisito Associado | RF-02 - A aplicação deve permitir que representantes de estabelecimentos comerciais cadastrem e gerenciem seus próprios perfis. |
| Objetivo do Teste | Verificar: Exclusão de conta com senha correta |
| Passos | - **Pré-condição:** Estar logado<br>- Clicar em Conta<br>- Clicar em Editar<br>- Clicar em Excluir Conta<br>- Digitar senha correta<br>- Confirmar exclusão |
| Critério de Êxito | - A aplicação deve excluir a conta com sucesso. |

| Caso de Teste | CT-17 - Cadastro Cliente ONG dados válidos |
| :--- | :--- |
| Requisito Associado | RF-03 - A aplicação deve permitir que ONGs e entidades parceiras cadastrem e gerenciem seus próprios perfis de usuário. |
| Objetivo do Teste | Verificar: Cadastro Cliente ONG dados válidos |
| Passos | - Clicar em Criar Conta (quando em modo retrato)<br>- Selecionar ONG<br>- Preencher dados<br>- Confirmar |
| Critério de Êxito | - Conta criada, login automático efetuado, Tour Inicial exibido na tela. |

| Caso de Teste | CT-18 - Cadastro Cliente ONG dados inválidos |
| :--- | :--- |
| Requisito Associado | RF-03 - A aplicação deve permitir que ONGs e entidades parceiras cadastrem e gerenciem seus próprios perfis de usuário. |
| Objetivo do Teste | Verificar: Cadastro Cliente ONG dados inválidos |
| Passos | - Clicar em Criar Conta (quando em modo retrato)<br>- Selecionar ONG<br>- Preencher dados<br>- Confirmar |
| Critério de Êxito | - A aplicação deve informar dados inválidos e rejeitar os dados. |

| Caso de Teste | CT-19 - Cadastro Cliente ONG dados em branco |
| :--- | :--- |
| Requisito Associado | RF-03 - A aplicação deve permitir que ONGs e entidades parceiras cadastrem e gerenciem seus próprios perfis de usuário. |
| Objetivo do Teste | Verificar: Cadastro Cliente ONG dados em branco |
| Passos | - Clicar em Criar Conta (quando em modo retrato)<br>- Selecionar ONG<br>- Não preencher dados<br>- Confirmar |
| Critério de Êxito | - A aplicação deve informar para digitar os dados. |

| Caso de Teste | CT-20 - Fazer login com dados corretos como ONG |
| :--- | :--- |
| Requisito Associado | RF-03 - A aplicação deve permitir que ONGs e entidades parceiras cadastrem e gerenciem seus próprios perfis de usuário. |
| Objetivo do Teste | Verificar: Fazer login com dados corretos como ONG |
| Passos | - **Pré-condição:** Conta cadastrada<br>- Clicar em Login (quando em modo retrato)<br>- Preencher com dados corretos<br>- Confirmar |
| Critério de Êxito | - A aplicação deve efetuar o login com sucesso. |

| Caso de Teste | CT-21 - Fazer login com dados incorretos como ONG |
| :--- | :--- |
| Requisito Associado | RF-03 - A aplicação deve permitir que ONGs e entidades parceiras cadastrem e gerenciem seus próprios perfis de usuário. |
| Objetivo do Teste | Verificar: Fazer login com dados incorretos como ONG |
| Passos | - **Pré-condição:** Conta cadastrada<br>- Clicar em Login (quando em modo retrato)<br>- Preencher com dados incorretos<br>- Confirmar |
| Critério de Êxito | - A aplicação deve impedir efetuar o login com sucesso. |

| Caso de Teste | CT-22 - Edição de dados de perfil |
| :--- | :--- |
| Requisito Associado | RF-03 - A aplicação deve permitir que ONGs e entidades parceiras cadastrem e gerenciem seus próprios perfis de usuário. |
| Objetivo do Teste | Verificar: Edição de dados de perfil |
| Passos | - **Pré-condição:** Estar logado<br>- Clicar em Conta<br>- Clicar em Editar Conta<br>- Preencher com novos dados<br>- Confirmar |
| Critério de Êxito | - A aplicação deve atualizar os dados editados. |

| Caso de Teste | CT-23 - Exclusão de conta com senha incorreta |
| :--- | :--- |
| Requisito Associado | RF-03 - A aplicação deve permitir que ONGs e entidades parceiras cadastrem e gerenciem seus próprios perfis de usuário. |
| Objetivo do Teste | Verificar: Exclusão de conta com senha incorreta |
| Passos | - **Pré-condição:** Estar logado<br>- Clicar em Conta<br>- Clicar em Editar<br>- Clicar em Excluir Conta<br>- Digitar senha incorreta<br>- Confirmar exclusão |
| Critério de Êxito | - A aplicação deve informar que a senha está incorreta e impedir a exclusão da conta. |

| Caso de Teste | CT-24 - Exclusão de conta com senha correta |
| :--- | :--- |
| Requisito Associado | RF-03 - A aplicação deve permitir que ONGs e entidades parceiras cadastrem e gerenciem seus próprios perfis de usuário. |
| Objetivo do Teste | Verificar: Exclusão de conta com senha correta |
| Passos | - **Pré-condição:** Estar logado<br>- Clicar em Conta (quando em modo retrato)<br>- Clicar em Editar<br>- Clicar em Excluir Conta<br>- Digitar senha correta<br>- Confirmar exclusão |
| Critério de Êxito | - A aplicação deve excluir a conta com sucesso. |

| Caso de Teste | CT-25 - Login estabelecimento |
| :--- | :--- |
| Requisito Associado | RF-04 - A aplicação deve permitir que o estabelecimento autenticado acesse sua página de gerenciamento |
| Objetivo do Teste | Verificar: Login estabelecimento |
| Passos | - **Pré-condição:** Fazer login como estabelecimento<br>- Clicar em conta (quando em modo retrato)<br>- Clicar em Login<br>- Preencher dados de login<br>- Confirmar |
| Critério de Êxito | - A aba home deve exibir a página da loja do estabelecimento logado. |

| Caso de Teste | CT-26 - Cadastro de anúncios com dados corretos |
| :--- | :--- |
| Requisito Associado | RF-05 - A aplicação deve permitir que estabelecimentos comerciais criem e gerenciem anúncios de doação informando de forma obrigatória: nome do produto; quantidade (deve ser maior que zero); categoria (selecionar opções); data de vencimento (faltando no máximo 48 horas para o vencimento); local de retirada (extraído do endereço cadastrado na conta do estabelecimento); imagem (no máximo 1, em png, via arquivo); Regra para retirada do produto (apresentação de documentos como: CPF ou CAD Único, entre outros - opcional); quantidade por pessoa física; quantidade por ONG; observações (escrita livre não obrigatória). |
| Objetivo do Teste | Verificar: Cadastro de anúncios com dados corretos |
| Passos | - **Pré-condição:** Estar logado como estabelecimento<br>- Clicar na tela administrativa (quando em modo retrato)<br>- Clicar em Novo Anúncio<br>- Preencher dados de anúncio<br>- Clicar em Postar |
| Critério de Êxito | - A aplicação deve publicar o anúncio. |

| Caso de Teste | CT-27 - Cadastro de anúncios com dados incorretos |
| :--- | :--- |
| Requisito Associado | RF-05 - A aplicação deve permitir que estabelecimentos comerciais criem e gerenciem anúncios de doação informando de forma obrigatória: nome do produto; quantidade (deve ser maior que zero); categoria (selecionar opções); data de vencimento (faltando no máximo 48 horas para o vencimento); local de retirada (extraído do endereço cadastrado na conta do estabelecimento); imagem (no máximo 1, em png, via arquivo); Regra para retirada do produto (apresentação de documentos como: CPF ou CAD Único, entre outros - opcional); quantidade por pessoa física; quantidade por ONG; observações (escrita livre não obrigatória). |
| Objetivo do Teste | Verificar: Cadastro de anúncios com dados incorretos |
| Passos | - **Pré-condição:** Estar logado como estabelecimento<br>- Clicar na tela administrativa (quando em modo retrato)<br>- Clicar em Novo Anúncio<br>- Preencher dados de anúncio<br>- Clicar em Postar |
| Critério de Êxito | - A aplicação não deve permitir o clique no botão "Postar". |

| Caso de Teste | CT-28 - Cancelamento de criação de anúncio |
| :--- | :--- |
| Requisito Associado | RF-05 - A aplicação deve permitir que estabelecimentos comerciais criem e gerenciem anúncios de doação informando de forma obrigatória: nome do produto; quantidade (deve ser maior que zero); categoria (selecionar opções); data de vencimento (faltando no máximo 48 horas para o vencimento); local de retirada (extraído do endereço cadastrado na conta do estabelecimento); imagem (no máximo 1, em png, via arquivo); Regra para retirada do produto (apresentação de documentos como: CPF ou CAD Único, entre outros - opcional); quantidade por pessoa física; quantidade por ONG; observações (escrita livre não obrigatória). |
| Objetivo do Teste | Verificar: Cancelamento de criação de anúncio |
| Passos | - **Pré-condição:** Estar logado como estabelecimento<br>- Clicar na tela administrativa (quando em modo retrato)<br>- Clicar em Novo Anúncio<br>- Preencher dados de anúncio<br>- Clicar em Postar |
| Critério de Êxito | - A aplicação deve cancelar o anúncio. |

| Caso de Teste | CT-29 - Visualização dos detalhes do anúncio |
| :--- | :--- |
| Requisito Associado | RF-06 - A aplicação deve permitir que o beneficiário visualize os detalhes de um anúncio de doação. |
| Objetivo do Teste | Verificar: Visualização dos detalhes do anúncio |
| Passos | - **Pré-condição:** Existir anúncio já criado<br>- Acessar a categoria de anúncios<br>- Clicar em anúncio |
| Critério de Êxito | - A aplicação deve exibir os detalhes do produto, quantidade disponível, validade, documento exigido, endereço e contato. |

| Caso de Teste | CT-30 - Acessar página do Estabelecimento por filtro |
| :--- | :--- |
| Requisito Associado | RF-07 - A aplicação deve permitir que o beneficiário acesse a página do estabelecimento a partir de um anúncio. |
| Objetivo do Teste | Verificar: Acessar página do Estabelecimento por filtro |
| Passos | - **Pré-condição:** Existir estabelecimento<br>- Pesquisar nome do estabelecimento<br>- Clicar no estabelecimento desejado |
| Critério de Êxito | - A aplicação deve direcionar o cliente para a página do estabelecimento. |

| Caso de Teste | CT-31 - Acessar página do Estabelecimento por anúncio |
| :--- | :--- |
| Requisito Associado | RF-07 - A aplicação deve permitir que o beneficiário acesse a página do estabelecimento a partir de um anúncio. |
| Objetivo do Teste | Verificar: Acessar página do Estabelecimento por anúncio |
| Passos | - **Pré-condição:** Existir estabelecimento e anúncio<br>- Selecionar anúncio<br>- Clicar no ícone de estabelecimento |
| Critério de Êxito | - A aplicação deve direcionar o cliente para a página do estabelecimento correspondente ao anúncio. |

| Caso de Teste | CT-32 - Adicionar item ao carrinho |
| :--- | :--- |
| Requisito Associado | RF-08 - A aplicação deve permitir que o beneficiário reúna os itens selecionados para reserva adicionando-os ao carrinho.|
| Objetivo do Teste | Verificar: Adicionar item ao carrinho |
| Passos | - **Pré-condição:** Cliente logado e item disponível<br>- Acessar anúncio<br>- Selecionar um item<br>- Clicar em "Adicionar ao carrinho" |
| Critério de Êxito | - A aplicação adiciona o item no carrinho e fica disponível para visualização. |

| Caso de Teste | CT-33 - Visualizar itens do carrinho |
| :--- | :--- |
| Requisito Associado | RF-08 - A aplicação deve permitir que o beneficiário reúna os itens selecionados para reserva adicionando-os ao carrinho. |
| Objetivo do Teste | Verificar: Visualizar itens do carrinho |
| Passos | - **Pré-condição:** Cliente logado e com item adicionado<br>- Acessar carrinho |
| Critério de Êxito | - A aplicação permite a visualização dos itens. |

| Caso de Teste | CT-34 - Adicionar múltiplos itens ao carrinho |
| :--- | :--- |
| Requisito Associado | RF-08 - A aplicação deve permitir que o beneficiário reúna os itens selecionados para reserva adicionando-os ao carrinho. |
| Objetivo do Teste | Verificar: Adicionar múltiplos itens ao carrinho |
| Passos | - **Pré-condição:** Cliente logado e itens disponíveis<br>- Acessar anúncio<br>- Selecionar itens<br>- Clicar em "Adicionar ao carrinho" |
| Critério de Êxito | - O carrinho apresenta corretamente todos os itens selecionados. |

| Caso de Teste | CT-35 - Remover item do carrinho |
| :--- | :--- |
| Requisito Associado | RF-08 - A aplicação deve permitir que o beneficiário reúna os itens selecionados para reserva adicionando-os ao carrinho. |
| Objetivo do Teste | Verificar: Remover item do carrinho |
| Passos | - **Pré-condição:** Cliente logado e com itens no carrinho<br>- Acessar anúncio<br>- Selecionar itens<br>- Clicar no ícone da lixeira |
| Critério de Êxito | - O item selecionado deve ser removido do carrinho. |

| Caso de Teste | CT-36 - Adicionar ao carrinho uma quantidade maior que o permitido do mesmo anúncio |
| :--- | :--- |
| Requisito Associado | RF-08 - A aplicação deve permitir que o beneficiário reúna os itens selecionados para reserva adicionando-os ao carrinho. |
| Objetivo do Teste | Verificar: Adicionar ao carrinho uma quantidade maior que o permitido do mesmo anúncio |
| Passos | - **Pré-condição:** Cliente logado<br>- Clicar em adicionar item pelo botão '+' no card do anúncio |
| Critério de Êxito | - A aplicação mostra um aviso de erro e informa que o usuário já reservou a quantidade máxima permitida para aquele anúncio. |

| Caso de Teste | CT-37 - Confirmar retirada dos produtos do carrinho |
| :--- | :--- |
| Requisito Associado | RF-09 - A aplicação deve permitir que o usuário confirme a retirada dos produtos adicionados ao carrinho. |
| Objetivo do Teste | Verificar: Confirmar retirada dos produtos do carrinho |
| Passos | - **Pré-condição:** Cliente logado e com itens no carrinho<br>- Acessar o carrinho.<br>- Conferir os produtos selecionados.<br>- Clicar em "Confirmar retirada".<br>- Confirmar a operação. |
| Critério de Êxito | - O sistema confirma a retirada dos produtos selecionados e registra a solicitação de retirada. |

| Caso de Teste | CT-38 - Tentar confirmar retirada com carrinho vazio |
| :--- | :--- |
| Requisito Associado | RF-09 - A aplicação deve permitir que o beneficiário confirme a reserva dos itens selecionados. |
| Objetivo do Teste | Verificar: Tentar confirmar retirada com carrinho vazio |
| Passos | - **Pré-condição:** Cliente logado e com o carrinho vazio<br>- Acessar o carrinho.<br>- Tentar confirmar a retirada. |
| Critério de Êxito | - O sistema não permite a confirmação e informa que não há produtos no carrinho. |

| Caso de Teste | CT-39 - Cancelar confirmação da retirada com produtos no carrinho |
| :--- | :--- |
| Requisito Associado | RF-09 - A aplicação deve permitir que o beneficiário confirme a reserva dos itens selecionados. |
| Objetivo do Teste | Verificar: Cancelar confirmação da retirada com produtos no carrinho |
| Passos | - **Pré-condição:** Cliente logado e com produtos no carrinho<br>- Acessar o carrinho.<br>- Clicar em "Confirmar retirada".<br>- Cancelar a confirmação. |
| Critério de Êxito | - A retirada não é confirmada e os produtos permanecem no carrinho. |

| Caso de Teste | CT-40 - Gerar voucher após confirmação da retirada |
| :--- | :--- |
| Requisito Associado | RF-10 - A aplicação deve gerar um voucher individual após a confirmação da retirada do produto, com data de validade de 24 horas. |
| Objetivo do Teste | Verificar: Gerar voucher após confirmação da retirada |
| Passos | - **Pré-condição:** Cliente logado e com produto no carrinho<br>- Acessar o carrinho.<br>- Confirmar a retirada do produto.<br>- Acessar os vouchers.<br>- Apertar em "Confirmar". |
| Critério de Êxito | - O sistema gera um voucher individual para cada tipo de produto. |

| Caso de Teste | CT-41 - Verificar validade do voucher |
| :--- | :--- |
| Requisito Associado | RF-10 - A aplicação deve gerar um voucher individual após a confirmação da retirada do produto, com data de validade de 24 horas. |
| Objetivo do Teste | Verificar: Verificar validade do voucher |
| Passos | - **Pré-condição:** Cliente possui um voucher gerado após a confirmação<br>- Acessar o voucher.<br>- Verificar a data e horário de validade. |
| Critério de Êxito | - O voucher apresenta validade de 24h. |

| Caso de Teste | CT-42 - Verificar voucher da retirada |
| :--- | :--- |
| Requisito Associado | RF-10 - A aplicação deve gerar um voucher individual após a confirmação da retirada do produto, com data de validade de 24 horas. |
| Objetivo do Teste | Verificar: Verificar voucher da retirada |
| Passos | - **Pré-condição:** Cliente confirma a retirada de um produto<br>- Confirmar a retirada.<br>- Consultar o voucher gerado. |
| Critério de Êxito | - O sistema gera um voucher individual, associado à retirada realizada pelo cliente. |

| Caso de Teste | CT-43 - Voucher após expiração |
| :--- | :--- |
| Requisito Associado | RF-10 - A aplicação deve gerar um voucher individual após a confirmação da retirada do produto, com data de validade de 24 horas. |
| Objetivo do Teste | Verificar: Voucher após expiração |
| Passos | - **Pré-condição:** Cliente possui um voucher cuja validade de 24 horas foi atingida<br>- Acessar o voucher após o prazo de 24 horas. |
| Critério de Êxito | - O voucher é considerado expirado e não pode mais ser utilizado para a retirada. |

| Caso de Teste | CT-44 - Confirmar retirada com voucher válido |
| :--- | :--- |
| Requisito Associado | RF-11 - A aplicação deve permitir que estabelecimentos comerciais confirmem a retirada de uma reserva por meio do voucher. |
| Objetivo do Teste | Verificar: Confirmar retirada com voucher válido |
| Passos | - **Pré-condição:** Estar logado como estabelecimento e cliente deve possuir voucher válido<br>- Clicar em gerência (perfil do estabelecimento)<br>- Clicar na aba 'Doar'<br>- Digitar o número do voucher no campo de preenchimento<br>- Clicar em 'Doar' para finalizar |
| Critério de Êxito | - O sistema valida o voucher e confirma a retirada da reserva. |

| Caso de Teste | CT-45 - Confirmar retirada com voucher inválido |
| :--- | :--- |
| Requisito Associado | RF-11 - A aplicação deve permitir que estabelecimentos comerciais confirmem a retirada de uma reserva por meio do voucher. |
| Objetivo do Teste | Verificar: Confirmar retirada com voucher inválido |
| Passos | - **Pré-condição:** Estar logado como estabelecimento e cliente possuir um voucher inválido<br>- Clicar em gerência (perfil do estabelecimento)<br>- Clicar na aba 'Doar'<br>- Digitar o número do voucher no campo de preenchimento<br>- Clicar em 'Doar' para finalizar |
| Critério de Êxito | - O sistema não valida o voucher e informa que é inválido. |

| Caso de Teste | CT-46 - Confirmar retirada com voucher expirado |
| :--- | :--- |
| Requisito Associado | RF-11 - A aplicação deve permitir que estabelecimentos comerciais confirmem a retirada de uma reserva por meio do voucher. |
| Objetivo do Teste | Verificar: Confirmar retirada com voucher expirado |
| Passos | - **Pré-condição:** Estar logado como estabelecimento e cliente possui um voucher fora do prazo de validade<br>- Clicar em gerência (perfil do estabelecimento)<br>- Clicar na aba 'Doar'<br>- Digitar o número do voucher no campo de preenchimento<br>- Clicar em 'Doar' para finalizar |
| Critério de Êxito | - O sistema não valida o voucher e informa que está expirado. |

| Caso de Teste | CT-47 - Confirmação da retirada com o voucher já utilizado |
| :--- | :--- |
| Requisito Associado | RF-11 - A aplicação deve permitir que estabelecimentos comerciais confirmem a retirada de uma reserva por meio do voucher. |
| Objetivo do Teste | Verificar: Confirmação da retirada com o voucher já utilizado |
| Passos | - **Pré-condição:** Estar logado como Estabelecimento e o cliente possuir um voucher já utilizado<br>- Clicar em gerência (perfil do estabelecimento)<br>- Clicar na aba 'Doar'<br>- Digitar o número do voucher no campo de preenchimento<br>- Clicar em 'Doar' para finalizar |
| Critério de Êxito | - O sistema não valida o voucher e informa como "voucher incorreto". |

| Caso de Teste | CT-48 - Atualização da quantidade disponível do anúncio |
| :--- | :--- |
| Requisito Associado | RF-12 - A aplicação deve atualizar a quantidade disponível do anúncio após a confirmação da reserva ou retirada, conforme as regras de controle de estoque. |
| Objetivo do Teste | Verificar: Atualização da quantidade disponível do anúncio |
| Passos | - **Pré-condição:** Estar logado como cliente<br>- Adicionar produto ao carrinho clicando no botão '+'<br>- Abrir o carrinho (se estiver em modo retrato)<br>- Reservar o produto, clicando no botão 'reservar'. |
| Critério de Êxito | - A quantidade de produtos para o anúncio específico diminui na mesma quantidade que foi reservada. |

| Caso de Teste | CT-49 - Exclusão de anúncio de produto vencido |
| :--- | :--- |
| Requisito Associado | RF-13 - A aplicação deve remover automaticamente da listagem de doações os anúncios de produtos cuja data de validade tenha sido atingida. |
| Objetivo do Teste | Verificar: Exclusão de anúncio de produto vencido |
| Passos | - **Pré-condição:** Anúncio ser criado<br>- A data de validade mencionada no produto já passou |
| Critério de Êxito | - A aplicação remove o anúncio permanentemente. |

| Caso de Teste | CT-50 - Notificação de criação de voucher |
| :--- | :--- |
| Requisito Associado | RF-14 - A aplicação deve enviar notificações aos usuários sobre eventos relevantes relacionados às reservas, vouchers e segurança da conta.  |
| Objetivo do Teste | Verificar: Notificação de criação de voucher |
| Passos | - **Pré-condição:** Login como cliente<br>- Adicionar um produto ao carrinho<br>- Acessar o carrinho<br>- Clicar no botão 'reservar' no anúncio desejado |
| Critério de Êxito | - A aplicação notifica que o produto do anúncio foi reservado e o voucher foi gerado. |

| Caso de Teste | CT-51 - Notificação de voucher expirando |
| :--- | :--- |
| Requisito Associado | RF-14 - A aplicação deve enviar notificações aos usuários sobre eventos relevantes relacionados às reservas, vouchers e segurança da conta.  |
| Objetivo do Teste | Verificar: Notificação de voucher expirando |
| Passos | - **Pré-condição:** Login como cliente<br>- Adicionar um produto ao carrinho<br>- Acessar o carrinho<br>- Clicar no botão 'reservar' no anúncio desejado<br>- Faltar menos de 6 horas pro voucher expirar |
| Critério de Êxito | - A aplicação notifica que o voucher está expirando. |

| Caso de Teste | CT-52 - Notificação de voucher invalidado ou deletado |
| :--- | :--- |
| Requisito Associado | RF-14 - A aplicação deve enviar notificações aos usuários sobre eventos relevantes relacionados às reservas, vouchers e segurança da conta.  |
| Objetivo do Teste | Verificar: Notificação de voucher invalidado ou deletado |
| Passos | - **Pré-condição:** Login como cliente<br>- Adicionar um produto ao carrinho<br>- Acessar o carrinho<br>- Clicar no botão 'reservar' no anúncio desejado<br>- O voucher ser invalidado por algum dos motivos a seguir:<br>- Tempo de validade do voucher (24h) expirado;<br>- Voucher removido pelo estabelecimento |
| Critério de Êxito | - A aplicação notifica o nome do produto do anúncio e notifica que o voucher foi invalidado ou excluído. |

| Caso de Teste | CT-53 - Notificação de cadastramento de produto |
| :--- | :--- |
| Requisito Associado | RF-14 - A aplicação deve enviar notificações aos usuários sobre eventos relevantes relacionados às reservas, vouchers e segurança da conta.  |
| Objetivo do Teste | Verificar: Notificação de cadastramento de produto |
| Passos | - **Pré-condição:** Login como estabelecimento<br>- Clicar na tela administrativa (quando em modo retrato)<br>- Clicar em Novo Anúncio<br>- Preencher dados de anúncio<br>- Clicar em 'Postar' |
| Critério de Êxito | - A aplicação notifica que o anúncio foi criado e informa o nome do mesmo. |

| Caso de Teste | CT-54 - Notificação de alteração de senha |
| :--- | :--- |
| Requisito Associado | RF-14 - A aplicação deve enviar notificações aos usuários sobre eventos relevantes relacionados às reservas, vouchers e segurança da conta.  |
| Objetivo do Teste | Verificar: Notificação de alteração de senha |
| Passos | - **Pré-condição:** Login como usuário<br>- Clicar em Conta<br>- Clicar em Editar Conta<br>- Digitar a nova senha<br>- Digitar a senha atual<br>- Confirmar |
| Critério de Êxito | - A aplicação notifica que a senha foi alterada. |

| Caso de Teste | CT-55 - Exibição da página de anúncios do estabelecimento |
| :--- | :--- |
| Requisito Associado | RF-15 - A aplicação deve exibir a página do estabelecimento contendo a imagem do estabelecimento principal, informações de contato e endereço, horário de funcionamento e catálogo de produtos. |
| Objetivo do Teste | Verificar: Exibição da página de anúncios do estabelecimento |
| Passos | - **Pré-condição:** A aplicação ter algum estabelecimento cadastrado<br>- Clicar num anúncio<br>- Clicar no ícone da loja<br>ou<br>- Pesquisar o nome de algum estabelecimento<br>- Clicar na opção que aparecer |
| Critério de Êxito | - A aplicação exibe a página do estabelecimento contendo foto de perfil principal, informações de contato e endereço, horário de funcionamento e catálogo de produtos. |

| Caso de Teste | CT-56 - Filtragem de anúncios |
| :--- | :--- |
| Requisito Associado | RF-16 - A aplicação deve permitir que clientes filtrem anúncios por: categoria de estabelecimento (mercados ou drogarias); estabelecimento (nome); localização (pesquisar endereço); categoria do produto (alimento, higiene, bebida, petshop / medicamentos, curativos e cosméticos); nome do produto; vencimento próximo; documento exigido (CPF, CAD Único, etc.). |
| Objetivo do Teste | Verificar: Filtragem de anúncios |
| Passos | - **Pré-condição:** Terem anúncios cadastrados no sistema<br>- Clicar em algum filtro<br>- Selecionar a opção de filtragem na lista em popup que abrir |
| Critério de Êxito | - A aplicação irá filtrar a exibição de anúncios para exibir apenas os que corresponderem ao filtro selecionado. |

| Caso de Teste | CT-57 - Reutilização de dados de anúncios para novos cadastramentos |
| :--- | :--- |
| Requisito Associado | RF-17 - A aplicação deve permitir que estabelecimentos comerciais reutilizem dados de anúncios anteriores por meio de um histórico para criar novos anúncios. |
| Objetivo do Teste | Verificar: Reutilização de dados de anúncios para novos cadastramentos |
| Passos | - **Pré-condição:** Login como estabelecimento e ter cadastrado um ou mais anúncios<br>- Acessar a aba 'Gerência' e, consequentemente a aba 'Adicionar'<br>- Na seção 'Histórico', clicar no anúncio que deseja reutilizar os dados |
| Critério de Êxito | - A aplicação irá adicionar a foto de capa do anúncio e preencher automaticamente todos os campos de preenchimento do novo cadastro de anúncio, exceto a data de validade. |

| Caso de Teste | CT-58 - Avaliar estabelecimentos com nota válida |
| :--- | :--- |
| Requisito Associado | RF-18 - A aplicação deve permitir que beneficiários avaliem o estabelecimento, APÓS a confirmação da retirada, utilizando escala de 1 (péssimo) a 5 (ótimo) estrelas. |
| Objetivo do Teste | Verificar: Avaliar estabelecimentos com nota válida |
| Passos | - **Pré-condição:** Cliente recebeu a confirmação do voucher<br>- Adicionar produto ao carrinho<br>- Abrir o carrinho clicando no seu ícone<br>- Reservar produto, clicando no ícone correspondente<br>- Ir até o estabelecimento e receber a doação (estabelecimento loga, acessa a aba 'Gerência', acessa a aba 'Doar', digita o número do voucher e clica no botão 'Doar', efetivando a doação.)<br>- Voltar à aba Home (caso em modo retrato)<br>- Clicar no ícone de notificações no menu da Home<br>- Visualizar a notificação solicitando a avaliação ao estabelecimento e clicar na nota ('ícone de estrela') desejada |
| Critério de Êxito | - O sistema permite a avaliação e registra a nota adicionada, atualizando a nota geral do estabelecimento. |

| Caso de Teste | CT-59 - Avaliar antes da retirada de doação |
| :--- | :--- |
| Requisito Associado | RF-18 - A aplicação deve permitir que beneficiários avaliem o estabelecimento, APÓS a confirmação da retirada, utilizando escala de 1 (péssimo) a 5 (ótimo) estrelas. |
| Objetivo do Teste | Verificar: Avaliar antes da retirada de doação |
| Passos | - **Pré-condição:** Cliente possui uma reserva<br>- Adicionar produto ao carrinho<br>- Abrir o carrinho clicando no seu ícone<br>- Reservar produto, clicando no ícone correspondente<br>- Ir até o estabelecimento e receber a doação (estabelecimento loga, acessa a aba 'Gerência', acessa a aba 'Doar', digita o número do voucher e clica no botão 'Doar', efetivando a doação.)<br>- Voltar à aba Home (caso em modo retrato)<br>- Clicar no ícone de notificações no menu da Home<br>- Visualizar a notificação solicitando a avaliação ao estabelecimento e clicar na nota ('ícone de estrela') desejada |
| Critério de Êxito | - O sistema não permite a avaliação antes da retirada do item. |

| Caso de Teste | CT-60 - Gerar relatório em PDF |
| :--- | :--- |
| Requisito Associado | RF-19 - A aplicação deve permitir que o estabelecimento gere relatórios, por período, contendo anúncios cadastrados, doações efetivadas e produtos vencidos.  |
| Objetivo do Teste | Verificar: Gerar relatório em PDF |
| Passos | - **Pré-condição:** Estabelecimento logado, possui doações e produtos<br>- Acessar a aba 'Gerência', clicando em seu ícone<br>- Acessar a aba 'Doar', clicando em seu ícone<br>- Rolar pra baixo pra acessar a seção 'Histórico de doações'<br>- Clicar em 'Gerar PDF' |
| Critério de Êxito | - A aplicação fornece um relatório das doações do período selecionado no formato PDF para o usuário. |

| Caso de Teste | CT-61 - Verificar informações do relatório |
| :--- | :--- |
| Requisito Associado | RF-19 - A aplicação deve permitir que o estabelecimento gere relatórios, por período, contendo anúncios cadastrados, doações efetivadas e produtos vencidos.  |
| Objetivo do Teste | Verificar: Verificar informações do relatório |
| Passos | - **Pré-condição:** Estabelecimento possui anúncios, doações e produtos vencidos<br>- Acessar a aba 'Gerência', clicando em seu ícone<br>- Acessar a aba 'Doar', clicando em seu ícone<br>- Rolar pra baixo pra acessar a seção 'Histórico de doações'<br>- Clicar em 'Gerar PDF'<br>- Abrir o gerenciador de arquivos do dispositivo<br>- Acessar a pasta 'Downloads'<br>- Clicar no arquivo correspondente ao relatório em PDF baixado |
| Critério de Êxito | - O PDF deve abrir corretamente exibindo a logo e nome da aplicação, o nome do estabelecimento e o relatório das doações. |

| Caso de Teste | CT-62 - Trocar período do relatório |
| :--- | :--- |
| Requisito Associado | RF-19 - A aplicação deve permitir que o estabelecimento gere relatórios, por período, contendo anúncios cadastrados, doações efetivadas e produtos vencidos.  |
| Objetivo do Teste | Verificar: Trocar período do relatório |
| Passos | - **Pré-condição:** Estabelecimento possui anúncios, doações e produtos vencidos<br>- Acessar a aba 'Gerência', clicando em seu ícone<br>- Acessar a aba 'Doar', clicando em seu ícone<br>- Rolar pra baixo pra acessar a seção 'Histórico de doações'<br>- Por padrão está selecionado '1 mês', clicar em '1 ano' para trocar. |
| Critério de Êxito | - A aplicação fornece um relatório das doações no novo período selecionado. |

| Caso de Teste | CT-63 - Gerar relatórios sem registrar período |
| :--- | :--- |
| Requisito Associado | RF-19 - A aplicação deve permitir que o estabelecimento gere relatórios, por período, contendo anúncios cadastrados, doações efetivadas e produtos vencidos.  |
| Objetivo do Teste | Verificar: Gerar relatórios sem registrar período |
| Passos | - **Pré-condição:** Estabelecimento forneceu diferentes períodos<br>- Acessar a aba 'Gerência', clicando em seu ícone<br>- Acessar a aba 'Doar', clicando em seu ícone<br>- Rolar pra baixo pra acessar a seção 'Histórico de doações'<br>- Clicar em 'Gerar PDF' |
| Critério de Êxito | - O estabelecimento mostra o último período de 30 dias atrás. |

| Caso de Teste | CT-64 - Consultar histórico de anúncios |
| :--- | :--- |
| Requisito Associado | RF-20 - A aplicação deve permitir que o estabelecimento consulte o histórico de anúncios, filtrando-os por situação: ativos, doados ou vencidos. |
| Objetivo do Teste | Verificar: Consultar histórico de anúncios |
| Passos | - **Pré-condição:** Estabelecimento logado e possui anúncios ativos, histórico de doados e vencidos<br>- Acessar a aba 'Gerência', clicando em seu ícone (caso em modo retrato)<br>- Acessar a aba 'Doar', clicando em seu ícone<br>- Rolar pra baixo pra acessar a seção 'Histórico de doações' |
| Critério de Êxito | - O sistema apresenta o histórico contendo os anúncios ativos, doados e vencidos. |

| Caso de Teste | CT-65 - Pesquisar anúncio no histórico |
| :--- | :--- |
| Requisito Associado | RF-20 - A aplicação deve permitir que o estabelecimento consulte o histórico de anúncios, filtrando-os por situação: ativos, doados ou vencidos. |
| Objetivo do Teste | Verificar: Pesquisar anúncio no histórico |
| Passos | - **Pré-condição:** Estabelecimento logado e possui anúncios ativos, histórico de doados e vencidos<br>- Acessar a aba 'Gerência', clicando em seu ícone (caso em modo retrato)<br>- Acessar a aba 'Doar', clicando em seu ícone<br>- Rolar pra baixo pra acessar a seção 'Histórico de doações'<br>- Clicar em 'Buscar'<br>- Digitar o nome do anúncio que quer encontrar |
| Critério de Êxito | - O sistema apresenta o anúncio correspondente ao que foi pesquisado. |

| Caso de Teste | CT-66 - Pesquisar anúncio inexistente |
| :--- | :--- |
| Requisito Associado | RF-20 - A aplicação deve permitir que o estabelecimento consulte o histórico de anúncios, filtrando-os por situação: ativos, doados ou vencidos. |
| Objetivo do Teste | Verificar: Pesquisar anúncio inexistente |
| Passos | - **Pré-condição:** Estabelecimento logado e possui anúncios ativos, histórico de doados e vencidos<br>- Acessar a aba 'Gerência', clicando em seu ícone (caso em modo retrato)<br>- Acessar a aba 'Doar', clicando em seu ícone<br>- Rolar pra baixo pra acessar a seção 'Histórico de doações'<br>- Clicar em 'Buscar'<br>- Digitar o nome do anúncio que quer encontrar |
| Critério de Êxito | - O sistema informa que nenhum anúncio foi encontrado. |

| Caso de Teste | CT-67 - Exibir tour inicial |
| :--- | :--- |
| Requisito Associado | RF-21 - A aplicação deve disponibilizar um tour inicial para todos os usuários. |
| Objetivo do Teste | Verificar: Exibir tour inicial |
| Passos | - **Pré-condição:** Usuário realiza o primeiro acesso.<br>Nenhum, aparece automaticamente. |
| Critério de Êxito | - A aplicação apresenta um tour inicial para o usuário. |

| Caso de Teste | CT-68 - Navegar pelas telas do tour pelo usuário |
| :--- | :--- |
| Requisito Associado | RF-21 - A aplicação deve disponibilizar um tour inicial para todos os usuários. |
| Objetivo do Teste | Verificar: Navegar pelas telas do tour pelo usuário |
| Passos | - **Pré-condição:** Tour iniciado<br>- Acessar a aba Conta<br>- Clicar em 'Repetir tour' |
| Critério de Êxito | - A aplicação possibilita navegar corretamente pelo tour. |

| Caso de Teste | CT-69 - Pular / cancelar o tour |
| :--- | :--- |
| Requisito Associado | RF-21 - A aplicação deve disponibilizar um tour inicial para todos os usuários. |
| Objetivo do Teste | Verificar: Pular / cancelar o tour |
| Passos | - **Pré-condição:** Usuário realizar o primeiro acesso<br>- Clicar no botão 'pular' |
| Critério de Êxito | - A aplicação encerra o tour e permite que o usuário utilize normalmente. |

| Caso de Teste | CT-70 - Exibir tour para diferentes usuários |
| :--- | :--- |
| Requisito Associado | RF-21 - A aplicação deve disponibilizar um tour inicial para todos os usuários. |
| Objetivo do Teste | Verificar: Exibir tour para diferentes usuários |
| Passos | - **Pré-condição:** Usuário realizar o primeiro acesso<br>A aplicação filtra qual o tipo de usuário e exibe o tour correspondente. |
| Critério de Êxito | - O tour inicial é apresentado para todos os tipos de usuários. |

| Caso de Teste | CT-71 - Destacar anúncio com validade de até três dias |
| :--- | :--- |
| Requisito Associado | RF-22 - A aplicação deve destacar visualmente anúncios com validade igual ou inferior a três dias e informar o prazo restante para vencimento. |
| Objetivo do Teste | Verificar: Destacar anúncio com validade de até três dias |
| Passos | - **Pré-condição:** Existem anúncios com validade inferior a três dias<br>Visualizar os anúncios na aba home ou em alguma página de estabelecimento da seguinte maneira:<br>- Clicar no card do anúncio<br>- Clicar no ícone da loja<br>ou<br>- Pesquisar o nome de algum estabelecimento existente na barra de pesquisa da Home<br>- Clicar na opção correspondente que aparecer na lista de pesquisas encontradas |
| Critério de Êxito | - O anúncio é destacado (aparecendo no topo da tela em vermelho) e informa o prazo restante. |

| Caso de Teste | CT-72 - Não destacar anúncio com validade superior a três dias |
| :--- | :--- |
| Requisito Associado | RF-22 - A aplicação deve destacar visualmente anúncios com validade igual ou inferior a três dias e informar o prazo restante para vencimento. |
| Objetivo do Teste | Verificar: Não destacar anúncio com validade superior a três dias |
| Passos | - **Pré-condição:** Existem anúncios com validade superior a três dias<br>Visualizar os anúncios na aba home ou em alguma página de estabelecimento da seguinte maneira:<br>- Clicar no card do anúncio<br>- Clicar no ícone da loja<br>ou<br>- Pesquisar o nome de algum estabelecimento existente na barra de pesquisa da Home<br>- Clicar na opção correspondente que aparecer na lista de pesquisas encontradas |
| Critério de Êxito | - O anúncio não recebe destaque. |

| Caso de Teste | CT-73 - Destacar anúncio com validade exatamente de três dias |
| :--- | :--- |
| Requisito Associado | RF-22 - A aplicação deve destacar visualmente anúncios com validade igual ou inferior a três dias e informar o prazo restante para vencimento. |
| Objetivo do Teste | Verificar: Destacar anúncio com validade exatamente de três dias |
| Passos | - **Pré-condição:** Existem anúncios com validade exatamente de 3 dias<br>Visualizar os anúncios na aba home ou em alguma página de estabelecimento da seguinte maneira:<br>- Clicar no card do anúncio<br>- Clicar no ícone da loja<br>ou<br>- Pesquisar o nome de algum estabelecimento existente na barra de pesquisa da Home<br>- Clicar na opção correspondente que aparecer na lista de pesquisas encontradas |
| Critério de Êxito | - O anúncio é destacado e informa o prazo restante. |

| Caso de Teste | CT-74 - Exibir tempo restante do card |
| :--- | :--- |
| Requisito Associado | RF-23 - A aplicação deve exibir cards informando quanto tempo falta para os produtos vencerem. |
| Objetivo do Teste | Verificar: Exibir tempo restante do card |
| Passos | - **Pré-condição:** Existem produtos disponíveis com data definida<br>Visualizar os anúncios na aba home ou em alguma página de estabelecimento da seguinte maneira:<br>- Clicar no card do anúncio<br>- Clicar no ícone da loja<br>ou<br>- Pesquisar o nome de algum estabelecimento existente na barra de pesquisa da Home<br>- Clicar na opção correspondente que aparecer na lista de pesquisas encontradas |
| Critério de Êxito | - O card do produto exibe corretamente quanto tempo falta para o vencimento. |

| Caso de Teste | CT-75 - Exibir e ordenar cards próximos ao vencimento |
| :--- | :--- |
| Requisito Associado | RF-23 - A aplicação deve exibir cards informando quanto tempo falta para os produtos vencerem. |
| Objetivo do Teste | Verificar: Exibir e ordenar cards próximos ao vencimento |
| Passos | - **Pré-condição:** Existem produtos disponíveis com tempo de vencimento<br>Visualizar os anúncios na aba home ou em alguma página de estabelecimento da seguinte maneira:<br>- Clicar no card do anúncio<br>- Clicar no ícone da loja<br>ou<br>- Pesquisar o nome de algum estabelecimento existente na barra de pesquisa da Home<br>- Clicar na opção correspondente que aparecer na lista de pesquisas encontradas |
| Critério de Êxito | - Os cards com vencimento mais próximo aparecem primeiro na lista. |

| Caso de Teste | CT-76 - Gerar relatórios de doações realizadas |
| :--- | :--- |
| Requisito Associado | RF-24 - A aplicação deve gerar um relatório de doações realizadas para o estabelecimento. |
| Objetivo do Teste | Verificar: Gerar relatórios de doações realizadas |
| Passos | - **Pré-condição:** Estabelecimento logado e possuir doações realizadas<br>- Abrir a aba 'Gerência' (se em modo retrato)<br>- Abrir a aba 'Doar'<br>- Acessar o relatório rolando a tela para baixo na seção 'Histórico' |
| Critério de Êxito | - O sistema gera o relatório contendo as doações realizadas para o estabelecimento. |

| Caso de Teste | CT-77 - Gerar relatórios sem doações |
| :--- | :--- |
| Requisito Associado | RF-24 - A aplicação deve gerar um relatório de doações realizadas para o estabelecimento. |
| Objetivo do Teste | Verificar: Gerar relatórios sem doações |
| Passos | - **Pré-condição:** Estabelecimento logado sem doações<br>- Abrir a aba 'Gerência' (se em modo retrato)<br>- Abrir a aba 'Doar'<br>- Acessar o relatório rolando a tela para baixo na seção 'Histórico' |
| Critério de Êxito | - O sistema gera relatórios informando que não existem doações realizadas. |

| Caso de Teste | CT-78 - Verificar dados do relatório |
| :--- | :--- |
| Requisito Associado | RF-24 - A aplicação deve gerar um relatório de doações realizadas para o estabelecimento. |
| Objetivo do Teste | Verificar: Verificar dados do relatório |
| Passos | - **Pré-condição:** Estabelecimento logado e possuir doações<br>- Abrir a aba 'Gerência' (se em modo retrato)<br>- Abrir a aba 'Doar'<br>- Acessar o relatório rolando a tela para baixo na seção 'Histórico' |
| Critério de Êxito | - O relatório apresenta corretamente os dados das doações. |

| Caso de Teste | CT-79 - Verificar dados do relatório |
| :--- | :--- |
| Requisito Associado | RF-25 - A aplicação deve integrar autenticação por conta Google |
| Objetivo do Teste | Verificar: Cadastro autenticado por conta google |
| Passos | - **Pré-condição:** Usuário com conta google ativa <br>- Clicar em "Continuar com Google" (se em modo retrato)<br>
| Critério de Êxito | -O sistema permite o login com google. |

| Caso de Teste | CT-80 - Verificar desenvolvimento da aplicação em C# |
| :--- | :--- |
| Requisito Associado | RNF-01 - A aplicação deve ser desenvolvida utilizando C#. |
| Objetivo do Teste | Verificar: A aplicação foi desenvolvida utilizando a linguagem C# |
| Passos | - **Pré-condição:** Possuir acesso ao código-fonte da aplicação <br>- Abrir o projeto no ambiente de desenvolvimento<br> <br>- Verificar a linguagem utilizada nos arquivos e na estrutura do projeto<br>
| Critério de Êxito | -O código-fonte da aplicação utiliza C# como linguagem de desenvolvimento. |

| Caso de Teste | CT-81 - Verificar responsividade da aplicação |
| :--- | :--- |
| Requisito Associado | RNF-02 - A aplicação deve possuir interface responsiva. |
| Objetivo do Teste | Verificar: Interface se adapta corretamente a diferentes tamanhos e orientações de tela. |
| Passos | - **Pré-condição:** Aplicação disponível para acesso <br>- - Acessar a aplicação em um dispositivo mobile no modo retrato<br> <br>- Acessar a aplicação em um desktop<br> <br>- Navegar pelas principais telas da aplicação<br> <br>- Verificar a disposição dos elementos e a disponibilidade das funcionalidades<br>
| Critério de Êxito | - Os elementos se adaptam corretamente aos diferentes tamanhos e orientações de tela. |

| Caso de Teste | CT-82 - Verificar compatibilidade entre navegadores |
| :--- | :--- |
| Requisito Associado | RNF-03 - A aplicação deve manter compatibilidade com versões atuais dos principais navegadores suportados, incluindo Chrome, Safari e Edge. |
| Objetivo do Teste | Verificar: Funcionamento da aplicação nos principais navegadores suportados. |
| Passos | - **Pré-condição:** Aplicação disponível para acesso<br>- Acessar a aplicação pelo Google Chrome<br>- Realizar as principais ações disponíveis<br>- Acessar a aplicação pelo Microsoft Edge<br>- Realizar as principais ações disponíveis<br>- Acessar a aplicação pelo Safari<br>- Realizar as principais ações disponíveis |
| Critério de Êxito | - A aplicação funciona corretamente no Chrome, Edge e Safari. |

| Caso de Teste | CT-83 - Verificar segurança de autenticação e autorização |
| :--- | :--- |
| Requisito Associado | RNF-04 - A aplicação deve adotar mecanismos de segurança para autenticação e autorização. |
| Objetivo do Teste | Verificar: Proteção das áreas e ações administrativas da aplicação. |
| Passos | - **Pré-condição:** Possuir usuários com diferentes níveis de acesso<br>- Tentar acessar uma área administrativa sem estar autenticado<br>- Tentar acessar uma ação administrativa com usuário sem permissão<br>- Inserir uma senha que não atenda aos requisitos mínimos<br>- Realizar o processo de recuperação do perfil de Administrador Mestre |
| Critério de Êxito | - Usuários não autenticados não conseguem acessar áreas protegidas.<br>- Usuários sem autorização não conseguem executar ações administrativas restritas.<br>- Senhas que não atendem aos requisitos mínimos são recusadas.<br>- A recuperação do Administrador Mestre exige autenticação adicional. |

| Caso de Teste | CT-84 - Verificar confidencialidade dos dados do denunciante |
| :--- | :--- |
| Requisito Associado | RNF-05 - A aplicação deve preservar a confidencialidade dos dados pessoais do denunciante. |
| Objetivo do Teste | Verificar: Proteção da identidade e dos dados pessoais do denunciante. |
| Passos | - **Pré-condição:** Existir uma denúncia registrada na aplicação<br>- Realizar uma denúncia utilizando um usuário<br>- Acessar a denúncia pelo estabelecimento denunciado<br>- Acessar a denúncia por um usuário sem autorização<br>- Verificar os dados apresentados |
| Critério de Êxito | - A identidade do denunciante não é apresentada ao estabelecimento denunciado.<br>- Usuários sem autorização não conseguem visualizar os dados pessoais do denunciante. |

| Caso de Teste | CT-85 - Verificar persistência dos dados no banco não relacional |
| :--- | :--- |
| Requisito Associado | RNF-06 - A aplicação deve utilizar persistência estruturada em banco de dados não relacional. |
| Objetivo do Teste | Verificar: Armazenamento correto dos dados no banco de dados não relacional. |
| Passos | - **Pré-condição:** Possuir acesso à aplicação e ao banco de dados<br>- Cadastrar ou alterar um usuário<br>- Criar um anúncio<br>- Realizar uma reserva e gerar um voucher<br>- Registrar uma denúncia e uma notificação<br>- Gerar um relatório<br>- Consultar o banco de dados e verificar os registros |
| Critério de Êxito | - Os dados são armazenados corretamente no banco de dados não relacional.<br>- Os registros permanecem disponíveis após novo acesso à aplicação. |

| Caso de Teste | CT-86 - Verificar temas claro e escuro |
| :--- | :--- |
| Requisito Associado | RNF-07 - A interface da aplicação deve oferecer tema claro e tema escuro. |
| Objetivo do Teste | Verificar: Disponibilidade e legibilidade dos temas claro e escuro. |
| Passos | - **Pré-condição:** Usuário logado na aplicação<br>- Acessar as configurações de aparência<br>- Selecionar o tema claro<br>- Navegar pelas principais telas<br>- Selecionar o tema escuro<br>- Navegar pelas principais telas<br>- Verificar a legibilidade dos textos e elementos |
| Critério de Êxito | - Os temas claro e escuro estão disponíveis.<br>- Os textos e elementos permanecem legíveis nos dois temas. |

| Caso de Teste | CT-87 - Verificar consistência visual das telas |
| :--- | :--- |
| Requisito Associado | RNF-08 - A interface da aplicação deve manter consistência visual e hierarquia de informações. |
| Objetivo do Teste | Verificar: Consistência visual e hierarquia das informações nas principais telas. |
| Passos | - **Pré-condição:** Aplicação disponível para acesso<br>- Acessar a tela de anúncios<br>- Acessar a tela de detalhes<br>- Acessar a sacola<br>- Acessar a conta<br>- Acessar o histórico<br>- Acessar as áreas administrativas<br>- Comparar a disposição dos elementos visuais |
| Critério de Êxito | - As telas mantêm padrões visuais consistentes.<br>- A hierarquia das informações é mantida entre as diferentes telas. |

| Caso de Teste | CT-88 - Verificar feedback dos estados das operações |
| :--- | :--- |
| Requisito Associado | RNF-10 - A aplicação deve apresentar feedback visual ou textual para estados de sucesso, erro, carregamento, expiração e indisponibilidade das operações. |
| Objetivo do Teste | Verificar: Feedback apresentado pela aplicação nos diferentes estados das operações. |
| Passos | - **Pré-condição:** Aplicação disponível para acesso<br>- Realizar uma operação com sucesso<br>- Realizar uma operação que resulte em erro<br>- Executar uma operação que apresente carregamento<br>- Acessar um item expirado<br>- Tentar acessar uma funcionalidade indisponível |
| Critério de Êxito | - A aplicação apresenta feedback de sucesso após operações concluídas.<br>- A aplicação apresenta mensagem de erro quando uma operação falha.<br>- A aplicação apresenta indicação de carregamento durante o processamento.<br>- A aplicação informa quando um item está expirado.<br>- A aplicação informa quando uma funcionalidade está indisponível. |
