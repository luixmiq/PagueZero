# Arquitetura da Solução

## Diagrama de Classes

O diagrama de classes é o artefato fundamental que dita a estrutura orientada a objetos do sistema. A construção deste diagrama seguiu um processo iterativo e validado pela equipe:

1. **Análise e Extração:** Inicialmente, extraímos as entidades principais a partir da leitura e interpretação dos Requisitos Funcionais, delegando quais classes, métodos e atributos seriam o núcleo da aplicação.
2. **Modelagem:** Utilizamos o Lucidchart para transpor essas ideias para a notação UML, adicionando atributos e comportamentos complementares visando facilitar o desenvolvimento das regras de negócio.
3. **Validação de Relacionamentos:** Após a primeira versão, fizemos um repasse crítico de todas as classes. Interligamos as entidades e questionamos a necessidade real de cada método/atributo, refinando o modelo para que ficasse enxuto, preciso e livre de ambiguidades.

Abaixo, apresentamos o resultado final desta modelagem:


```mermaid
classDiagram
    class Cliente {
        -id : int
        -tipo : TipoCliente
        -cpf? : string
        -cnpj? : string
        -nome : string
        -email : string  
        -senha : string
        -endereco : Endereco
        -telefone : string
        -carrinho : Produto[*]
        
        +CadastrarCliente() void
        +AlterarCliente() void
        +ExcluirCliente() void
        +VisualizarCliente() void
        +AdicionarProduto() void
        +RemoverProduto() void
        +ConfirmarPedido() void
        
    }

    class Endereco <<ValueObject>>{
        -Rua : string
        -Bairro : string
        -Numero : int 
        -Cidade : string
        -Estado : string 
}

    class TipoCliente <<enum>> {
        pessoaFisica : string
        ONG : string
}

    class Estabelecimento {
        -id : int
        -cnpj : string
        -nome: string
        -email : string
        -senha : string
        -endereco : Endereco
        -telefone : string
        -nota : double

        +CadastrarEstabelecimento() void
        +AlterarEstabelecimento() void
        +ExcluirEstabelecimento() void
        +VisualizarEstabelecimento() void
        +AvaliarEstabelecimento() void
}

    class Produto {
        -id : int
        -descricao : string
        -dataVencimento : Date
        -Categoria : string
        -Quantidade : int
        -regraRetirada : string

        +CadastrarProduto() void
        +AlterarProduto()void
        +ExcluirProduto()void
        +VisualizarProduto() void
        +ConferirValidade() void
    }

       class Notificacao {
        -id : string
        -titulo : string
        -texto : string

        +Notificar() void

    }

    class Voucher {
        -id : int
        -quantidade: int
        -criadoEm : DateTime 
        -expiraEm : DateTime 
        -status : StatusVoucher

        +GerarVouncher() void
        +ExcluirVoucher() void
        +VerificarStatus() string
        +AlterarStatus() void
    }

    class StatusVoucher <<enum>>{
        ATIVO : string
        RESGATADO : string
        EXPIRADO : string
        CANCELADO : string
}

    Cliente "1" *-- "1" TipoCliente
    Cliente "1" *-- "1" Endereco
    Estabelecimento "1" *-- "1" Endereco
    Estabelecimento "1" *-- "0..*" Produto
    Produto "0..*" -- "0..*" Cliente
    Produto "1" o-- "0..*" Voucher
    Voucher "1" *-- "1" StatusVoucher
    Cliente "1" -- "0..*" Notificacao : Recebe/Manda
    Estabelecimento "1" -- "0..*" Notificacao : Recebe/Manda
```


## Modelo ER (Projeto Conceitual)

O Diagrama ER representa como as entidades (coisas, objetos) se relacionam entre si na aplicação interativa, como guia para a criação do Banco de Dados.

```mermaid
classDiagram
    class Usuario {
        -id : int
        -nomeUsuario : String
        -email : String
        -senha : String
        -telefone : String
        -dataCri : DateTime
        -tipoConta : Enum
        -cpf : String
        -cnpj : String
        -nomeCompleto : String
        -endereco : Endereco
    }

    class Endereco {
        -cep : String
        -rua : String
        -bairro : String
        -cidade : String
        -estado : String
        -numero : int
    }

    class Notificacao {
        -id : String
        -titulo : String
        -texto : String
    }

    class Produto {
        -id : int
        -descricao : String
        -estabelecimento : String
        -dataVencimento : Date
        -categoria : Enum
        -quantidade : int
        -regraRetirada : int
    }

    class Voucher {
        -id : int
        -numero : int
        -criadoEm : DateTime
        -expiraEm : DateTime
        -atualizadoEm : DateTime
        -status : Enum
        -avisoExp : Boolean
    }

    class Carrinho {
        -id : int
        -item : Produto
        -codItem : Voucher
    }

    Usuario "1" *-- "1" Endereco : Possui
    Usuario "1" -- "1" Carrinho : Possui
    Notificacao "1..*" -- "1..*" Produto : Compoe
    Produto "1" -- "1..*" Voucher : Possui
    Carrinho "1..*" -- "1..*" Produto : Possui
```

