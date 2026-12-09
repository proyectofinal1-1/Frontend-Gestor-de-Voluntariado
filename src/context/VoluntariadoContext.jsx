
import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback
} from "react";

import { activities as actividadesIniciales } from "../data/activities";

const VoluntariadoContext = createContext(null);

const API_URL = import.meta.env.VITE_API_URL;

const traducirEstado = (estado) => {
  const estados = {
    pending: "Pendiente",
    accepted: "Aceptada",
    denied: "Denegada"
  };

  return estados[estado] || estado;
};

const estadoParaAPI = (estado) => {
  const estados = {
    Pendiente: "pending",
    Aceptada: "accepted",
    Denegada: "denied"
  };

  return estados[estado] || estado;
};

async function peticionAPI(ruta, opciones = {}) {
  if (!API_URL) {
    throw new Error("No está configurada la variable VITE_API_URL.");
  }

  const respuesta = await fetch(`${API_URL}${ruta}`, {
    ...opciones,
    headers: {
      "Content-Type": "application/json",
      ...opciones.headers
    }
  });

  const datos = await respuesta.json().catch(() => null);

  if (!respuesta.ok) {
    throw new Error(
      datos?.detail || "No se ha podido completar la operación."
    );
  }

  return datos;
}

function adaptarActividad(datos) {
  const actividadAnterior = actividadesIniciales.find(
    (actividad) => actividad.id === datos.id
  );

  return {
    ...actividadAnterior,
    id: datos.id,
    nombre: datos.title,
    categoria: actividadAnterior?.categoria || "",
    fecha: datos.date,
    hora: datos.start_time,
    lugar: datos.location,
    modalidad: actividadAnterior?.modalidad || "",
    descripcion: datos.description,
    plazasTotales: Number(datos.plazas_totales ?? datos.spots ?? 0),
    plazasOcupadas: Number(datos.plazas_ocupadas ?? 0),
    plazasDisponibles: Number(datos.plazas_disponibles ?? 0),
    imagen: actividadAnterior?.imagen || ""
  };
}

function adaptarSolicitud(datos) {
  return {
    id: datos.id,
    voluntarioId: datos.volunteer_id,
    actividadId: datos.activity_id,
    estado: traducirEstado(datos.status),

    nombre: datos.name,
    email: datos.email,
    telefono: datos.phone,
    empresa: datos.empresa,
    disponibilidad: datos.disponibilidad,
    privacidad: datos.privacidad,

    actividadNombre: datos.activity_title,
    actividadFecha: datos.activity_date,
    actividadHora: datos.activity_start_time,
    actividadLugar: datos.activity_location,

    asistencia: datos.attended ? "Asistió" : "Pendiente",
    horas: Number(datos.hours || 0)
  };
}

function adaptarVoluntario(datos) {
  return {
    id: datos.id,
    nombre: datos.name,
    email: datos.email,
    telefono: datos.phone,
    empresa: datos.empresa,
    disponibilidad: datos.disponibilidad,
    estado: datos.status
  };
}

