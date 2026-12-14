---
title: "Creator.ia: um copiloto de conteúdo com IA para advogados, com compliance ético embutido"
label: "PRODUTO DE IA · RAG · DOMÍNIO REGULADO"
summary: "Projeto final em grupo de um programa de AI Product Leaders: discovery, PRD e MVP de um SaaS B2B que ajuda advogados a transformar conhecimento jurídico em conteúdo para redes sociais sem infringir as regras de publicidade da OAB."
role: "AI Product Manager · projeto acadêmico (AI Product Leaders, Tera)"
period: "2026"
status: "in-progress"
order: 6
tags: ["Produto de IA", "RAG", "Multiagentes", "Guardrails", "Lovable", "Supabase", "n8n"]
challenge: "Advogados autônomos e de pequenos escritórios dominam o direito, mas travam ao transformá-lo em vídeos curtos e posts. IAs genéricas exigem prompts complexos, e o medo de infringir as regras de publicidade da OAB (Código de Ética, Provimento 205/2021) trava ainda mais."
solution: "Com o grupo, conduzi o discovery com persona-síntese e hypothesis card, escrevi o PRD e recortei o MVP para o Direito do Trabalho. O fluxo vai de uma entrevista guiada a um roteiro em gancho, desenvolvimento e CTA, na voz do próprio advogado e sem avatares de IA, com uma etapa de compliance que reescreve frases de risco, como promessa de resultado, em vez de só bloquear. O MVP foi prototipado no Claude Design e construído no Lovable com Supabase. A arquitetura-alvo usa RAG sobre fontes trabalhistas com pgvector, orquestração no n8n e agentes especializados em recuperação, redação com guardrails éticos e formatação em JSON, deixando trends em tempo real fora da V1 para cortar latência, custo e ruído."
results:
  - "Discovery, PRD e um MVP mobile-first no Lovable e Supabase, com entrevista guiada, geração de roteiro e etapa de compliance"
  - "Escopo cortado de propósito: uma área do direito e sem trends em tempo real na V1"
  - "Métricas de sucesso definidas: pelo menos 60% dos roteiros aceitos sem reescrita total, mais a edit distance entre o roteiro gerado e o publicado"
  - "Aprendizado principal: em domínio regulado, compliance funciona melhor como reescrita proposta do que como bloqueio"
sources: []
---

> Projeto acadêmico em grupo, projeto final do programa AI Product Leaders da Tera. A versão completa está em preparação.
