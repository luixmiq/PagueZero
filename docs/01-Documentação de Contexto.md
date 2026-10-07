# 1. Documentação de Contexto

## Introdução

O desperdício de produtos ainda adequados ao consumo é um desafio crítico ao longo da cadeia de abastecimento global e nacional<sup>1</sup>. Dados do Pacto Contra a Fome indicam que milhões de toneladas de alimentos são perdidas anualmente no Brasil em diversas etapas do ciclo produtivo e comercial<sup>2</sup>. Embora já existam iniciativas essenciais, como bancos de alimentos e instituições solidárias, há uma oportunidade valiosa de utilizar a tecnologia para facilitar e ampliar a conexão direta entre estabelecimentos comerciais e a população.

Diante disso, este projeto propõe o **Pague Zero**, uma plataforma digital de redistribuição solidária. O **foco primordial da plataforma é contribuir para a redução do desperdício** no varejo (supermercados e drogarias)<sup>3</sup>, gerando, como consequência direta, a assistência social. A solução visa criar um canal ágil para que produtos próximos ao vencimento, que perderam valor comercial mas mantêm sua segurança e qualidade, cheguem rapidamente a beneficiários elegíveis e entidades parceiras.

## Problema

O problema central que este projeto busca solucionar é a **dificuldade para conectar, em tempo hábil, estabelecimentos que possuem produtos ainda adequados ao uso, mas próximos do vencimento, a potenciais beneficiários e entidades aptas a recebê-los, contribuindo para que itens potencialmente aproveitáveis sejam descartados.**

No contexto do varejo, a proximidade da data de validade frequentemente força o descarte de produtos que ainda podem ser consumidos. Para itens sujeitos a legislações rigorosas, como alimentos, medicamentos e insumos veterinários, esse repasse exige segurança, rastreabilidade e respeito às regras de armazenamento. Atualmente, o receio legal e a burocracia desmotivam a doação direta e avulsa por parte dos lojistas, culminando no desperdício. ⁷

## Objetivos

**Objetivo Geral**
Desenvolver uma aplicação web que facilite a redistribuição segura de produtos ainda adequados ao uso e próximos ao vencimento, conectando estabelecimentos comerciais a beneficiários e entidades parceiras, contribuindo ativamente para a redução do desperdício.

**Objetivos Específicos**
*   **Otimizar a conexão direta** : Facilitar a conexão entre estabelecimentos comerciais, beneficiários e entidades parceiras para a redistribuição de produtos próximos ao vencimento.
*   **Garantir a rastreabilidade e segurança** : Apoiar a realização segura e rastreável das doações, permitindo acompanhar sua disponibilização, reserva e retirada.
*   **Fomentar o cumprimento de critérios de elegibilidade** : Favorecer o atendimento aos critérios de elegibilidade definidos para o recebimento dos produtos disponibilizados.
*   **Promover a transparência e a gestão de dados**, : Disponibilizar informações consolidadas sobre as doações realizadas, apoiando o acompanhamento das ações pelos estabelecimentos participantes.


## Justificativa

A criação do Pague Zero justifica-se pela urgência ambiental e social de mitigar o desperdício e destribuir produtos que não teriam utilidades no estabelecimento, amparado legalmente pela **Lei nº 15.224/2025**<sup>4</sup>, que instituiu a Política Nacional de Combate à Perda e ao Desperdício de Alimentos. A referida lei menciona expressamente o incentivo ao uso de aplicativos e plataformas digitais para aproximar quem deseja doar de quem precisa receber. Os medicamentos seguem outras normas sanitarias de fiscalização, assim o estabelecimento será encarregado de assumir toda a responsabilidade de avaliar se o seu medicamento se enquadra nas restrições regulamentadas da lei.

Soluções tradicionais, como os bancos de alimentos, realizam um trabalho indispensável, porém frequentemente esbarram em limitações logísticas para coletar pequenos volumes de produtos que vencem em prazos muito curtos (ex: 2 a 5 dias). O Pague Zero atua como uma solução complementar: ao permitir a **retirada direta** no estabelecimento, elimina-se o gargalo do transporte intermediário.

A plataforma oferece benefícios claros para todos os atores:
1. **Para os estabelecimentos comerciais:** Redução de custos operacionais com descarte e destinação de resíduos, além do fortalecimento da responsabilidade social corporativa de forma rastreável.
2. **Para os beneficiários de alimentos:** Acesso facilitado, digno e rápido a produtos essenciais em sua própria região.
3. **Beneficiarios de medicamentos :** Alinhada às normas, o usuário poderá receber um medicamento, no entanto o mesmo estará sujeito as restrições e controle rigoroso de elegibilidade, supervisão e retenção de receita médica quando aplicável e especificada pelo estabelecimento doador.

A aplicação vai além de um simples classificado digital, assumindo responsabilidades sistêmicas sobre limites de volume, controle de validade em tempo real e verificação de elegibilidade, respeitando a legislação vigente para cada categoria de produto.

## Público-alvo e Questões Éticas

O sistema atende a três perfis distintos, orientados por regras de negócio que refletem o compromisso social, a proteção de dados e a ética na distribuição:

1. **Estabelecimentos Comerciais:** Varejistas (supermercados e drogarias) interessados em evitar o descarte.
   * *Garantia ética e legal:* O lojista não escolhe quem "merece" receber a doação, evitando qualquer tipo de discriminação; a distribuição segue a lógica de reserva sistêmica (ordem de chegada). Além disso, a responsabilidade de garantir que o item entregue está adequado ao consumo e dentro da validade no ato da retirada permanece inteiramente do estabelecimento.
     
2. **Beneficiários (Pessoas Físicas):** O usuário que ao acessar a aplicação irá selecionar os produtos no qual possui uma necessidade e deseja fazer a coleta. O acesso às doações é condicionado à elegibilidade, ela é definida pelo estabelecimento doador. Essas restrições estarão visiveis no momento da seleção do produto, assim a verificação será presencial e totalmente controlada pelo estabelecimento doador, os meios de restrições são : (ex: apresentação de CadÚnico, inscrição em algum programa social ou até mesmo nenhuma restrição de retirada, a regra é definida pelo estabelecimento doador)<sup>5</sup>.
   * *Garantia ética (LGPD e Democratização):* A vulnerabilidade é gerenciada pela plataforma. O estabelecimento comercial não terá acesso ao CPF completo, histórico financeiro ou dados sensíveis do usuário, em rigoroso cumprimento à Lei Geral de Proteção de Dados Pessoais (LGPD)<sup>6</sup>, operando apenas com a validação do voucher gerado pelo sistema. Para evitar a concentração de doações (acumuladores), o sistema impõe limites rígidos de cotas por usuário, garantindo a democratização do acesso.
     
3. **Entidades Parceiras (ONGs):** Instituições formais com finalidade solidária comprovada (com CNPJ ativo), que possuem limites e cotas de retirada maiores que pessoas físicas para repassar aos animais ou cidadãos por elas assistidos.