export function VoluntariadoProvider({ children }) {
  const [solicitudes, setSolicitudes] = useState([]);
  const [actividadesBase, setActividadesBase] = useState([]);
  const [voluntariosAPI, setVoluntariosAPI] = useState([]);

  const [cargando, setCargando] = useState(true);
  const [errorCarga, setErrorCarga] = useState("");

  // CARGAR DATOS DESDE RENDER

  const cargarDatos = useCallback(async () => {
    try {
      setErrorCarga("");

      const [actividadesDatos, solicitudesDatos, voluntariosDatos] =
        await Promise.all([
          peticionAPI("/activities"),
          peticionAPI("/admin/requests"),
          peticionAPI("/volunteers")
        ]);

      setActividadesBase(
        actividadesDatos.map(adaptarActividad)
      );

      setSolicitudes(
        solicitudesDatos.map(adaptarSolicitud)
      );

      setVoluntariosAPI(
        voluntariosDatos.map(adaptarVoluntario)
      );
    } catch (error) {
      console.error("Error cargando los datos:", error);
      setErrorCarga(error.message);
    } finally {
      setCargando(false);
    }
  }, []);

  useEffect(() => {
    cargarDatos();
  }, [cargarDatos]);

  // CREAR ACTIVIDAD

  const crearActividad = async (datos) => {
    const plazasTotales = Number(datos.plazasTotales);

    if (!Number.isInteger(plazasTotales) || plazasTotales < 1) {
      return {
        ok: false,
        mensaje: "El número de plazas debe ser un entero mayor que cero."
      };
    }

    try {
      await peticionAPI("/activities", {
        method: "POST",
        body: JSON.stringify({
          title: datos.nombre,
          description: datos.descripcion,
          date: datos.fecha,
          start_time: datos.hora,
          location: datos.lugar,
          spots: plazasTotales
        })
      });

      await cargarDatos();

      return {
        ok: true,
        mensaje: "Actividad creada correctamente."
      };
    } catch (error) {
      return {
        ok: false,
        mensaje: error.message
      };
    }
  };

  // EDITAR ACTIVIDAD

  const editarActividad = async (id, datos) => {
    const actividad = actividadesBase.find(
      (item) => item.id === id
    );

    if (!actividad) {
      return {
        ok: false,
        mensaje: "La actividad no existe."
      };
    }

    const plazasTotales = Number(datos.plazasTotales);

    if (!Number.isInteger(plazasTotales) || plazasTotales < 1) {
      return {
        ok: false,
        mensaje: "Introduce un número de plazas válido."
      };
    }

    if (plazasTotales < actividad.plazasOcupadas) {
      return {
        ok: false,
        mensaje:
          "Las plazas totales no pueden ser inferiores a las plazas ocupadas."
      };
    }

    try {
      await peticionAPI(`/activities/${id}`, {
        method: "PUT",
        body: JSON.stringify({
          title: datos.nombre,
          description: datos.descripcion,
          date: datos.fecha,
          start_time: datos.hora,
          location: datos.lugar,
          spots: plazasTotales
        })
      });

      await cargarDatos();

      return {
        ok: true,
        mensaje: "Actividad actualizada correctamente."
      };
    } catch (error) {
      return {
        ok: false,
        mensaje: error.message
      };
    }
  };

  // ELIMINAR ACTIVIDAD

  const eliminarActividad = async (id) => {
    try {
      await peticionAPI(`/activities/${id}`, {
        method: "DELETE"
      });

      await cargarDatos();

      return {
        ok: true,
        mensaje: "Actividad eliminada correctamente."
      };
    } catch (error) {
      return {
        ok: false,
        mensaje: error.message
      };
    }
  };

  // ACEPTAR O DENEGAR UNA SOLICITUD

  const actualizarEstadoSolicitud = async (id, nuevoEstado) => {
    try {
      await peticionAPI(`/enrollments/${id}/status`, {
        method: "PATCH",
        body: JSON.stringify({
          status: estadoParaAPI(nuevoEstado)
        })
      });

      await cargarDatos();

      return {
        ok: true,
        mensaje: `Solicitud ${nuevoEstado.toLowerCase()} correctamente.`
      };
    } catch (error) {
      return {
        ok: false,
        mensaje: error.message
      };
    }
  };

  // ACTUALIZAR ASISTENCIA

  const actualizarAsistencia = async (id, asistencia) => {
    try {
      await peticionAPI(`/enrollments/${id}/attendance`, {
        method: "PATCH",
        body: JSON.stringify({
          attended: asistencia === "Asistió" || asistencia === true
        })
      });

      await cargarDatos();

      return {
        ok: true,
        mensaje: "Asistencia actualizada correctamente."
      };
    } catch (error) {
      return {
        ok: false,
        mensaje: error.message
      };
    }
  };

  // VOLUNTARIOS CON AL MENOS UNA SOLICITUD ACEPTADA

  const voluntariosAceptados = Array.from(
    new Map(
      solicitudes
        .filter((solicitud) => solicitud.estado === "Aceptada")
        .map((solicitud) => {
          const voluntarioAPI = voluntariosAPI.find(
            (voluntario) =>
              voluntario.id === solicitud.voluntarioId
          );

          return [
            solicitud.email.trim().toLowerCase(),
            {
              nombre: solicitud.nombre,
              email: solicitud.email,
              telefono: solicitud.telefono,
              empresa: solicitud.empresa,
              disponibilidad: solicitud.disponibilidad,
              ...(voluntarioAPI || {})
            }
          ];
        })
    ).values()
  );

  // RESUMEN DEL DASHBOARD

  const resumen = {
    pendientes: solicitudes.filter(
      (s) => s.estado === "Pendiente"
    ).length,

    aceptadas: solicitudes.filter(
      (s) => s.estado === "Aceptada"
    ).length,

    denegadas: solicitudes.filter(
      (s) => s.estado === "Denegada"
    ).length,

    voluntarios: voluntariosAceptados.length,

    actividades: actividadesBase.length,

    plazasDisponibles: actividadesBase.reduce(
      (total, actividad) =>
        total + actividad.plazasDisponibles,
      0
    ),

    plazasOcupadas: actividadesBase.reduce(
      (total, actividad) =>
        total + actividad.plazasOcupadas,
      0
    )
  };

  return (
    <VoluntariadoContext.Provider
      value={{
        solicitudes,
        setSolicitudes,
        actividades: actividadesBase,
        voluntarios: voluntariosAceptados,
        resumen,

        cargando,
        errorCarga,
        cargarDatos,

        crearActividad,
        editarActividad,
        eliminarActividad,

        actualizarEstadoSolicitud,
        actualizarAsistencia
      }}
    >
      {children}
    </VoluntariadoContext.Provider>
  );
}

export function useVoluntariado() {
  const contexto = useContext(VoluntariadoContext);

  if (!contexto) {
    throw new Error(
      "useVoluntariado debe utilizarse dentro de VoluntariadoProvider"
    );
  }

  return contexto;
}
