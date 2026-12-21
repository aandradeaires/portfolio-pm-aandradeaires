---
title: "Legal Ops for a solo law practice"
subtitle: "An AI-assisted funnel from intake to meeting"
label: "LEGAL OPS · AUTOMATION · AI"
summary: "Independent project: an operations layer for a solo, boutique law practice, with an intake form, AI triage, a CRM, review drafts and meeting booking, built in Make and Google Workspace with human approval at every client-facing step."
role: "Product & automation design · independent project"
period: "2026"
status: "in-progress"
order: 7
tags: ["Legal Ops", "Make", "Google Sheets CRM", "AI triage", "BPMN", "Human in the loop"]
challenge: "A solo lawyer is also the sales team, the secretary and the back office. Every new lead needs triage, a reply, a meeting slot, a contract and a payment, all under the Brazilian Bar's advertising rules (Provimento 205/2021) and data protection limits, with no budget for a legal ERP."
solution: "I mapped the whole journey in BPMN, from ad or website to form, triage, meeting, contract and payment, and built it step by step. Flow 1 runs in Make every 15 minutes: it reads new form answers, removes personal ID numbers with a regex before any AI step, asks the AI for legal area, urgency and a summary, writes the lead into a CRM built in Google Sheets and prepares an email draft that the lawyer reviews before sending. Exceptions are flagged instead of stopping the flow. Flow 2 books the meeting only after the lawyer approves a slot in the CRM: it checks the calendar, creates a 30-minute Google Meet event or records a conflict. Contract signature and card payment are designed as the next flows, each with an approval gate."
results:
  - "Flow 1 (form → AI triage → CRM → review draft) built and tested in Make"
  - "Flow 2 (approval in the CRM → calendar check → Meet event) built and in testing"
  - "Six flows mapped in BPMN, plus an operating cost sheet with the source of each price"
  - "Guardrails by design: no personal ID numbers or health data sent to AI, and nothing reaches a client without human approval"
sources: []
flow: {"title": "Flow 1 and Flow 2", "steps": [{"title": "Form", "text": "New answers read every 15 minutes"}, {"title": "Privacy filter", "text": "Tax ID removed before any AI step"}, {"title": "AI triage", "text": "Practice area, urgency and summary"}, {"title": "CRM", "text": "Lead recorded in a Google Sheets CRM"}, {"title": "Review", "text": "Email draft the lawyer reviews before sending"}, {"title": "Meeting", "text": "After approval: calendar check and a 30-minute Meet event"}], "lane": "Human approval at every step that reaches the client. Contract signing and card payment are designed as the next flows."}
---

> Independent project, still in a test environment with fictitious leads. Some numbers and flows will change as testing goes on.
