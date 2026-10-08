# Plano de Testes de Software

Este documento detalha o plano de execução passo a passo para a validação sistêmica da aplicação. O objetivo principal é atestar o correto funcionamento das regras de negócio e garantir a integridade dos fluxos cruzados entre os diferentes tipos de usuários (Estabelecimentos, Clientes e ONGs).

---


# Plano de Testes de Software

Este documento detalha o plano de execução passo a passo para a validação sistêmica da aplicação. O objetivo principal é atestar o correto funcionamento das regras de negócio e garantir a integridade dos fluxos cruzados entre os diferentes tipos de usuários (Estabelecimentos, Clientes e ONGs).

---

| Caso de Teste | CT-01 - Cadastro de beneficiário (PF) com dados válidos |
| :--- | :--- |
| Requisito Associado | RF-01 - A aplicação deve permitir que beneficiários cadastrem e gerenciem seus próprios perfis. |
| Objetivo do Teste | Verificar: Cadastro Cliente PF dados válidos |
| Passos | - Clicar em Criar Conta (quando em modo retrato)<br>- Preencher dados<br>- Confirmar |
| Critério de Êxito | - Conta criada, login automático efetuado, Tour Inicial exibido na tela. |

------
| Caso de Teste | CT-02 - Cadastro de beneficiário (PF) com dados inválidos |
| :--- | :--- |
| Requisito Associado | RF-01 - A aplicação deve permitir que beneficiários cadastrem e gerenciem seus próprios perfis.|
| Objetivo do Teste | Verificar: Cadastro beneficiário PF dados inválidos |
| Passos | - Clicar em Criar Conta (quando em modo retrato)<br>- Preencher CPF<br>- Confirmar |
| Critério de Êxito | - A aplicação deve informar dados inválidos e rejeitar os dados. |

| Caso de Teste | CT-03 - Cadastro beneficiário (PF) dados em branco |
| :--- | :--- |
| Requisito Associado | RF-01 - A aplicação deve permitir que beneficiários cadastrem e gerenciem seus próprios perfis. |
| Objetivo do Teste | Verificar: Cadastro beneficiário (PF) dados em branco |
| Passos | - Clicar em Criar Conta (quando em modo retrato)<br>- Selecionar Pessoa Física<br>- Não Preencher CPF<br>- Confirmar |
| Critério de Êxito | - A aplicação deve informar para digitar os dados. |

🔴 | Caso de Teste | CT-04 - Fazer login com dados corretos como Cliente PF |
| :--- | :--- |
| Requisito Associado | RF-01 - A aplicação deve permitir que beneficiários cadastrem e gerenciem seus próprios perfis. |
| Objetivo do Teste | Verificar: Fazer login com dados corretos como Cliente PF |
| Passos | - **Pré-condição:** Conta cadastrada<br>- Clicar em Login (quando em modo retrato)<br>- Preencher com dados corretos<br>- Confirmar |
| Critério de Êxito | - A aplicação deve efetuar o login com sucesso. |

🔴 | Caso de Teste | CT-05 - Fazer login com dados incorretos como Cliente PF |
| :--- | :--- |
| Requisito Associado | RF-01 - A aplicação deve permitir que beneficiários cadastrem e gerenciem seus próprios perfis. |
| Objetivo do Teste | Verificar: Fazer login com dados incorretos como Cliente PF |
| Passos | - **Pré-condição:** Conta cadastrada<br>- Clicar em Login (quando em modo retrato)<br>- Preencher com dados incorretos<br>- Confirmar |
| Critério de Êxito | - A aplicação deve impedir efetuar o login com sucesso. |

| Caso de Teste | CT-06 - Edição de dados de perfil |
| :--- | :--- |
| Requisito Associado | RF-01 - A aplicação deve permitir que beneficiários cadastrem e gerenciem seus próprios perfis.|
| Objetivo do Teste | Verificar: Edição de dados de perfil |
| Passos | - **Pré-condição:** Estar logado<br>- Clicar em Perfil<br> <br>- Clicar em "Editar"<br>- Preencher com novos dados<br>- Confirmar |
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

🔴| Caso de Teste | CT-12 - Fazer login com dados corretos como Administrador |
| :--- | :--- |
| Requisito Associado | RF-02 - A aplicação deve permitir que representantes de estabelecimentos comerciais cadastrem e gerenciem seus próprios perfis. |
| Objetivo do Teste | Verificar: Fazer login com dados corretos como Administrador |
| Passos | - **Pré-condição:** Conta cadastrada<br>- Clicar em Login (quando em modo retrato)<br>- Preencher com dados corretos<br>- Confirmar |
| Critério de Êxito | - A aplicação deve efetuar o login com sucesso. |

🔴| Caso de Teste | CT-13 - Fazer login com dados incorretos como Administrador |
| :--- | :--- |
| Requisito Associado | RF-02 - A aplicação deve permitir que representantes de estabelecimentos comerciais cadastrem e gerenciem seus próprios perfis. |
| Objetivo do Teste | Verificar: Fazer login com dados incorretos como Administrador |
| Passos | - **Pré-condição:** Conta cadastrada<br>- Clicar em Login (quando em modo retrato)<br>- Preencher com dados incorretos<br>- Confirmar |
| Critério de Êxito | - A aplicação deve impedir efetuar o login com sucesso. |

| Caso de Teste | CT-14 - Edição de dados de perfil |
| :--- | :--- |
| Requisito Associado | RF-02 - A aplicação deve permitir que representantes de estabelecimentos comerciais cadastrem e gerenciem seus próprios perfis. |
| Objetivo do Teste | Verificar: Edição de dados de perfil |
| Passos | - **Pré-condição:** Estar logado<br>- Clicar em Ajustes <br>- Clicar em Perfil<br>- Preencher com novos dados<br>- Confirmar |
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

| Caso de Teste | CT-17 - Acesso direto à página de gerenciamento após o login |
| :--- | :--- |
| Requisito Associado | RF-03 - A aplicação deve permitir que o estabelecimento comercial autenticado acesse sua página de gerenciamento de forma direta após o login. |
| Objetivo do Teste | Verificar: Acesso direto à página de gerenciamento após o login |
| Passos | - **Pré-condição:** Conta de estabelecimento cadastrada<br>- Clicar em Login<br>- Preencher dados de login do estabelecimento<br>- Confirmar |
| Critério de Êxito | - A aplicação direciona o estabelecimento diretamente para a sua página de gerenciamento. |

| Caso de Teste | CT-18 - Beneficiário não acessa a página de gerenciamento |
| :--- | :--- |
| Requisito Associado | RF-03 - A aplicação deve permitir que o estabelecimento comercial autenticado acesse sua página de gerenciamento de forma direta após o login. |
| Objetivo do Teste | Verificar: Beneficiário não acessa a página de gerenciamento |
| Passos | - **Pré-condição:** Estar logado como beneficiário<br>- Tentar acessar a página de gerenciamento |
| Critério de Êxito | - A aplicação não exibe nem permite o acesso à página de gerenciamento para o beneficiário. |

