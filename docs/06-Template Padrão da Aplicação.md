<p align="center">
  <!-- LOGO DO PROJETO: substitua COLE_AQUI_O_LINK_DA_IMAGEM pelo link da imagem do logo -->
  <img src="COLE_AQUI_O_LINK_DA_IMAGEM" alt="Logo do PagueZero" width="200" />
</p>

# Template Padrão da Aplicação

<span style="color:red">Pré-requisitos: <a href="2-Especificação do Projeto.md"> Especificação do Projeto</a></span>, <a href="3-Projeto de Interface.md"> Projeto de Interface</a>, <a href="4-Metodologia.md"> Metodologia</a>

Layout padrão da aplicação que será utilizado em todas as páginas com a definição de identidade visual, aspectos de responsividade e iconografia.


## Orientação retrato em dispositivos móveis - Smartphone
<img width="1356" height="1288" alt="Template padrão retrato" src="https://github.com/user-attachments/assets/8ec861ff-4a04-47ac-9268-e1a2092fa465" />

## Orientação paisagem em dispositivos móveis - Tablet
<img width="1356" height="864" alt="Template padrão tablet" src="https://github.com/user-attachments/assets/051e42b6-2f69-4a07-adf5-0087da149633" />

## Orientação paisagem em desktop
<img width="1356" height="864" alt="Template padrão desktop" src="https://github.com/user-attachments/assets/18bf9799-b6fa-46f8-98a0-907b19cc5af1" />

## Paleta de Cores

A identidade visual da aplicação utiliza uma paleta de cores baseada principalmente em tons de **verde**, complementados por cores quentes para destacar informações importantes e situações de atenção.

A escolha das cores não é apenas estética: cada cor foi selecionada para provocar uma **sensação específica** no usuário e para **reforçar a proposta do PagueZero** (distribuição de alimentos e bens, combate ao desperdício e consumo consciente).

### 🎯 Sentimento que queremos transmitir

Ao abrir a aplicação, o usuário deve sentir:

- **Confiança:** a plataforma lida com alimentos e doações, então o usuário precisa sentir que é um ambiente seguro e sério.
- **Esperança e acolhimento:** a proposta envolve ajudar pessoas e reduzir desperdício, então o visual deve ser positivo e receptivo, nunca frio ou burocrático.
- **Clareza de ação:** o usuário deve entender rapidamente o que é seguro, o que exige atenção e o que é urgente.
- **Urgência sem pânico:** itens próximos do vencimento precisam chamar a atenção, mas sem causar ansiedade.

### 🟢 Cores principais

| Cor             | Código HEX | Utilização                |
| --------------- | ---------- | ------------------------- |
| Verde Esmeralda | `#1B8A5A`  | Cor primária da aplicação |
| Verde Menta     | `#22C55E`  | Cor de apoio e destaque   |

**Significado:**
O verde está associado à **renovação, sustentabilidade e consumo consciente**, reforçando a proposta da aplicação e sua relação com práticas sustentáveis.

#### Psicologia das cores principais

| Cor             | Sentimento psicológico                                      | Por que foi escolhida                                                                                                              |
| --------------- | ----------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| Verde Esmeralda | Confiança, estabilidade, segurança, credibilidade, equilíbrio | É um verde mais escuro e profundo, que transmite seriedade. Usado em cabeçalhos, menus e botões principais para dar identidade e passar segurança ao usuário. |
| Verde Menta     | Frescor, energia, vitalidade, otimismo, ação positiva       | É um verde mais vivo e claro. Usado em confirmações, estados de sucesso e destaques, sinalizando que algo deu certo ou que está tudo bem. |

**Relação com a escolha do tema:**

- O verde é a cor universal da **natureza, da saúde e dos alimentos frescos**, o que conecta imediatamente o visual ao tema de distribuição de alimentos.
- Remete à ideia de **ciclo e renovação**: dar uma nova utilidade ao que seria desperdiçado.
- É culturalmente associado a **"pode seguir"** (semáforo e botões de confirmação), o que facilita a navegação.
- É uma cor **calmante**, que reduz a tensão visual e transmite acolhimento, adequada para um público que pode estar em situação de necessidade.

### 🟡🔴 Cores de apoio

| Cor            | Código HEX | Utilização                               |
| -------------- | ---------- | ---------------------------------------- |
| Amarelo Ocre   | `#F5C747`  | Alertas e informações que exigem atenção |
| Vermelho Suave | `#E74C3C`  | Situações de urgência ou alerta          |

**Significado:**
O amarelo e o vermelho são cores quentes utilizadas para **atrair a atenção imediata** e sinalizar estados de urgência temporal, mantendo uma comunicação visual clara e sem gerar pânico excessivo.

#### Psicologia das cores de apoio

