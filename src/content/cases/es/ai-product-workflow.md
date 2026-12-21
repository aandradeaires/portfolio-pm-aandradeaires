---
title: "Estrategia de producto e IA en Product Operations"
subtitle: "De la entrada de demandas a un pipeline de especificación auditable en producción"
label: "ESTRATEGIA DE PRODUCTO · PRODUCT OPS · AUTOMATIZACIÓN CON IA"
summary: "Apoyo la estrategia de producto de una plataforma de procesamiento de tarjetas en 9 países. También diseñé un proceso de gestión de demandas y construí encima una capa de IA, hoy en producción: triaje con nota de calidad, borrador de especificación, detección de duplicados y aprobación humana en cada escritura."
role: "Product Strategy & Operations Lead · Procesadora de tarjetas"
sector: "Procesadora de tarjetas"
period: "2026"
status: "in-progress"
order: 1
tags: ["Estrategia de producto", "Roadmap multipaís", "RAG", "Automatización de workflows con IA", "Product Operations", "Humano en el loop", "Jira", "Copilot Studio"]
challenge: "Una plataforma de procesamiento de tarjetas que opera en 9 países de América Latina y Europa recibe pedidos de todo tipo, de clientes que son instituciones financieras y de los equipos de los países, incluidos regulación local y mandatos de las redes de tarjetas. Llegaban en formatos y niveles de detalle distintos, sin un flujo común, y las preguntas sobre volumen, lead time, calidad o duplicados dependían de la memoria de las personas."
solution: "En la estrategia de producto trabajo con los stakeholders: hablo con los países (América Latina y Europa), entiendo cada pedido (mandatos de las redes de tarjetas, regulación local y pedidos de clientes que son instituciones financieras), analizo la viabilidad y si está dentro del alcance de la plataforma, y priorizo y encamino las demandas a los PMs especialistas. También estructuro la estrategia y la narrativa de roadmap que el liderazgo de producto presenta a los stakeholders.\n\n### Frente 1 · Product Operations e IA (lidero)\n\nLidero la operación del proceso de demandas, la calidad de entrada y el control de duplicados. Fui coautora de la plantilla oficial de especificación funcional y diseñé el nuevo proceso de gestión de demandas: entrada, triaje, revisión, comité, discovery y conversión. Encima construí una capa de IA, primero con asistentes en GPT, Jira, Confluence y Rovo, y ahora con Copilot y Copilot Studio. Un pipeline de datos determinista lee Jira y alimenta un hub de operaciones y un hub ejecutivo con controles automáticos antes de publicar. Un agente de calidad de entrada puntúa cada demanda nueva, lee los adjuntos y redacta la especificación en la plantilla oficial. Un control híbrido, léxico y con LLM, señala demandas que ya existen en el backlog con otra redacción. También escribí, versioné y probé una biblioteca RAG de dominio detrás de un asistente de conocimiento (Rovo) que debe citar sus fuentes. La IA prepara, la persona decide y el sistema registra: nada se escribe sin aprobación humana y cada escritura deja rastro.\n\n### Frente 2 · Roadmap y planificación multipaís (corresponsable)\n\nEn la planificación, soy corresponsable de consolidar el roadmap anual de la plataforma para países de América Latina y Europa: objetivos, alcance por mercado, brechas y exclusiones, secuenciación por release y los materiales que las áreas usan para evaluar cada entrega. Coordino las dependencias con los equipos locales, ingeniería, arquitectura e integradores, mantengo coherentes el roadmap presentado y el backlog (objetivos, responsables y clasificaciones) y reflejo en las releases las decisiones sobre mandatos de las redes de tarjetas: qué se cancela, se pospone o se agrupa. También soy la solicitante de funcionalidades de migración de plataforma con ejecución en paralelo (dual run) y conduje un saneamiento del backlog de demandas."
results:
  - "Estrategia y narrativa de roadmap estructuradas para que el liderazgo de producto las presente a los stakeholders, con las demandas de 9 países triadas, priorizadas y encaminadas por un solo flujo"
  - "Roadmap anual consolidado con alcance por mercado y secuenciación de releases para países de América Latina y Europa, con el roadmap presentado y el backlog coherentes"
  - "Proceso de gestión de demandas en producción desde abril de 2026, hoy el flujo oficial, medido de punta a punta"
  - "Pipeline en vivo de la demanda nueva al borrador de especificación, con nota de calidad y lectura de adjuntos"
  - "Duplicados detectados en tres puntos del embudo, con un veredicto explicable en lugar de una nota ciega"
  - "La IA se mide como el proceso que automatiza: calibración frente a revisores humanos, tasas de aceptación y de rechazo"
  - "Dos bases de conocimiento que no existían (gobernanza de agentes y una biblioteca RAG de dominio), escritas, versionadas y probadas"
  - "Pipeline de datos sobre 2.580 issues de Jira, con 7 métricas contratadas y 0 hallazgos en el release"
  - "Radar de duplicados: en un lote real, el 21% de 47 pedidos de negocio ya existía en el backlog con otra redacción"
  - "13 skills de automatización asistida en el ciclo de vida de la demanda; primeras escrituras de IA en Jira (31 títulos corregidos en un día) con registro público y aprobación humana"
  - "8 demandas procesadas de punta a punta en producción, con notas finales de calidad de la especificación entre 7,5 y 9,8"
sources: []
---

> Las cifras internas exactas de mi empleador no se divulgan en esta página.
