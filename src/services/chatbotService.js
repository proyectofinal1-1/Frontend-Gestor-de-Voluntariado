export async function sendMessage(question) {
  const text = question
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");

  // Número de actividades permitidas
  if (
    text.includes("varias") ||
    text.includes("cuantas actividades") ||
    text.includes("elegir") ||
    text.includes("seleccionar") ||
    text.includes("mas de una") ||
    text.includes("dos actividades") ||
    text.includes("tres actividades")
  ) {
    return `¡Sí! Puedes seleccionar entre 1 y 3 actividades de voluntariado en el formulario de inscripción.

• Mínimo: 1 actividad.
• Máximo: 3 actividades.

Elige las que mejor se adapten a tus intereses y disponibilidad.`;
  }

  // Fechas y horarios
  if (
    text.includes("fecha") ||
    text.includes("horario") ||
    text.includes("cuando")
  ) {
    return "Las fechas y horarios de las actividades están pendientes de confirmación.";
  }

  // Inscripción
  if (
    text.includes("inscribir") ||
    text.includes("participar") ||
    text.includes("ser voluntario")
  ) {
    return `Para participar como voluntario/a:

1. Completa el formulario de inscripción.
2. Selecciona entre 1 y 3 actividades.
3. Envía tu solicitud.
4. Espera la confirmación de la responsable del programa.`;
  }

  // Contacto
  if (
    text.includes("contacto") ||
    text.includes("contactar")
  ) {
    return "Puedes contactar con la responsable del programa de voluntariado o consultar los datos de contacto en el apartado Sobre nosotros.";
  }

  // Tipos de actividades
  if (
    text.includes("actividades") ||
    text.includes("tipos")
  ) {
    return `Factoría F5 cuenta con seis tipos de voluntariado:

• Mentorías.
• Masterclass y talleres.
• Acompañamiento a proyectos finales.
• Sesiones Inspira.
• Speed Dating y simulaciones de entrevistas.
• Visitas a empresas.

Puedes consultar más información en el apartado de Actividades.`;
  }

  // Respuesta predeterminada
  return "Por el momento no dispongo de información suficiente para responder a esa pregunta. Puedes consultar el apartado de Actividades o Sobre nosotros.";
}