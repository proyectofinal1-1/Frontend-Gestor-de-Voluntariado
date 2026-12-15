import { useEffect, useState } from "react";

import { obtenerEstadisticas } from "../services/estadisticasService";

const resumenInicial = {
  voluntarios_participantes: 0,
  horas_realizadas: 0,
  participaciones_completadas: 0,
  media_horas: 0
};

export function useEstadisticas() {
  const [voluntarios, setVoluntarios] = useState([]);
  const [resumen, setResumen] = useState(resumenInicial);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let montado = true;

    const cargarEstadisticas = async () => {
      try {
        setCargando(true);
        setError("");

        const datos = await obtenerEstadisticas();

        if (!montado) return;

        setResumen(datos.resumen);
        setVoluntarios(datos.voluntarios);
      } catch (err) {
        if (!montado) return;

        setError(
          err.message || "Error al conectar con el servidor."
        );
      } finally {
        if (montado) {
          setCargando(false);
        }
      }
    };

    cargarEstadisticas();

    return () => {
      montado = false;
    };
  }, []);

  return { resumen, voluntarios, cargando, error };
}
