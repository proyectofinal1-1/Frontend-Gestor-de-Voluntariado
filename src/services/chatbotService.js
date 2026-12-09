const API_URL = import.meta.env.VITE_API_URL;
const REQUEST_TIMEOUT_MS = 15000;

export async function sendMessage(question) {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    const response = await fetch(`${API_URL}/chat/`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ mensaje: question }),
      signal: controller.signal,
    });

    if (!response.ok) {
      throw new Error(`Error del servidor (${response.status})`);
    }

    const data = await response.json();

    if (!data || typeof data.respuesta !== "string" || !data.respuesta.trim()) {
      throw new Error("La respuesta del servidor no tiene el formato esperado.");
    }

    return data.respuesta;
  } catch (error) {
    if (error.name === "AbortError") {
      throw new Error("El servidor tardó demasiado en responder.");
    }
    throw error;
  } finally {
    clearTimeout(timeoutId);
  }
}

