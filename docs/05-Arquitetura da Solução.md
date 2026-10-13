# Arquitetura da Solução

## Diagrama de Classes

O diagrama de classes é o artefato fundamental que dita a estrutura orientada a objetos do sistema. A construção deste diagrama seguiu um processo iterativo e validado pela equipe:

1. **Análise e Extração:** Inicialmente, extraímos as entidades principais a partir da leitura e interpretação dos Requisitos Funcionais, delegando quais classes, métodos e atributos seriam o núcleo da aplicação.
2. **Modelagem:** Utilizamos o Lucidchart para transpor essas ideias para a notação UML, adicionando atributos e comportamentos complementares visando facilitar o desenvolvimento das regras de negócio.
3. **Validação de Relacionamentos:** Após a primeira versão, fizemos um repasse crítico de todas as classes. Interligamos as entidades e questionamos a necessidade real de cada método/atributo, refinando o modelo para que ficasse enxuto, preciso e livre de ambiguidades.

Abaixo, apresentamos o resultado final desta modelagem:


```mermaid
classDiagram
    class Beneficiario {
        -id : int
        -cpf : string
        -nome : string
        -email : string  
        -senha : string
        -endereco : Endereco
        -telefone : string
        
        +CadastrarBeneficiario() void
        +AlterarBeneficiario() void
        +ExcluirBeneficiario() void
        +VisualizarBeneficiario() void
        +Login() void
        +Logout() void
    }

    class Endereco <<ValueObject>>{
        -Logradouro : string
        -Bairro : string
        -Numero : int 
        -Cidade : string
        -Estado : string 
}

    class Carrinho {
        -id : int
        -codigo : string

        +CriarCarrinho() void
        +ExcluirCarrinho() void
        +VisualizarCarrinho() void
        +AdicionarProduto() void
        +RemoverProduto() void
        +AtualizarCodigo() string
}

    class Estabelecimento {
        -id : int
        -cnpj : string
        -nome: string
        -perfil : PerfilEstabelecimento
        -email : string
        -senha : string
        -endereco : Endereco
        -telefone : string
        -nota : double

        +CadastrarEstabelecimento() void
        +AlterarEstabelecimento() void
        +ExcluirEstabelecimento() void
        +VisualizarEstabelecimento() void
        +Login() void
        +Logout() void
        +ReceberAvaliacao() double
}

    class PerfilEstabelecimento <<enum>> {
        Mercado : string
        Drogaria : string
}

    class Anuncio {
        -id : int
        -nome : string
        -descricao : string
        -status : StatusAnuncio
        -dataVencimento : Date
        -dataCadastro : Date
        -categoria : string
        -quantidade : int
        -limiteRetirada : int 
        -regraRetirada : string
        -imagem : string

        +CadastrarAnuncio() void
        +AlterarAnuncio()void
        +ExcluirAnuncio()void
        +VisualizarAnuncio() void
        +ConferirValidade() Date
        +BaixarEstoque() int
    }

    class StatusAnuncio <<enum>>{
        ATIVO : string
        DOADO : string
        VENCIDO : string
        CANCELADO : string
}

    class Produto {
        -id : int
        -quantidade : int
        -status : StatusProduto
        -dataResgatado : Date

        +CriarProduto() void
        +ExcluirProduto() void
        +VisualizarProduto() void    
        +AlterarProduto() void
        +ConfirmarResgate() void  
}

    class StatusProduto <<enum>>{
        SELECIONADO : string
        REMOVIDO : string
        VENCIDO : string
        RESGATADO : string
}

    class Notificacao {
        -id : string
        -titulo : string
        -texto : string
        -destinatarioBeneficiario? : Beneficiario
        -destinatarioEstabelecimento? : Estabelecimento
        -dataNotificacao : Date
        -visualizada: bool

        +CriarNotificacao() void
        +ExcluirNotificacao() void
        +VisualizarNotificacao() void
        +Notificar() void
    }

    class Avaliacao {
        -id : string
        -texto : string
        -nota : int
        -dataAvaliado : Date

        +CriarAvaliacao() void
        +EditarAvaliacao() void
        +ExcluirAvlaiacao() void
        +VisualizarAvaliacao() void
}    

    Beneficiario "1" *-- "1" Endereco : Compõe
    Beneficiario "1" *-- "1" Carrinho : Compõe
    Estabelecimento "1" *-- "1" Endereco : Compõe
    Estabelecimento "1" *-- "1" PerfilEstabelecimento : Compõe
    Anuncio "1" *-- "1" StatusAnuncio : Compõe
    Produto "1" *-- "1" StatusProduto : Compõe
    Estabelecimento "1" *-- "0..*" Anuncio : Possui/Pertence
    Anuncio "1" .. "0..*" Produto : Referência
    Carrinho "1" -- "0..*" Produto : Possui/Pertence
    Avaliacao "0..*" -- "1" Beneficiario : Escreve
    Avaliacao "0..*" -- "1" Estabelecimento : Recebe
    Avaliacao "0..*" -- "1" Anuncio : Referência
    Beneficiario "1" *-- "0..*" Notificacao : Recebe
    Estabelecimento "1" *-- "0..*" Notificacao : Recebe
```


