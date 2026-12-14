---
title: "IA aplicada a Product Operations: de la entrada de demandas a un pipeline de especificación auditable en producción"
label: "IA · PRODUCT OPS · AUTOMATIZACIÓN DE WORKFLOWS"
summary: "Diseñé un proceso de gestión de demandas para una plataforma de procesamiento de tarjetas y construí encima una capa de IA, hoy en producción: triaje con nota de calidad, borrador de especificación, detección de duplicados y aprobación humana en cada escritura."
role: "Product Operations & AI Automation Specialist · Getnet"
period: "2026"
status: "in-progress"
order: 1
tags: ["Automatización de workflows con IA", "Product Operations", "Humano en el loop", "Jira", "Copilot Studio"]
challenge: "Una plataforma de procesamiento de tarjetas que opera en 9 países recibe demandas marcadas por mandatos de las redes de tarjetas y la regulación local. Llegaban en formatos y niveles de detalle distintos, sin un flujo común, y las preguntas sobre volumen, lead time, calidad o duplicados dependían de la memoria de las personas."
solution: "Fui coautora de la plantilla oficial de especificación funcional y diseñé el nuevo proceso de gestión de demandas: entrada, triaje, revisión, comité, discovery y conversión. Encima construí una capa de IA, primero con asistentes en GPT, Jira, Confluence y Rovo, y ahora con Copilot y Copilot Studio. Un pipeline de datos determinista lee Jira y alimenta un hub de operaciones y un hub ejecutivo con controles automáticos antes de publicar. Un agente de calidad de entrada puntúa cada demanda nueva, lee los adjuntos y redacta la especificación en la plantilla oficial. Un control híbrido, léxico y con LLM, señala demandas que ya existen en el backlog con otra redacción. La IA prepara, la persona decide y el sistema registra: nada se escribe sin aprobación humana y cada escritura deja rastro. También monté desde cero una base de conocimiento de dominio para recuperación (RAG), a partir de regulación, catálogo de productos y mapa de capacidades, con un asistente de Rovo encima que debe citar sus fuentes y superó un conjunto de pruebas de validación. Cada agente sigue una biblioteca de gobernanza versionada: modelo de puntuación, taxonomías, reglas de duplicados y reglas regulatorias."
results:
  - "Proceso de gestión de demandas en producción desde abril de 2026, hoy el flujo oficial, medido de punta a punta"
  - "Pipeline en vivo de la demanda nueva al borrador de especificación, con nota de calidad y lectura de adjuntos"
  - "Duplicados detectados en tres puntos del embudo, con un veredicto explicable en lugar de una nota ciega"
  - "La IA se mide como el proceso que automatiza: calibración frente a revisores humanos, tasas de aceptación y de rechazo"
  - "Dos bases de conocimiento que no existían (gobernanza de agentes y una biblioteca RAG de dominio), escritas, versionadas y probadas"
  - "Pipeline de datos sobre 2.580 issues de Jira y más de 150.000 eventos de historial, con 7 métricas contratadas y 0 hallazgos en el release"
  - "Radar de duplicados: en un lote real, el 21% de 47 pedidos de negocio ya existía en el backlog con otra redacción"
  - "13 skills de automatización asistida en el ciclo de vida de la demanda; primeras escrituras de IA en Jira (31 títulos corregidos en un día) con registro público y aprobación humana"
  - "8 demandas procesadas de punta a punta en producción, con notas finales de calidad de la especificación entre 7,5 y 9,8"
sources: []
---

> Las cifras internas de mi empleador quedan fuera de esta página. En una entrevista puedo mostrar el método, el modelo de métricas y una versión genérica del flujo.
