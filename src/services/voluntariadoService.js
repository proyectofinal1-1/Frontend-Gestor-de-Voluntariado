import { API_URL, solicitar } from "./api";

// ==========================================
// ACTIVIDADES
// ==========================================

export const obtenerActividades = (opciones) =>
  solicitar("/activities", opciones);

export const crearActividad = (actividad) =>
  solicitar("/activities", {
    method: "POST",
    body: actividad
  });

export const actualizarActividad = (id, actividad) =>
  solicitar(`/activities/${id}`, {
    method: "PUT",
    body: actividad
  });

export const eliminarActividad = (id) =>
  solicitar(`/activities/${id}`, {
    method: "DELETE"
  });

// ==========================================
// VOLUNTARIOS
// ==========================================

export const obtenerVoluntarios = () => solicitar("/volunteers");

// El formulario público conserva su propio mensaje de error.
export async function registrarVoluntario(payload) {
  const response = await fetch(`${API_URL}/volunteers`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(payload)
  });

  const resultado = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(
      resultado.detail || "No se pudo registrar la solicitud."
    );
  }

  return resultado;
}

// ==========================================
// SOLICITUDES
// ==========================================

export const obtenerSolicitudes = () => solicitar("/enrollments/admin/requests");

export const actualizarEstadoSolicitud = (id, status) =>
  solicitar(`/enrollments/${id}/status`, {
    method: "PATCH",
    body: { status }
  });

export const actualizarAsistencia = (id, attendanceStatus, hours) =>
  solicitar(`/enrollments/${id}/attendance`, {
    method: "PATCH",
    body: {
      attendance_status: attendanceStatus,
      hours
    }
  });

// ==========================================
// CLASES
// ==========================================

export const obtenerClases = () => solicitar("/classes");

export const crearClase = (name) =>
  solicitar("/classes", {
    method: "POST",
    body: { name }
  });