| Caso de Teste | CT-19 - Cadastro de anúncios com dados corretos |
| :--- | :--- |
| Requisito Associado | RF-04 - A aplicação deve permitir que estabelecimentos comerciais criem e gerenciem anúncios de doação informando de forma obrigatória: nome do produto; quantidade (deve ser maior que zero); categoria (selecionar opções); data de vencimento (faltando no máximo 48 horas para o vencimento); local de retirada (extraído do endereço cadastrado na conta do estabelecimento); imagem (no máximo 1, em png, via arquivo); Regra para retirada do produto (apresentação de documentos como: CPF ou CAD Único, entre outros - opcional); quantidade por pessoa física; quantidade por ONG; observações (escrita livre não obrigatória). |
| Objetivo do Teste | Verificar: Cadastro de anúncios com dados corretos |
| Passos | - **Pré-condição:** Estar logado como estabelecimento<br>- Clicar em Cadastro <br>- Clicar em Novo Anúncio (quando em modo retrato)<br>- Preencher dados de anúncio<br>- Clicar em Postar |
| Critério de Êxito | - A aplicação deve publicar o anúncio. |

| Caso de Teste | CT-20 - Cadastro de anúncios com dados incorretos |
| :--- | :--- |
| Requisito Associado | RF-04 - A aplicação deve permitir que estabelecimentos comerciais criem e gerenciem anúncios de doação informando de forma obrigatória: nome do produto; quantidade (deve ser maior que zero); categoria (selecionar opções); data de vencimento (faltando no máximo 48 horas para o vencimento); local de retirada (extraído do endereço cadastrado na conta do estabelecimento); imagem (no máximo 1, em png, via arquivo); Regra para retirada do produto (apresentação de documentos como: CPF ou CAD Único, entre outros - opcional); quantidade por pessoa física; quantidade por ONG; observações (escrita livre não obrigatória). |
| Objetivo do Teste | Verificar: Cadastro de anúncios com dados incorretos |
| Passos | - **Pré-condição:** Estar logado como estabelecimento<br>-Clicar em Cadastro <br>- Clicar em Novo Anúncio (quando em modo retrato)<br>- Preencher dados de anúncio<br>- Clicar em Postar |
| Critério de Êxito | - A aplicação não deve permitir o clique no botão "Postar". |

| Caso de Teste | CT-21 - Cancelamento de criação de anúncio |
| :--- | :--- |
| Requisito Associado | RF-04 - A aplicação deve permitir que estabelecimentos comerciais criem e gerenciem anúncios de doação informando de forma obrigatória: nome do produto; quantidade (deve ser maior que zero); categoria (selecionar opções); data de vencimento (faltando no máximo 48 horas para o vencimento); local de retirada (extraído do endereço cadastrado na conta do estabelecimento); imagem (no máximo 1, em png, via arquivo); Regra para retirada do produto (apresentação de documentos como: CPF ou CAD Único, entre outros - opcional); quantidade por pessoa física; quantidade por ONG; observações (escrita livre não obrigatória). |
| Objetivo do Teste | Verificar: Cancelamento de criação de anúncio |
| Passos | - **Pré-condição:** Estar logado como estabelecimento<br>- Clicar em Cadastro <br>- Clicar em Novo Anúncio (quando em modo retrato)- Preencher dados de anúncio<br>- Clicar em Cancelar |
| Critério de Êxito | - A aplicação deve cancelar o anúncio. |

| Caso de Teste | CT-29 - Visualização dos detalhes do anúncio |
| :--- | :--- |
| Requisito Associado | RF-05 - A aplicação deve permitir que o usuário beneficiario visualize os detalhes de um anúncio de doação. |
| Objetivo do Teste | Verificar: Visualização dos detalhes do anúncio |
| Passos | - **Pré-condição:** Existir anúncio já criado<br>- Acessar a categoria de anúncios<br>- Clicar em anúncio |
| Critério de Êxito | - A aplicação deve exibir os detalhes do produto, quantidade disponível, validade, documento exigido, endereço e contato. |

| Caso de Teste | CT-31 - Acessar página do Estabelecimento por anúncio |
| :--- | :--- |
| Requisito Associado | RF-06 - A aplicação deve permitir que o beneficiário acesse a página do estabelecimento comercial a partir de um anúncio. |
| Objetivo do Teste | Verificar: Acessar página do Estabelecimento por anúncio |
| Passos | - **Pré-condição:** Existir estabelecimento e anúncio<br>- Selecionar anúncio<br>- Clicar no ícone de estabelecimento |
| Critério de Êxito | - A aplicação deve direcionar o beneficiario para a página do estabelecimento correspondente ao anúncio. |

| Caso de Teste | CT-32 - Adicionar item ao carrinho |
| :--- | :--- |
| Requisito Associado | RF-07 -  A aplicação deve permitir que o beneficiário reúna os itens selecionados, adicionando-os ou remova-os do carrinho.|
| Objetivo do Teste | Verificar: Adicionar item ao carrinho |
| Passos | - **Pré-condição:** Beneficiario logado e item disponível<br>- Acessar anúncio<br>- Selecionar um item<br>- Clicar em "Adicionar ao carrinho" |
| Critério de Êxito | - A aplicação adiciona o item no carrinho e fica disponível para visualização. |

| Caso de Teste | CT-34 - Adicionar múltiplos itens ao carrinho |
| :--- | :--- |
| Requisito Associado | RF-07 -  A aplicação deve permitir que o beneficiário reúna os itens selecionados, adicionando-os ou remova-os do carrinho. |
| Objetivo do Teste | Verificar: Adicionar múltiplos itens ao carrinho |
| Passos | - **Pré-condição:** Cliente logado e itens disponíveis<br>- Acessar anúncio<br>- Selecionar itens<br>- Clicar em "Adicionar ao carrinho" |
| Critério de Êxito | - O carrinho apresenta corretamente todos os itens selecionados. |

| Caso de Teste | CT-33 - Visualizar itens do carrinho |
| :--- | :--- |
| Requisito Associado | RF-07 -  A aplicação deve permitir que o beneficiário reúna os itens selecionados, adicionando-os ou remova-os do carrinho. |
| Objetivo do Teste | Verificar: Visualizar itens do carrinho |
| Passos | - **Pré-condição:** Cliente logado e com item adicionado<br>- Acessar carrinho |
| Critério de Êxito | - A aplicação permite a visualização dos itens. |