```mermaid

erDiagram
    CLIENTE ||--|| ENDERECO : possui
    ESTABELECIMENTO ||--|| ENDERECO : possui
    ESTABELECIMENTO ||--o{ PRODUTO : anuncia
    ITEM_CARRINHO }o--|| PRODUTO : referencia
    CLIENTE ||--o{ ITEM_CARRINHO : possui
    PRODUTO ||--o{ VOUCHER : possui
    CLIENTE ||--o{ NOTIFICACAO : recebe
    ESTABELECIMENTO ||--o{ NOTIFICACAO : recebe

    CLIENTE {
        int id PK
        string nome
        string email
        string senha
        string telefone
        string tipoConta
        string cpf
        string cnpj
    }

    ESTABELECIMENTO {
        int id PK
        string cnpj
        string nome
        string email
        string senha
        string telefone
        double nota
}

    ENDERECO {
        int id PK
        string cep
        string rua
        string bairro
        string cidade
        string estado
        int numero
    }

    ITEM_CARRINHO {
        int id_produto PK
        int id_cliente PK
}

    PRODUTO {
        int id PK
        string descricao
        date dataVencimento
        string categoria
        int quantidade
        int regraRetirada
    }

    VOUCHER {
        int id PK
        int quantidade
        date criadoEm
        date expiraEm
        string status
    }

    NOTIFICACAO {
        string id PK
        string titulo
        string texto
    }
```

## Projeto da Base de Dados (Projeto Lógico)

O projeto da base de dados corresponde à representação das entidades e relacionamentos identificadas no Modelo ER, no formato de tabelas, com colunas e chaves primárias/estrangeiras necessárias para representar corretamente as restrições de integridade.

```mermaid
classDiagram
    class Clientes {
        -id : string
        -tipo : Enum
        -nome : string
        -email : string
        -senhaHash : string
        -documento : string
        -telefone : string
        -foto : string
        -tourVisto : boolean
        -criadoEm : DateTime
    }

    class Estabelecimentos {
        -id : string
        -tipo : Enum
        -razaoSocial : string
        -email : string
        -senhaHash : string
        -cnpj : string
        -telefone : string
        -foto : string
        -endereco : Endereco
        -tourVisto : boolean
        -criadoEm : DateTime
    }

    class Endereco {
        -cep : string
        -logradouro : string
        -numero : int
        -bairro : string
        -cidade : string
        -estado : string
    }

    class Anuncios {
        -id : string
        -estabelecimentoId : string
        -nome : string
        -categoria : string
        -imagem : string
        -qtdTotal : int
        -qtdMaxCliente : int
        -vencimento : DateTime
        -localRetirada : string
        -regraRetirada : array
        -observacoes : string
        -status : string
    }

    class Vouchers {
        -id : string
        -numero : int
        -anuncioId : string
        -clienteId : string
        -criadoEm : DateTime
        -expiraEm : DateTime
        -status : string
    }

    class Carrinho {
        -id : string
        -clienteId : string
        -anuncioId : string
        -reservado : boolean
        -voucherId : string
    }

    class Avaliacoes {
        -id : string
        -estabelecimentoId : string
        -clienteId : string
        -estrelas : int
        -data : DateTime
        -editadaEm : DateTime
    }

    class Notificacoes {
        -id : string
        -destinatarioId : string
        -destinatarioTipo : Enum
        -tipo : string
        -mensagem : string
        -lida : boolean
        -data : DateTime
    }

    Estabelecimentos "1" *-- "1" Endereco : Possui
    Estabelecimentos "1" --> "0..*" Anuncios : Cria/Publica
    Estabelecimentos "1" --> "0..*" Avaliacoes : Recebe
    Estabelecimentos "1" --> "0..*" Notificacoes : Recebe
    Estabelecimentos "1" ..> "0..*" Vouchers : Le/Valida (derivado via Anuncios)

    Clientes "1" --> "0..*" Carrinho : Adiciona
    Clientes "1" --> "0..*" Vouchers : Cria/Reserva
    Clientes "1" --> "0..*" Avaliacoes : Escreve
    Clientes "1" --> "0..*" Notificacoes : Recebe

    Anuncios "1" --> "0..*" Vouchers : Gera
    Anuncios "1" --> "0..*" Carrinho : Contem

    Vouchers "0..1" --> "0..1" Carrinho : Vincula
```

