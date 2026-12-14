import { API_URL, solicitar } from "./api";

export async function obtenerEstadisticas() {
  const response = await fetch(`${API_URL}/estadisticas/resumen`, {
    method: "GET"
  });

  if (!response.ok) {
    throw new Error("No se pudieron cargar las estadísticas.");
  }

  return response.json();
}

// El login conserva su propio mensaje de error.
export async function iniciarSesionAdmin({ email, password }) {
  const response = await fetch(`${API_URL}/estadisticas/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ email, password })
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.detail || "Error al iniciar sesión.");
  }

  return data;
}
