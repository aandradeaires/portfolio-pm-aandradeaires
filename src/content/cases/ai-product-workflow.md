---
title: "An AI-assisted product workflow, rebuilt three times as the tools changed"
label: "AI · PRODUCT OPS"
summary: "How I rebuilt a product team's intake-to-PRD workflow as AI tools changed: chat assistant, agents inside a work-management tool, and an AI coding agent."
role: "Product Strategy & Operations · Getnet"
period: "2026"
status: "in-progress"
order: 1
tags: ["AI workflow automation", "Product Operations", "PRD", "Mermaid"]
challenge: "A card processing platform operating in around 8 countries receives demands shaped by card scheme mandates and local regulation. Before becoming PRDs, those demands arrive in different formats and levels of detail, and every PM has to rebuild the same context by hand."
solution: "I designed the upstream process PMs use to move demands from intake to PRD, and built an AI-assisted workflow on top of it three times as our tools changed: first conversational GPT assistants that helped PMs write PRDs, then Rovo agents inside Jira and Confluence, and now an AI coding agent that works over documents, diagrams and repositories. It drafts PRDs with Mermaid flows and helps reverse-engineer platform behavior from engineering documents."
# PREENCHER: quando tiver o número, troque o 2º resultado por algo como
# "Around X hours saved per PRD (from Y days to Z days)".
results:
  - "One intake-to-PRD process used by the product team"
  - "Time saved measured in days and hours with defined process metrics"
  - "Country materials, wikis and repositories kept as the team's source of truth"
sources: []
---

> The full write-up is in progress. It will be published in a sanitized form: no internal data from my employer, only the method, a generic flow and the way time saved is measured.

## What the full case will cover

- The three versions of the workflow and why each one replaced the last.
- A generic version of the flow, in Mermaid.
- How time saved is measured, and what I learned about adoption, quality checks and keeping a human in the loop.
