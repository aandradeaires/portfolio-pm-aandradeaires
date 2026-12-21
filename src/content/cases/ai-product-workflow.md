---
title: "Product strategy and AI in Product Operations"
subtitle: "From demand intake to a live, auditable spec pipeline"
label: "PRODUCT STRATEGY · PRODUCT OPS · AI AUTOMATION"
summary: "I support product strategy for a card processing platform in 9 countries. I also designed a demand‑management process for it and built an AI layer on top of it, now running in production: triage with a quality score, spec drafting, duplicate detection and human approval for every write."
role: "Product Strategy & Operations Lead · Card processor"
sector: "Card processor"
period: "2026"
status: "in-progress"
order: 1
tags: ["Product strategy", "Multi-country roadmap", "RAG", "AI workflow automation", "Product Operations", "Human in the loop", "Jira", "Copilot Studio"]
challenge: "A card processing platform operating in 9 countries across Latin America and Europe receives requests of every kind, from clients that are financial institutions and from the country teams, including local regulation and card scheme mandates. They arrived in different formats and levels of detail, with no shared flow, and questions about volume, lead time, quality or duplicates depended on people's memory."
solution: "On product strategy, I work with stakeholders: I talk to the countries (Latin America and Europe), understand each request (card scheme mandates, local regulation and requests from clients that are financial institutions), assess feasibility and whether it fits the platform scope, and prioritize and route demands to the specialist PMs. I also structure the strategy and roadmap narrative that product leadership presents to stakeholders.\n\n### Front 1 · Product Operations and AI (I lead)\n\nI lead the demand process, intake quality and duplicate control. I co-wrote the official functional-spec template and designed the new demand‑management process: intake, duplicate check, triage, review, discovery and conversion. On top of it I built an AI layer, first with GPT assistants and Rovo in Jira and Confluence, and today with Copilot and Copilot Studio. A deterministic data pipeline reads Jira into an operations hub and an executive hub with automatic checks before publishing. An intake-quality agent scores every new demand, reads attachments and drafts the spec in the official template. A hybrid lexical and LLM check flags demands that already exist in the backlog under other wording. A person checks every flag, and only a person can cancel a request. I also wrote, versioned and tested a domain RAG library behind a knowledge assistant (Rovo) that must cite its sources. The AI prepares, a person decides and the system records: nothing is written without human approval, and every write leaves a trace.\n\n### Front 2 · Multi-country roadmap and planning (co-owner)\n\nIn planning, I co-own the consolidation of the platform’s annual roadmap for countries in Latin America and Europe: goals, scope per market, gaps and exclusions, release sequencing, and the materials the business areas use to assess each delivery. I coordinate dependencies with local teams, engineering, architecture and integrators, keep the presented roadmap and the backlog consistent (goals, owners and classifications), and reflect card scheme mandate decisions in the releases: what is cancelled, postponed or bundled. I am also the requester for platform migration features with parallel running (dual run), and I led a clean-up of the demand backlog."
results:
  - "Strategy and roadmap narrative structured for product leadership to present to stakeholders, with demands from 9 countries triaged, prioritized and routed through one flow"
  - "Annual roadmap consolidated with scope per market and release sequencing for countries in Latin America and Europe, with the presented roadmap and the backlog kept consistent"
  - "Demand-management process in production since April 2026, now the official flow, measured end to end"
  - "Live pipeline from new demand to draft spec, with a quality score and attachment reading"
  - "Duplicates caught at three points of the funnel, with an explainable verdict instead of a blind score"
  - "The AI is measured like the process it automates: calibration against human reviewers, acceptance and rejection rates"
  - "Two knowledge bases that did not exist before (agent governance and a domain RAG library), written, versioned and tested"
  - "Data pipeline over 2,580 Jira issues, with 7 contracted metrics and 0 findings at release"
  - "Duplicate radar: in one real batch, 21% of 47 business requests already existed in the backlog under other wording"
  - "13 assisted-automation skills across the demand lifecycle; first AI writes in Jira (31 title fixes in one day) with a public log and human approval"
  - "8 demands processed end to end in production, with final spec quality scores between 7.5 and 9.8"
sources: []
flow: {"title": "Demand-management flow (generic and anonymized)", "steps": [{"title": "Intake", "text": "Requests from clients that are financial institutions and from the country teams, in one template"}, {"title": "Duplicate check", "text": "AI flags likely duplicates; a person checks and only a person cancels a request"}, {"title": "Triage", "text": "Feasibility and platform scope check, prioritization"}, {"title": "Review", "text": "Spec reviewed against the official functional-spec template"}, {"title": "Discovery", "text": "Detailing with the specialist PMs"}, {"title": "Conversion", "text": "Documented decision and handoff to engineering"}], "lane": "AI layer across the flow: quality score at intake, attachment reading, spec drafting and duplicate checks. The AI prepares, a person decides and the system records."}
versions: [{"date": "Apr 2026", "text": "The new demand-management process goes into production and becomes the official flow."}, {"date": "May 2026", "text": "The first AI orchestration goes into production."}, {"date": "Nov 30, 2026", "text": "GPT assistants are retired from the AI layer."}, {"date": "Dec 1, 2026", "text": "Copilot and Copilot Studio start; the work also grows to the multi-country annual roadmap."}]
---

> Exact internal numbers from my employer are not disclosed on this page.