## Modelo ER (Projeto Conceitual)

O Diagrama ER representa como as entidades (coisas, objetos) se relacionam entre si na aplicação interativa, como guia para a criação do Banco de Dados.

```mermaid

erDiagram
    BENEFICIARIO ||--|| ENDERECO : possui
    ESTABELECIMENTO ||--|| ENDERECO : possui
    ESTABELECIMENTO ||--o{ ANUNCIO : possui
    PRODUTO }o..|| ANUNCIO : referência
    BENEFICIARIO ||..o{ CARRINHO : possui
    PRODUTO }o..|| CARRINHO : contém
    BENEFICIARIO ||--o{ NOTIFICACAO : recebe
    ESTABELECIMENTO ||--o{ NOTIFICACAO : recebe
    AVALIACAO }o--|| BENEFICIARIO : escreve
    AVALIACAO }o--|| ESTABELECIMENTO : recebe
    AVALIACAO }o--|| ANUNCIO : referência

    BENEFICIARIO {
        int id PK
        string nome
        string cpf
        string email
        string senha
        string telefone
    }

    ESTABELECIMENTO {
        int id PK
        string cnpj
        string nome
        string perfil
        string email
        string senha
        string telefone
        double nota
}

    ENDERECO {
        int id PK
        string cep
        string logradouro
        string bairro
        string cidade
        string estado
        int numero
    }

    ANUNCIO {
        int id PK
        string nome
        string descricao
        string status
        Date dataVencimento
        Date dataCadastro 
        string categoria
        int quantidade
        int limiteRetirada
        string regraRetirada
        string imagem
    }

    PRODUTO {
        int id PK
        int quantidade
        string status
        Date dataResgatado
        
}

    CARRINHO {
        int id
        int codigo
    }

    NOTIFICACAO {
        string id PK
        string titulo
        string texto
        Date data
        bool visualizada
        
    }

    AVALIACAO {
        int id PK
        string texto
        int nota
        Date dataAvaliado
}
```

## Projeto da Base de Dados (Projeto Lógico)

O projeto da base de dados corresponde à representação das entidades e relacionamentos identificadas no Modelo ER, no formato de tabelas, com colunas e chaves primárias/estrangeiras necessárias para representar corretamente as restrições de integridade.

