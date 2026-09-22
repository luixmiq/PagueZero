# 1. Documentação de Contexto

## Introdução

O desperdício de produtos ainda adequados ao consumo é um desafio crítico ao longo da cadeia de abastecimento. Dados do Pacto Contra a Fome indicam que milhões de toneladas de alimentos são perdidas anualmente no Brasil em diversas etapas do ciclo produtivo e comercial. Embora já existam iniciativas essenciais, como bancos de alimentos e ONGs, há uma oportunidade valiosa de utilizar a tecnologia para facilitar e ampliar a conexão direta entre estabelecimentos comerciais e a população.

Diante disso, este projeto propõe o **PagZero**, uma plataforma digital de redistribuição solidária. O **foco primordial da plataforma é a redução do desperdício** no varejo (supermercados, drogarias e pet shops), gerando, como consequência direta, assistência social. A solução visa criar um canal ágil para que produtos próximos ao vencimento, que perderam valor comercial mas mantêm sua segurança e qualidade, cheguem rapidamente a beneficiários elegíveis e entidades parceiras.

## Problema

O problema central que este projeto busca solucionar é a **dificuldade para conectar, em tempo hábil, estabelecimentos que possuem produtos ainda adequados ao uso, mas próximos do vencimento, a potenciais beneficiários e entidades aptas a recebê-los, contribuindo para que itens potencialmente aproveitáveis sejam descartados.**

No contexto do varejo, a proximidade da data de validade frequentemente força o descarte de itens perfeitamente seguros, simplesmente pela ausência de uma logística de redistribuição rápida o suficiente. Para itens sujeitos a legislações rigorosas, como alimentos, medicamentos e insumos veterinários, esse repasse exige segurança, rastreabilidade e respeito às regras de armazenamento, o que desmotiva a doação direta e avulsa por parte dos lojistas. 

## Objetivos

**Objetivo Geral**
Desenvolver uma aplicação web que facilite a redistribuição segura de produtos ainda adequados ao uso e próximos ao vencimento, conectando estabelecimentos doadores a beneficiários e entidades parceiras, e contribuindo ativamente para a redução do desperdício.

**Objetivos Específicos**
*   **Otimizar a conexão direta** entre o varejo local e a comunidade, reduzindo o tempo entre a disponibilização do produto e sua retirada.
*   **Garantir a rastreabilidade e segurança** das doações por meio de um sistema integrado de reservas e validação por vouchers.
*   **Fomentar o cumprimento de critérios de elegibilidade** de forma sistêmica, direcionando doações ao público adequado sem onerar a operação do estabelecimento.
*   **Promover a transparência e a gestão de dados**, fornecendo aos estabelecimentos relatórios precisos sobre o volume de produtos salvos do descarte.

## Justificativa

A criação do PagZero justifica-se pela urgência ambiental e social de mitigar o desperdício, amparada legalmente pela **Lei nº 15.224/2025**, que instituiu a Política Nacional de Combate à Perda e ao Desperdício de Alimentos. A referida lei menciona expressamente o incentivo ao uso de aplicativos e plataformas digitais para aproximar quem deseja doar de quem precisa receber.

Soluções tradicionais, como os bancos de alimentos, realizam um trabalho indispensável, porém frequentemente esbarram em limitações logísticas para coletar pequenos volumes de produtos que vencem em prazos muito curtos (ex: 2 a 5 dias). O PagZero atua como uma solução complementar: ao permitir a **retirada direta** no estabelecimento, elimina-se o gargalo do transporte intermediário. 

A plataforma oferece benefícios claros para todos os atores: 
1. **Para os estabelecimentos:** redução de custos com descarte e destinação de resíduos, além do fortalecimento da responsabilidade social corporativa, garantindo que as doações ocorram dentro da legalidade e segurança sanitária.
2. **Para os beneficiários e entidades:** acesso facilitado, digno e rápido a produtos essenciais na sua própria região.

A aplicação vai além de um simples classificado ("publica e retira"), assumindo responsabilidades sistêmicas sobre limites de volume, controle de validade em tempo real e verificação de elegibilidade, respeitando a legislação vigente para cada categoria de produto.

## Público-alvo e Questões Éticas

O sistema atende a três perfis distintos, orientados por regras de negócio que refletem o compromisso social e a proteção de dados:

