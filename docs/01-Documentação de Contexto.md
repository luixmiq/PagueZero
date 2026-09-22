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