| Caso de Teste | CT-35 - Remover item do carrinho |
| :--- | :--- |
| Requisito Associado | RF-07 -  A aplicação deve permitir que o beneficiário reúna os itens selecionados, adicionando-os ou remova-os do carrinho. |
| Objetivo do Teste | Verificar: Remover item do carrinho |
| Passos | - **Pré-condição:** Cliente logado e com itens no carrinho<br>- Acessar anúncio<br>- Selecionar itens<br>- Clicar no ícone da lixeira |
| Critério de Êxito | - O item selecionado deve ser removido do carrinho. |

| Caso de Teste | CT-36 - Adicionar ao carrinho uma quantidade maior que o permitido do mesmo anúncio |
| :--- | :--- |
| Requisito Associado | RF-07 -  A aplicação deve permitir que o beneficiário reúna os itens selecionados, adicionando-os ou remova-os do carrinho. |
| Objetivo do Teste | Verificar: Adicionar ao carrinho uma quantidade maior que o permitido do mesmo anúncio |
| Passos | - **Pré-condição:** Cliente logado<br>- Clicar em adicionar item pelo botão '+' no card do anúncio |
| Critério de Êxito | - A aplicação mostra um aviso de erro e informa que o usuário já reservou a quantidade máxima permitida para aquele anúncio. |

| Caso de Teste | Caso de Teste	CT-34 - Remover item do carrinho |
| :--- | :--- |
| Requisito Associado | RF-07 - A aplicação deve permitir que o beneficiário reúna os itens selecionados, adicionando-os ou remova-os do carrinho. |
| Objetivo do Teste | Verificar: Remover item do carrinho |
| Passos | - **Pré-condição:** Beneficiário logado e com itens no carrinho<br>- Acessar o carrinho<br>- Clicar no ícone da lixeira do item |
| Critério de Êxito | - O item selecionado deve ser removido do carrinho. |

| Caso de Teste | CT-35 - Código do carrinho individual por usuário |
| :--- | :--- |
| Requisito Associado | RF-08 - A aplicação deve gerar um código individual do carrinho para cada usuário. |
| Objetivo do Teste | Verificar: Código do carrinho individual por usuário |
| Passos | - **Pré-condição:** Dois beneficiários com itens no carrinho<br>- Acessar o carrinho do beneficiário A e anotar o código<br>- Acessar o carrinho do beneficiário B e anotar o código |
| Critério de Êxito | - Os códigos são diferentes entre os usuários. |

| Caso de Teste | CT-37 - Confirmar retirada com código de carrinho válido |
| :--- | :--- |
| Requisito Associado | RF-09 - A aplicação deve permitir que estabelecimentos comerciais confirmem a retirada de um produto validando o código do carrinho do usuário. |
| Objetivo do Teste | Verificar: Confirmar retirada com código de carrinho válido |
| Passos | - **Pré-condição:** Estabelecimento logado e beneficiário com código de carrinho<br>- Acessar 'Doação' (perfil do estabelecimento)<br>- Acessar a aba 'Doar'<br>- Digitar o código do carrinho<br>- Clicar em 'Doar' para finalizar |
| Critério de Êxito | - O sistema valida o código e confirma a retirada.<br>- A retirada fica registrada no histórico de doações. |
 
| Caso de Teste | CT-38 - Confirmar retirada com código de carrinho inexistente |
| :--- | :--- |
| Requisito Associado | RF-09 - A aplicação deve permitir que estabelecimentos comerciais confirmem a retirada de um produto validando o código do carrinho do usuário. |
| Objetivo do Teste | Verificar: Confirmar retirada com código de carrinho inexistente |
| Passos | - **Pré-condição:** Estabelecimento logado<br>- Acessar 'Doação' (perfil do estabelecimento) <br>- Digitar um código que não existe<br>- Clicar em 'Doar' |
| Critério de Êxito | - O sistema não valida o código e informa que é inválido. |
 
| Caso de Teste | CT-40 - Confirmar retirada com campo de código em branco |
| :--- | :--- |
| Requisito Associado | RF-09 - A aplicação deve permitir que estabelecimentos comerciais confirmem a retirada de um produto validando o código do carrinho do usuário. |
| Objetivo do Teste | Verificar: Confirmar retirada com campo de código em branco |
| Passos | - **Pré-condição:** Estabelecimento logado<br>- Acessar 'Doação' (perfil do estabelecimento)<br>- Deixar o campo de código em branco<br>- Clicar em 'Doar' |
| Critério de Êxito | - O sistema não permite a confirmação e solicita o preenchimento do código. |
 
| Caso de Teste | CT-42 - Atualização da quantidade do anúncio após a retirada |
| :--- | :--- |
| Requisito Associado | RF-10 - A aplicação deve atualizar a quantidade disponível do anúncio após a retirada do produto. |
| Objetivo do Teste | Verificar: Atualização da quantidade do anúncio após a retirada |
| Passos | - **Pré-condição:** Anúncio com quantidade conhecida e beneficiário com item desse anúncio no carrinho<br>- Beneficiário obtém o código do carrinho<br>- Estabelecimento confirma a retirada com o código<br>- Consultar a quantidade disponível do anúncio |
| Critério de Êxito | - A quantidade disponível diminui exatamente na quantidade retirada. |
 
| Caso de Teste | CT-43 - Anúncio com quantidade zerada deixa de constar como ativo |
| :--- | :--- |
| Requisito Associado | RF-10 - A aplicação deve atualizar a quantidade disponível do anúncio após a retirada do produto. |
| Objetivo do Teste | Verificar: Anúncio com quantidade zerada deixa de constar como ativo |
| Passos | - **Pré-condição:** Anúncio com 1 unidade e retirada dessa unidade concluída<br>- Consultar a listagem de anúncios ativos<br>- Consultar o histórico do estabelecimento |
| Critério de Êxito | - O anúncio não aparece mais como disponível e consta no histórico como 'doado'. |

| Caso de Teste | CT-44 - Remoção de anúncio vencido da listagem |
| :--- | :--- |
| Requisito Associado | RF-11 - A aplicação deve remover automaticamente da listagem de doações os anúncios de produtos cuja data de validade tenha sido atingida. |
| Objetivo do Teste | Verificar: Remoção de anúncio vencido da listagem |
| Passos | - **Pré-condição:** Anúncio criado com validade a vencer<br>- Aguardar a data de validade ser atingida <br>- Consultar a listagem de doações na Home |
| Critério de Êxito | - O anúncio não aparece mais na listagem de doações.<br>- O anúncio continua no histórico do estabelecimento como 'vencido'. 

  -------
