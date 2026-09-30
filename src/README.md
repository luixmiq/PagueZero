# Guia da equipe Pague Zero

> **Observação:** Por Gustavo, se algum menu estiver com outro nome no seu computador ou der erro, avisem no grupo que eu ajusto o texto.

Aqui está o básico que a gente precisa pra trabalhar no repositório usando o **Visual Studio** sem pisar no trabalho um do outro. Não precisa decorar nada, é só seguir na ordem quando estiver em dúvida.

Obs.: os nomes dos menus abaixo estão em inglês. Se o seu Visual Studio estiver em português, os nomes são equivalentes (Git, Exibir, Ferramentas etc.).

---

## 1. Antes de começar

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

## 2. Baixando o projeto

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

## 3. As janelas do Git no Visual Studio

Tem duas janelas que eu uso o tempo todo:

- **Git Changes** (`Ctrl+0, Ctrl+G`): mostra o que mudou, deixa escrever a mensagem e fazer commit, push e pull.
- **Git Repository** (`Ctrl+0, Ctrl+R`): mostra o histórico de commits, as branches e as tags.

Se alguma janela sumir, é só reabrir em **View > Git Changes** ou **View > Git Repository**.

O nome da branch atual fica na barra de baixo, no canto inferior direito. Clicar nele abre o menu de branches.

---

## 4. Como trabalhar no dia a dia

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

## 5. Nome das branches

Uso sempre um prefixo que diz o tipo do trabalho:

- `feat/` para funcionalidade nova, por exemplo `feat/dashboard-estoque`
- `fix/` para correção de erro, por exemplo `fix/login-cookie`
- `refactor/` para reorganizar sem mudar o que o sistema faz
- `docs/` para documentação
- `test/` para testes

---

## 6. Mensagens de commit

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

## 7. Tags e Releases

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

## 8. Quando a main andou e minha branch ficou pra trás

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

## 9. Se eu errei, como desfazer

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

## 10. Live Share

Serve pra programar junto, com cada um no seu computador. Se a extensão não estiver instalada, procure por **Live Share** em **Extensions > Manage Extensions**.

- Entre com a conta do GitHub ou da Microsoft.
- Quem vai hospedar clica em **Share** no canto superior direito e manda o link pra quem vai entrar.
- Quem vai entrar abre o link que recebeu ou usa **File > Join Collaboration Session** (o nome do menu pode variar conforme a versão).

Um combinado importante: os arquivos ficam no computador de quem hospeda, então **só o anfitrião faz o commit** do que foi feito na sessão. Combinem antes quem vai ser para não duplicar trabalho.

---

## 11. Rodando o projeto

Back-end e front-end (o front fica em `wwwroot/front/` e é servido pelo próprio projeto web):

1. No **Solution Explorer**, clique com o botão direito em `PagueZero.Web` e escolha **Set as Startup Project**.
2. Pressione `F5` para rodar com debug, ou `Ctrl+F5` para rodar sem debug.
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

## 12. Atalhos que ajudam

- `Ctrl+Q` busca qualquer comando ou configuração do Visual Studio
- `Ctrl+0, Ctrl+G` abre a janela Git Changes
- `Ctrl+0, Ctrl+R` abre a janela Git Repository
- `Ctrl+Alt+L` abre o Solution Explorer
- `Ctrl+Shift+F` busca em todos os arquivos
- `Ctrl+,` busca arquivo, tipo ou método pelo nome
- `Ctrl+K, Ctrl+D` formata o documento
- `Ctrl+Shift+B` compila a solução
- `F5` roda com debug e `Ctrl+F5` roda sem debug
- `` Ctrl+` `` abre o terminal integrado

---

## 13. Combinados da equipe

- Nada de `push` direto na `main`.
- Sempre fazer **Pull** antes de começar a trabalhar.
- Nunca subir senha, chave de API ou *connection string* real. Use o `appsettings.Development.json`, que fica fora do Git.
- Nunca usar `git push --force` em branch compartilhada.
- Todo PR precisa ser revisado por pelo menos um colega antes do merge.
- Na dúvida sobre um comando que apaga coisas (`reset --hard`, `clean -fd`, `push --force`), pergunte ao grupo antes de rodar.
