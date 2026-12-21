---
title: "Legal Ops para un despacho unipersonal"
subtitle: "Un embudo con IA de la entrada a la reunión"
label: "LEGAL OPS · AUTOMATIZACIÓN · IA"
summary: "Proyecto independiente: una capa de operaciones para un despacho jurídico unipersonal y consultivo, con formulario de entrada, triaje con IA, CRM, borradores para revisión y agenda de reuniones, hecha en Make y Google Workspace con aprobación humana en cada paso que llega al cliente."
role: "Diseño de producto y automatización · proyecto independiente"
period: "2026"
status: "in-progress"
order: 7
tags: ["Legal Ops", "Make", "CRM en Google Sheets", "Triaje con IA", "BPMN", "Humano en el loop"]
challenge: "Quien ejerce sola también es el área comercial, la secretaria y el back office. Cada lead nuevo necesita triaje, respuesta, horario de reunión, contrato y pago, todo dentro de las reglas de publicidad de la OAB (Provimento 205/2021) y de los límites de protección de datos, sin presupuesto para un ERP jurídico."
solution: "Mapeé todo el recorrido en BPMN, del anuncio o sitio web al formulario, triaje, reunión, contrato y pago, y lo construí paso a paso. El Flujo 1 corre en Make cada 15 minutos: lee las respuestas nuevas del formulario, elimina los números de identificación personal con una regex antes de cualquier paso de IA, pide a la IA el área, la urgencia y un resumen, registra el lead en un CRM hecho en Google Sheets y prepara un borrador de correo que la abogada revisa antes de enviar. Las excepciones se señalan sin detener el flujo. El Flujo 2 solo agenda la reunión después de que la abogada aprueba un horario en el CRM: revisa la agenda, crea un evento de 30 minutos con Google Meet o registra el conflicto. La firma del contrato y el pago con tarjeta están diseñados como los próximos flujos, cada uno con una aprobación."
results:
  - "Flujo 1 (formulario → triaje con IA → CRM → borrador para revisión) construido y probado en Make"
  - "Flujo 2 (aprobación en el CRM → revisión de agenda → evento con Meet) construido y en pruebas"
  - "Seis flujos mapeados en BPMN, más una hoja de costos operativos con la fuente de cada precio"
  - "Guardrails desde el diseño: ningún número de identificación ni dato de salud va a la IA, y nada llega al cliente sin aprobación humana"
sources: []
flow: {"title": "Flujo 1 y Flujo 2", "steps": [{"title": "Formulario", "text": "Respuestas nuevas leídas cada 15 minutos"}, {"title": "Filtro de privacidad", "text": "Documento fiscal eliminado antes de cualquier paso con IA"}, {"title": "Triaje con IA", "text": "Área, urgencia y resumen"}, {"title": "CRM", "text": "Lead registrado en un CRM en Google Sheets"}, {"title": "Revisión", "text": "Borrador de email que la abogada revisa antes de enviar"}, {"title": "Reunión", "text": "Tras la aprobación: control de agenda y evento de 30 minutos con Meet"}], "lane": "Aprobación humana en cada paso que llega al cliente. Firma de contrato y pago con tarjeta están diseñados como los próximos flujos."}
---

> Proyecto independiente, todavía en un entorno de pruebas con leads ficticios. Algunas cifras y flujos cambiarán con las pruebas.