| Caso de Teste | CT-45 - Notificação de adição de produto ao carrinho |
| :--- | :--- |
| Requisito Associado | RF-12 - A aplicação deve enviar notificações aos usuários (beneficiários e estabelecimentos) sobre eventos relevantes, como: adição de produtos no carrinho, violação de alguma regra de adição de um produto; notifica o usuário a confirmação da avaliação do estabelecimento e ao estabelecimento as informações da avaliação recebida; alertas de segurança de conta (como alteração de senha). |
| Objetivo do Teste | Verificar: Notificação de adição de produto ao carrinho |
| Passos | - **Pré-condição:** Beneficiário logado<br>- Adicionar um produto ao carrinho |
| Critério de Êxito | - A aplicação notifica que o produto foi adicionado ao carrinho. |
 
| Caso de Teste | CT-46 - Notificação de violação de regra de adição ao carrinho |
| :--- | :--- |
| Requisito Associado | RF-12 - A aplicação deve enviar notificações aos usuários (beneficiários e estabelecimentos) sobre eventos relevantes, como: adição de produtos no carrinho, violação de alguma regra de adição de um produto; notifica o usuário a confirmação da avaliação do estabelecimento e ao estabelecimento as informações da avaliação recebida; alertas de segurança de conta (como alteração de senha). |
| Objetivo do Teste | Verificar: Notificação de violação de regra de adição ao carrinho |
| Passos | - **Pré-condição:** Beneficiário logado com limite por beneficiário atingido<br>- Tentar adicionar mais uma unidade ao carrinho |
| Critério de Êxito | - A aplicação notifica que a regra foi violada (limite por beneficiário). |
 
| Caso de Teste | CT-47 - Notificação ao beneficiário de avaliação confirmada |
| :--- | :--- |
| Requisito Associado | RF-12 - A aplicação deve enviar notificações aos usuários (beneficiários e estabelecimentos) sobre eventos relevantes, como: adição de produtos no carrinho, violação de alguma regra de adição de um produto; notifica o usuário a confirmação da avaliação do estabelecimento e ao estabelecimento as informações da avaliação recebida; alertas de segurança de conta (como alteração de senha). |
| Objetivo do Teste | Verificar: Notificação ao beneficiário de avaliação confirmada |
| Passos | - **Pré-condição:** Retirada confirmada pelo estabelecimento<br>- Beneficiário avalia o estabelecimento<br>- Consultar as notificações |
| Critério de Êxito | - A aplicação notifica o beneficiário que a avaliação foi registrada. |
 
| Caso de Teste | CT-48 - Notificação ao estabelecimento de avaliação recebida |
| :--- | :--- |
| Requisito Associado | RF-12 - A aplicação deve enviar notificações aos usuários (beneficiários e estabelecimentos) sobre eventos relevantes, como: adição de produtos no carrinho, violação de alguma regra de adição de um produto; notifica o usuário a confirmação da avaliação do estabelecimento e ao estabelecimento as informações da avaliação recebida; alertas de segurança de conta (como alteração de senha). |
| Objetivo do Teste | Verificar: Notificação ao estabelecimento de avaliação recebida |
| Passos | - **Pré-condição:** Beneficiário avaliou o estabelecimento<br>- Logar como estabelecimento<br>- Consultar as notificações |
| Critério de Êxito | - A aplicação notifica o estabelecimento com as informações da avaliação recebida (nota), sem identificar o beneficiário. |
 
| Caso de Teste | CT-49 - Notificação de alteração de senha |
| :--- | :--- |
| Requisito Associado | RF-12 - A aplicação deve enviar notificações aos usuários (beneficiários e estabelecimentos) sobre eventos relevantes, como: adição de produtos no carrinho, violação de alguma regra de adição de um produto; notifica o usuário a confirmação da avaliação do estabelecimento e ao estabelecimento as informações da avaliação recebida; alertas de segurança de conta (como alteração de senha). |
| Objetivo do Teste | Verificar: Notificação de alteração de senha |
| Passos | - **Pré-condição:** Estar logado (testar como beneficiário e como estabelecimento)<br>- Clicar em Conta<br>- Clicar em Editar Conta<br>- Digitar a nova senha<br>- Digitar a senha atual<br>- Confirmar |
| Critério de Êxito | - A aplicação notifica que a senha foi alterada. |

| Caso de Teste | CT-55 - Exibição da página de anúncios do estabelecimento |
| :--- | :--- |
| Requisito Associado | RF-13 - A aplicação deve disponibilizar a página do estabelecimento comercial contendo: imagem de identificação (logo/fachada), informações de contato, endereço, horário de funcionamento, catálogo de produtos ativos e nota de avaliação. |
| Objetivo do Teste | Verificar: Exibição da página de anúncios do estabelecimento |
| Passos | - **Pré-condição:** A aplicação ter algum estabelecimento cadastrado<br>- Clicar num anúncio<br>- Clicar no ícone da loja<br>ou<br>- Pesquisar o nome de algum estabelecimento<br>- Clicar na opção que aparecer |
| Critério de Êxito | - A aplicação exibe a página do estabelecimento contendo foto de perfil principal, informações de contato e endereço, horário de funcionamento e catálogo de produtos. |

| Caso de Teste | CT-52 - Filtrar anúncios por categoria do estabelecimento |
| :--- | :--- |
| Requisito Associado | RF-14 - A aplicação deve permitir que os beneficiários filtrem anúncios por: categoria do estabelecimento, nome, localização, categoria do produto, nome do produto, vencimento próximo e documento exigido. |
| Objetivo do Teste | Verificar: Filtrar anúncios por categoria do estabelecimento |
| Passos | - **Pré-condição:** Existirem anúncios de estabelecimentos de categorias diferentes<br>- Abrir o filtro de categoria do estabelecimento<br>- Selecionar uma categoria |
| Critério de Êxito | - Somente anúncios de estabelecimentos da categoria selecionada são exibidos. |
 
| Caso de Teste | CT-53 - Filtrar anúncios por nome do estabelecimento |
| :--- | :--- |
| Requisito Associado | RF-14 - A aplicação deve permitir que os beneficiários filtrem anúncios por: categoria do estabelecimento, nome, localização, categoria do produto, nome do produto, vencimento próximo e documento exigido. |
| Objetivo do Teste | Verificar: Filtrar anúncios por nome do estabelecimento |
| Passos | - **Pré-condição:** Existir estabelecimento<br>- Pesquisar o nome do estabelecimento<br>- Clicar no estabelecimento desejado |
| Critério de Êxito | - A aplicação exibe o estabelecimento/anúncios correspondentes e permite acessar a página do estabelecimento. |
 
| Caso de Teste | CT-54 - Filtrar anúncios por localização |
| :--- | :--- |
| Requisito Associado | RF-14 - A aplicação deve permitir que os beneficiários filtrem anúncios por: categoria do estabelecimento, nome, localização, categoria do produto, nome do produto, vencimento próximo e documento exigido. |
| Objetivo do Teste | Verificar: Filtrar anúncios por localização |
| Passos | - **Pré-condição:** Existirem anúncios em localizações diferentes<br>- Abrir o filtro de localização<br>- Selecionar uma localização |
| Critério de Êxito | - Somente anúncios da localização selecionada são exibidos. |
 
