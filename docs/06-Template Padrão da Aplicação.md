

<p align="center">
  <img src="img/logo-animado.gif" alt="Ícone animado do Pague Zero: setas de ciclo, sacola, cápsula e cifrão" width="200" />
</p>

# Template Padrão da Aplicação

Este documento define a **identidade visual e o layout padrão do Pague Zero**: o que cada cor significa, por que foi escolhida, como as cores se relacionam entre si, como elas se comportam nos modos claro e escuro, qual é a tipografia, o espaçamento e como cada componente é construído. Todas as páginas da aplicação (incluindo o Dashboard do estabelecimento) seguem estas regras.

## Sumário

1. [Identidade da marca](#1-identidade-da-marca)
2. [Paleta de cores](#2-paleta-de-cores)
3. [Modo claro e modo escuro](#3-modo-claro-e-modo-escuro)
4. [Cor personalizável do estabelecimento (Dashboard)](#4-cor-personalizável-do-estabelecimento-dashboard)
5. [Psicologia das cores: o que cada cor faz o usuário sentir](#5-psicologia-das-cores-o-que-cada-cor-faz-o-usuário-sentir)
6. [Teoria das cores aplicada: como as cores se relacionam](#6-teoria-das-cores-aplicada-como-as-cores-se-relacionam)
7. [Proporção de uso das cores](#7-proporção-de-uso-das-cores)
8. [Acessibilidade e contraste](#8-acessibilidade-e-contraste)
9. [Tipografia](#9-tipografia)
10. [Espaçamento, raios, sombras e vidro](#10-espaçamento-raios-sombras-e-vidro)
11. [Layout e responsividade](#11-layout-e-responsividade)
12. [Componentes](#12-componentes)
13. [Telas (protótipos de alta fidelidade)](#13-telas-protótipos-de-alta-fidelidade)
14. [Tokens CSS para implementação](#14-tokens-css-para-implementação)
15. [Referências e links úteis](docs/img/13-Referências.md#13-pmv-ads-2026-2-e2-proj-int-t1-pagzero)

---

## 1. Identidade da marca

### 1.1 Conceito

O **Pague Zero** é uma plataforma solidária de redistribuição: supermercados e drogarias disponibilizam produtos próximos do vencimento, e pessoas em situação de vulnerabilidade e entidades parceiras (ONGs) reservam e retiram esses itens, sem custo e sem opção de compra. O foco é **reduzir o desperdício**; a assistência social é a consequência direta.

O nome resume a ideia: o produto que perderia o valor comercial chega a quem precisa por **preço zero**. A identidade visual precisa traduzir quatro ideias ao mesmo tempo:

| Pilar | O que significa no produto | Como o visual responde |
| --- | --- | --- |
| **Confiança** | Alimentos e medicamentos exigem segurança, rastreabilidade e validade correta. | Verde profundo como cor de marca, voucher azul como "comprovante", muito espaço em branco e leitura clara. |
| **Acolhimento e dignidade** | Parte do público está em situação de necessidade e não pode sentir que está usando algo "burocrático" ou "de caridade fria". | Cantos arredondados, vidro translúcido leve, tom amigável e nenhuma cor agressiva fora dos alertas. |
| **Tempo** | A validade é o coração do sistema: quanto mais perto de vencer, mais urgente. | Escala quente (amarelo, laranja, vermelho) reservada só para o prazo. |
| **Simplicidade** | O usuário precisa reservar e retirar com poucos toques, muitas vezes no celular. | Poucas cores por tela, um botão principal por contexto e componentes iguais em todas as páginas. |

### 1.2 Logo e ícone

O ícone do Pague Zero é **animado**: duas setas formam um ciclo (a redistribuição), que se transforma em uma **sacola** (Mercado), depois em uma **cápsula** (Drogaria) e volta às setas, enquanto o **cifrão** gira e some e reaparece (o valor que é zerado). O ciclo completo dura 8 segundos.

<p align="center">
  <img src="img/logo-animado.gif" alt="Ícone animado do Pague Zero" width="220" />
</p>

O nome da marca aparece ao lado do ícone em **Verde Pague Zero** (`#14653F`), com a fonte da aplicação em peso 800. Esse é o verde oficial da interface.

| Elemento | Cor | Observação |
| --- | --- | --- |
| Texto "Pague Zero" ao lado do ícone | ![#14653F](https://img.shields.io/badge/%2314653F-14653F?style=flat-square) `#14653F` | **Verde oficial da interface** (cor primária). |
| Círculo do ícone estático (cabeçalho) | ![#1B8A5A](https://img.shields.io/badge/%231B8A5A-1B8A5A?style=flat-square) `#1B8A5A` | Cor do **logo**. Faz parte do símbolo e não muda. |
| Círculo do ícone animado (login/cadastro) | ![#10B981](https://img.shields.io/badge/%2310B981-10B981?style=flat-square) `#10B981` | Cor do **logo animado**. Faz parte do símbolo e não muda. |
| Símbolos dentro do ícone | ![#FFFFFF](https://img.shields.io/badge/%23FFFFFF-FFFFFF?style=flat-square) `#FFFFFF` | Setas, sacola, cápsula e cifrão em branco. |

> O verde do ícone é um pouco mais claro e vivo que o verde da interface. Isso é proposital: o ícone é a assinatura da marca e aparece sobre fundos variados, enquanto o verde da interface precisa sustentar texto branco com contraste alto (ver [seção 8](#8-acessibilidade-e-contraste)).

### 1.3 Princípios de uso da cor

1. **Verde é marca e ação.** Cabeçalhos, menu ativo, botões principais e ícones de confirmação.
2. **Cores quentes falam de tempo.** Amarelo, laranja e vermelho aparecem para validade e atenção; fora disso, ficam em silêncio.
3. **Azul é do voucher.** O azul identifica o comprovante de reserva e o histórico, e não é usado para mais nada.
4. **Nunca só cor.** Todo alerta traz também texto e ícone (por exemplo "Vence em 3 dias"), para quem tem daltonismo.
5. **A paleta não muda entre claro e escuro.** Mudam apenas fundo, contêineres, texto e bordas (seção 3).

---

## 2. Paleta de cores

### 2.1 Cor primária e escala de verdes

O verde tem uma **escala de tons**, cada um com função própria. A cor primária é o **Verde Pague Zero**.

```mermaid
%%{init: {'theme':'base','themeVariables': {'fontFamily':'Roboto, Arial, sans-serif','lineColor':'#8B949E','primaryTextColor':'#16181C'}}}%%
flowchart TB
    g9["<b>Verde 900</b><br/>#0E4A32<br/>hover"]
    g7["<b>Verde Pague Zero</b><br/>#14653F<br/>COR PRIMÁRIA"]
    g6["<b>Verde do logo</b><br/>#1B8A5A<br/>ícone"]
    gv["<b>Verde vivo</b><br/>#22C55E<br/>sucesso"]
    g4["<b>Verde 400</b><br/>#4CB784<br/>texto no escuro"]
    g1["<b>Verde 100</b><br/>#E4F5EC<br/>fundo suave"]
    g05["<b>Verde 50</b><br/>#F2FAF6<br/>fundo mais suave"]
    g9 ~~~ g4
    g7 ~~~ g1
    g6 ~~~ g05
    style g9 fill:#0E4A32,stroke:#8B949E,stroke-width:1px,color:#FFFFFF
    style g7 fill:#14653F,stroke:#8B949E,stroke-width:1px,color:#FFFFFF
    style g6 fill:#1B8A5A,stroke:#8B949E,stroke-width:1px,color:#FFFFFF
    style gv fill:#22C55E,stroke:#8B949E,stroke-width:1px,color:#16181C
    style g4 fill:#4CB784,stroke:#8B949E,stroke-width:1px,color:#16181C
    style g1 fill:#E4F5EC,stroke:#8B949E,stroke-width:1px,color:#16181C
    style g05 fill:#F2FAF6,stroke:#8B949E,stroke-width:1px,color:#16181C
```

| Token | Cor | Função |
| --- | --- | --- |
| `--pz-green-900` | ![#0E4A32](https://img.shields.io/badge/%230E4A32-0E4A32?style=flat-square) `#0E4A32` | Estado de hover e pressionado do botão primário; títulos de destaque sobre fundos claros. |
| **`--pz-green-700`** | ![#14653F](https://img.shields.io/badge/%2314653F-14653F?style=flat-square) `#14653F` | **Cor primária.** Marca, cabeçalho, botão primário, filtro ativo, ícones ativos. |
| `--pz-green-600` | ![#1B8A5A](https://img.shields.io/badge/%231B8A5A-1B8A5A?style=flat-square) `#1B8A5A` | Cor do **logo estático**. Também serve de verde de apoio em ilustrações. |
| `--pz-green-vivid` | ![#22C55E](https://img.shields.io/badge/%2322C55E-22C55E?style=flat-square) `#22C55E` | **Sucesso e ação habilitada**: botão "Postar" e "Doar" quando o formulário está válido, confirmações. |
| `--pz-green-400` | ![#4CB784](https://img.shields.io/badge/%234CB784-4CB784?style=flat-square) `#4CB784` | Versão do verde para **texto e ícones sobre fundo escuro** (o primário perde contraste no escuro). |
| `--pz-green-100` | ![#E4F5EC](https://img.shields.io/badge/%23E4F5EC-E4F5EC?style=flat-square) `#E4F5EC` | Fundos suaves de destaque (por exemplo, cabeçalho de relatório). |
| `--pz-green-50` | ![#F2FAF6](https://img.shields.io/badge/%23F2FAF6-F2FAF6?style=flat-square) `#F2FAF6` | Fundo ainda mais suave (linhas de título). |

**Por que verde?** O verde é a cor universal da natureza, da esperança, e do alimento fresco, o que liga a identidade imediatamente ao tema. Remete a **ciclo e renovação** (dar nova utilidade ao que seria descartado), é culturalmente lido como "pode seguir" (semáforo e botões de confirmação) e é uma cor calmante, adequada a um público que pode estar em um momento delicado. A versão profunda (`#14653F`) transmite seriedade e confiança, importantes para quem lida com alimentos e medicamentos.

### 2.2 Cores de categoria

Cada tipo de estabelecimento tem uma cor própria, usada nos botões de filtro e nos selos da categoria. Cada uma tem uma **cor de texto escura** que garante leitura.

```mermaid
%%{init: {'theme':'base','themeVariables': {'fontFamily':'Roboto, Arial, sans-serif','lineColor':'#8B949E','primaryTextColor':'#16181C'}}}%%
flowchart TB
    cm["<b>Mercado</b><br/>#F5B700<br/>categoria e estrela"]
    cmi["<b>Texto Mercado</b><br/>#362700<br/>texto sobre Mercado"]
    cd["<b>Drogaria</b><br/>#FF7A00<br/>categoria"]
    cdi["<b>Texto Drogaria</b><br/>#361C00<br/>texto sobre Drogaria"]
    style cm fill:#F5B700,stroke:#8B949E,stroke-width:1px,color:#16181C
    style cmi fill:#362700,stroke:#8B949E,stroke-width:1px,color:#FFFFFF
    style cd fill:#FF7A00,stroke:#8B949E,stroke-width:1px,color:#16181C
    style cdi fill:#361C00,stroke:#8B949E,stroke-width:1px,color:#FFFFFF
```

| Token | Cor | Uso | Contraste do par |
| --- | --- | --- | --- |
| `--pz-mercado` / `--pz-mercado-ink` | ![#F5B700](https://img.shields.io/badge/%23F5B700-F5B700?style=flat-square) `#F5B700` e ![#362700](https://img.shields.io/badge/%23362700-362700?style=flat-square) `#362700` | Botão e selo **Mercado**; estrelas de avaliação (`--pz-star`). | 8,05:1 |
| `--pz-drogaria` / `--pz-drogaria-ink` | ![#FF7A00](https://img.shields.io/badge/%23FF7A00-FF7A00?style=flat-square) `#FF7A00` e ![#361C00](https://img.shields.io/badge/%23361C00-361C00?style=flat-square) `#361C00` | Botão e selo **Drogaria**. | 6,07:1 |

### 2.3 Escala de validade (as "tarjas")

A tarja de validade aparece sobre cada anúncio e usa a **temperatura da cor** para mostrar a urgência. É a regra mais importante do produto: quanto mais quente a cor, menos tempo resta.

```mermaid
%%{init: {'theme':'base','themeVariables': {'fontFamily':'Roboto, Arial, sans-serif','lineColor':'#8B949E','primaryTextColor':'#16181C'}}}%%
flowchart TB
    t1["<b>Tarja longe</b><br/>#F5B700<br/>mais de 1 mês"]
    t2["<b>Tarja média</b><br/>#FF7A00<br/>de 6 a 30 dias"]
    t3["<b>Tarja perto</b><br/>#E5383B<br/>até 5 dias"]
    style t1 fill:#F5B700,stroke:#8B949E,stroke-width:1px,color:#16181C
    style t2 fill:#FF7A00,stroke:#8B949E,stroke-width:1px,color:#16181C
    style t3 fill:#E5383B,stroke:#8B949E,stroke-width:1px,color:#FFFFFF
```

| Situação | Cor | Token | Mensagem ao usuário |
| --- | --- | --- | --- |
| Vence em **mais de 1 mês** | ![#F5B700](https://img.shields.io/badge/%23F5B700-F5B700?style=flat-square) `#F5B700` | `--pz-tarja-longe` | Há tempo, mas vale ficar de olho. |
| Vence em **6 a 30 dias** | ![#FF7A00](https://img.shields.io/badge/%23FF7A00-FF7A00?style=flat-square) `#FF7A00` | `--pz-tarja-media` | Atenção: vale reservar logo. |
| Vence em **até 5 dias** | ![#E5383B](https://img.shields.io/badge/%23E5383B-E5383B?style=flat-square) `#E5383B` | `--pz-tarja-perto` | Urgente: ação imediata. |

> O verde **não** entra na escala de validade de propósito: ele é a cor da marca e da ação, e usá-lo também como "está tudo bem" faria a interface inteira parecer sempre segura. Aqui, até o prazo mais folgado já pede atenção, porque o produto está perto de vencer.

### 2.4 Voucher (assinatura visual do produto)

O **voucher** é o comprovante da reserva: é o que o beneficiário mostra para retirar o produto e o que o estabelecimento valida sem precisar ver dados pessoais. Por isso ele tem uma cor que **não se confunde com nenhuma outra** da interface.

```mermaid
%%{init: {'theme':'base','themeVariables': {'fontFamily':'Roboto, Arial, sans-serif','lineColor':'#8B949E','primaryTextColor':'#16181C'}}}%%
flowchart TB
    v1["<b>Voucher</b><br/>#2F5DFF<br/>fundo do voucher"]
    v2["<b>Voucher escuro</b><br/>#1E3FB0<br/>histórico ativo"]
    v3["<b>Azul claro</b><br/>#DCE4FF<br/>fundo no histórico"]
    v4["<b>Texto do voucher</b><br/>#FFFFFF<br/>sobre o azul"]
    style v1 fill:#2F5DFF,stroke:#8B949E,stroke-width:1px,color:#FFFFFF
    style v2 fill:#1E3FB0,stroke:#8B949E,stroke-width:1px,color:#FFFFFF
    style v3 fill:#DCE4FF,stroke:#8B949E,stroke-width:1px,color:#16181C
    style v4 fill:#FFFFFF,stroke:#8B949E,stroke-width:1px,color:#16181C
```

| Token | Cor | Uso |
| --- | --- | --- |
| `--pz-voucher-bg` | ![#2F5DFF](https://img.shields.io/badge/%232F5DFF-2F5DFF?style=flat-square) `#2F5DFF` | Fundo do cartão de voucher. |
| `--pz-voucher-bg-dark` / `--pz-blue-700` | ![#1E3FB0](https://img.shields.io/badge/%231E3FB0-1E3FB0?style=flat-square) `#1E3FB0` | Variante escura; filtro "Histórico" ativo. |
| `--pz-blue-100` | ![#DCE4FF](https://img.shields.io/badge/%23DCE4FF-DCE4FF?style=flat-square) `#DCE4FF` | Fundo dos filtros quando o Histórico está ativo. |
| `--pz-voucher-ink` | ![#FFFFFF](https://img.shields.io/badge/%23FFFFFF-FFFFFF?style=flat-square) `#FFFFFF` | Texto e número do voucher. |

### 2.5 Estados e feedback

| Estado | Cor | Aplicação |
| --- | --- | --- |
| **Sucesso / habilitado** | ![#22C55E](https://img.shields.io/badge/%2322C55E-22C55E?style=flat-square) `#22C55E` | Botão "Postar" e "Doar" prontos, confirmações. |
| **Perigo / erro / urgência** | ![#E5383B](https://img.shields.io/badge/%23E5383B-E5383B?style=flat-square) `#E5383B` | Erros de formulário, exclusão, tarja de até 5 dias, selo de notificação não lida. |
| **Aviso** | ![#F5B700](https://img.shields.io/badge/%23F5B700-F5B700?style=flat-square) `#F5B700` | Atenção leve, estrelas, tarja longa. |
| **Informação** | ![#E8E8E8](https://img.shields.io/badge/%23E8E8E8-E8E8E8?style=flat-square) `#E8E8E8` (claro) / ![#282828](https://img.shields.io/badge/%23282828-282828?style=flat-square) `#282828` (escuro) | Caixa informativa neutra, sem cor de marca. |

### 2.6 Neutros

Os neutros formam a maior parte da tela (ver [seção 7](#7-proporção-de-uso-das-cores)) e **são as únicas cores que se adaptam ao tema** (seção 3).

**Modo claro**

```mermaid
%%{init: {'theme':'base','themeVariables': {'fontFamily':'Roboto, Arial, sans-serif','lineColor':'#8B949E','primaryTextColor':'#16181C'}}}%%
flowchart TB
    n1["<b>Fundo</b><br/>#FFFFFF<br/>--pz-bg"]
    n2["<b>Superfície</b><br/>#F2F2F2<br/>--pz-surface / campos"]
    n3["<b>Superfície 2</b><br/>#E8E8E8<br/>--pz-surface-2"]
    n4["<b>Borda</b><br/>#E2E2E2<br/>--pz-border"]
    n5["<b>Texto suave</b><br/>#4C5C54<br/>--pz-ink-soft"]
    n6["<b>Texto</b><br/>#12211A<br/>--pz-ink"]
    n1 ~~~ n4
    n2 ~~~ n5
    n3 ~~~ n6
    style n1 fill:#FFFFFF,stroke:#8B949E,stroke-width:1px,color:#16181C
    style n2 fill:#F2F2F2,stroke:#8B949E,stroke-width:1px,color:#16181C
    style n3 fill:#E8E8E8,stroke:#8B949E,stroke-width:1px,color:#16181C
    style n4 fill:#E2E2E2,stroke:#8B949E,stroke-width:1px,color:#16181C
    style n5 fill:#4C5C54,stroke:#8B949E,stroke-width:1px,color:#FFFFFF
    style n6 fill:#12211A,stroke:#8B949E,stroke-width:1px,color:#FFFFFF
```

**Modo escuro**

```mermaid
%%{init: {'theme':'base','themeVariables': {'fontFamily':'Roboto, Arial, sans-serif','lineColor':'#8B949E','primaryTextColor':'#16181C'}}}%%
flowchart TB
    d1["<b>Fundo</b><br/>#000000<br/>--pz-bg"]
    d2["<b>Campo</b><br/>#121212<br/>--pz-field-bg"]
    d3["<b>Superfície</b><br/>#1C1C1C<br/>--pz-surface"]
    d4["<b>Superfície 2</b><br/>#282828<br/>--pz-surface-2"]
    d5["<b>Borda</b><br/>#3A3A3A<br/>--pz-border"]
    d6["<b>Texto suave</b><br/>#A0A0A0<br/>--pz-ink-soft"]
    d7["<b>Texto</b><br/>#EDEDED<br/>--pz-ink"]
    d1 ~~~ d5
    d2 ~~~ d6
    d3 ~~~ d7
    style d1 fill:#000000,stroke:#8B949E,stroke-width:1px,color:#FFFFFF
    style d2 fill:#121212,stroke:#8B949E,stroke-width:1px,color:#FFFFFF
    style d3 fill:#1C1C1C,stroke:#8B949E,stroke-width:1px,color:#FFFFFF
    style d4 fill:#282828,stroke:#8B949E,stroke-width:1px,color:#FFFFFF
    style d5 fill:#3A3A3A,stroke:#8B949E,stroke-width:1px,color:#FFFFFF
    style d6 fill:#A0A0A0,stroke:#8B949E,stroke-width:1px,color:#16181C
    style d7 fill:#EDEDED,stroke:#8B949E,stroke-width:1px,color:#16181C
```

---

## 3. Modo claro e modo escuro

**A regra é simples: as cores da marca nunca mudam.** O verde, o amarelo, o laranja, o vermelho e o azul do voucher são exatamente os mesmos nos dois modos. O que muda é só a "tela" onde elas aparecem:

| Muda entre claro e escuro | Não muda |
| --- | --- |
| Fundo da página | Verde Pague Zero e sua escala |
| Superfícies e contêineres (cartões, campos, painéis) | Mercado (amarelo) e Drogaria (laranja) |
| Cor do texto e do texto suave | Tarjas de validade |
| Bordas e sombras | Voucher (azul) |
| Efeito de vidro (transparência e brilho) | Perigo (vermelho) e Sucesso (verde vivo) |
| Fundos suaves de tinta (Verde 100 e 50) | Cor do logo |

**Uma exceção de contraste.** O verde primário (`#14653F`) é escuro: como **fundo de botão** com texto branco ele funciona nos dois modos (7,09:1), mas como **texto ou ícone sobre fundo preto** ele chega a apenas 2,96:1. Por isso, no modo escuro, quando o verde (ou o azul do voucher) precisa aparecer **como texto ou ícone**, usa-se o tom claro da mesma família: Verde 400 (`#4CB784`) e azul claro (`#6C8CFF`). A cor da marca continua a mesma; só a versão "para escrever" é mais clara.

| Papel | Modo claro | Modo escuro |
| --- | --- | --- |
| Fundo da página | ![#FFFFFF](https://img.shields.io/badge/%23FFFFFF-FFFFFF?style=flat-square) `#FFFFFF` | ![#000000](https://img.shields.io/badge/%23000000-000000?style=flat-square) `#000000` |
| Superfície (cartões, painéis) | ![#F2F2F2](https://img.shields.io/badge/%23F2F2F2-F2F2F2?style=flat-square) `#F2F2F2` | ![#1C1C1C](https://img.shields.io/badge/%231C1C1C-1C1C1C?style=flat-square) `#1C1C1C` |
| Superfície 2 (botão secundário, filtros) | ![#E8E8E8](https://img.shields.io/badge/%23E8E8E8-E8E8E8?style=flat-square) `#E8E8E8` | ![#282828](https://img.shields.io/badge/%23282828-282828?style=flat-square) `#282828` |
| Fundo de campo | ![#F2F2F2](https://img.shields.io/badge/%23F2F2F2-F2F2F2?style=flat-square) `#F2F2F2` | ![#121212](https://img.shields.io/badge/%23121212-121212?style=flat-square) `#121212` |
| Borda | ![#E2E2E2](https://img.shields.io/badge/%23E2E2E2-E2E2E2?style=flat-square) `#E2E2E2` | ![#3A3A3A](https://img.shields.io/badge/%233A3A3A-3A3A3A?style=flat-square) `#3A3A3A` |
| Texto | ![#12211A](https://img.shields.io/badge/%2312211A-12211A?style=flat-square) `#12211A` | ![#EDEDED](https://img.shields.io/badge/%23EDEDED-EDEDED?style=flat-square) `#EDEDED` |
| Texto suave | ![#4C5C54](https://img.shields.io/badge/%234C5C54-4C5C54?style=flat-square) `#4C5C54` | ![#A0A0A0](https://img.shields.io/badge/%23A0A0A0-A0A0A0?style=flat-square) `#A0A0A0` |
| Verde como texto/ícone | ![#14653F](https://img.shields.io/badge/%2314653F-14653F?style=flat-square) `#14653F` | ![#4CB784](https://img.shields.io/badge/%234CB784-4CB784?style=flat-square) `#4CB784` |
| Azul como texto/ícone | ![#1E3FB0](https://img.shields.io/badge/%231E3FB0-1E3FB0?style=flat-square) `#1E3FB0` | ![#6C8CFF](https://img.shields.io/badge/%236C8CFF-6C8CFF?style=flat-square) `#6C8CFF` |
| Tinta verde de fundo | ![#E4F5EC](https://img.shields.io/badge/%23E4F5EC-E4F5EC?style=flat-square) `#E4F5EC` | ![#163425](https://img.shields.io/badge/%23163425-163425?style=flat-square) `#163425` |
| Tinta verde mais suave | ![#F2FAF6](https://img.shields.io/badge/%23F2FAF6-F2FAF6?style=flat-square) `#F2FAF6` | ![#10261A](https://img.shields.io/badge/%2310261A-10261A?style=flat-square) `#10261A` |
| Vidro (fundo) | `rgba(255,255,255,0.55)` | `rgba(20,20,20,0.55)` |
| Vidro (borda) | `rgba(255,255,255,0.65)` | `rgba(255,255,255,0.12)` |

**Superfícies do Dashboard (telas de edição do estabelecimento):**

| Papel | Modo claro | Modo escuro |
| --- | --- | --- |
| Fundo de edição | ![#FFFFFF](https://img.shields.io/badge/%23FFFFFF-FFFFFF?style=flat-square) `#FFFFFF` | ![#121214](https://img.shields.io/badge/%23121214-121214?style=flat-square) `#121214` |
| Superfície | ![#F1F3F5](https://img.shields.io/badge/%23F1F3F5-F1F3F5?style=flat-square) `#F1F3F5` | ![#1E1E20](https://img.shields.io/badge/%231E1E20-1E1E20?style=flat-square) `#1E1E20` |
| Superfície 2 / campos | ![#FFFFFF](https://img.shields.io/badge/%23FFFFFF-FFFFFF?style=flat-square) `#FFFFFF` | ![#2A2A2C](https://img.shields.io/badge/%232A2A2C-2A2A2C?style=flat-square) `#2A2A2C` |
| Barra lateral | ![#F1F3F5](https://img.shields.io/badge/%23F1F3F5-F1F3F5?style=flat-square) `#F1F3F5` | ![#171719](https://img.shields.io/badge/%23171719-171719?style=flat-square) `#171719` |
| Texto | ![#16181C](https://img.shields.io/badge/%2316181C-16181C?style=flat-square) `#16181C` | ![#F2F2F7](https://img.shields.io/badge/%23F2F2F7-F2F2F7?style=flat-square) `#F2F2F7` |
| Fundo da página pública | ![#FFFFFF](https://img.shields.io/badge/%23FFFFFF-FFFFFF?style=flat-square) `#FFFFFF` | ![#000000](https://img.shields.io/badge/%23000000-000000?style=flat-square) `#000000` |

O tema é ativado por atributo (`data-theme="dark"`) e o código só troca variáveis de neutros; nenhuma cor de marca é redefinida (ver [seção 14](#14-tokens-css-para-implementação)).

---

## 4. Cor personalizável do estabelecimento (Dashboard)

No Dashboard, o estabelecimento pode **escolher a cor de destaque das suas telas de edição** com um seletor de cor livre: qualquer cor é permitida, e não apenas uma lista fixa. **Por padrão, a cor é o Verde Pague Zero** (`#14653F`).

A escolha vale **somente para as telas de edição** e não altera o site público do estabelecimento nem a identidade do Pague Zero. Para que qualquer cor funcione sem quebrar a leitura, o sistema **deriva automaticamente** dois valores a partir da cor escolhida:

1. **Tom escuro** (hover e estado pressionado): cada canal RGB da cor é multiplicado por **0,78**.
2. **Cor do texto sobre a cor escolhida**: o sistema calcula o contraste do texto branco (`#FFFFFF`) e do texto escuro (`#16181C`) contra a cor escolhida e usa **o que tiver maior contraste**. Na prática, o texto fica escuro quando a luminância relativa da cor passa de cerca de 0,18. Assim, um amarelo nunca recebe texto branco, e um azul nunca recebe texto preto.

| Cor escolhida | Cor | Tom escuro (×0,78) | Texto automático | Contraste do texto |
| --- | --- | --- | --- | --- |
| Verde Pague Zero (padrão) | ![#14653F](https://img.shields.io/badge/%2314653F-14653F?style=flat-square) `#14653F` | ![#104F31](https://img.shields.io/badge/%23104F31-104F31?style=flat-square) `#104F31` | `#FFFFFF` | 7,09:1 |
| Azul | ![#1266E0](https://img.shields.io/badge/%231266E0-1266E0?style=flat-square) `#1266E0` | ![#0E50AF](https://img.shields.io/badge/%230E50AF-0E50AF?style=flat-square) `#0E50AF` | `#FFFFFF` | 5,25:1 |
| Amarelo | ![#D9A404](https://img.shields.io/badge/%23D9A404-D9A404?style=flat-square) `#D9A404` | ![#A98003](https://img.shields.io/badge/%23A98003-A98003?style=flat-square) `#A98003` | `#16181C` | 7,84:1 |
| Rosa | ![#E0368C](https://img.shields.io/badge/%23E0368C-E0368C?style=flat-square) `#E0368C` | ![#AF2A6D](https://img.shields.io/badge/%23AF2A6D-AF2A6D?style=flat-square) `#AF2A6D` | `#16181C` | 4,30:1 |
| Cinza | ![#6B7280](https://img.shields.io/badge/%236B7280-6B7280?style=flat-square) `#6B7280` | ![#535964](https://img.shields.io/badge/%23535964-535964?style=flat-square) `#535964` | `#FFFFFF` | 4,83:1 |

**Atalhos rápidos.** O seletor oferece também atalhos para cores comuns (azul `#1266E0`, amarelo `#D9A404`, laranja `#E8710A`, vermelho `#D93025`, rosa `#E0368C`, roxo `#7B3FE4`, marrom `#8B5E34` e cinza `#6B7280`), além de preto e branco. O atalho de verde corresponde ao Verde Pague Zero. Os atalhos são só conveniência: a regra de derivação acima vale para **qualquer** cor.

**Modo escuro e vidro.** Nas telas de edição, o estabelecimento também pode ativar modo escuro e efeito translúcido (vidro). Eles mudam apenas fundo e superfícies, como na [seção 3](#3-modo-claro-e-modo-escuro); a cor de destaque escolhida permanece.

---

## 5. Psicologia das cores: o que cada cor faz o usuário sentir

Cada cor foi escolhida para provocar uma **sensação específica** e reforçar a proposta do produto. A tabela de sentimentos usa como referência a roda "Psicologia das Cores" estudada pela equipe.

```mermaid
%%{init: {'theme':'base','themeVariables': {'fontFamily':'Roboto, Arial, sans-serif','lineColor':'#8B949E','primaryTextColor':'#16181C'}}}%%
flowchart LR
    ROOT["<b>O que a pessoa deve sentir</b><br/>Confiança · Acolhimento · Clareza · Urgência sem pânico"]
    V["<b>Verde</b><br/>#14653F<br/>cuidado, renovação, prosperidade"]
    VV["<b>Verde vivo</b><br/>#22C55E<br/>sucesso, vitalidade"]
    M["<b>Amarelo Mercado</b><br/>#F5B700<br/>alegria, dinamismo"]
    D["<b>Laranja Drogaria</b><br/>#FF7A00<br/>energia, calor, cuidado"]
    R["<b>Vermelho</b><br/>#E5383B<br/>urgência, energia"]
    A["<b>Azul Voucher</b><br/>#2F5DFF<br/>compromisso, estabilidade, fidelidade"]
    ROOT --> V
    ROOT --> VV
    ROOT --> M
    ROOT --> D
    ROOT --> R
    ROOT --> A
    style ROOT fill:#F6F8FA,stroke:#8B949E,stroke-width:1px,color:#16181C
    style V fill:#14653F,stroke:#8B949E,stroke-width:1px,color:#FFFFFF
    style VV fill:#22C55E,stroke:#8B949E,stroke-width:1px,color:#16181C
    style M fill:#F5B700,stroke:#8B949E,stroke-width:1px,color:#16181C
    style D fill:#FF7A00,stroke:#8B949E,stroke-width:1px,color:#16181C
    style R fill:#E5383B,stroke:#8B949E,stroke-width:1px,color:#FFFFFF
    style A fill:#2F5DFF,stroke:#8B949E,stroke-width:1px,color:#FFFFFF
```

| Cor | Sentimento associado | Papel no Pague Zero | Onde aparece |
| --- | --- | --- | --- |
| ![#14653F](https://img.shields.io/badge/%2314653F-14653F?style=flat-square) **Verde** | Natureza, cura, renovação, prosperidade, relacionamento. Na versão profunda, estabilidade e credibilidade. | Identidade e ação principal. Liga o produto ao ciclo do alimento e ao cuidado com as pessoas. | Marca, cabeçalho, botão primário, filtro ativo. |
| ![#22C55E](https://img.shields.io/badge/%2322C55E-22C55E?style=flat-square) **Verde vivo** | Vitalidade, otimismo, "deu certo". | Confirmar que algo foi concluído ou está pronto para ser enviado. | "Postar" e "Doar" habilitados, mensagens de sucesso. |
| ![#F5B700](https://img.shields.io/badge/%23F5B700-F5B700?style=flat-square) **Amarelo** | Alegria, satisfação, dinamismo, atenção. | Identifica Mercado e sinaliza prazo ainda folgado. | Botão Mercado, estrelas, tarja longa. |
| ![#FF7A00](https://img.shields.io/badge/%23FF7A00-FF7A00?style=flat-square) **Laranja** | Energia, entusiasmo, calor, cuidado. | Identifica Drogaria e pede para agir logo. | Botão Drogaria, tarja média. |
| ![#E5383B](https://img.shields.io/badge/%23E5383B-E5383B?style=flat-square) **Vermelho** | Urgência, energia, necessidade de ação imediata. | O único "alarme" do sistema, usado com moderação para ter impacto. | Tarja de até 5 dias, erros, exclusão, notificações não lidas. |
| ![#2F5DFF](https://img.shields.io/badge/%232F5DFF-2F5DFF?style=flat-square) **Azul** | Serenidade, estabilidade, compromisso, fidelidade. | Representa o compromisso entre quem doa e quem retira: o voucher. | Cartão do voucher, histórico. |
| ![#FFFFFF](https://img.shields.io/badge/%23FFFFFF-FFFFFF?style=flat-square) **Branco e claros** | Clareza, simplicidade, liberdade, tranquilidade. | Mantém a leitura limpa e sem esforço, sem sobrecarregar. | Fundos, cartões, áreas de leitura. |
| ![#000000](https://img.shields.io/badge/%23000000-000000?style=flat-square) **Preto e escuros** | Força, elegância, sofisticação, conforto visual. | Modo escuro: reduz o brilho e economiza bateria em telas OLED. | Fundos e superfícies do modo escuro. |

**Sentimentos que a interface inteira busca provocar:**

- **Confiança**: o usuário lida com alimentos e medicamentos e precisa sentir que o ambiente é seguro e sério.
- **Esperança e acolhimento**: o visual deve ser positivo e receptivo, nunca frio nem burocrático.
- **Clareza de ação**: entender de relance o que é seguro, o que exige atenção e o que é urgente.
- **Urgência sem pânico**: itens perto de vencer chamam atenção sem causar ansiedade, com o vermelho reservado ao último estágio.

---

## 6. Teoria das cores aplicada: como as cores se relacionam

As cores do Pague Zero não foram sorteadas: elas se organizam em **relações previsíveis na roda de cores**. Esta seção mostra a roda e cada tipo de harmonia usando as cores reais do produto.

> **Sobre as rodas abaixo.** São rodas de 12 setores de 30° no modelo **HSL**, o mesmo que o CSS usa para telas. Os setores destacados (★) mostram a cor real do produto naquele ponto; os apagados são o restante da roda. Como cada setor tem 30°, a correspondência é aproximada (± 15°); o matiz exato de cada cor vem escrito na legenda.

### 6.1 Onde cada cor do produto está na roda

```mermaid
%%{init: {'theme':'base','themeVariables': {'pie1':'#FF7A00','pie2':'#F5B700','pie3':'#B1DD2C','pie4':'#59DD2C','pie5':'#22C55E','pie6':'#14653F','pie7':'#2CB1DD','pie8':'#2F5DFF','pie9':'#592CDD','pie10':'#B12CDD','pie11':'#DD2CB1','pie12':'#E5383B','pieStrokeColor':'#7D8590','pieStrokeWidth':'1px','pieOuterStrokeWidth':'0px','pieOpacity':'1','pieSectionTextColor':'#00000000','pieLegendTextColor':'#7D8590','pieLegendTextSize':'15px','fontFamily':'Roboto, Arial, sans-serif'}}}%%
pie
    "★ Drogaria #FF7A00 (29°) · 0°–30°" : 12.00
    "★ Mercado #F5B700 (45°) · 30°–60°" : 11.99
    "Amarelo-esverdeado · 60°–90°" : 11.98
    "Verde-limão · 90°–120°" : 11.97
    "★ Verde vivo #22C55E (142°) · 120°–150°" : 11.96
    "★ Verde Pague Zero #14653F (152°) · 150°–180°" : 11.95
    "Ciano · 180°–210°" : 11.94
    "★ Voucher #2F5DFF (227°) · 210°–240°" : 11.93
    "Azul-violeta · 240°–270°" : 11.92
    "Violeta · 270°–300°" : 11.91
    "Magenta · 300°–330°" : 11.90
    "★ Perigo #E5383B (359°) · 330°–360°" : 11.89
```

| Cor | Matiz | Família |
| --- | --- | --- |
| ![#E5383B](https://img.shields.io/badge/%23E5383B-E5383B?style=flat-square) Perigo | 359° | Vermelho |
| ![#FF7A00](https://img.shields.io/badge/%23FF7A00-FF7A00?style=flat-square) Drogaria | 29° | Laranja |
| ![#F5B700](https://img.shields.io/badge/%23F5B700-F5B700?style=flat-square) Mercado | 45° | Amarelo-alaranjado (âmbar) |
| ![#22C55E](https://img.shields.io/badge/%2322C55E-22C55E?style=flat-square) Verde vivo | 142° | Verde |
| ![#14653F](https://img.shields.io/badge/%2314653F-14653F?style=flat-square) Verde Pague Zero | 152° | Verde-primavera (entre o verde e o ciano) |
| ![#1B8A5A](https://img.shields.io/badge/%231B8A5A-1B8A5A?style=flat-square) Verde do logo | 154° | Verde-primavera |
| ![#2F5DFF](https://img.shields.io/badge/%232F5DFF-2F5DFF?style=flat-square) Voucher | 227° | Azul |

O Verde Pague Zero está perto do centro do setor 150°–180°: é um **verde levemente azulado**, mais frio e sério que um verde-folha, o que reforça a sensação de confiança. Já o vermelho está do lado quase exatamente oposto da roda, o que explica o contraste forte entre os dois.

### 6.2 Cores análogas: a base de conforto (verdes vizinhos)

**O que é:** cores lado a lado na roda. Combinam com facilidade porque quase não há contraste entre elas.

```mermaid
%%{init: {'theme':'base','themeVariables': {'pie1':'#A89994','pie2':'#A8A394','pie3':'#A3A894','pie4':'#99A894','pie5':'#22C55E','pie6':'#14653F','pie7':'#1399B8','pie8':'#9499A8','pie9':'#9994A8','pie10':'#A394A8','pie11':'#A894A3','pie12':'#A89499','pieStrokeColor':'#7D8590','pieStrokeWidth':'1px','pieOuterStrokeWidth':'0px','pieOpacity':'1','pieSectionTextColor':'#00000000','pieLegendTextColor':'#7D8590','pieLegendTextSize':'15px','fontFamily':'Roboto, Arial, sans-serif'}}}%%
pie
    "Vermelho-alaranjado · 0°–30°" : 12.00
    "Laranja-amarelado · 30°–60°" : 11.99
    "Amarelo-esverdeado · 60°–90°" : 11.98
    "Verde-limão · 90°–120°" : 11.97
    "★ Verde vivo #22C55E · 120°–150°" : 11.96
    "★ Verde Pague Zero #14653F · 150°–180°" : 11.95
    "★ Ciano (extensão possível) · 180°–210°" : 11.94
    "Azul-céu · 210°–240°" : 11.93
    "Azul-violeta · 240°–270°" : 11.92
    "Violeta · 270°–300°" : 11.91
    "Magenta · 300°–330°" : 11.90
    "Rosa-avermelhado · 330°–360°" : 11.89
```

**No Pague Zero:** toda a escala de verdes (Verde 900, Pague Zero, logo, vivo, 400 e as tintas) vive nessa vizinhança. O resultado é **unidade, suavidade e coerência**: a interface parece uma coisa só. É a base de quase todas as telas. O ciano aparece como extensão possível (por exemplo, em gráficos), pois é o vizinho natural do verde-primavera.

**Cuidado:** como as análogas quase não contrastam entre si, nunca se usa verde sobre verde para comunicar estados diferentes.

### 6.3 Cores complementares: o contraste que chama atenção (verde × vermelho)

**O que é:** duas cores em lados opostos da roda. Geram o **maior contraste possível** entre si.

```mermaid
%%{init: {'theme':'base','themeVariables': {'pie1':'#A89994','pie2':'#A8A394','pie3':'#A3A894','pie4':'#99A894','pie5':'#94A899','pie6':'#14653F','pie7':'#94A3A8','pie8':'#9499A8','pie9':'#9994A8','pie10':'#A394A8','pie11':'#A894A3','pie12':'#E5383B','pieStrokeColor':'#7D8590','pieStrokeWidth':'1px','pieOuterStrokeWidth':'0px','pieOpacity':'1','pieSectionTextColor':'#00000000','pieLegendTextColor':'#7D8590','pieLegendTextSize':'15px','fontFamily':'Roboto, Arial, sans-serif'}}}%%
pie
    "Vermelho-alaranjado · 0°–30°" : 12.00
    "Laranja-amarelado · 30°–60°" : 11.99
    "Amarelo-esverdeado · 60°–90°" : 11.98
    "Verde-limão · 90°–120°" : 11.97
    "Verde · 120°–150°" : 11.96
    "★ Verde Pague Zero #14653F (152°) · 150°–180°" : 11.95
    "Ciano · 180°–210°" : 11.94
    "Azul-céu · 210°–240°" : 11.93
    "Azul-violeta · 240°–270°" : 11.92
    "Violeta · 270°–300°" : 11.91
    "Magenta · 300°–330°" : 11.90
    "★ Perigo #E5383B (359°) · 330°–360°" : 11.89
```

**No Pague Zero:** o vermelho de perigo é praticamente o complemento do verde da marca. Como a interface é majoritariamente verde e neutra, o vermelho **salta aos olhos** quando aparece, e é por isso que ele é ideal para o alerta de "vence em até 5 dias". Quanto menos se usa, mais impacto tem.

**Cuidado importante:** verde e vermelho são justamente o par que pessoas com **daltonismo (deuteranopia e protanopia)** mais confundem. Por isso o produto **nunca depende só da cor**: toda tarja traz o número de dias em texto e um ícone.

### 6.4 Complementares divididas: o alerta sem agressividade

**O que é:** em vez da cor oposta, usam-se as **duas vizinhas da oposta**. Mantém o contraste, com menos tensão.

```mermaid
%%{init: {'theme':'base','themeVariables': {'pie1':'#FF7A00','pie2':'#A8A394','pie3':'#A3A894','pie4':'#99A894','pie5':'#94A899','pie6':'#14653F','pie7':'#94A3A8','pie8':'#9499A8','pie9':'#9994A8','pie10':'#A394A8','pie11':'#E0368C','pie12':'#A89499','pieStrokeColor':'#7D8590','pieStrokeWidth':'1px','pieOuterStrokeWidth':'0px','pieOpacity':'1','pieSectionTextColor':'#00000000','pieLegendTextColor':'#7D8590','pieLegendTextSize':'15px','fontFamily':'Roboto, Arial, sans-serif'}}}%%
pie
    "★ Drogaria #FF7A00 (29°) · 0°–30°" : 12.00
    "Laranja-amarelado · 30°–60°" : 11.99
    "Amarelo-esverdeado · 60°–90°" : 11.98
    "Verde-limão · 90°–120°" : 11.97
    "Verde · 120°–150°" : 11.96
    "★ Verde Pague Zero #14653F · 150°–180°" : 11.95
    "Ciano · 180°–210°" : 11.94
    "Azul-céu · 210°–240°" : 11.93
    "Azul-violeta · 240°–270°" : 11.92
    "Violeta · 270°–300°" : 11.91
    "★ Rosa, atalho do Dashboard #E0368C · 300°–330°" : 11.90
    "Rosa-avermelhado · 330°–360°" : 11.89
```

**No Pague Zero:** a região oposta ao verde (330°–360°) é "emoldurada" pelo laranja, de um lado, e pelo rosa, do outro. O laranja da Drogaria e da tarja média é a transição suave entre o amarelo e o vermelho, então a escala de urgência **amarelo → laranja → vermelho** nasce exatamente nessa região, sem saltar direto do verde para o vermelho. O rosa fica disponível como cor de destaque no Dashboard.

### 6.5 Tríade: equilíbrio vibrante (verde, âmbar e violeta)

**O que é:** três cores igualmente espaçadas (120°). Muito colorido e equilibrado ao mesmo tempo.

```mermaid
%%{init: {'theme':'base','themeVariables': {'pie1':'#A89994','pie2':'#F5B700','pie3':'#A3A894','pie4':'#99A894','pie5':'#94A899','pie6':'#14653F','pie7':'#94A3A8','pie8':'#9499A8','pie9':'#9994A8','pie10':'#9B4FD8','pie11':'#A894A3','pie12':'#A89499','pieStrokeColor':'#7D8590','pieStrokeWidth':'1px','pieOuterStrokeWidth':'0px','pieOpacity':'1','pieSectionTextColor':'#00000000','pieLegendTextColor':'#7D8590','pieLegendTextSize':'15px','fontFamily':'Roboto, Arial, sans-serif'}}}%%
pie
    "Vermelho-alaranjado · 0°–30°" : 12.00
    "★ Mercado #F5B700 (45°) · 30°–60°" : 11.99
    "Amarelo-esverdeado · 60°–90°" : 11.98
    "Verde-limão · 90°–120°" : 11.97
    "Verde · 120°–150°" : 11.96
    "★ Verde Pague Zero #14653F · 150°–180°" : 11.95
    "Ciano · 180°–210°" : 11.94
    "Azul-céu · 210°–240°" : 11.93
    "Azul-violeta · 240°–270°" : 11.92
    "★ Violeta (extensão possível) · 270°–300°" : 11.91
    "Magenta · 300°–330°" : 11.90
    "Rosa-avermelhado · 330°–360°" : 11.89
```

**No Pague Zero:** o verde da marca e o âmbar do Mercado já formam dois vértices dessa tríade. O terceiro vértice (violeta) não faz parte da interface, mas é a escolha natural quando é preciso uma **terceira série em gráficos** ou ilustrações do Dashboard sem invadir as cores de alerta. O roxo `#7B3FE4`, atalho do Dashboard, fica logo ao lado.

### 6.6 Retângulo (tetrádica): a combinação real do produto

**O que é:** quatro cores formadas por **dois pares de complementares**. É o esquema mais rico, mas exige disciplina para não virar bagunça.

```mermaid
%%{init: {'theme':'base','themeVariables': {'pie1':'#A89994','pie2':'#F5B700','pie3':'#A3A894','pie4':'#99A894','pie5':'#94A899','pie6':'#14653F','pie7':'#94A3A8','pie8':'#2F5DFF','pie9':'#9994A8','pie10':'#A394A8','pie11':'#A894A3','pie12':'#E5383B','pieStrokeColor':'#7D8590','pieStrokeWidth':'1px','pieOuterStrokeWidth':'0px','pieOpacity':'1','pieSectionTextColor':'#00000000','pieLegendTextColor':'#7D8590','pieLegendTextSize':'15px','fontFamily':'Roboto, Arial, sans-serif'}}}%%
pie
    "Vermelho-alaranjado · 0°–30°" : 12.00
    "★ Mercado #F5B700 (45°) · 30°–60°" : 11.99
    "Amarelo-esverdeado · 60°–90°" : 11.98
    "Verde-limão · 90°–120°" : 11.97
    "Verde · 120°–150°" : 11.96
    "★ Verde Pague Zero #14653F (152°) · 150°–180°" : 11.95
    "Ciano · 180°–210°" : 11.94
    "★ Voucher #2F5DFF (227°) · 210°–240°" : 11.93
    "Azul-violeta · 240°–270°" : 11.92
    "Violeta · 270°–300°" : 11.91
    "Magenta · 300°–330°" : 11.90
    "★ Perigo #E5383B (359°) · 330°–360°" : 11.89
```

**No Pague Zero:** as quatro cores principais do produto formam, de fato, um retângulo na roda:

- **Mercado (45°) ↔ Voucher (227°)**: complementares praticamente exatos (diferença de 182°). Por isso o voucher azul se destaca com força quando aparece ao lado de um item do Mercado.
- **Verde Pague Zero (152°) ↔ Perigo (359°)**: complementares aproximados.

A disciplina que mantém esse esquema organizado é a [proporção 60-30-10](#7-proporção-de-uso-das-cores): o verde domina, e as outras três aparecem em doses pequenas e com função fixa.

### 6.7 Monocromática: profundidade dentro do verde

**O que é:** uma só cor, variando **luminosidade e saturação**. É o esquema mais seguro e elegante.

**No Pague Zero:** a escala de verdes da [seção 2.1](#21-cor-primária-e-escala-de-verdes) cobre do `#0E4A32` (muito escuro) ao `#F2FAF6` (quase branco). Ela permite criar hierarquia (fundo, destaque, hover, texto) **sem precisar de uma segunda cor**, e é o que mantém telas simples limpas.

### 6.8 Temperatura: frias acalmam, quentes avisam

**O que é:** a roda se divide em lado **quente** (vermelhos, laranjas, amarelos) e lado **frio** (verdes azulados, azuis, violetas).

```mermaid
%%{init: {'theme':'base','themeVariables': {'pie1':'#FF7A00','pie2':'#F5B700','pie3':'#B1DD2C','pie4':'#59DD2C','pie5':'#22C55E','pie6':'#14653F','pie7':'#2CB1DD','pie8':'#2F5DFF','pie9':'#592CDD','pie10':'#B12CDD','pie11':'#DD2CB1','pie12':'#E5383B','pieStrokeColor':'#8B949E','pieStrokeWidth':'1px','pieOuterStrokeWidth':'0px','pieOpacity':'1','pieSectionTextColor':'#00000000','pieLegendTextColor':'#7D8590','pieLegendTextSize':'15px','fontFamily':'Roboto, Arial, sans-serif'}}}%%
pie
    "★ Drogaria #FF7A00 (29°) · QUENTE" : 12.00
    "★ Mercado #F5B700 (45°) · QUENTE" : 11.99
    "Amarelo-esverdeado · 60°–90° · QUENTE" : 11.98
    "Verde-limão · 90°–120° · neutra" : 11.97
    "★ Verde vivo #22C55E (142°) · neutra" : 11.96
    "★ Verde Pague Zero #14653F (152°) · FRIA" : 11.95
    "Ciano · 180°–210° · FRIA" : 11.94
    "★ Voucher #2F5DFF (227°) · FRIA" : 11.93
    "Azul-violeta · 240°–270° · FRIA" : 11.92
    "Violeta · 270°–300° · neutra" : 11.91
    "Magenta · 300°–330° · neutra" : 11.90
    "★ Perigo #E5383B (359°) · QUENTE" : 11.89
```

**No Pague Zero:** a marca e o voucher ficam do lado **frio** (calma, confiança, serenidade) e a validade fica do lado **quente** (atenção, urgência). Assim, o usuário aprende de forma intuitiva: **o que é frio é seguro, o que é quente pede ação**.

### 6.9 Resumo: o que cada esquema faz no produto

| Esquema | Cores do Pague Zero | Efeito | Onde se vê |
| --- | --- | --- | --- |
| **Análogas** | Verdes da escala | Unidade e conforto | Marca, cabeçalho, botões |
| **Complementares** | Verde × Vermelho | Contraste máximo para alerta | Tarja de até 5 dias, erros |
| **Complementares divididas** | Verde + Laranja (+ Rosa) | Alerta com transição suave | Escala de validade |
| **Tríade** | Verde + Âmbar (+ Violeta) | Equilíbrio vibrante | Gráficos do Dashboard |
| **Retângulo** | Âmbar, Verde, Azul, Vermelho | Riqueza com função fixa | Visão geral do produto |
| **Monocromática** | Escala de verdes | Hierarquia sem ruído | Fundos, hover, estados |
| **Temperatura** | Frio (marca) × Quente (prazo) | Intuição imediata | Todas as telas |
| **Quadrada** | Não utilizada | Quatro cores igualmente espaçadas competiriam entre si | n/a |

---

## 7. Proporção de uso das cores

Para manter o equilíbrio visual, vale a regra **60-30-10**:

```mermaid
%%{init: {'theme':'base','themeVariables': {'pie1':'#E8E8E8','pie2':'#14653F','pie3':'#F5B700','pieStrokeColor':'#8B949E','pieStrokeWidth':'1px','pieOuterStrokeWidth':'0px','pieOpacity':'1','pieSectionTextColor':'#00000000','pieLegendTextColor':'#7D8590','pieLegendTextSize':'15px','pieSectionTextSize':'18px','fontFamily':'Roboto, Arial, sans-serif'}}}%%
pie
    "Neutros: fundos, cartões, leitura (60%)" : 60
    "Verde Pague Zero: marca e ações (30%)" : 30
    "Destaques, categorias e alertas (10%)" : 10
```

| Proporção | Cor | Onde aparece |
| --- | --- | --- |
| **60%** | Neutros (branco e cinzas no claro; preto e cinzas no escuro) | Fundos, áreas de leitura, cartões |
| **30%** | Verde Pague Zero | Cabeçalho, menu, botões principais, filtro ativo |
| **10%** | Amarelo, laranja, vermelho, azul do voucher e verde vivo | Categorias, tarjas, alertas, voucher e confirmações |

Como os alertas aparecem pouco, **quando aparecem têm muito mais impacto**.

---

## 8. Acessibilidade e contraste

O mínimo recomendado pela WCAG 2.1 é **4,5:1** para texto normal e **3:1** para texto grande (a partir de 18,7 px em negrito ou 24 px). Os valores abaixo foram **calculados** com a fórmula oficial de luminância relativa.

| Fundo | Texto | Uso | Contraste | Resultado | Observação |
| --- | --- | --- | --- | --- | --- |
| ![#14653F](https://img.shields.io/badge/%2314653F-14653F?style=flat-square) `#14653F` | `#FFFFFF` | Botão primário, cabeçalho | **7,09:1** | ✅ AAA | Texto branco sobre a cor primária. |
| ![#0E4A32](https://img.shields.io/badge/%230E4A32-0E4A32?style=flat-square) `#0E4A32` | `#FFFFFF` | Hover do botão primário | **10,27:1** | ✅ AAA | Mais contraste ainda. |
| ![#22C55E](https://img.shields.io/badge/%2322C55E-22C55E?style=flat-square) `#22C55E` | `#12211A` | Botão "Postar" / "Doar" habilitado | **7,32:1** | ✅ AAA | Usar texto escuro. Texto branco aqui daria 2,28:1. |
| ![#F5B700](https://img.shields.io/badge/%23F5B700-F5B700?style=flat-square) `#F5B700` | `#362700` | Mercado e tarja longa | **8,05:1** | ✅ AAA | Usar o texto escuro do par. |
| ![#FF7A00](https://img.shields.io/badge/%23FF7A00-FF7A00?style=flat-square) `#FF7A00` | `#361C00` | Drogaria e tarja média | **6,07:1** | ✅ AA | Usar o texto escuro do par. |
| ![#E5383B](https://img.shields.io/badge/%23E5383B-E5383B?style=flat-square) `#E5383B` | `#FFFFFF` | Tarja de até 5 dias, botão de urgência | **4,23:1** | ⚠️ AA só para texto grande | Branco dá 4,23:1, abaixo de 4,5:1 para texto pequeno. Por isso a tarja sempre leva ícone e o prazo escrito ("Vence em 3 dias"), nunca só a cor. |
| ![#2F5DFF](https://img.shields.io/badge/%232F5DFF-2F5DFF?style=flat-square) `#2F5DFF` | `#FFFFFF` | Voucher | **5,08:1** | ✅ AA | Texto e número do voucher. |
| ![#1E3FB0](https://img.shields.io/badge/%231E3FB0-1E3FB0?style=flat-square) `#1E3FB0` | `#FFFFFF` | Histórico ativo | **8,78:1** | ✅ AAA | Contraste alto. |
| ![#FFFFFF](https://img.shields.io/badge/%23FFFFFF-FFFFFF?style=flat-square) `#FFFFFF` | `#12211A` | Texto no modo claro | **16,69:1** | ✅ AAA | Leitura confortável. |
| ![#FFFFFF](https://img.shields.io/badge/%23FFFFFF-FFFFFF?style=flat-square) `#FFFFFF` | `#4C5C54` | Texto suave no modo claro | **7,08:1** | ✅ AAA | Para legendas e apoio. |
| ![#F2F2F2](https://img.shields.io/badge/%23F2F2F2-F2F2F2?style=flat-square) `#F2F2F2` | `#4C5C54` | Texto suave sobre superfície clara | **6,32:1** | ✅ AA | Ainda acima do mínimo. |
| ![#000000](https://img.shields.io/badge/%23000000-000000?style=flat-square) `#000000` | `#EDEDED` | Texto no modo escuro | **17,94:1** | ✅ AAA | Leitura confortável. |
| ![#1C1C1C](https://img.shields.io/badge/%231C1C1C-1C1C1C?style=flat-square) `#1C1C1C` | `#EDEDED` | Texto sobre superfície escura | **14,56:1** | ✅ AAA | Leitura confortável. |
| ![#1C1C1C](https://img.shields.io/badge/%231C1C1C-1C1C1C?style=flat-square) `#1C1C1C` | `#A0A0A0` | Texto suave no modo escuro | **6,52:1** | ✅ AA | Para legendas e apoio. |
| ![#000000](https://img.shields.io/badge/%23000000-000000?style=flat-square) `#000000` | `#4CB784` | Verde como texto/ícone no escuro | **8,41:1** | ✅ AAA | Versão clara do verde para o modo escuro. |
| ![#000000](https://img.shields.io/badge/%23000000-000000?style=flat-square) `#000000` | `#14653F` | Verde primário como texto no escuro | **2,96:1** | ❌ Reprovado | Não usar: use o Verde 400. |
| ![#000000](https://img.shields.io/badge/%23000000-000000?style=flat-square) `#000000` | `#6C8CFF` | Azul como texto/ícone no escuro | **6,83:1** | ✅ AA | Versão clara do azul para o modo escuro. |
| ![#000000](https://img.shields.io/badge/%23000000-000000?style=flat-square) `#000000` | `#E5383B` | Perigo como texto no escuro | **4,96:1** | ✅ AA | Aceitável. |

**Regras que decorrem desses números:**

1. **Cor nunca é a única informação.** Todo estado de urgência traz texto ("Vence hoje"), ícone e, quando possível, a posição na lista.
2. **Cada preenchimento tem seu texto**: branco sobre verde, azul e vermelho; escuro sobre amarelo, laranja e verde vivo.
3. **No escuro, o texto verde e azul usa a versão clara** (Verde 400 e azul claro).
4. **A cor de destaque do Dashboard escolhe sozinha o texto** (preto ou branco) pela luminância, então qualquer cor escolhida mantém a leitura.
5. **Alvos de toque grandes**: botões com 48 px de altura e filtros com 40 px.
6. **Respeito a `prefers-reduced-motion`**: animações (como o ícone e os pop-ups) são reduzidas para quem pede menos movimento.

---

## 9. Tipografia

A aplicação usa a **mesma família do Dashboard**: **Roboto**, com alternativas do sistema caso não carregue.

```css
font-family: Roboto, 'Noto Sans', 'Droid Sans', system-ui, -apple-system, 'Segoe UI', Arial, sans-serif;
```

| Uso | Peso | Observação |
| --- | --- | --- |
| Marca "Pague Zero" ao lado do ícone | 800 (extra-negrito) | Em Verde Pague Zero |
| Títulos (h1, h2, h3) | 600 (seminegrito) | Mesma família do texto |
| Botões e rótulos | 600 a 700 | Rótulos de campo em maiúsculas pequenas |
| Texto corrido | 400 (regular) | |
| Código do voucher | Monoespaçada | Única exceção: facilita ler e digitar o código (`IBM Plex Mono`, com `Courier New` de reserva) |

**Escala de tamanhos** (em `rem`, relativa ao tamanho de fonte do navegador, respeitando a preferência do usuário):

| Token | Tamanho | Uso típico |
| --- | --- | --- |
| `--pz-fs-xs` | 0,85 rem | Tarjas, rótulos de campo, mensagens de erro |
| `--pz-fs-sm` | 0,98 rem | Texto secundário, alertas |
| `--pz-fs-md` | 1,10 rem | Texto padrão, botões |
| `--pz-fs-lg` | 1,32 rem | Marca no cabeçalho, subtítulos |
| `--pz-fs-xl` | 1,72 rem | Títulos de tela |
| `--pz-fs-xxl` | 2,30 rem | Títulos de destaque |

---

## 10. Espaçamento, raios, sombras e vidro

**Espaçamento** (escala de base 4 px):

| Token | Valor | Uso |
| --- | --- | --- |
| `--pz-space-1` | 4 px | Folga mínima entre elementos |
| `--pz-space-2` | 8 px | Entre ícone e texto, entre pílulas |
| `--pz-space-3` | 12 px | Padding de cabeçalho e voucher |
| `--pz-space-4` | 16 px | Padding padrão de cartões |
| `--pz-space-5` | 24 px | Padding de botões, respiros |
| `--pz-space-6` | 32 px | Distância entre blocos |
| `--pz-space-7` | 48 px | Respiro de seções |

**Raios de borda** (cantos sempre arredondados: é parte do tom acolhedor):

| Token | Valor | Uso |
| --- | --- | --- |
| `--pz-radius-sm` | 10 px | Voucher, selos pequenos |
| `--pz-radius-md` | 16 px | Alertas, campos |
| `--radius-md` (Dashboard) | 18 px | Painéis de edição |
| `--pz-radius-lg` | 24 px | Cartões e painéis grandes |
| `--radius-card` (Dashboard) | 32 px | Cartões do Dashboard |
| `--pz-radius-pill` | 999 px | Botões, filtros, tarjas, cabeçalho e menu (formato de pílula) |

**Sombras:**

| Token | Valor |
| --- | --- |
| `--pz-shadow-sm` | `0 2px 8px rgba(18, 33, 26, 0.08)` |
| `--pz-shadow-md` | `0 6px 20px rgba(18, 33, 26, 0.12)` |
| `--pz-glass-shadow` (claro) | `0 8px 32px rgba(18, 33, 26, 0.14)` |
| `--pz-glass-shadow` (escuro) | `0 8px 32px rgba(0, 0, 0, 0.6)` |

**Vidro (*liquid glass*).** Cabeçalho, menu e pop-ups usam fundo translúcido com desfoque (`blur 18 px`, saturação 160%) e um brilho fino na borda superior. Isso deixa o conteúdo "respirar" por trás e dá a sensação de leveza, sem criar barras sólidas pesadas sobre os anúncios.

---

## 11. Layout e responsividade

O layout **não depende de larguras fixas em pixels**: ele muda pela **orientação da janela**. Se a largura for maior que a altura, é paisagem; caso contrário, é retrato. Isso cobre smartphone, tablet e desktop com a mesma lógica.

Todas as páginas compartilham a mesma estrutura: **cabeçalho** (marca, conta, notificações), **conteúdo** (a página selecionada) e **menu de navegação**.

**Paisagem (tablet e desktop)**

```mermaid
%%{init: {'theme':'base','themeVariables': {'fontFamily':'Roboto, Arial, sans-serif','lineColor':'#8B949E','primaryTextColor':'#16181C'}}}%%
flowchart TB
    R1["<b>Tela em paisagem</b><br/>largura maior que a altura<br/>tablet e desktop"]
    style R1 fill:#F6F8FA,stroke:#7D8590,stroke-width:1px,color:#16181C
    A1["<b>Painel administrativo</b><br/>1/4 da tela (25%)<br/>login, conta, gerência, doar"]
    style A1 fill:#E8E8E8,stroke:#7D8590,stroke-width:1px,color:#16181C
    H1["<b>Home</b><br/>3/4 da tela (75%)"]
    style H1 fill:#F2F2F2,stroke:#7D8590,stroke-width:1px,color:#16181C
    HD1["<b>Cabeçalho</b><br/>barra no topo<br/>marca, conta e sino"]
    style HD1 fill:#14653F,stroke:#7D8590,stroke-width:1px,color:#FFFFFF
    CT1["<b>Conteúdo</b><br/>anúncios, filtros<br/>e carrossel"]
    style CT1 fill:#FFFFFF,stroke:#7D8590,stroke-width:1px,color:#16181C
    MN1["<b>Menu flutuante</b><br/>vidro sobre<br/>o conteúdo"]
    style MN1 fill:#E4F5EC,stroke:#7D8590,stroke-width:1px,color:#16181C
    R1 --> A1
    R1 --> H1
    H1 --> HD1
    H1 --> CT1
    H1 --> MN1
```

**Retrato (smartphone)**

```mermaid
%%{init: {'theme':'base','themeVariables': {'fontFamily':'Roboto, Arial, sans-serif','lineColor':'#8B949E','primaryTextColor':'#16181C'}}}%%
flowchart TB
    R2["<b>Tela em retrato</b><br/>altura maior ou igual à largura<br/>smartphone"]
    style R2 fill:#F6F8FA,stroke:#7D8590,stroke-width:1px,color:#16181C
    H2["<b>Home em tela cheia</b>"]
    style H2 fill:#F2F2F2,stroke:#7D8590,stroke-width:1px,color:#16181C
    A2["<b>Painel administrativo</b><br/>sobe como gaveta (0,28 s)<br/>pelo botão redondo à esquerda"]
    style A2 fill:#E8E8E8,stroke:#7D8590,stroke-width:1px,color:#16181C
    HD2["<b>Cabeçalho</b><br/>pílula flutuante<br/>no topo"]
    style HD2 fill:#14653F,stroke:#7D8590,stroke-width:1px,color:#FFFFFF
    CT2["<b>Conteúdo</b><br/>anúncios, filtros<br/>e carrossel"]
    style CT2 fill:#FFFFFF,stroke:#7D8590,stroke-width:1px,color:#16181C
    MN2["<b>Menu inferior</b><br/>botões redondos<br/>e ilha central"]
    style MN2 fill:#E4F5EC,stroke:#7D8590,stroke-width:1px,color:#16181C
    R2 --> H2
    R2 --> A2
    H2 --> HD2
    H2 --> CT2
    H2 --> MN2
```

| Dispositivo | Orientação | Comportamento |
| --- | --- | --- |
| Smartphone | Retrato | Home em tela cheia; área administrativa abre como gaveta de baixo para cima. |
| Tablet | Paisagem | Painel administrativo (25%) e Home (75%) lado a lado. |
| Desktop | Paisagem | Mesma divisão 25% e 75%, com mais espaço para a grade de anúncios. |

<!-- COLE_AQUI: as três capturas abaixo (retrato, tablet, desktop) -->
<p align="center">
  <img src="COLE_AQUI_O_LINK_DA_IMAGEM" alt="Template padrão em smartphone, orientação retrato" width="260" />
  <img src="COLE_AQUI_O_LINK_DA_IMAGEM" alt="Template padrão em tablet, orientação paisagem" width="420" />
</p>
<p align="center">
  <img src="COLE_AQUI_O_LINK_DA_IMAGEM" alt="Template padrão em desktop, orientação paisagem" width="700" />
</p>

---

## 12. Componentes

Todos os componentes seguem os mesmos tokens: cantos arredondados, cores com função fixa e texto sempre legível sobre o preenchimento.

| Componente | Especificação | Quando usar |
| --- | --- | --- |
| **Botão primário** | Altura 48 px, formato pílula, fundo ![#14653F](https://img.shields.io/badge/%2314653F-14653F?style=flat-square) `#14653F`, texto branco. Desabilitado: opacidade 45%. | Ação principal da tela (um por contexto). |
| **Botão "Postar" / "Doar"** | Mesmo formato. Desabilitado fica no verde fosco; **habilitado** vira ![#22C55E](https://img.shields.io/badge/%2322C55E-22C55E?style=flat-square) `#22C55E` com texto escuro. | Enviar quando o formulário está válido. |
| **Botão secundário** | Altura 48 px, pílula, fundo `--pz-surface-2`, texto `--pz-ink`. | Ações de apoio ("Voltar", "Cancelar"). |
| **Botão de urgência** | Pílula, fundo ![#E5383B](https://img.shields.io/badge/%23E5383B-E5383B?style=flat-square) `#E5383B`, texto branco em negrito. | Exclusão e ações irreversíveis, com moderação. |
| **Filtro (pílula)** | Altura 40 px, pílula, fundo `--pz-surface-2`, texto suave. **Ativo:** fundo Verde Pague Zero e texto branco. Mercado e Drogaria usam suas cores de categoria. | Filtrar a lista de anúncios. |
| **Tarja de validade** | Pílula, texto de 0,85 rem em negrito. Cor pela [escala de validade](#23-escala-de-validade-as-tarjas), sempre com o número de dias em texto. | Sobre cada anúncio. |
| **Voucher** | Fundo ![#2F5DFF](https://img.shields.io/badge/%232F5DFF-2F5DFF?style=flat-square) `#2F5DFF`, texto branco, raio 10 px, código em fonte monoespaçada. | Comprovante da reserva e da retirada. |
| **Campo de formulário** | Rótulo em maiúsculas pequenas (0,85 rem, peso 600, texto suave); campo com fundo `--pz-field-bg`. **Erro:** borda e mensagem em ![#E5383B](https://img.shields.io/badge/%23E5383B-E5383B?style=flat-square) `#E5383B`. | Cadastros, login, anúncio. |
| **Caixa de erro** | Raio 16 px, fundo vermelho a 12% de opacidade, texto ![#E5383B](https://img.shields.io/badge/%23E5383B-E5383B?style=flat-square) `#E5383B`. | Falhas e validações. |
| **Caixa informativa** | Raio 16 px, fundo `--pz-surface-2`, texto suave. | Avisos neutros. |
| **Aviso rápido (toast)** | Pílula de vidro, 32 px acima da base, aparece e some sozinho. | Confirmações ("Reserva feita"). |
| **Selo de notificação** | Círculo de 16 px, cor de Perigo, número em branco. | Notificações não lidas no sino. |
| **Cabeçalho** | Vidro; pílula flutuante no retrato, barra no topo na paisagem. Marca à esquerda, conta e sino à direita. | Todas as páginas. |
| **Menu de navegação** | Vidro; botões redondos de 52 px e uma "ilha" central, flutuando sobre o conteúdo. | Todas as páginas. |
| **Ícones** | Estilo simples e minimalista (traço), herdando a cor do texto do contexto. | Reconhecimento rápido das ações. |

<!-- COLE_AQUI: captura dos componentes (botões, filtros, tarjas, voucher, campos, caixas) -->
<p align="center">
  <img src="COLE_AQUI_O_LINK_DA_IMAGEM" alt="Componentes padrão: botões, filtros, tarjas, voucher, campos e caixas de mensagem" width="700" />
</p>

---

## 13. Telas (protótipos de alta fidelidade)

As telas abaixo seguem este template.

### Entrada: login e cadastros
Login e cadastro dos três perfis (pessoa, entidade parceira e estabelecimento), com o ícone animado em destaque.

<p align="center"><img src="COLE_AQUI_O_LINK_DA_IMAGEM" alt="Tela de login e cadastro" width="700" /></p>

### Home
Grade de anúncios com filtros Mercado e Drogaria, carrossel de destaques, tarjas de validade e menu flutuante.

<p align="center"><img src="COLE_AQUI_O_LINK_DA_IMAGEM" alt="Tela Home" width="700" /></p>

### Anúncio e loja do estabelecimento
Detalhe do produto, perfil público e loja do estabelecimento.

<p align="center"><img src="COLE_AQUI_O_LINK_DA_IMAGEM" alt="Tela de anúncio e loja do estabelecimento" width="700" /></p>

### Reservas, voucher e histórico
Carrinho de reservas, voucher em azul e histórico.

<p align="center"><img src="COLE_AQUI_O_LINK_DA_IMAGEM" alt="Tela de reservas, voucher e histórico" width="700" /></p>

### Doar (retirada)
Validação do voucher na retirada, sem acesso a dados pessoais do beneficiário.

<p align="center"><img src="COLE_AQUI_O_LINK_DA_IMAGEM" alt="Tela Doar" width="700" /></p>

### Notificações
Lista e pop-up de notificações.

<p align="center"><img src="COLE_AQUI_O_LINK_DA_IMAGEM" alt="Tela de notificações" width="700" /></p>

### Conta
Visualização, edição e exclusão da conta.

<p align="center"><img src="COLE_AQUI_O_LINK_DA_IMAGEM" alt="Tela de conta" width="700" /></p>

### Painel do estabelecimento e gerência de produtos
Cadastro de produtos, quantidades, validade e relatórios.

<p align="center"><img src="COLE_AQUI_O_LINK_DA_IMAGEM" alt="Painel do estabelecimento" width="700" /></p>

### Dashboard do estabelecimento (página pública e editor)
Página do estabelecimento e editor com cor de destaque personalizável, modo escuro e vidro.

<p align="center"><img src="COLE_AQUI_O_LINK_DA_IMAGEM" alt="Dashboard do estabelecimento" width="700" /></p>

---

## 14. Tokens CSS para implementação

Esta é a referência única para o front-end (C#/Razor com CSS em `wwwroot`). **Nenhuma cor de marca é redefinida no modo escuro**; só os neutros e os "tons para texto".

```css
:root {
  /* ---------- Marca ---------- */
  --pz-green-900:  #0E4A32;   /* hover / pressionado */
  --pz-green-700:  #14653F;   /* COR PRIMÁRIA (marca, botões, cabeçalho) */
  --pz-green-600:  #1B8A5A;   /* cor do logo estático */
  --pz-green-vivid:#22C55E;   /* sucesso / ação habilitada */
  --pz-green-400:  #4CB784;   /* verde para texto e ícone no escuro */
  --pz-green-100:  #E4F5EC;   /* fundo suave */
  --pz-green-50:   #F2FAF6;   /* fundo mais suave */

  --pz-primary:       var(--pz-green-700);
  --pz-primary-hover: var(--pz-green-900);
  --pz-primary-ink:   #FFFFFF;
  --pz-primary-text:  var(--pz-green-700);   /* verde usado como texto/ícone */

  /* ---------- Categorias ---------- */
  --pz-mercado:       #F5B700;
  --pz-mercado-ink:   #362700;
  --pz-drogaria:      #FF7A00;
  --pz-drogaria-ink:  #361C00;
  --pz-star:          #F5B700;

  /* ---------- Validade (tarjas) ---------- */
  --pz-tarja-longe:   #F5B700;   /* mais de 1 mês */
  --pz-tarja-media:   #FF7A00;   /* 6 a 30 dias */
  --pz-tarja-perto:   #E5383B;   /* até 5 dias */

  /* ---------- Voucher ---------- */
  --pz-voucher-bg:      #2F5DFF;
  --pz-voucher-bg-dark: #1E3FB0;
  --pz-voucher-ink:     #FFFFFF;
  --pz-blue-700:        #1E3FB0;
  --pz-blue-100:        #DCE4FF;
  --pz-blue-text:       #1E3FB0;   /* azul usado como texto/ícone */

  /* ---------- Estados ---------- */
  --pz-danger:        #E5383B;

  /* ---------- Neutros (modo claro) ---------- */
  --pz-bg:         #FFFFFF;
  --pz-surface:    #F2F2F2;
  --pz-surface-2:  #E8E8E8;
  --pz-field-bg:   #F2F2F2;
  --pz-border:     #E2E2E2;
  --pz-ink:        #12211A;
  --pz-ink-soft:   #4C5C54;

  /* ---------- Vidro ---------- */
  --pz-glass-bg:        rgba(255, 255, 255, 0.55);
  --pz-glass-border:    rgba(255, 255, 255, 0.65);
  --pz-glass-highlight: rgba(255, 255, 255, 0.9);
  --pz-glass-blur:      18px;
  --pz-glass-shadow:    0 8px 32px rgba(18, 33, 26, 0.14);

  /* ---------- Tipografia ---------- */
  --pz-font-body:    Roboto, 'Noto Sans', 'Droid Sans', system-ui, -apple-system, 'Segoe UI', Arial, sans-serif;
  --pz-font-display: var(--pz-font-body);
  --pz-font-mono:    'IBM Plex Mono', 'Courier New', monospace;   /* só no código do voucher */
  --pz-fs-xs: 0.85rem;  --pz-fs-sm: 0.98rem;  --pz-fs-md: 1.1rem;
  --pz-fs-lg: 1.32rem;  --pz-fs-xl: 1.72rem;  --pz-fs-xxl: 2.3rem;

  /* ---------- Espaçamento, raios e sombras ---------- */
  --pz-space-1: 4px;  --pz-space-2: 8px;  --pz-space-3: 12px; --pz-space-4: 16px;
  --pz-space-5: 24px; --pz-space-6: 32px; --pz-space-7: 48px;
  --pz-radius-sm: 10px; --pz-radius-md: 16px; --pz-radius-lg: 24px; --pz-radius-pill: 999px;
  --pz-shadow-sm: 0 2px 8px rgba(18, 33, 26, 0.08);
  --pz-shadow-md: 0 6px 20px rgba(18, 33, 26, 0.12);

  /* ---------- Layout ---------- */
  --pz-admin-width: 25%;
  --pz-home-width:  75%;
  --pz-menu-height: 72px;

  /* ---------- Dashboard: cor de destaque (padrão = verde da marca) ---------- */
  --color-accent:          #14653F;
  --color-accent-dark:     #104F31;   /* canais RGB x 0,78 (calculado) */
  --color-accent-ink:      #FFFFFF;     /* calculado pelo maior contraste */
  --color-accent-rgb:      20, 101, 63;
  --color-accent-dark-rgb: 16, 79, 49;
}

/* ---------- Modo escuro: SOMENTE neutros e tons para texto ---------- */
[data-theme="dark"] {
  --pz-bg:         #000000;
  --pz-surface:    #1C1C1C;
  --pz-surface-2:  #282828;
  --pz-field-bg:   #121212;
  --pz-border:     #3A3A3A;
  --pz-ink:        #EDEDED;
  --pz-ink-soft:   #A0A0A0;

  --pz-green-100:  #163425;     /* tintas de fundo escurecem */
  --pz-green-50:   #10261A;
  --pz-primary-text: var(--pz-green-400);   /* verde como texto no escuro */
  --pz-blue-text:    #6C8CFF;          /* azul como texto no escuro */
  --pz-blue-100:     rgba(108, 140, 255, 0.22);

  --pz-glass-bg:        rgba(20, 20, 20, 0.55);
  --pz-glass-border:    rgba(255, 255, 255, 0.12);
  --pz-glass-highlight: rgba(255, 255, 255, 0.08);
  --pz-glass-shadow:    0 8px 32px rgba(0, 0, 0, 0.6);
}

@media (prefers-reduced-motion: reduce) {
  * { animation-duration: 0.01ms !important; transition-duration: 0.01ms !important; }
}
```

---

