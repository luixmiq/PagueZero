# Guia da equipe Pague Zero

> **Observação:** Por Gustavo, se algum menu estiver com outro nome no seu computador ou der erro, avisem no grupo que eu ajusto o texto.

Aqui está o básico que a gente precisa pra trabalhar no repositório usando o **Visual Studio** sem pisar no trabalho um do outro. Não precisa decorar nada, é só seguir na ordem quando estiver em dúvida.

Obs.: os nomes dos menus abaixo estão em inglês. Se o seu Visual Studio estiver em português, os nomes são equivalentes (Git, Exibir, Ferramentas etc.).

---

## Sumário

- [Parte 1: Git e Visual Studio](#parte-1-git-e-visual-studio)
  - [1.1 Antes de começar](#11-antes-de-começar)
  - [1.2 Baixando o projeto](#12-baixando-o-projeto)
  - [1.3 As janelas do Git no Visual Studio](#13-as-janelas-do-git-no-visual-studio)
  - [1.4 Como trabalhar no dia a dia](#14-como-trabalhar-no-dia-a-dia)
  - [1.5 Nome das branches](#15-nome-das-branches)
  - [1.6 Mensagens de commit](#16-mensagens-de-commit)
  - [1.7 Tags e Releases](#17-tags-e-releases)
  - [1.8 Quando a main andou e minha branch ficou pra trás](#18-quando-a-main-andou-e-minha-branch-ficou-pra-trás)
  - [1.9 Se eu errei, como desfazer](#19-se-eu-errei-como-desfazer)
  - [1.10 Live Share](#110-live-share)
  - [1.11 Rodando o projeto](#111-rodando-o-projeto)
  - [1.12 Atalhos que ajudam](#112-atalhos-que-ajudam)
  - [1.13 Combinados da equipe](#113-combinados-da-equipe)
- [Parte 2: Guia rápido de Git, Tags e Releases](#parte-2-guia-rápido-de-git-tags-e-releases)
  - [A ideia em 30 segundos](#a-ideia-em-30-segundos)
  - [Palavras que vão aparecer](#palavras-que-vão-aparecer)
  - [2.1 Começar a trabalhar (todo dia)](#21-começar-a-trabalhar-todo-dia)
  - [2.2 Salvar o que você fez](#22-salvar-o-que-você-fez)
  - [2.3 Juntar na main (Pull Request)](#23-juntar-na-main-pull-request)
  - [2.4 Criar uma Tag e uma Release (o backup)](#24-criar-uma-tag-e-uma-release-o-backup)
  - [2.5 Quebrou alguma coisa. E agora?](#25-quebrou-alguma-coisa-e-agora)
  - [2.6 Live Share](#26-live-share)
  - [2.7 Regras de ouro](#27-regras-de-ouro)
  - [2.8 Só para quem é dono do repositório: proteger a main (recomendado)](#28-só-para-quem-é-dono-do-repositório-proteger-a-main-recomendado)
- [Parte 3: Guia de ícones](#parte-3-guia-de-ícones)
  - [3.1 Onde os ícones ficam no projeto](#31-onde-os-ícones-ficam-no-projeto)
  - [3.2 Lógica das pastas](#32-lógica-das-pastas)
  - [3.3 Como usar um ícone (passo a passo)](#33-como-usar-um-ícone-passo-a-passo)
  - [3.4 Lista completa de ícones](#34-lista-completa-de-ícones)
    - [icones-dashboard (7)](#icones-dashboard-7)
    - [icones-abas (9)](#icones-abas-9)
    - [icones-diversos (21)](#icones-diversos-21)
    - [Logo](#logo)
  - [3.5 Ícone que só anima quando o item é clicado](#35-ícone-que-só-anima-quando-o-item-é-clicado)
  - [3.6 Como adicionar um ícone novo](#36-como-adicionar-um-ícone-novo)
  - [3.7 Problemas comuns](#37-problemas-comuns)
  - [3.8 Resumo rápido](#38-resumo-rápido)

---

# Parte 1: Git e Visual Studio

## 1.1 Antes de começar

Precisa ter instalado:

- Git para Windows
- Visual Studio com as cargas de trabalho **ASP.NET e desenvolvimento para a Web** e **Desenvolvimento para desktop com .NET** (a primeira é a que importa pro projeto)
- Conta do GitHub já logada no Visual Studio (canto superior direito da janela)

Só na primeira vez, configure seu nome e e-mail (use os mesmos do GitHub). Abra o terminal em **View > Terminal** e rode:

```bash
git config --global user.name "Seu Nome"
git config --global user.email "seu-email@exemplo.com"
```

---

## 1.2 Baixando o projeto

Pelo Visual Studio:

1. Na tela inicial, clique em **Clone a repository** (ou vá em **Git > Clone Repository**).
2. Cole o link do repositório: `https://github.com/ICEI-PUC-Minas-PMV-ADS/pmv-ads-2026-2-e2-proj-int-t1-pagzero.git`
3. Escolha uma pasta no seu computador e clique em **Clone**.
4. Abra a solução `PagueZero.slnx` pelo **Solution Explorer** (`Ctrl+Alt+L`).

Se preferir o terminal:

```bash
git clone https://github.com/ICEI-PUC-Minas-PMV-ADS/pmv-ads-2026-2-e2-proj-int-t1-pagzero.git
```

Como o projeto está organizado:

- `docs/` tem a documentação (arquivos numerados de 01 a 13)
- `presentation/` tem o material da apresentação
- `src/` tem o código (`PagueZero.Web`)
- `tests/` tem os testes
- `PagueZero.slnx` é a solução do projeto

---

## 1.3 As janelas do Git no Visual Studio

Tem duas janelas que eu uso o tempo todo:

- **Git Changes** (`Ctrl+0, Ctrl+G`): mostra o que mudou, deixa escrever a mensagem e fazer commit, push e pull.
- **Git Repository** (`Ctrl+0, Ctrl+R`): mostra o histórico de commits, as branches e as tags.

Se alguma janela sumir, é só reabrir em **View > Git Changes** ou **View > Git Repository**.

O nome da branch atual fica na barra de baixo, no canto inferior direito. Clicar nele abre o menu de branches.

---

## 1.4 Como trabalhar no dia a dia

A regra principal: **ninguém mexe direto na `main`**. Cada tarefa ganha uma branch própria.

O passo a passo que eu sigo:

1. **Atualizo a main.** Na janela Git Changes, com a `main` selecionada, clico em **Pull** (seta para baixo).
2. **Crio a branch da tarefa.** Menu **Git > New Branch**, digito o nome (ex.: `feat/nome-da-tarefa`), confirmo que a base é `main` e marco **Checkout branch**.
3. **Faço as alterações** e salvo os arquivos (`Ctrl+S`).
4. **Olho o que mudou.** Na janela Git Changes, clico duas vezes num arquivo para ver o diff antes de commitar.
5. **Faço o commit.** Escrevo a mensagem na caixa de texto e clico em **Commit All** (ou em **Commit All and Push**).
6. **Mando pro GitHub.** Clico em **Push** (seta para cima). Na primeira vez da branch, o botão aparece como **Publish Branch**.
7. **Abro o Pull Request.** Pelo menu **Git > GitHub > New Pull Request**, ou pelo link que o GitHub mostra depois do push, ou direto no site do repositório.
8. **Depois do merge**, volto para a `main`, faço **Pull** e apago a branch antiga (na janela Git Repository, clique direito na branch e escolha **Delete**).

O mesmo fluxo pelo terminal (**View > Terminal**):

```bash
git checkout main
git pull
git checkout -b feat/nome-da-tarefa
git add .
git commit -m "feat: descrição do que fiz"
git push -u origin feat/nome-da-tarefa
```

---

## 1.5 Nome das branches

Uso sempre um prefixo que diz o tipo do trabalho:

- `feat/` para funcionalidade nova, por exemplo `feat/dashboard-estoque`
- `fix/` para correção de erro, por exemplo `fix/login-cookie`
- `refactor/` para reorganizar sem mudar o que o sistema faz
- `docs/` para documentação
- `test/` para testes

---

## 1.6 Mensagens de commit

O formato é `tipo: descrição curta`. Os tipos que a gente usa:

- `feat:` funcionalidade nova
- `fix:` correção de bug
- `refactor:` mudança de estrutura
- `docs:` documentação
- `test:` testes
- `style:` só formatação
- `chore:` manutenção (configurações, dependências)

Exemplos:

```text
feat: adiciona endpoint de produtos
fix: corrige validação de voucher vencido
refactor: move código-fonte para a pasta src
docs: atualiza guia de Git
```

Dicas:

- Prefira commits pequenos, um por mudança. Fica bem mais fácil de revisar e de desfazer.
- Mantenha a primeira linha curta, por volta de 70 caracteres.
- No Visual Studio, o commit pega só o que está em **Changes** e **Staged Changes**. Confira se não tem arquivo de `bin/` ou `obj/` aparecendo ali.

---

## 1.7 Tags e Releases

A tag serve pra marcar um ponto importante do projeto, como o fim de uma etapa de entrega. Eu uso o formato `vMAJOR.MINOR`, por exemplo `v0.1-estrutura-base` ou `v1.0-etapa3`.

Pelo Visual Studio:

1. Garanta que está na `main`, já com **Pull** feito.
2. Abra a janela **Git Repository** (`Ctrl+0, Ctrl+R`).
3. Na lista de commits, clique com o botão direito no último commit e escolha **New Tag**.
4. Digite o nome da tag e uma mensagem, e confirme.

Pelo terminal, que é o jeito mais garantido para enviar a tag pro GitHub:

```bash
git checkout main
git pull
git tag -a v0.1-estrutura-base -m "Estrutura base do projeto"
git push origin v0.1-estrutura-base
```

Outros comandos úteis:

```bash
git tag                          # lista as tags
git show v0.1-estrutura-base     # mostra os detalhes de uma tag
```

Criou uma tag errada? Dá pra apagar local e remotamente:

```bash
git tag -d v0.1-estrutura-base
git push origin --delete v0.1-estrutura-base
```

Para transformar a tag em uma Release no GitHub: **Releases**, depois **Draft a new release**, escolha a tag, escreva um resumo e clique em **Publish release**.

---

## 1.8 Quando a main andou e minha branch ficou pra trás

Acontece bastante. Para trazer as novidades da main para a sua branch:

1. Na janela **Git Repository**, clique com o botão direito na `main` e escolha **Pull**.
2. Clique com o botão direito na sua branch e escolha **Checkout**.
3. Clique com o botão direito na `main` de novo e escolha **Merge 'main' into 'sua-branch'**.

Se der conflito, o Visual Studio mostra os arquivos em **Git Changes** com a indicação de conflito. Clique no arquivo e depois em **Merge Editor**. Ali você escolhe, trecho por trecho:

- **Take Current**, mantém o que é seu
- **Take Incoming**, mantém o que veio da main
- marcar as duas caixas, junta os dois

Depois de resolver todos, clique em **Accept Merge** em cada arquivo e faça o commit.

Pelo terminal:

```bash
git checkout main
git pull
git checkout feat/nome-da-tarefa
git merge main
```

---

## 1.9 Se eu errei, como desfazer

Descartar as alterações de um arquivo (**cuidado, não tem volta**): na janela Git Changes, clique com o botão direito no arquivo e escolha **Undo Changes**. Pelo terminal:

```bash
git restore caminho/do/arquivo
```

Tirar um arquivo do commit sem perder o que foi alterado (**Unstage**, ou):

```bash
git restore --staged caminho/do/arquivo
```

Desfazer o último commit, mantendo as alterações nos arquivos:

```bash
git reset --soft HEAD~1
```

Desfazer um commit que já foi enviado (cria um commit novo que reverte o anterior). Na janela Git Repository, clique direito no commit e escolha **Revert**, ou:

```bash
git revert <hash-do-commit>
```

Guardar o trabalho pra trocar de branch sem commitar: na janela Git Changes, abra o menu **...** e escolha **Stash All**. Para recuperar, use **Apply** ou **Pop** na seção de stashes. Pelo terminal:

```bash
git stash
git stash pop
```

---

## 1.10 Live Share

Serve pra programar junto, com cada um no seu computador. Se a extensão não estiver instalada, procure por **Live Share** em **Extensions > Manage Extensions**.

- Entre com a conta do GitHub ou da Microsoft.
- Link no grupo do WhatsApp.
- Quem vai entrar abre o link que recebeu ou usa **File > Join Collaboration Session** (o nome do menu pode variar conforme a versão).

Um combinado importante: os arquivos ficam no computador de quem hospeda, então **só o anfitrião faz o commit** do que foi feito na sessão.

---

## 1.11 Rodando o projeto

Back-end e front-end (o front fica em `wwwroot/front/` e é servido pelo próprio projeto web):

1. No **Solution Explorer**, clique com o botão direito em `PagueZero.Web` e escolha **Set as Startup Project**.
2. Pressione `F5` para **depurar a aplicação**: o Visual Studio compila, inicia o projeto com o depurador ligado e já abre o navegador na página. Com o depurador você pode parar o código em um *breakpoint* (clique na margem esquerda da linha) e acompanhar o que acontece. Se não precisar disso, `Ctrl+F5` roda **sem** depuração.
3. O navegador abre sozinho no endereço local do projeto.

Testes:

- Abra o **Test Explorer** em **Test > Test Explorer** (`Ctrl+E, T`) e clique em **Run All Tests**.

Pelo terminal:

```bash
cd src/PagueZero.Web
dotnet restore
dotnet run
dotnet test
```

---

## 1.12 Atalhos que ajudam

- `Ctrl+Q` busca qualquer comando ou configuração do Visual Studio
- `Ctrl+0, Ctrl+G` abre a janela Git Changes
- `Ctrl+0, Ctrl+R` abre a janela Git Repository
- `Ctrl+Alt+L` abre o Solution Explorer
- `Ctrl+Shift+F` busca em todos os arquivos
- `Ctrl+,` busca arquivo, tipo ou método pelo nome
- `Ctrl+K, Ctrl+D` formata o documento
- `Ctrl+Shift+B` compila a solução
- `F5` depura a aplicação (compila, inicia com o depurador e abre no navegador) e `Ctrl+F5` roda sem depuração
- `` Ctrl+` `` abre o terminal integrado

---

## 1.13 Combinados da equipe

- Nada de `push` direto na `main`.
- Sempre fazer **Pull** antes de começar a trabalhar.
- Nunca subir senha, chave de API ou *connection string* real. Use o `appsettings.Development.json`, que fica fora do Git.
- Nunca usar `git push --force` em branch compartilhada.
- Todo PR precisa ser revisado por pelo menos um colega antes do merge.
- Na dúvida sobre um comando que apaga coisas (`reset --hard`, `clean -fd`, `push --force`), pergunte ao grupo antes de rodar.

[⬆ Voltar ao sumário](#sumário)

---

# Parte 2: Guia rápido de Git, Tags e Releases

Feito para quem está começando. Leia uma vez, guarde os comandos e consulte quando precisar.

## A ideia em 30 segundos

- Existe **um único código**, na pasta `src\PagueZero.Web`. Não há mais pasta por pessoa.
- A branch **`main`** é a versão boa, a que funciona. **Ninguém mexe direto nela.**
- Cada tarefa é feita numa **branch** sua. Quando termina, você abre um **Pull Request** (PR) e outra pessoa confere antes de juntar na `main`.
- Quando a `main` está funcionando bem, marcamos aquele momento com uma **tag** e uma **Release**. É o nosso backup: dá para baixar o ZIP daquele ponto a qualquer hora.

## Palavras que vão aparecer

| Palavra | O que é |
|---|---|
| Commit | Um "salvamento" do trabalho, com uma mensagem. |
| Branch | Uma linha de trabalho separada. Mexer nela não estraga a `main`. |
| Pull Request (PR) | Um pedido para juntar a sua branch na `main`. |
| Merge | Juntar uma branch na `main`. |
| Tag | Uma etiqueta com nome (ex.: `v0.1-estrutura`) colada num ponto do histórico. |
| Release | Uma página no GitHub ligada a uma tag, com botão de baixar o ZIP. |

## 2.1 Começar a trabalhar (todo dia)

Abra o terminal do Visual Studio (**Exibir > Terminal**) na pasta do projeto e rode:

```powershell
git checkout main
git pull
git checkout -b feature/seunome-tarefa
```

Exemplos de nome: `feature/emily-produtos`, `feature/kaique-vouchers`. Use **letras minúsculas, sem espaço e sem acento**.

Só crie a branch uma vez por tarefa. No dia seguinte, continue nela com `git checkout feature/seunome-tarefa`.

## 2.2 Salvar o que você fez

```powershell
git add -A
git commit -m "Descreve o que voce fez, em uma frase"
git push -u origin feature/seunome-tarefa
```

Commite com frequência (várias vezes por dia). Commits pequenos são fáceis de desfazer.

## 2.3 Juntar na main (Pull Request)

1. Abra o repositório no site do GitHub. Vai aparecer um aviso amarelo com o botão **Compare & pull request**. Clique nele.
2. Escreva uma frase dizendo o que mudou e clique em **Create pull request**.
3. Peça para **outra pessoa** do grupo abrir o PR (aba *Files changed*), dar uma olhada e aprovar.
4. Clique em **Merge pull request** e depois em **Confirm merge**.

Antes de pedir a revisão, rode o projeto (`dotnet run --project src\PagueZero.Web`) e confira se abre em `http://localhost:5000`. **Não junte código que não compila.**

## 2.4 Criar uma Tag e uma Release (o backup)

**Quando criar:** sempre que a `main` estiver funcionando e for um marco bom. Por exemplo: estrutura pronta, API de produtos funcionando, dashboard integrado, versão da entrega.

**Como nomear:** `v0.1-descricao-curta`, sempre subindo o número. Exemplos: `v0.1-estrutura-base`, `v0.2-api-produtos`, `v1.0-entrega-etapa3`.

### Jeito mais fácil: pelo site do GitHub

1. No repositório, clique em **Releases** (coluna da direita) e depois em **Create a new release**.
2. Em **Choose a tag**, digite o nome novo (ex.: `v0.2-api-produtos`) e clique em **Create new tag on publish**. Confira se o alvo (*Target*) é a **main**.
3. Em **Release title**, repita o nome. Clique em **Generate release notes** para preencher a descrição sozinho.
4. Clique em **Publish release**.

Pronto. A página da Release já tem o **Source code (zip)** para baixar. Esse ZIP é o backup.

### Jeito pelo terminal (opcional)

Com a `main` atualizada:

```powershell
git checkout main
git pull
git tag -a v0.2-api-produtos -m "API de produtos funcionando"
git push origin v0.2-api-produtos
```

Depois, no site, em **Releases > Draft a new release**, escolha essa tag existente e publique.

## 2.5 Quebrou alguma coisa. E agora?

**Não entre em pânico e não apague nada.** Escolha o caso:

**A) O erro veio de um Pull Request que acabou de ser juntado.**
No GitHub, abra esse PR (aba *Pull requests > Closed*) e clique em **Revert** no fim da página. O GitHub cria um novo PR que desfaz tudo. Clique em **Merge**. Acabou.

**B) Não sei o que quebrou e preciso voltar ao que funcionava.**
Vá em **Releases**, baixe o ZIP da última versão boa e compare com o que está na `main`, ou peça ajuda a quem entende mais do grupo. O ZIP sempre está lá, intacto.

**C) Estou na minha branch e fiz besteira no código ainda não commitado.**
Se quiser jogar fora tudo que mudou desde o último commit (**cuidado: não tem volta**):

```powershell
git restore .
```

## 2.6 Live Share

Quem hospeda compartilha o projeto, e os outros editam os **mesmos arquivos**. Combinem antes em qual branch vão trabalhar: quem hospeda precisa estar nela (`git branch --show-current` mostra qual). Commits e push saem do computador de quem hospeda, então combinem quem faz o commit.

## 2.7 Regras de ouro

1. Nunca trabalhe direto na `main`.
2. Sempre `git pull` na `main` antes de criar uma branch nova.
3. Um Pull Request por tarefa, pequeno e com nome claro.
4. Outra pessoa confere antes do merge.
5. Marcou uma versão boa? Crie a tag e a Release.
6. Não guarde senhas nem arquivos `.db` no código. O `.gitignore` já ignora `bin`, `obj` e `*.db`.
7. Dúvida antes de um comando que apaga ou sobrescreve? Pergunte no grupo antes.

## 2.8 Só para quem é dono do repositório: proteger a main (recomendado)

No GitHub: **Settings > Branches > Add branch ruleset** (ou *Branch protection rule*) para `main`, marcando **Require a pull request before merging** e **Require approvals = 1**. Assim ninguém consegue enviar direto para a `main`. Em repositório privado, essa opção pode depender do plano da conta.

[⬆ Voltar ao sumário](#sumário)

---

# Parte 3: Guia de ícones

Esta parte explica **onde ficam os ícones do projeto**, **como estão organizados** e **como usá-los** nas telas. Foi escrita para quem está começando: siga a ordem e você não vai se perder.

## 3.1 Onde os ícones ficam no projeto

Todos os ícones estão dentro da pasta `wwwroot`, que é a pasta pública do site (tudo que o navegador precisa enxergar fica ali).

```
VisualStudio/
└── src/
    └── PagueZero/
        └── wwwroot/
            ├── css/
            ├── js/
            └── img/
                ├── logo-pague-zero-animado.svg
                └── ico/
                    ├── icones-animados/
                    │   ├── icones-abas/
                    │   ├── icones-dashboard/
                    │   └── icones-diversos/
                    └── icones-estaticos/
                        ├── icones-abas/
                        ├── icones-dashboard/
                        └── icones-diversos/
```

**Caminho completo no computador:**
`src/PagueZero/wwwroot/img/ico/`

> 💡 **Por que `wwwroot`?** O site só consegue mostrar arquivos que estão dentro dessa pasta. Um ícone colocado em qualquer outro lugar do projeto dará erro 404 (imagem quebrada).

---

## 3.2 Lógica das pastas

São **37 ícones**, e cada um existe em **duas versões**:

| Versão | Pasta | O que é |
|---|---|---|
| Animada | `icones-animados` | O ícone se mexe sozinho, em loop. A animação está gravada dentro do `.svg`. |
| Estática | `icones-estaticos` | O mesmo desenho, parado. |

Dentro de cada versão, os ícones são separados por **onde são usados** no app:

| Pasta | Para que serve | Qtd. |
|---|---|---|
| `icones-dashboard` | Ícones do menu e das telas do painel (Dashboard) | 7 |
| `icones-abas` | Ícones das abas e de elementos gerais da interface | 9 |
| `icones-diversos` | Ícones das categorias de serviços e informações (Saúde, Obras, Educação…) | 21 |

Além deles, existe o `logo-pague-zero-animado.svg`, que fica solto na raiz da pasta `img`.

### Regra dos nomes

- Cada arquivo tem **só o nome do ícone**, sem prefixo (`saude.svg`, e não `pasta-saude.svg`).
- O nome é o **mesmo** nas duas versões: `icones-animados/icones-abas/notas.svg` e `icones-estaticos/icones-abas/notas.svg`.
- Tudo em **minúsculas**, sem acento, sem espaços, com **hífen** entre palavras (`meus-anuncios.svg`). As pastas seguem a mesma regra.

---

## 3.3 Como usar um ícone (passo a passo)

### Passo 1 – Descubra o caminho

O caminho sempre segue este padrão:

```
~/img/ico/{icones-animados ou icones-estaticos}/{pasta}/{nome-do-icone}.svg
```

### Passo 2 – Use a tag `<img>` num arquivo `.cshtml`

```html
<img src="~/img/ico/icones-animados/icones-diversos/saude.svg" alt="Saúde" style="width:48px; height:48px;">
```

Para o mesmo ícone parado, troque só `icones-animados` por `icones-estaticos`.

### Passo 3 – Rode o projeto

Aperte **F5** no Visual Studio. Ele inicia a aplicação **com o depurador** e abre o navegador sozinho na página do projeto.

Se o navegador mostrar um ícone antigo ou nada, volte para a aba do navegador e aperte **Ctrl + F5**. Atenção: esse atalho tem dois sentidos. Dentro do **Visual Studio**, `Ctrl+F5` roda sem depuração. Dentro do **navegador**, `Ctrl+F5` recarrega a página ignorando o cache, que é o que resolve ícone antigo.

### Exemplo dentro de um menu

```html
<a asp-controller="Dashboard" asp-action="Ajustes">
    <img src="~/img/ico/icones-animados/icones-dashboard/ajustes.svg" alt="Ajustes" style="width:24px; height:24px;">
    Ajustes
</a>
```

### Regras importantes

1. **Use sempre `<img>`.** A animação só funciona quando o SVG é carregado como imagem. Não use `<object>` nem `background-image` esperando o mesmo efeito.
2. **O `~/` só funciona em arquivos `.cshtml`.** Em arquivos `.css` ou `.js`, use `/img/...` no lugar (por exemplo, `/img/ico/icones-animados/icones-diversos/saude.svg`).
3. **Sempre preencha o `alt`.** Ele descreve o ícone para leitores de tela e aparece se a imagem falhar. Se o texto ao lado já diz o que é (como "Ajustes"), pode deixar `alt=""`.
4. **Os tamanhos são livres.** Sugestão: `24px` para menus e abas, `48px` para categorias. Como é SVG, não perde qualidade ao ampliar.
5. **O ícone aparece onde a tag for colocada.** Não existe um "ativar global": em cada lugar do app, troque o ícone antigo pela tag `<img>`.
6. **O ícone animado se mexe o tempo todo.** Para animar só quando o item for clicado, siga a seção 3.5.

---

## 3.4 Lista completa de ícones

O caminho de cada ícone animado está na tabela. Para o estático, troque `icones-animados` por `icones-estaticos`.

### icones-dashboard (7)

| Arquivo | Descrição | Caminho (animado) |
|---|---|---|
| `ajustes.svg` | Engrenagem girando | `~/img/ico/icones-animados/icones-dashboard/ajustes.svg` |
| `cadastro.svg` | Cadastro | `~/img/ico/icones-animados/icones-dashboard/cadastro.svg` |
| `doacao.svg` | Doação | `~/img/ico/icones-animados/icones-dashboard/doacao.svg` |
| `insights.svg` | Insights | `~/img/ico/icones-animados/icones-dashboard/insights.svg` |
| `meus-anuncios.svg` | Toldo e porta | `~/img/ico/icones-animados/icones-dashboard/meus-anuncios.svg` |
| `novo-cadastro.svg` | Novo cadastro | `~/img/ico/icones-animados/icones-dashboard/novo-cadastro.svg` |
| `relatorios.svg` | Relatórios | `~/img/ico/icones-animados/icones-dashboard/relatorios.svg` |

### icones-abas (9)

| Arquivo | Descrição | Caminho (animado) |
|---|---|---|
| `filtros.svg` | Bolinhas deslizando | `~/img/ico/icones-animados/icones-abas/filtros.svg` |
| `loja-produtos.svg` | Loja e produtos | `~/img/ico/icones-animados/icones-abas/loja-produtos.svg` |
| `notas.svg` | Caneta escrevendo | `~/img/ico/icones-animados/icones-abas/notas.svg` |
| `olho.svg` | Olho piscando (Home do Dashboard) | `~/img/ico/icones-animados/icones-abas/olho.svg` |
| `ouvidoria.svg` | Ouvidoria | `~/img/ico/icones-animados/icones-abas/ouvidoria.svg` |
| `pasta.svg` | Pasta padrão, com folha subindo | `~/img/ico/icones-animados/icones-abas/pasta.svg` |
| `seguranca.svg` | Segurança | `~/img/ico/icones-animados/icones-abas/seguranca.svg` |
| `tendencia-alta.svg` | Seta de tendência para cima | `~/img/ico/icones-animados/icones-abas/tendencia-alta.svg` |
| `tendencia-baixa.svg` | Seta de tendência para baixo | `~/img/ico/icones-animados/icones-abas/tendencia-baixa.svg` |

### icones-diversos (21)

| Arquivo | Descrição | Caminho (animado) |
|---|---|---|
| `agenda-eventos.svg` | Agenda e eventos | `~/img/ico/icones-animados/icones-diversos/agenda-eventos.svg` |
| `agricultura.svg` | Agricultura | `~/img/ico/icones-animados/icones-diversos/agricultura.svg` |
| `agua-saneamento.svg` | Água e saneamento | `~/img/ico/icones-animados/icones-diversos/agua-saneamento.svg` |
| `animais.svg` | Patinhas | `~/img/ico/icones-animados/icones-diversos/animais.svg` |
| `assistencia-social.svg` | Assistência social | `~/img/ico/icones-animados/icones-diversos/assistencia-social.svg` |
| `cultura.svg` | Cultura | `~/img/ico/icones-animados/icones-diversos/cultura.svg` |
| `editais.svg` | Editais | `~/img/ico/icones-animados/icones-diversos/editais.svg` |
| `educacao.svg` | Educação | `~/img/ico/icones-animados/icones-diversos/educacao.svg` |
| `empregos.svg` | Empregos | `~/img/ico/icones-animados/icones-diversos/empregos.svg` |
| `energia-iluminacao.svg` | Energia e iluminação | `~/img/ico/icones-animados/icones-diversos/energia-iluminacao.svg` |
| `esporte.svg` | Esporte | `~/img/ico/icones-animados/icones-diversos/esporte.svg` |
| `financas-tributos.svg` | Finanças e tributos | `~/img/ico/icones-animados/icones-diversos/financas-tributos.svg` |
| `licitacoes.svg` | Licitações | `~/img/ico/icones-animados/icones-diversos/licitacoes.svg` |
| `meio-ambiente.svg` | Meio ambiente | `~/img/ico/icones-animados/icones-diversos/meio-ambiente.svg` |
| `noticias-documentos.svg` | Notícias e documentos | `~/img/ico/icones-animados/icones-diversos/noticias-documentos.svg` |
| `obras.svg` | Obras | `~/img/ico/icones-animados/icones-diversos/obras.svg` |
| `saude.svg` | Coração pulsando | `~/img/ico/icones-animados/icones-diversos/saude.svg` |
| `shows-festivais.svg` | Shows e festivais | `~/img/ico/icones-animados/icones-diversos/shows-festivais.svg` |
| `transparencia.svg` | Transparência | `~/img/ico/icones-animados/icones-diversos/transparencia.svg` |
| `transporte.svg` | Transporte | `~/img/ico/icones-animados/icones-diversos/transporte.svg` |
| `turismo-locais.svg` | Turismo e locais | `~/img/ico/icones-animados/icones-diversos/turismo-locais.svg` |

### Logo

| Arquivo | Caminho |
|---|---|
| `logo-pague-zero-animado.svg` | `~/img/logo-pague-zero-animado.svg` |

```html
<img src="~/img/logo-pague-zero-animado.svg" alt="Pague Zero" style="height:48px;">
```

---

## 3.5 Ícone que só anima quando o item é clicado

Por padrão, o ícone animado se mexe sem parar. Para ele **ficar parado e só animar quando o item está ativo** (aba aberta ou item de menu clicado), usamos as **duas versões juntas**.

### A ideia em 3 linhas

```
Dois <img> empilhados:  [parado]  e  [animado]
Item clicado  →  JavaScript põe a classe "ativo"  →  CSS esconde o parado e mostra o animado
Clicou em outro item  →  "ativo" sai  →  volta o parado
```

### Passo 1 – HTML (um bloco por item)

```html
<button class="item-menu ativo" type="button">
    <span class="icone-aba">
        <img class="parado"  src="~/img/ico/icones-estaticos/icones-abas/notas.svg" alt="">
        <img class="animado" src="~/img/ico/icones-animados/icones-abas/notas.svg"  alt="">
    </span>
    Notas
</button>
```

Para cada item, só troque **a pasta** (`icones-abas`, `icones-dashboard` ou `icones-diversos`), **o nome do arquivo** (nas duas linhas) e **o texto**. Marque com `ativo` apenas o item que já começa aberto.

### Passo 2 – CSS (por exemplo em `wwwroot/css/site.css`)

```css
/* caixa do ícone */
.icone-aba {
    position: relative;
    display: inline-block;
    width: 24px;
    height: 24px;
    vertical-align: middle;
}
.icone-aba img {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
}

/* normal: só o parado aparece */
.icone-aba .animado { display: none; }

/* ativo: troca para o animado */
.item-menu.ativo .icone-aba .animado { display: block; }
.item-menu.ativo .icone-aba .parado  { display: none; }
```

### Passo 3 – JavaScript (por exemplo em `wwwroot/js/site.js`)

Troca a classe `ativo` para o item que foi clicado:

```js
document.querySelectorAll('.item-menu').forEach(function (item) {
    item.addEventListener('click', function () {
        document.querySelectorAll('.item-menu.ativo').forEach(function (i) {
            i.classList.remove('ativo');
        });
        item.classList.add('ativo');
    });
});
```

Confira se o `site.js` é carregado na página (normalmente já é, pelo `_Layout.cshtml`).

### Se o seu caso for diferente

| Situação | O que fazer |
|---|---|
| **Abas do Bootstrap** (`data-bs-toggle="tab"`) | Não precisa do JavaScript do Passo 3: o Bootstrap já coloca a classe `active` na aba aberta. No CSS, troque `.item-menu.ativo` por `.nav-link.active`. |
| **Cada item abre uma página diferente** | Não existe clique na mesma página, então o `ativo` precisa vir do servidor. No Razor: `class="item-menu @(acao == "Ajustes" ? "ativo" : "")"`, com `var acao = ViewContext.RouteData.Values["action"]?.ToString();` no topo da view. Aqui também não precisa do Passo 3. |
| **Já existe outra classe para "item selecionado"** | Use o nome dela no CSS no lugar de `.item-menu.ativo`. |

### Como testar

1. Aperte **F5** e abra a tela com o menu.
2. Só o item `ativo` deve estar se mexendo.
3. Clique em outro item: o anterior para e o novo começa a animar.
4. Se nada muda, confira se o CSS e o JS estão carregados e se a classe `ativo` aparece no item (botão direito → **Inspecionar**).

---

## 3.6 Como adicionar um ícone novo

1. Salve o arquivo `.svg` com nome em **minúsculas**, sem acento e sem espaços (ex.: `novo-icone.svg`).
2. Copie-o para a pasta que combina com o uso (`icones-dashboard`, `icones-abas` ou `icones-diversos`), dentro de `icones-animados`. Se tiver uma versão parada, coloque-a em `icones-estaticos`, na mesma pasta e **com o mesmo nome**.
   - Dica: no Visual Studio, clique com o botão direito em `wwwroot` → **Abrir pasta no Gerenciador de Arquivos** → entre em `img` → `ico`.
3. Não precisa "incluir no projeto": tudo dentro de `wwwroot` já conta.
4. Use a tag `<img src="~/img/ico/icones-animados/pasta/novo-icone.svg" alt="...">`.
5. Faça o commit no Git (veja a [Parte 2](#parte-2-guia-rápido-de-git-tags-e-releases)).

---

## 3.7 Problemas comuns

| Problema | Causa provável | Solução |
|---|---|---|
| Ícone quebrado (imagem com X) | Nome da pasta ou do arquivo diferente do real | Confira letra por letra no Explorador de Arquivos |
| Quebrado só depois de publicar o site | Servidor Linux diferencia maiúsculas e minúsculas | Use sempre minúsculas, exatamente como estão as pastas |
| Ícone aparece, mas não anima | Foi usado `<object>`, `<embed>` ou `background-image` | Troque por `<img src="...">` |
| Ícone se mexe o tempo todo | Está usando só a versão animada | Use o esquema da seção 3.5 |
| Nenhum ícone se mexe no esquema do 3.5 | A classe `ativo` não está sendo colocada | Inspecione o item e confira se o JS está carregado |
| Ícone antigo aparece | Cache do navegador | Aperte **Ctrl + F5** |
| Não funciona em `.css` ou `.js` | O `~/` só existe no Razor | Use `/img/ico/...` |
| Dois arquivos parecidos (`saude.svg` e `saude - Copia.svg`) | Arquivo colado duas vezes | Apague os `- Copia.svg` |

---

## 3.8 Resumo rápido

- 📁 Local: `src/PagueZero/wwwroot/img/ico/`
- 🎞️ Duas versões: `icones-animados` (se mexe) e `icones-estaticos` (parado), com os mesmos nomes
- 🗂️ 3 pastas em cada: dashboard (7), abas (9), diversos (21), mais o logo
- 🏷️ Padrão: `~/img/ico/icones-animados/pasta/nome.svg`
- 🖼️ Use sempre `<img>` para a animação funcionar
- 👆 Só animar ao clicar: dois `<img>` empilhados + classe `ativo` (seção 3.5)
- 🔁 Testou e não mudou? **Ctrl + F5**

[⬆ Voltar ao sumário](#sumário)