| Cor            | Sentimento psicológico                              | Por que foi escolhida                                                                                                                                         |
| -------------- | --------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Amarelo Ocre   | Atenção, cautela, calor, otimismo                   | O tom ocre (mais terroso, menos neon) chama a atenção sem agredir a vista e remete a algo quente e humano. Indica "fique atento", sem alarmar.               |
| Vermelho Suave | Urgência, importância, necessidade de ação imediata | O vermelho é a cor com maior poder de atenção. Foi escolhido em versão **suave** (levemente alaranjada) para sinalizar urgência sem gerar medo ou pânico.   |

**Relação com a escolha do tema:**

- No contexto de alimentos, o tempo é um fator crítico. As cores de apoio formam uma **escala de urgência temporal** baseada no semáforo, que o usuário já conhece.
- Amarelo e vermelho também são cores ligadas ao **apetite e à comida**, o que combina com o tema sem destoar do restante da identidade.

#### Escala de urgência (semáforo de validade)

| Estado                 | Cor                      | Mensagem ao usuário                  |
| ---------------------- | ------------------------ | ------------------------------------ |
| Dentro do prazo        | 🟢 Verde (`#1B8A5A` / `#22C55E`) | Tudo certo, pode prosseguir          |
| Próximo do vencimento  | 🟡 Amarelo Ocre (`#F5C747`)      | Atenção, vale agir logo              |
| Urgente / vence hoje   | 🔴 Vermelho Suave (`#E74C3C`)    | Ação imediata necessária             |

### 🎨 Harmonia cromática: cores relacionadas ou opostas?

A paleta combina **dois tipos de harmonia**, cada um com uma função diferente:

1. **Harmonia análoga / monocromática (entre os verdes):**
   - Verde Esmeralda (≈154°) e Verde Menta (≈142°) ficam lado a lado na roda de cores, pois são da mesma família.
   - Isso gera **unidade, suavidade e coerência** visual. É a base da interface, usada em boa parte das telas.
2. **Harmonia complementar dividida (verde x vermelho):**
   - O complemento do verde (oposto na roda) fica na região do vermelho/magenta (≈334°). O Vermelho Suave (≈6°) está muito próximo dessa região.
   - Por ser oposto ao verde, o vermelho **contrasta fortemente** com o fundo verde da interface, e por isso é ideal para alertas: ele salta aos olhos imediatamente.
3. **Amarelo como cor de transição:**
   - O amarelo (≈44°) fica entre o verde e o vermelho na roda e funciona como **ponte**: mais quente que o verde, menos intenso que o vermelho. É o nível intermediário de atenção.

**Resumo da estratégia:** as cores **relacionadas** (verdes) constroem a identidade e o conforto; as cores **opostas/contrastantes** (vermelho e amarelo) são reservadas para momentos que exigem atenção. Como os alertas aparecem pouco, ao surgirem eles têm muito mais impacto.

#### Diagrama da roda de cores

```mermaid
%%{init: {'theme':'base','themeVariables': {'pie1':'#E74C3C','pie2':'#F5C747','pie3':'#B8D368','pie4':'#83D368','pie5':'#22C55E','pie6':'#1B8A5A','pie7':'#68B8D3','pie8':'#6883D3','pie9':'#8368D3','pie10':'#B868D3','pie11':'#D368B8','pie12':'#D36883','pieStrokeColor':'#ffffff','pieOuterStrokeWidth':'0px','pieSectionTextColor':'#00000000','pieLegendTextSize':'14px'}}}%%
pie showData false
    title Roda de cores do PagueZero (12 setores de 30 graus)
    "Vermelho Suave E74C3C (6 graus)" : 12.0
    "Amarelo Ocre F5C747 (44 graus)" : 11.99
    "Verde-limão (60-90)" : 11.98
    "Verde-limão (90-120)" : 11.97
    "Verde Menta 22C55E (142 graus)" : 11.96
    "Verde Esmeralda 1B8A5A (154 graus)" : 11.95
    "Ciano (180-210)" : 11.94
    "Azul (210-240)" : 11.93
    "Azul-violeta (240-270)" : 11.92
    "Violeta (270-300)" : 11.91
    "Magenta (300-330)" : 11.9
    "Rosa/complemento do verde (330-360)" : 11.89
```

Cada fatia é um setor de 30° da roda de cores. As quatro cores do projeto aparecem nas suas cores reais. O Verde Esmeralda (150°-180°) tem como oposto a região 330°-360°, vizinha ao Vermelho Suave, que por isso contrasta forte com o verde.

#### Diagrama de relações entre as cores

```mermaid
flowchart LR
    subgraph ANALOGAS["Harmonia análoga (identidade)"]
        A["Verde Esmeralda<br/>#1B8A5A<br/>Confiança"]
        B["Verde Menta<br/>#22C55E<br/>Energia e sucesso"]
    end
    subgraph CONTRASTE["Cores de contraste (alertas)"]
        C["Amarelo Ocre<br/>#F5C747<br/>Atenção"]
        D["Vermelho Suave<br/>#E74C3C<br/>Urgência"]
    end
    A --- B
    A -. "oposto na roda" .- D
    C -. "transição" .- A
    C --- D

    style A fill:#1B8A5A,color:#ffffff,stroke:#ffffff
    style B fill:#22C55E,color:#1F2937,stroke:#ffffff
    style C fill:#F5C747,color:#1F2937,stroke:#ffffff
    style D fill:#E74C3C,color:#ffffff,stroke:#ffffff
```

