// ==========================================
// CONFIGURACIÓN Y CLIENTE HTTP
// ==========================================

// URL de la API de Render
export const API_URL = (
  import.meta.env.VITE_API_URL
)

// Extraer el mensaje de error devuelto por la API
export async function obtenerError(response) {
  try {
    const data = await response.json();
    return data.detail || data.mensaje || "Ha ocurrido un error.";
  } catch {
    return "No se ha podido completar la operación.";
  }
}

// Petición genérica a la API.
//
// `mensajeError` permite conservar los mensajes genéricos que
// algunas pantallas mostraban sin leer el cuerpo de la respuesta.
export async function solicitar(
  ruta,
  { method = "GET", body, headers, mensajeError } = {}
) {
  const response = await fetch(`${API_URL}${ruta}`, {
    method,
    headers:
      body !== undefined
        ? { "Content-Type": "application/json", ...headers }
        : headers,
    body: body !== undefined ? JSON.stringify(body) : undefined
  });

  if (!response.ok) {
    throw new Error(
      mensajeError !== undefined
        ? mensajeError
        : await obtenerError(response)
    );
  }

  if (response.status === 204) {
    return null;
  }

  try {
    return await response.json();
  } catch {
    return null;
  }
}
