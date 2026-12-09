export async function sendMessage(question) {
  const response = await fetch(`${API_URL}/chat/`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ mensaje: question }),
  });

  if (!response.ok) {
    throw new Error("Error al conectar con el servidor del chatbot");
  }

  const data = await response.json();
  return data.respuesta;
}
