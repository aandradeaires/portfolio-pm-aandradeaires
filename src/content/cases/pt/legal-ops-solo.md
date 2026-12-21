---
title: "Legal Ops para advocacia autônoma"
subtitle: "Um funil com IA da entrada à reunião"
label: "LEGAL OPS · AUTOMAÇÃO · IA"
summary: "Projeto independente: uma camada de operações para uma advocacia autônoma e consultiva, com formulário de entrada, triagem com IA, CRM, rascunhos para revisão e agendamento de reunião, feita no Make e no Google Workspace com aprovação humana em toda etapa que chega ao cliente."
role: "Desenho de produto e automação · projeto independente"
period: "2026"
status: "in-progress"
order: 7
tags: ["Legal Ops", "Make", "CRM no Google Sheets", "Triagem com IA", "BPMN", "Humano no loop"]
challenge: "Quem advoga sozinha também é o comercial, a secretária e o back office. Cada lead novo precisa de triagem, resposta, horário de reunião, contrato e pagamento, tudo dentro das regras de publicidade da OAB (Provimento 205/2021) e dos limites de proteção de dados, sem orçamento para um ERP jurídico."
solution: "Mapeei a jornada inteira em BPMN, do anúncio ou site ao formulário, triagem, reunião, contrato e pagamento, e construí etapa por etapa. O Fluxo 1 roda no Make a cada 15 minutos: lê as respostas novas do formulário, remove CPF com regex antes de qualquer etapa de IA, pede à IA a área, a urgência e um resumo, grava o lead num CRM feito no Google Sheets e prepara um rascunho de e-mail que a advogada revisa antes de enviar. Exceções são sinalizadas sem travar o fluxo. O Fluxo 2 só agenda a reunião depois que a advogada aprova um horário no CRM: confere a agenda, cria um evento de 30 minutos com Google Meet ou registra o conflito. Assinatura de contrato e pagamento no cartão estão desenhados como os próximos fluxos, cada um com portão de aprovação."
results:
  - "Fluxo 1 (formulário → triagem com IA → CRM → rascunho para revisão) construído e testado no Make"
  - "Fluxo 2 (aprovação no CRM → checagem de agenda → evento com Meet) construído e em teste"
  - "Seis fluxos mapeados em BPMN, mais uma planilha de custos operacionais com a fonte de cada preço"
  - "Guardrails desde o desenho: nenhum CPF ou dado de saúde vai para a IA, e nada chega ao cliente sem aprovação humana"
sources: []
flow: {"title": "Fluxo 1 e Fluxo 2", "steps": [{"title": "Formulário", "text": "Respostas novas lidas a cada 15 minutos"}, {"title": "Filtro de privacidade", "text": "CPF removido antes de qualquer etapa de IA"}, {"title": "Triagem com IA", "text": "Área, urgência e resumo"}, {"title": "CRM", "text": "Lead gravado num CRM no Google Sheets"}, {"title": "Revisão", "text": "Rascunho de e-mail que a advogada revisa antes de enviar"}, {"title": "Reunião", "text": "Após a aprovação: checagem de agenda e evento de 30 minutos com Meet"}], "lane": "Aprovação humana em toda etapa que chega ao cliente. Assinatura de contrato e pagamento no cartão estão desenhados como os próximos fluxos."}
---

> Projeto independente, ainda em ambiente de teste com leads fictícios. Alguns números e fluxos vão mudar com os testes.
