---
title: "Estratégia de produto e IA em Product Operations"
subtitle: "Da entrada de demandas a uma esteira de especificação auditável em produção"
label: "ESTRATÉGIA DE PRODUTO · PRODUCT OPS · AUTOMAÇÃO COM IA"
summary: "Apoio a estratégia de produto de uma plataforma de processamento de cartões em 9 países. Também desenhei um processo de gestão de demandas e construí sobre ele uma camada de IA, hoje em produção: triagem com nota de qualidade, rascunho de especificação, detecção de duplicidade e aprovação humana em toda escrita."
role: "Product Strategy & Operations Lead · Processadora de cartões"
sector: "Processadora de cartões"
period: "2026"
status: "in-progress"
order: 1
tags: ["Estratégia de produto", "Roadmap multi-país", "RAG", "Automação de workflows com IA", "Product Operations", "Humano no loop", "Jira", "Copilot Studio"]
challenge: "Uma plataforma de processamento de cartões que opera em 9 países da América Latina e da Europa recebe pedidos de todo tipo, de clientes que são instituições financeiras e dos times dos países, incluindo regulação local e mandatos das bandeiras. Eles chegavam em formatos e níveis de detalhe diferentes, sem um fluxo comum, e perguntas sobre volume, lead time, qualidade ou duplicidade dependiam da memória das pessoas."
solution: "Na estratégia de produto, trabalho com os stakeholders: converso com os países (América Latina e Europa), entendo cada pedido (mandatos das bandeiras, regulação local e pedidos de clientes que são instituições financeiras), analiso a viabilidade e se ele está no escopo da plataforma e priorizo e encaminho as demandas aos PMs especialistas. Também estruturo a estratégia e a narrativa de roadmap que a liderança de produto apresenta aos stakeholders.\n\n### Frente 1 · Product Operations e IA (lidero)\n\nLidero a operação do processo de demandas, a qualidade de entrada e o controle de duplicidade. Fui coautora do template oficial de especificação funcional e desenhei o novo processo de gestão de demandas: entrada, triagem, revisão, comitê, discovery e conversão. Sobre ele construí uma camada de IA, primeiro com assistentes em GPT, Jira, Confluence e Rovo, e agora com Copilot e Copilot Studio. Um pipeline de dados determinístico lê o Jira e alimenta um hub de operações e um hub executivo com checagens automáticas antes de publicar. Um agente de qualidade de entrada dá nota a cada demanda nova, lê anexos e rascunha a especificação no template oficial. Uma checagem híbrida, léxica e com LLM, aponta demandas que já existem no backlog com outra redação. Também escrevi, versionei e testei uma biblioteca RAG de domínio por trás de um assistente de conhecimento (Rovo) que precisa citar as fontes. A IA prepara, a pessoa decide e o sistema registra: nada é escrito sem aprovação humana, e toda escrita deixa rastro.\n\n### Frente 2 · Roadmap e planejamento multi-país (corresponsável)\n\nNo planejamento, sou corresponsável pela consolidação do roadmap anual da plataforma para países da América Latina e da Europa: objetivos, escopo por mercado, lacunas e exclusões, sequenciamento por release e os materiais que as áreas usam para avaliar cada entrega. Coordeno as dependências com os times locais, engenharia, arquitetura e integradores, mantenho o roadmap apresentado e o backlog consistentes entre si (objetivos, responsáveis e classificações) e reflito nas releases as decisões sobre mandatos das bandeiras: o que é cancelado, adiado ou agrupado. Também sou a demandante de funcionalidades de migração de plataforma com execução paralela (dual run) e conduzi um saneamento do backlog de demandas."
results:
  - "Estratégia e narrativa de roadmap estruturadas para a liderança de produto apresentar aos stakeholders, com as demandas dos 9 países triadas, priorizadas e encaminhadas por um único fluxo"
  - "Roadmap anual consolidado com escopo por mercado e sequenciamento de releases para países da América Latina e da Europa, com o roadmap apresentado e o backlog consistentes entre si"
  - "Processo de gestão de demandas em produção desde abril de 2026, hoje o fluxo oficial, medido de ponta a ponta"
  - "Esteira ao vivo da demanda nova ao rascunho de especificação, com nota de qualidade e leitura de anexos"
  - "Duplicidade detectada em três pontos do funil, com veredicto explicável em vez de nota cega"
  - "A IA é medida como o processo que ela automatiza: calibração contra revisores humanos, taxas de aceitação e de rejeição"
  - "Duas bases de conhecimento que não existiam (governança dos agentes e uma biblioteca RAG de domínio), escritas, versionadas e testadas"
  - "Pipeline de dados sobre 2.580 issues do Jira, com 7 métricas contratadas e 0 achados no release"
  - "Radar de duplicidade: num lote real, 21% de 47 pedidos de negócio já existiam no backlog com outra redação"
  - "13 skills de automação assistida no ciclo de vida da demanda; primeiras escritas de IA no Jira (31 títulos corrigidos num dia) com log público e aprovação humana"
  - "8 demandas processadas de ponta a ponta em produção, com notas finais de qualidade da especificação entre 7,5 e 9,8"
sources: []
---

> Os números internos exatos do meu empregador não são divulgados nesta página.
