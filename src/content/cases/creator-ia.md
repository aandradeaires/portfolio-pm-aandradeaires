---
title: "Creator.ia: an AI content copilot for lawyers, with ethics compliance built in"
label: "AI PRODUCT · RAG · REGULATED DOMAIN"
summary: "Final group project of an AI Product Leaders program: discovery, PRD and MVP of a B2B SaaS that helps lawyers turn legal knowledge into social media content without breaking bar advertising rules."
role: "AI Product Manager · academic project (AI Product Leaders, Tera)"
period: "2026"
status: "in-progress"
order: 6
tags: ["AI product", "RAG", "Multi-agent", "Guardrails", "Lovable", "Supabase", "n8n"]
# CONFERIR com a Amanda antes de publicar: pode publicar material da Tera? Projeto em grupo: qual foi a parte dela?
# O one pager do grupo diz que o MVP usou lógica de IA simulada (templates); o resumo dela fala em RAG com pgvector e agentes. Confirmar o que rodou de fato.
challenge: "Lawyers in solo practice or small firms know the law but stall when turning it into short videos and posts. Generic AI tools need complex prompting, and the fear of breaking the Brazilian Bar's advertising rules (OAB Code of Ethics, Provimento 205/2021) holds them back even more."
solution: "With the group, I ran discovery with a synthesis persona and a hypothesis card, then wrote the PRD and narrowed the MVP to labor law. The flow goes from a guided interview to a script in hook, body and CTA, in the lawyer's own voice and without AI avatars, with a compliance step that rewrites risky phrases, such as promises of results, instead of just blocking them. The MVP was prototyped in Claude Design and built in Lovable with Supabase. The target architecture uses RAG over labor law sources with pgvector, n8n orchestration and specialized agents for retrieval, copy with ethics guardrails, and structured JSON formatting, keeping real-time trends out of V1 to cut latency, cost and noise."
results:
  - "Discovery, PRD and a mobile-first MVP in Lovable and Supabase, with guided interview, script generation and a compliance step"
  - "Scope cut on purpose: one legal area and no real-time trends in V1"
  - "Success metrics defined: at least 60% of scripts accepted without a full rewrite, plus edit distance between the generated and the published script"
  - "Key learning: in a regulated domain, compliance works better as a proposed rewrite than as a hard block"
sources: []
---

> Academic group project, final project of the AI Product Leaders program at Tera. The full write-up is in preparation.