```mermaid

erDiagram
    BENEFICIARIO ||--|| ENDERECO : possui
    ESTABELECIMENTO ||--|| ENDERECO : possui
    BENEFICIARIO ||--|| CARRINHO : possui
    ESTABELECIMENTO ||--o{ ANUNCIO : anuncia
    PRODUTO }o--|| ANUNCIO : referência
    CARRINHO ||--o{ PRODUTO : contém
    BENEFICIARIO ||--o{ NOTIFICACAO : recebe
    ESTABELECIMENTO ||--o{ NOTIFICACAO : recebe
    BENEFICIARIO ||--o{ AVALIACAO : escreve
    ESTABELECIMENTO ||--o{ AVALIACAO : recebe
    ANUNCIO ||--o{ AVALIACAO : referência

    BENEFICIARIO {
        int id_beneficiario PK
        string nome
        string cpf
        string email
        string senha
        string telefone
        int id_endereco FK
    }

    ESTABELECIMENTO {
        int id_estabelecimento PK
        string cnpj
        string nome
        string perfil
        string email
        string senha
        string telefone
        double nota
        int id_endereco FK
}

    ENDERECO {
        int id_endereco PK
        string cep
        string logradouro
        string bairro
        string cidade
        string estado
        int numero
    }

    ANUNCIO {
        int id_anuncio PK
        string nome
        string descricao
        date data_vencimento
        date data_cadastrado
        string categoria
        int quantidade
        int limite_retirada
        string regraRetirada
        string imagem
        int id_estabelecimento FK
    }

    PRODUTO {
        int id_produto PK
        int quantidade_produto
        string status
        date data_resgatado
        int id_anuncio FK
        int id_carrinho FK
}

    CARRINHO {
        int id_carrinho PK
        string codigo
        int id_beneficiario FK
    }

    NOTIFICACAO {
        int id_notificacao PK
        string titulo
        string texto
        bool visualizada
        int id_beneficiario FK
        int id_estabelecimento FK
    }

    AVALIACAO {
        int id_avaliacao PK
        string texto
        itn nota
        date data_avaliado
        int id_beneficiario FK
        int id_estabelecimento FK
        int id_anuncio FK
}
```


## Lógica da Arquitetura

Os diagramas foram desenvolvidos com o objetivo de definir o funcionamento da lógica de negócio do projeto dentro da aplicação. Cada classe representa um elemento fundamental do sistema, incluindo suas características (atributos) e ações (métodos). 

- A classe Cliente acessa Produto através de duas classes assossiativas diferentes: ItemCarrinho e Voucher, sendo que cada um irá compor uma coleção diferente em Cliente. ItemCarrinho representa a intenção de reserva e possui um fluxo mais temporário, sendo acessado pelos métodos AdicionarProduto() e RemoverProduto(). Já o Voucher representa a confirmação do pedido e possui detalhes como a data de expiração, data de emissão, data de retirada (caso a doação seja feita) e codigo do pedido (não possui id próprio).
- Quando um Cliente confirma seus pedidos no carrinho a aplicação dispara ConfirmarPedido() e transforma todos os objetos simples ItemCarrinho em objetos Voucher mais detalhados "confirmando o pedido". A aplicação deve percorrer a coleção de ItemCarrinho daquele cliente e para cada um criar um Vocuher correspondente, decrementar a quantidade em Produto de acordo com a quantidadeSelecionada no ItemCarrinho correspondente e então limpar a coleção ItemCarrinho daquele cliente.
- A validade dos produtos é periodicamente avaliada pelo método ConferirValidade(). Caso um produto tenha passado de sua data de vaidade a função dispara ExcluirProduto() e busca todos os vouchers associados a seu id e muda seu status para expirado.
- Vouchers possuem 4 estados possíveis: ativo, resgatado, cancelado, expirado. Apenas os vouchers ativos e resgatados permanecem na base de dados e nos logs, sendo que aqueles cancelados e expirados são removidos. A lógica de cada estado é mantida e aplicada através do método AlterarStatus().
- Os tipos de cliente ONG e pessoa física foram consolidados em uma única classe e são diferenciados por um atributo tipoCliente que irá determinar algumas coisas como o tipo de documento e a quantidade de retirada permitida em por produto.
- Endereco é definido como um objeto usado para composição tanto de Cliente como de Estabelecimento e está totalmente ligado a eles, até no banco de dados.
- Quando uma notificação é criada ela está ligada a um Cliente ou a um Estabelecimento. Quando um Voucher é resgatado ele envia uma notificação tanto ao Estabelecimento quanto ao Cliente e permite que o Cliente faça uma avaliação.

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