### ⚖️ Proporção de uso das cores

Para manter o equilíbrio visual, recomenda-se a regra **60-30-10**:

| Proporção | Cor                         | Onde aparece                                                   |
| --------- | --------------------------- | -------------------------------------------------------------- |
| 60%       | Neutras (branco e cinzas)   | Fundos, áreas de leitura, cartões                              |
| 30%       | Verde Esmeralda             | Cabeçalho, menu lateral, botões principais                     |
| 10%       | Menta, Amarelo e Vermelho   | Destaques, confirmações, alertas e indicadores de urgência     |

> As cores neutras sugeridas (por exemplo, branco `#FFFFFF`, cinza claro `#F3F4F6` e texto escuro `#1F2937`) devem ser confirmadas pela equipe.

### ♿ Acessibilidade e contraste

Contraste aproximado entre cor de fundo e cor do texto (pela fórmula da WCAG; o mínimo recomendado é **4,5:1** para texto normal e **3:1** para texto grande ou em negrito):

| Fundo           | Texto recomendado            | Contraste | Observação                                              |
| --------------- | ---------------------------- | --------- | ------------------------------------------------------- |
| Verde Esmeralda | Branco `#FFFFFF`             | ≈ 4,35:1  | Ideal para texto em negrito ou tamanho maior            |
| Verde Menta     | Texto escuro `#1F2937`       | ≈ 6,44:1  | Não usar texto branco (≈ 2,28:1, contraste insuficiente) |
| Amarelo Ocre    | Texto escuro `#1F2937`       | ≈ 9,19:1  | Não usar texto branco (≈ 1,60:1)                        |
| Vermelho Suave  | Branco `#FFFFFF`             | ≈ 3,82:1  | Usar em textos de botão em negrito                      |

Além disso, os alertas **nunca dependem apenas da cor**: devem vir acompanhados de **ícone e texto** (ex.: "Vence hoje"), para que usuários com daltonismo também entendam a informação.

#### Representação visual da paleta

<img width="350" height="300" alt="WhatsApp Image 2026-09-14 at 21 15 27" src="https://github.com/user-attachments/assets/dba0ace6-83b7-4973-941b-f6a43111f334" />

## Padrão Visual dos Componentes

Os **botões** possuem formato arredondado e destaque visual de acordo com sua função. Os **ícones** seguem um estilo simples e minimalista, facilitando o reconhecimento das ações.

Também foi padronizado o **campo de pesquisa** e os elementos de **caixas de mensagem**, mantendo a mesma identidade visual em todas as páginas.

<img width="700" height="65" alt="WhatsApp Image 2026-09-14 at 22 33 52" src="https://github.com/user-attachments/assets/ac3f2cd3-e0c3-494c-913c-f84e2d3c5479" />

| Componente         | Cor / estilo                          | Sentimento e função                                        |
| ------------------ | ------------------------------------- | ---------------------------------------------------------- |
| Botão primário     | Verde Esmeralda, texto branco         | Confiança; ação principal da tela                          |
| Botão de urgência  | Vermelho Suave, texto branco          | Ação imediata; usado com moderação                         |
| Caixa de sucesso   | Verde Menta                           | Confirmação de que a ação deu certo                        |
| Caixa de atenção   | Amarelo Ocre                          | Aviso que merece leitura, sem alarme                       |
| Caixa de urgência  | Vermelho Suave                        | Situação crítica ou prazo curto                            |
| Ícones             | Estilo simples e minimalista          | Reconhecimento rápido das ações                            |
| Campo de pesquisa  | Fundo claro e borda arredondada       | Convida o usuário a buscar, com aparência leve e acolhedora |

**Não se esqueça de:**
- Definir padrão de cores: definir as cores principais (primárias) e as cores de apoio (secundárias) apresentando a palheta de cores em formato visual e justificando as escolhas (se tiver dúvidas, pesquise mais sobre a teoria das cores)
- Definir layout padrão e reutilizável: desenvolver um layout base único, que será reutilizado em todas as páginas da aplicação.
- Definir logo da solução proposta 
- Definir padrão visual dos componentes: botões, ícones, caixas de mensagens etc.

> **Links Úteis**:
>
> - [CSS Website Layout (W3Schools)](https://www.w3schools.com/css/css_website_layout.asp)
> - [Website Page Layouts](http://www.cellbiol.com/bioinformatics_web_development/chapter-3-your-first-web-page-learning-html-and-css/website-page-layouts/)
> - [Perfect Liquid Layout](https://matthewjamestaylor.com/perfect-liquid-layouts)
> - [How and Why Icons Improve Your Web Design](https://usabilla.com/blog/how-and-why-icons-improve-you-web-design/)
