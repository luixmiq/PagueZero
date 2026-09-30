# Guia rápido do grupo: Git, Tags e Releases (Pague Zero)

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

## 1. Começar a trabalhar (todo dia)

Abra o terminal do Visual Studio (**Exibir > Terminal**) na pasta do projeto e rode:

```powershell
git checkout main
git pull
git checkout -b feature/seunome-tarefa
```

Exemplos de nome: `feature/emily-produtos`, `feature/kaique-vouchers`. Use **letras minúsculas, sem espaço e sem acento**.

Só crie a branch uma vez por tarefa. No dia seguinte, continue nela com `git checkout feature/seunome-tarefa`.

## 2. Salvar o que você fez

```powershell
git add -A
git commit -m "Descreve o que voce fez, em uma frase"
git push -u origin feature/seunome-tarefa
```

Commite com frequência (várias vezes por dia). Commits pequenos são fáceis de desfazer.

## 3. Juntar na main (Pull Request)

1. Abra o repositório no site do GitHub. Vai aparecer um aviso amarelo com o botão **Compare & pull request**. Clique nele.
2. Escreva uma frase dizendo o que mudou e clique em **Create pull request**.
3. Peça para **outra pessoa** do grupo abrir o PR (aba *Files changed*), dar uma olhada e aprovar.
4. Clique em **Merge pull request** e depois em **Confirm merge**.

Antes de pedir a revisão, rode o projeto (`dotnet run --project src\PagueZero.Web`) e confira se abre em `http://localhost:5000`. **Não junte código que não compila.**

## 4. Criar uma Tag e uma Release (o backup)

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

## 5. Quebrou alguma coisa. E agora?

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

## 6. Live Share

Quem hospeda compartilha o projeto, e os outros editam os **mesmos arquivos**. Combinem antes em qual branch vão trabalhar: quem hospeda precisa estar nela (`git branch --show-current` mostra qual). Commits e push saem do computador de quem hospeda, então combinem quem faz o commit.

## 7. Regras de ouro

1. Nunca trabalhe direto na `main`.
2. Sempre `git pull` na `main` antes de criar uma branch nova.
3. Um Pull Request por tarefa, pequeno e com nome claro.
4. Outra pessoa confere antes do merge.
5. Marcou uma versão boa? Crie a tag e a Release.
6. Não guarde senhas nem arquivos `.db` no código. O `.gitignore` já ignora `bin`, `obj` e `*.db`.
7. Dúvida antes de um comando que apaga ou sobrescreve? Pergunte no grupo antes.

## Só para quem é dono do repositório: proteger a main (recomendado)

No GitHub: **Settings > Branches > Add branch ruleset** (ou *Branch protection rule*) para `main`, marcando **Require a pull request before merging** e **Require approvals = 1**. Assim ninguém consegue enviar direto para a `main`. Em repositório privado, essa opção pode depender do plano da conta.