| Caso de Teste | CT-55 - Filtrar anúncios por categoria do produto |
| :--- | :--- |
| Requisito Associado | RF-14 - A aplicação deve permitir que os beneficiários filtrem anúncios por: categoria do estabelecimento, nome, localização, categoria do produto, nome do produto, vencimento próximo e documento exigido. |
| Objetivo do Teste | Verificar: Filtrar anúncios por categoria do produto |
| Passos | - **Pré-condição:** Existirem anúncios de categorias de produto diferentes<br>- Abrir o filtro de categoria do produto<br>- Selecionar uma categoria |
| Critério de Êxito | - Somente anúncios da categoria de produto selecionada são exibidos. |
 
| Caso de Teste | CT-56 - Filtrar anúncios por nome do produto |
| :--- | :--- |
| Requisito Associado | RF-14 - A aplicação deve permitir que os beneficiários filtrem anúncios por: categoria do estabelecimento, nome, localização, categoria do produto, nome do produto, vencimento próximo e documento exigido. |
| Objetivo do Teste | Verificar: Filtrar anúncios por nome do produto |
| Passos | - **Pré-condição:** Existirem anúncios cadastrados<br>- Pesquisar o nome de um produto |
| Critério de Êxito | - Somente anúncios cujo produto corresponde ao nome pesquisado são exibidos. |
 
| Caso de Teste | CT-57 - Filtrar anúncios por vencimento próximo |
| :--- | :--- |
| Requisito Associado | RF-14 - A aplicação deve permitir que os beneficiários filtrem anúncios por: categoria do estabelecimento, nome, localização, categoria do produto, nome do produto, vencimento próximo e documento exigido. |
| Objetivo do Teste | Verificar: Filtrar anúncios por vencimento próximo |
| Passos | - **Pré-condição:** Existirem anúncios com datas de vencimento diferentes<br>- Selecionar o filtro de vencimento próximo |
| Critério de Êxito | - Os anúncios com vencimento mais próximo são exibidos/priorizados conforme o filtro. |
 
| Caso de Teste | CT-58 - Filtrar anúncios por documento exigido |
| :--- | :--- |
| Requisito Associado | RF-14 - A aplicação deve permitir que os beneficiários filtrem anúncios por: categoria do estabelecimento, nome, localização, categoria do produto, nome do produto, vencimento próximo e documento exigido. |
| Objetivo do Teste | Verificar: Filtrar anúncios por documento exigido |
| Passos | - **Pré-condição:** Existirem anúncios com regras de retirada diferentes (ex.: CPF, CadÚnico)<br>- Abrir o filtro de documento exigido<br>- Selecionar um documento |
| Critério de Êxito | - Somente anúncios que exigem o documento selecionado são exibidos. |

| Caso de Teste | CT-59 - Visualizar gráfico dos itens doados |
| :--- | :--- |
| Requisito Associado | RF-15 - A aplicação deve ter uma tela para que o estabelecimento visualize o gráfico dos itens doados. |
| Objetivo do Teste | Verificar: Visualizar gráfico dos itens doados |
| Passos | - **Pré-condição:** Estabelecimento logado com doações efetivadas<br>- Acessar a aba 'Insigths' |
| Critério de Êxito | - A aplicação exibe o gráfico com os itens doados, coerente com o histórico de doações. |

| Caso de Teste | CT-60 - Avaliar estabelecimento com nota válida |
| :--- | :--- |
| Requisito Associado | RF-16 - A aplicação deve permitir que beneficiários avaliem o estabelecimento comercial, APÓS a confirmação da retirada, utilizando uma escala de 1 (péssimo) a 5 (ótimo) estrelas. |
| Objetivo do Teste | Verificar: Avaliar estabelecimento com nota válida |
| Passos | - **Pré-condição:** Retirada confirmada pelo estabelecimento (beneficiário obteve código e estabelecimento confirmou)<br>- Voltar à aba Home (caso em modo retrato)<br>- Abrir as notificações<br>- Clicar na nota (ícone de estrela, de 1 a 5) desejada |
| Critério de Êxito | - O sistema registra a nota e atualiza a nota geral do estabelecimento. |
 
| Caso de Teste | CT-61 - Avaliar estabelecimento antes da retirada |
| :--- | :--- |
| Requisito Associado | RF-16 - A aplicação deve permitir que beneficiários avaliem o estabelecimento comercial, APÓS a confirmação da retirada, utilizando uma escala de 1 (péssimo) a 5 (ótimo) estrelas. |
| Objetivo do Teste | Verificar: Avaliar estabelecimento antes da retirada |
| Passos | - **Pré-condição:** Beneficiário com itens no carrinho e retirada ainda não confirmada<br>- Procurar a opção de avaliar o estabelecimento |
| Critério de Êxito | - O sistema não permite a avaliação antes da confirmação da retirada. |
    
🔴 | Caso de Teste | CT-62 - Estabelecimento visualiza a avaliação do seu estabelecimento |
| :--- | :--- |
| Requisito Associado | RF-17 - A aplicação deve ter uma tela para que o estabelecimento visualize a avaliação do seu estabelecimento. |
| Objetivo do Teste | Verificar: Estabelecimento visualiza a avaliação do seu estabelecimento |
| Passos | - **Pré-condição:** Estabelecimento logado com avaliações recebidas<br>- Acessar a aba 'Insights'<br>- Acessar a tela de avaliações |
| Critério de Êxito | - A aplicação exibe a nota geral e as avaliações recebidas, sem identificar os beneficiários. |

| Caso de Teste | CT-63 - Anúncio criado aparece para o beneficiário com as informações de retirada |
| :--- | :--- |
| Requisito Associado | RF-18 - A aplicação deve exibir o anúncio (incluindo as informações de retirada) criados pelo estabelecimento. |
| Objetivo do Teste | Verificar: Anúncio criado aparece para o beneficiário com as informações de retirada |
| Passos | - **Pré-condição:** Estabelecimento publicou um anúncio com regra de retirada<br>- Logar como beneficiário<br>- Localizar o anúncio na Home<br>- Abrir o anúncio |
| Critério de Êxito | - O anúncio é exibido com as informações de retirada definidas pelo estabelecimento. |

