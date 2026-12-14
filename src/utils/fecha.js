// ==========================================
// FECHAS Y HORAS
// ==========================================

// Convertir una fecha de la API a YYYY-MM-DD
export const fechaParaInput = (fecha) =>
  fecha ? String(fecha).slice(0, 10) : "";

// Convertir una hora de la API a HH:MM
export const horaParaInput = (hora) =>
  hora ? String(hora).slice(0, 5) : "";

// Mostrar una fecha en formato DD/MM/AAAA
export const formatearFecha = (
  fecha,
  valorVacio = "No disponible"
) => {
  if (!fecha) return valorVacio;

  const partes = fechaParaInput(fecha).split("-");

  if (partes.length !== 3) return valorVacio;

  const [anio, mes, dia] = partes;

  return `${dia}/${mes}/${anio}`;
};

// Mostrar la fecha de una actividad.
// Si el valor original no es una fecha ISO se mantiene tal cual.
export const formatearFechaActividad = (fecha) => {
  if (!fecha) return "Sin fecha";

  const partes = fechaParaInput(fecha).split("-");

  if (partes.length !== 3) return fecha;

  return formatearFecha(fecha, fecha);
};