```mermaid

erDiagram
    CLIENTE ||--|| ENDERECO : possui
    ESTABELECIMENTO ||--|| ENDERECO : possui
    ESTABELECIMENTO ||--o{ PRODUTO : anuncia
    ITEM_CARRINHO }o--|| PRODUTO : referencia
    CLIENTE ||--o{ ITEM_CARRINHO : possui
    PRODUTO ||--o{ VOUCHER : possui
    CLIENTE ||--o{ NOTIFICACAO : recebe
    ESTABELECIMENTO ||--o{ NOTIFICACAO : recebe

    CLIENTE {
        int id_cliente PK
        string nome
        string email
        string senha
        string telefone
        string tipoConta
        string cpf
        string cnpj
        int id_endereco FK
    }

    ESTABELECIMENTO {
        int id_estabelecimento PK
        string cnpj
        string nome
        string email
        string senha
        string telefone
        double nota
        int id_endereco FK
}

    ENDERECO {
        int id_endereco PK
        string cep
        string rua
        string bairro
        string cidade
        string estado
        int numero
    }

    ITEM_CARRINHO {
        int id_produto PK, FK
        int id_cliente PK, FK
}

    PRODUTO {
        int id_produto PK
        string descricao
        date dataVencimento
        string categoria
        int quantidade
        int regraRetirada
        int id_estabelecimento FK
    }

    VOUCHER {
        int id PK
        int quantidade
        date criadoEm
        date expiraEm
        string status
        int id_produto FK
    }

    NOTIFICACAO {
        string id_notificacao PK
        string titulo
        string texto
        int id_cliente FK
        int id_estabelecimento FK
    }
```


## Consistência entre os Diagramas

Esta seção documenta a etapa de validação crítica citada no passo 3 do Diagrama de Classes, agora estendida aos três artefatos. Ela registra as divergências encontradas entre as revisões, para rastreabilidade da equipe.

**Diagrama de Classes → Modelo ER**
- O Modelo ER unifica `Usuario`, `Cliente`, `Estabelecimento` e `ClienteONG` em uma única entidade `Usuario`, usando `tipoConta` como discriminador (herança em tabela única). Decisão válida para o projeto conceitual, mas não estava explícita no Diagrama de Classes.
- O relacionamento `Compoe` liga `Notificacao` a `Produto` no ER, enquanto no Diagrama de Classes `Notificacao` só se relaciona com `Usuario` (Recebe/Manda) e `Voucher` (Gera). Nenhuma dessas duas relações originais aparece no ER.
- O relacionamento direto `Carrinho–Voucher` (Compoe) do Diagrama de Classes não existe no ER; no ER, a ligação passa apenas por `Produto`.
- A cardinalidade `Carrinho–Produto` diverge: `0..* : 1` no Diagrama de Classes contra `1..* : 1..*` (N:N) no ER.
- Nomenclatura dos relacionamentos diverge entre os dois artefatos (`Compoe`/`Pertence` viram `Possui` no ER).

**Modelo ER → Projeto da Base de Dados**
- O Projeto da Base de Dados resolve o método `AvEstabelecimento()` de `Cliente` (Diagrama de Classes), materializando-o como a coleção `avaliacoes`.
- `estabelecimentos 1 — 0..N vouchers` é declarado no projeto lógico, mas `vouchers` não possui `estabelecimentoId` como FK — a relação só existe de forma transitiva via `anuncioId → estabelecimentoId`. Foi marcada no UML acima como dependência derivada (seta tracejada), fora do padrão de FK direta usado nas demais relações.
- `notificacoes.destinatarioId` atende duas relações (`clientes recebe` e `estabelecimentos recebe`) sem um campo que identifique a qual coleção o destinatário pertence. Diferente de `avaliacoes`, que usa dois campos FK distintos para o mesmo caso. Foi adicionado `destinatarioTipo` no UML corrigido acima para sanar esse ponto.


## Tecnologias Utilizadas

### Linguagens
C#, HTML, CSS, Java Script, SQL

### Serviços Web
Lucid Chart, Pinterest, Google Imagens, IA`s (Gemini e ChatGPT para documentação)

### Frameworks
Bootstrap

### Bibliotecas
Chart.js

### IDEs de Desenvolvimento
Visual Studio

### Ferramentas
VS Code, Figma, Canvas e Google Vids

## Instruções

FALTA: Apresente também uma figura explicando como as tecnologias estão relacionadas ou como uma interação do usuário com o sistema vai ser conduzida, por onde ela passa até retornar uma resposta ao usuário.