| Caso de Teste | CT-57 - Reutilização de dados de anúncios para novos cadastramentos |
| :--- | :--- |
| Requisito Associado | RF-19 - A aplicação deve permitir que estabelecimentos comerciais reutilizem dados de anúncios anteriores por meio de um histórico para criar novos anúncios. |
| Objetivo do Teste | Verificar: Reutilização de dados de anúncios para novos cadastramentos |
| Passos | - **Pré-condição:** Login como estabelecimento e ter cadastrado um ou mais anúncios<br>- Acessar a aba 'Gerência' e, consequentemente a aba 'Adicionar'<br>- Na seção 'Histórico', clicar no anúncio que deseja reutilizar os dados |
| Critério de Êxito | - A aplicação irá adicionar a foto de capa do anúncio e preencher automaticamente todos os campos de preenchimento do novo cadastro de anúncio, exceto a data de validade. |

| Caso de Teste | CT-65 - Gerar relatório em PDF |
| :--- | :--- |
| Requisito Associado | RF-20 - A aplicação deve permitir que o estabelecimento comercial gere relatórios, selecionando o período desejado, contendo o total de anúncios cadastrados, doações efetivadas e produtos vencidos.<br> |
| Objetivo do Teste | Verificar: Gerar relatório em PDF |
| Passos | - **Pré-condição:** Estabelecimento logado com doações e produtos<br>- Acessar a aba 'Insigths <br>- Clicar em 'Exportar' |
| Critério de Êxito | - A aplicação fornece o relatório do período selecionado em PDF. |
 
| Caso de Teste | CT-66 - Verificar o conteúdo do relatório |
| :--- | :--- |
| Requisito Associado | RF-20 - A aplicação deve permitir que o estabelecimento comercial gere relatórios, selecionando o período desejado, contendo o total de anúncios cadastrados, doações efetivadas e produtos vencidos.<br> |
| Objetivo do Teste | Verificar: Verificar o conteúdo do relatório |
| Passos | - **Pré-condição:** Estabelecimento com anúncios, doações e produtos vencidos<br>-<br>- Acessar a aba 'Insigths <br>- Clicar em 'Exportar'- Abrir o PDF na pasta 'Downloads' |
| Critério de Êxito | - O PDF abre corretamente e exibe logo e nome da aplicação e nome do estabelecimento.<br>- O PDF exibe o total de anúncios cadastrados no período.<br>- O PDF exibe o total de doações efetivadas no período.<br>- O PDF exibe o total de produtos vencidos no período. |
 
| Caso de Teste | CT-67 - Trocar o período do relatório |
| :--- | :--- |
| Requisito Associado | RF-20 - A aplicação deve permitir que o estabelecimento comercial gere relatórios, selecionando o período desejado, contendo o total de anúncios cadastrados, doações efetivadas e produtos vencidos. |
| Objetivo do Teste | Verificar: Trocar o período do relatório |
| Passos | - **Pré-condição:** Estabelecimento com dados em períodos diferentes<br>- <br>- Acessar a aba 'Insigths <br>- Clicar em 'Exportar'- Trocar o período padrão '1 mês' para '1 ano' |
| Critério de Êxito | - A aplicação gera/atualiza o relatório no novo período selecionado. |
 
| Caso de Teste | CT-68 - Gerar relatório sem alterar o período |
| :--- | :--- |
| Requisito Associado | RF-20 - A aplicação deve permitir que o estabelecimento comercial gere relatórios, selecionando o período desejado, contendo o total de anúncios cadastrados, doações efetivadas e produtos vencidos. |
| Objetivo do Teste | Verificar: Gerar relatório sem alterar o período |
| Passos | - **Pré-condição:** Estabelecimento logado<br>-<br>- Acessar a aba 'Insigths <br>- Clicar em 'Exportar' sem trocar o periodo |
| Critério de Êxito | - O relatório é gerado com o período padrão (1 mês). |

 Caso de Teste | CT-69 - Consultar histórico de anúncios |
| :--- | :--- |
| Requisito Associado | RF-21 - A aplicação deve permitir que o estabelecimento comercial consulte o histórico de anúncios, filtrando-os pela situação: ativos, doados ou vencidos. |
| Objetivo do Teste | Verificar: Consultar histórico de anúncios |
| Passos | - **Pré-condição:** Estabelecimento logado com anúncios ativos, doados e vencidos<br>- Acessar a aba 'Doações'|
| Critério de Êxito | - O sistema apresenta o histórico dos anúncios. |
 
| Caso de Teste | CT-70 - Filtrar histórico por anúncios ativos |
| :--- | :--- |
| Requisito Associado | RF-21 - A aplicação deve permitir que o estabelecimento comercial consulte o histórico de anúncios, filtrando-os pela situação: ativos, doados ou vencidos. |
| Objetivo do Teste | Verificar: Filtrar histórico por anúncios ativos |
| Passos | - **Pré-condição:** Estabelecimento logado com anúncios ativos, doados e vencido<br>- Acessar a aba 'Doações<br>- Filtrar por 'ativos' |
| Critério de Êxito | - Somente anúncios ativos são exibidos. |
 
| Caso de Teste | CT-71 - Filtrar histórico por anúncios doados |
| :--- | :--- |
| Requisito Associado | RF-21 - A aplicação deve permitir que o estabelecimento comercial consulte o histórico de anúncios, filtrando-os pela situação: ativos, doados ou vencidos. |
| Objetivo do Teste | Verificar: Filtrar histórico por anúncios doados |
| Passos | - **Pré-condição:** Estabelecimento logado com anúncios ativos, doados e vencidos<br>- Acessar a aba 'Doações <br>- Filtrar por 'doados' |
| Critério de Êxito | - Somente anúncios doados são exibidos. |
 
| Caso de Teste | CT-72 - Filtrar histórico por anúncios vencidos |
| :--- | :--- |
| Requisito Associado | RF-21 - A aplicação deve permitir que o estabelecimento comercial consulte o histórico de anúncios, filtrando-os pela situação: ativos, doados ou vencidos. |
| Objetivo do Teste | Verificar: Filtrar histórico por anúncios vencidos |
| Passos | - **Pré-condição:** Estabelecimento logado com anúncios ativos, doados e vencidos<br>- - Acessar a aba 'Doações <br>- Filtrar por 'vencidos' |
| Critério de Êxito | - Somente anúncios vencidos são exibidos. |

| Caso de Teste | CT-67 - Exibir tour inicial |
| :--- | :--- |
| Requisito Associado | RF-22 - A aplicação deve disponibilizar um tour inicial para todos os usuários. |
| Objetivo do Teste | Verificar: Exibir tour inicial |
| Passos | - **Pré-condição:** Usuário realiza o primeiro acesso.<br>Nenhum, aparece automaticamente. |
| Critério de Êxito | - A aplicação apresenta um tour inicial para o usuário. |

| Caso de Teste | CT-68 - Navegar pelas telas do tour pelo usuário |
| :--- | :--- |
| Requisito Associado | RF-22 - A aplicação deve disponibilizar um tour inicial para todos os usuários. |
| Objetivo do Teste | Verificar: Navegar pelas telas do tour pelo usuário |
| Passos | - **Pré-condição:** Tour iniciado<br>- Clicar em "continuar" |
| Critério de Êxito | - A aplicação possibilita navegar corretamente pelo tour. |

