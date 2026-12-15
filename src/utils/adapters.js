import { fechaParaInput, horaParaInput } from "./fecha";

// ==========================================
// ESTADOS DE SOLICITUDES Y ASISTENCIA
// ==========================================

export function adaptarEstadoSolicitud(estado) {
  const estados = {
    pending: "Pendiente",
    accepted: "Aceptada",
    denied: "Denegada"
  };

  return estados[estado] || estado;
}

export function adaptarAsistencia(estado) {
  const estados = {
    pending: "Pendiente",
    attended: "Asistió",
    absent: "No asistió"
  };

  return estados[estado] || "Pendiente";
}

export function estadoParaAPI(estado) {
  const estados = {
    Pendiente: "pending",
    Aceptada: "accepted",
    Denegada: "denied"
  };

  return estados[estado] || estado;
}

export function asistenciaParaAPI(asistencia) {
  const estados = {
    Pendiente: "pending",
    Asistió: "attended",
    "No asistió": "absent"
  };

  return estados[asistencia] || asistencia;
}

// ==========================================
// ACTIVIDADES
// ==========================================

export function adaptarActividad(actividad) {
  return {
    id: actividad.id,

    nombre: actividad.title,
    titulo: actividad.title,

    categoria: actividad.category,
    modalidad: actividad.modality,

    fecha: fechaParaInput(actividad.date),
    hora: horaParaInput(actividad.start_time),

    lugar: actividad.location,
    descripcion: actividad.description,

    plazasTotales: Number(
      actividad.plazas_totales ?? actividad.spots ?? 0
    ),

    plazasOcupadas: Number(actividad.plazas_ocupadas ?? 0),

    plazasDisponibles: Number(
      actividad.plazas_disponibles ?? 0
    ),

    imagen: actividad.image || "",

    // Clases asignadas a la actividad
    clases: actividad.clases || [],

    // IDs de las clases asignadas
    classIds: (actividad.class_ids || []).map(Number)
  };
}

// ==========================================
// SOLICITUDES
// ==========================================

export function adaptarSolicitud(solicitud) {
  return {
    id: solicitud.id,

    voluntarioId: solicitud.volunteer_id,
    actividadId: solicitud.activity_id,

    nombre: solicitud.name,
    email: solicitud.email,
    telefono: solicitud.phone || "",

    empresa: solicitud.empresa || "",
    disponibilidad: solicitud.disponibilidad || "",
    privacidad: solicitud.privacidad,

    estado: adaptarEstadoSolicitud(solicitud.status),

    asistencia: adaptarAsistencia(solicitud.attendance_status),

    asistio: Boolean(solicitud.attended),

    horas: Number(solicitud.hours || 0),

    actividadNombre: solicitud.activity_title || "",
    actividadFecha: solicitud.activity_date || "",
    actividadHora: solicitud.activity_start_time || "",
    actividadLugar: solicitud.activity_location || ""
  };
}

// ==========================================
// VOLUNTARIOS
// ==========================================

export function adaptarVoluntario(voluntario) {
  return {
    id: voluntario.id,

    nombre: voluntario.name,
    email: voluntario.email,
    telefono: voluntario.phone || "",

    empresa: voluntario.empresa || "",
    disponibilidad: voluntario.disponibilidad || "",

    privacidad: voluntario.privacidad
  };
}