1. **Estabelecimentos Doadores:** Varejistas (supermercados, farmácias, pet shops) interessados em evitar o descarte. *Garantia ética:* O lojista não escolhe quem "merece" receber a doação, evitando discriminação. A distribuição segue a lógica de reserva sistêmica, cabendo ao lojista apenas validar o voucher.
2. **Consumidores Finais Elegíveis:** Cidadãos que necessitam dos produtos. O acesso às doações é condicionado à elegibilidade (ex: integração com CadÚnico ou encaminhamento assistencial). *Garantia ética (LGPD):* A vulnerabilidade é comprovada no cadastro da plataforma. O estabelecimento não terá acesso ao CPF completo, histórico financeiro ou documentos do usuário, operando apenas com a validação do voucher gerado pelo sistema. O sistema imporá limites de cotas de doação por usuário para evitar o acúmulo e garantir democratização do acesso.
3. **Entidades Parceiras (ONGs):** Instituições formais com finalidade solidária comprovada (como abrigos e ONGs cadastradas), que possuem limites e cotas de retirada maiores que pessoas físicas para repassar aos seus assistidos.

## Personas

**Persona 1: Roberto, 45 anos (Gerente de Supermercado)**
*   **Perfil:** Administra um supermercado de médio porte. Preocupa-se com a margem de lucro, mas sente-se frustrado ao ter que descartar alimentos próprios para consumo devido a regras comerciais de validade.
*   **Dores:** O descarte gera custos operacionais e sensação de desperdício inaceitável. Falta tempo e equipe para organizar doações manuais de forma segura e legal.
*   **Expectativas com o sistema:** Deseja uma ferramenta rápida para cadastrar itens que estão a 5 dias do vencimento, garantindo que as pessoas certas os retirem sem tumultuar o fluxo da loja e gerando relatórios de impacto social para a matriz.

**Persona 2: Camila, 32 anos (Consumidora Elegível)**
*   **Perfil:** Mãe solo, trabalha como diarista e possui cadastro em programas sociais do governo. Mora na periferia e tem um orçamento muito restrito para alimentação e higiene.
*   **Dores:** Dificuldade em arcar com os custos de produtos básicos no fim do mês. Sente vergonha ou desconforto em pedir ajuda diretamente nos estabelecimentos.
*   **Expectativas com o sistema:** Espera encontrar com maior facilidade doações que complementem os mantimentos necessários à família de forma digna, anônima e previsível, buscando itens próximos à sua casa.

**Persona 3: Fernanda, 38 anos (Representante de Entidade Parceira - ONG Animal)**
*   **Perfil:** Diretora fundadora de uma ONG regularizada de proteção animal que abriga dezenas de cães e gatos resgatados.
*   **Dores:** A ONG vive com recursos escassos e depende de doações diárias para alimentar e medicar os animais. Produtos veterinários são caros e difíceis de conseguir.
*   **Expectativas com o sistema:** Ser notificada quando pet shops ou clínicas da região disponibilizarem rações ou medicamentos perto do vencimento, podendo usar as cotas estendidas da sua instituição para garantir suprimentos para o abrigo.

## Histórias de Usuário (User Stories)

| Perfil | Ação (Quero / Preciso) | Finalidade (Para que / Motivo) |
| :--- | :--- | :--- |
| **Camila** (Consumidora) | Visualizar de forma clara a data de validade dos produtos disponíveis na plataforma. | Garantir que os produtos que irei retirar estejam adequados ao uso e consumo da minha família. |
| **Camila** (Consumidora) | Filtrar as doações disponíveis pelo mapa ou por raio de distância da minha região. | Encontrar produtos que eu consiga buscar a pé ou com baixo custo de deslocamento. |
| **Roberto** (Estabelecimento) | Visualizar sistemicamente se o beneficiário atende aos requisitos e cotas definidos para a retirada. | Cumprir as regras da doação e garantir que o produto vá para o público correto sem exigir dados sensíveis no balcão. |
| **Roberto** (Estabelecimento) | Acompanhar o histórico de doações e gerar relatórios de produtos salvos do descarte. | Comprovar o impacto social da loja e monitorar a eficiência da redução de resíduos. |
| **Roberto** (Estabelecimento) | Gerenciar (pausar, editar ou cancelar) anúncios ativos em tempo real. | Evitar que um cliente reserve um produto que, porventura, acabou de ser danificado fisicamente na prateleira. |
| **Fernanda** (Entidade) | Ser notificada quando novos lotes de produtos veterinários ficarem disponíveis. | Conseguir reservar agilmente os insumos necessários antes que se esgotem, direcionando-os à ONG. |
| **Fernanda** (Entidade) | Acompanhar o status das reservas feitas e a destinação final dos insumos solicitados. | Manter a transparência e a organização logística das retiradas que os voluntários da ONG farão. |