| Caso de Teste | CT-69 - Pular / cancelar o tour |
| :--- | :--- |
| Requisito Associado | RF-23 - A aplicação deve disponibilizar um tour inicial para todos os usuários. |
| Objetivo do Teste | Verificar: Pular / cancelar o tour |
| Passos | - **Pré-condição:** Usuário realizar o primeiro acesso<br>- Clicar no botão 'pular' |
| Critério de Êxito | - A aplicação encerra o tour e permite que o usuário utilize normalmente. |

| Caso de Teste | CT-70 - Exibir tour para diferentes usuários |
| :--- | :--- |
| Requisito Associado | RF-23 - A aplicação deve disponibilizar um tour inicial para todos os usuários. |
| Objetivo do Teste | Verificar: Exibir tour para diferentes usuários |
| Passos | - **Pré-condição:** Usuário realizar o primeiro acesso<br>A aplicação filtra qual o tipo de usuário e exibe o tour correspondente. |
| Critério de Êxito | - O tour inicial é apresentado para todos os tipos de usuários. |

| Caso de Teste | CT-77 - Repetir o tour inicial |
| :--- | :--- |
| Requisito Associado | RF-23 - A aplicação deve ter uma tela para que o usuário repita o tour inicial. |
| Objetivo do Teste | Verificar: Repetir o tour inicial |
| Passos | - **Pré-condição:** Usuário logado (testar com beneficiário e estabelecimento)<br>-Acessar a aba Ajustes<br>- Clicar em 'Guia' <br>- Clicar em 'Repetir Tour |
| Critério de Êxito | - A aplicação exibe novamente o tour inicial. |

| Caso de Teste | CT-78 - Destacar anúncio com validade inferior a três dias |
| :--- | :--- |
| Requisito Associado | RF-24 - A aplicação deve destacar anúncios com validade igual ou inferior a três dias, informando o prazo restante para o vencimento. |
| Objetivo do Teste | Verificar: Destacar anúncio com validade inferior a três dias |
| Passos | - **Pré-condição:** Existe anúncio com validade menor que 3 dias<br>- Visualizar o anúncio (Home, card do anúncio ou página do estabelecimento) |
| Critério de Êxito | - O anúncio é destacado (topo da tela, em vermelho) e informa o prazo restante. |
 
| Caso de Teste | CT-79 - Não destacar anúncio com validade superior a três dias |
| :--- | :--- |
| Requisito Associado | RF-24 - A aplicação deve destacar anúncios com validade igual ou inferior a três dias, informando o prazo restante para o vencimento. |
| Objetivo do Teste | Verificar: Não destacar anúncio com validade superior a três dias |
| Passos | - **Pré-condição:** Existe anúncio com validade maior que 3 dias<br>- Visualizar o anúncio (Home, card do anúncio ou página do estabelecimento) |
| Critério de Êxito | - O anúncio não recebe destaque. |
 
| Caso de Teste | CT-80 - Destacar anúncio com validade de exatamente três dias |
| :--- | :--- |
| Requisito Associado | RF-24 - A aplicação deve destacar anúncios com validade igual ou inferior a três dias, informando o prazo restante para o vencimento. |
| Objetivo do Teste | Verificar: Destacar anúncio com validade de exatamente três dias |
| Passos | - **Pré-condição:** Existe anúncio com validade de exatamente 3 dias<br>- Visualizar o anúncio (Home, card do anúncio ou página do estabelecimento) |
| Critério de Êxito | - O anúncio é destacado e informa o prazo restante. |

| Caso de Teste | CT-81 - Alternar entre modo claro e escuro |
| :--- | :--- |
| Requisito Associado | RF-25 - A aplicação deve ter uma tela para que o usuário alterne a exibição da interface entre os modos claro e escuro. |
| Objetivo do Teste | Verificar: Alternar entre modo claro e escuro |
| Passos | - **Pré-condição:** Usuário logado<br>- Acessar a tela de configurações<br>- Selecionar o modo escuro e verificar a interface<br>- Selecionar o modo claro e verificar a interface |
| Critério de Êxito | - A interface alterna corretamente entre os modos.<br>- Os elementos permanecem visíveis e legíveis nos dois modos. |

| Caso de Teste | CT-82 - Verificar desenvolvimento da aplicação em C# |
| :--- | :--- |
| Requisito Associado | RNF-01 - A aplicação deverá ser desenvolvida utilizando a linguagem C#. |
| Objetivo do Teste | Verificar: Verificar desenvolvimento da aplicação em C# |
| Passos | - **Pré-condição:** Acesso ao código-fonte<br>- Abrir o projeto no ambiente de desenvolvimento<br>- Verificar a linguagem dos arquivos e da estrutura do projeto |
| Critério de Êxito | - O código-fonte utiliza C#. |
 
| Caso de Teste | CT-83 - Responsividade em dispositivo móvel no modo retrato |
| :--- | :--- |
| Requisito Associado | RNF-02 - A aplicação deve possuir interface responsiva, adaptando-se a dispositivos móveis e desktops, nos modos retrato e paisagem, sem sobreposição, corte ou perda de funcionalidades essenciais. |
| Objetivo do Teste | Verificar: Responsividade em dispositivo móvel no modo retrato |
| Passos | - **Pré-condição:** Aplicação disponível<br>- Acessar em dispositivo móvel no modo retrato<br>- Navegar pelas principais telas<br>- Verificar disposição dos elementos e disponibilidade das funcionalidades |
| Critério de Êxito | - Sem sobreposição, corte ou perda de funcionalidades essenciais. |
 
| Caso de Teste | CT-84 - Responsividade em dispositivo móvel no modo paisagem |
| :--- | :--- |
| Requisito Associado | RNF-02 - A aplicação deve possuir interface responsiva, adaptando-se a dispositivos móveis e desktops, nos modos retrato e paisagem, sem sobreposição, corte ou perda de funcionalidades essenciais. |
| Objetivo do Teste | Verificar: Responsividade em dispositivo móvel no modo paisagem |
| Passos | - **Pré-condição:** Aplicação disponível<br>- Acessar em dispositivo móvel no modo paisagem<br>- Navegar pelas principais telas<br>- Verificar disposição dos elementos e disponibilidade das funcionalidades |
| Critério de Êxito | - Sem sobreposição, corte ou perda de funcionalidades essenciais. |
 
