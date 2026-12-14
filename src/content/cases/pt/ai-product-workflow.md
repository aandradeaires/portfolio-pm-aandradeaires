---
title: "IA aplicada a Product Operations: da entrada de demandas a uma esteira de especificação auditável em produção"
label: "IA · PRODUCT OPS · AUTOMAÇÃO DE WORKFLOWS"
summary: "Desenhei um processo de gestão de demandas para uma plataforma de processamento de cartões e construí sobre ele uma camada de IA, hoje em produção: triagem com nota de qualidade, rascunho de especificação, detecção de duplicidade e aprovação humana em toda escrita."
role: "Product Operations & AI Automation Specialist · Getnet"
period: "2026"
status: "in-progress"
order: 1
tags: ["Automação de workflows com IA", "Product Operations", "Humano no loop", "Jira", "Copilot Studio"]
challenge: "Uma plataforma de processamento de cartões que opera em 9 países recebe demandas moldadas por mandatos das bandeiras e regulação local. Elas chegavam em formatos e níveis de detalhe diferentes, sem um fluxo comum, e perguntas sobre volume, lead time, qualidade ou duplicidade dependiam da memória das pessoas."
solution: "Fui coautora do template oficial de especificação funcional e desenhei o novo processo de gestão de demandas: entrada, triagem, revisão, comitê, discovery e conversão. Sobre ele construí uma camada de IA, primeiro com assistentes em GPT, Jira, Confluence e Rovo, e agora com Copilot e Copilot Studio. Um pipeline de dados determinístico lê o Jira e alimenta um hub de operações e um hub executivo com checagens automáticas antes de publicar. Um agente de qualidade de entrada dá nota a cada demanda nova, lê anexos e rascunha a especificação no template oficial. Uma checagem híbrida, léxica e com LLM, aponta demandas que já existem no backlog com outra redação. A IA prepara, a pessoa decide e o sistema registra: nada é escrito sem aprovação humana, e toda escrita deixa rastro. Também montei do zero uma base de conhecimento de domínio para recuperação (RAG), a partir de regulação, catálogo de produtos e mapa de capacidades, com um assistente Rovo por cima que precisa citar as fontes e passou por um conjunto de testes de validação. Cada agente segue uma biblioteca de governança versionada: modelo de nota, taxonomias, regras de duplicidade e regras regulatórias."
results:
  - "Processo de gestão de demandas em produção desde abril de 2026, hoje o fluxo oficial, medido de ponta a ponta"
  - "Esteira ao vivo da demanda nova ao rascunho de especificação, com nota de qualidade e leitura de anexos"
  - "Duplicidade detectada em três pontos do funil, com veredicto explicável em vez de nota cega"
  - "A IA é medida como o processo que ela automatiza: calibração contra revisores humanos, taxas de aceitação e de rejeição"
  - "Duas bases de conhecimento que não existiam (governança dos agentes e uma biblioteca RAG de domínio), escritas, versionadas e testadas"
  - "Pipeline de dados sobre 2.580 issues do Jira e mais de 150 mil eventos de histórico, com 7 métricas contratadas e 0 achados no release"
  - "Radar de duplicidade: num lote real, 21% de 47 pedidos de negócio já existiam no backlog com outra redação"
  - "13 skills de automação assistida no ciclo de vida da demanda; primeiras escritas de IA no Jira (31 títulos corrigidos num dia) com log público e aprovação humana"
  - "8 demandas processadas de ponta a ponta em produção, com notas finais de qualidade da especificação entre 7,5 e 9,8"
sources: []
---

> Números internos do meu empregador ficam fora desta página. Em entrevista, posso mostrar o método, o modelo de métricas e uma versão genérica do fluxo.