| Caso de Teste | CT-85 - Responsividade em desktop |
| :--- | :--- |
| Requisito Associado | RNF-02 - A aplicação deve possuir interface responsiva, adaptando-se a dispositivos móveis e desktops, nos modos retrato e paisagem, sem sobreposição, corte ou perda de funcionalidades essenciais. |
| Objetivo do Teste | Verificar: Responsividade em desktop |
| Passos | - **Pré-condição:** Aplicação disponível<br>- Acessar em um desktop<br>- Navegar pelas principais telas<br>- Verificar disposição dos elementos e disponibilidade das funcionalidades |
| Critério de Êxito | - Sem sobreposição, corte ou perda de funcionalidades essenciais. |
 
| Caso de Teste | CT-86 - Armazenamento seguro das senhas |
| :--- | :--- |
| Requisito Associado | RNF-03 - As senhas dos usuários devem ser armazenadas de forma segura no banco de dados, utilizando algoritmo de hash adequado, sendo proibido o armazenamento em texto puro. |
| Objetivo do Teste | Verificar: Armazenamento seguro das senhas |
| Passos | - **Pré-condição:** Acesso ao banco de dados e usuário cadastrado<br>- Cadastrar novo usuário com senha<br>- Acessar o registro no banco de dados<br>- Verificar o campo de senha |
| Critério de Êxito | - A senha não está em texto puro.<br>- A senha está armazenada com algoritmo de hash adequado. |
 
| Caso de Teste | CT-87 - Restrição de acesso aos dados pessoais |
| :--- | :--- |
| Requisito Associado | RNF-04 - A aplicação deve restringir o acesso aos dados pessoais aos usuários autorizados e garantir o anonimato da identidade do beneficiário no momento da avaliação perante o estabelecimento comercial. |
| Objetivo do Teste | Verificar: Restrição de acesso aos dados pessoais |
| Passos | - **Pré-condição:** Usuários com níveis de acesso diferentes<br>- Acessar dados pessoais com usuário autorizado<br>- Tentar acessar os mesmos dados com usuário não autorizado |
| Critério de Êxito | - Somente usuários autorizados acessam os dados pessoais. |
 
| Caso de Teste | CT-88 - Anonimato do beneficiário na avaliação |
| :--- | :--- |
| Requisito Associado | RNF-04 - A aplicação deve restringir o acesso aos dados pessoais aos usuários autorizados e garantir o anonimato da identidade do beneficiário no momento da avaliação perante o estabelecimento comercial. |
| Objetivo do Teste | Verificar: Anonimato do beneficiário na avaliação |
| Passos | - **Pré-condição:** Avaliação registrada por um beneficiário<br>- Logar como estabelecimento<br>- Consultar a avaliação e a notificação recebidas |
| Critério de Êxito | - A identidade do beneficiário não é apresentada ao estabelecimento. |
 
| Caso de Teste | CT-89 - Utilização de banco de dados relacional |
| :--- | :--- |
| Requisito Associado | RNF-05 - A aplicação deverá utilizar banco de dados relacional para persistência de todas as informações do sistema. |
| Objetivo do Teste | Verificar: Utilização de banco de dados relacional |
| Passos | - **Pré-condição:** Acesso ao banco de dados<br>- Cadastrar ou alterar informações na aplicação<br>- Verificar onde foram armazenadas |
| Critério de Êxito | - As informações são armazenadas em banco de dados relacional. |
 
| Caso de Teste | CT-90 - Contraste e legibilidade nos temas claro e escuro |
| :--- | :--- |
| Requisito Associado | RNF-06 - A interface da aplicação deve manter níveis adequados de contraste e legibilidade em todas as telas, contemplando tanto o tema claro quanto o tema escuro. |
| Objetivo do Teste | Verificar: Contraste e legibilidade nos temas claro e escuro |
| Passos | - **Pré-condição:** Aplicação disponível<br>- Acessar as principais telas no tema claro e medir o contraste de textos e componentes (ferramenta: Lighthouse, axe ou WebAIM Contrast Checker)<br>- Alterar para o tema escuro e repetir a medição nas mesmas telas |
| Critério de Êxito | - Texto normal com razão de contraste mínima de 4,5:1 e texto grande/componentes de interface com no mínimo 3:1 (WCAG 2.1 AA), nos dois temas.<br>- Nenhuma informação ilegível em qualquer tela. |
 
| Caso de Teste | CT-91 - Notificação visual e textual dos estados das operações |
| :--- | :--- |
| Requisito Associado | RNF-07 - A aplicação deve notificar o usuário de forma visual e textual sobre os estados das operações processadas (sucesso, erro, carregamento, expiração e indisponibilidade). |
| Objetivo do Teste | Verificar: Notificação visual e textual dos estados das operações |
| Passos | - **Pré-condição:** Usuário logado<br>- Realizar uma operação com sucesso<br>- Realizar uma operação que resulte em erro (ex.: login inválido)<br>- Executar uma operação com carregamento (ex.: gerar PDF)<br>- Acessar um anúncio ou item expirado<br>- Tentar usar um item indisponível (ex.: anúncio sem estoque) |
| Critério de Êxito | - Notificação visual e textual de sucesso após operação concluída.<br>- Notificação visual e textual de erro quando a operação falha.<br>- Indicação visual de carregamento durante o processamento.<br>- Informa que o item/anúncio está expirado.<br>- Informa que a funcionalidade/item está indisponível. |

| Caso de Teste | CT-91 - Alternância dos modos claro e escuro em toda a interface |
| :--- | :--- |
| Requisito Associado | RNF-08 - A aplicação deve permitir que o usuário alterne a exibição da interface entre os modos claro e escuro. |
| Objetivo do Teste | Verificar: Alternância dos modos claro e escuro em toda a interface |
| Passos | - **Pré-condição:** Usuário logado (testar com beneficiário e estabelecimento)<br>-Alternar para o modo escuro<br>- Navegar pelas principais telas (Home, anúncio, carrinho, conta) <br>-Alternar para o modo claro e repetir a navegação |
| Critério de Êxito | - Todas as telas principais acompanham o modo selecionado, sem elementos que permaneçam no modo anterior. |

| Caso de Teste | CT-91 - Relatório disponibilizado em formato PDF |
| :--- | :--- |
| Requisito Associado | RNF-09 - Os relatórios gerados pelo estabelecimento comercial devem ser disponibilizados em formato PDF. |
| Objetivo do Teste | Verificar: Relatório disponibilizado em formato PDF |
| Passos | - **Pré-condição:** Estabelecimento logado com doações e produtos<br>-Acessar a aba "insigths"<br>-Clicar em "Exportar" <br>-Abrir a pasta 'Downloads' do dispositivo <br>-Verificar a extensão do arquivo e abri-lo em um leitor de PDF |
| Critério de Êxito | - O arquivo baixado tem extensão .pdf e abre normalmente em um leitor de PDF. |


- Os textos e elementos apresentam contraste adequado no tema escuro.<br>- As informações permanecem legíveis em todas as telas. |
