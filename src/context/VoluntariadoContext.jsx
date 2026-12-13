
import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback
} from "react";

const VoluntariadoContext = createContext(null);

// URL de la API de Render
const API_URL = (
  import.meta.env.VITE_API_URL ||
  "https://api-gestor-de-voluntariado.onrender.com"
).replace(/\/$/, "");


// ==========================================
// FUNCIONES AUXILIARES
// ==========================================

async function obtenerError(response) {
  try {
    const data = await response.json();
    return data.detail || data.mensaje || "Ha ocurrido un error.";
  } catch {
    return "No se ha podido completar la operación.";
  }
}


// Convertir estados de solicitudes

function adaptarEstadoSolicitud(estado) {
  const estados = {
    pending: "Pendiente",
    accepted: "Aceptada",
    denied: "Denegada"
  };

  return estados[estado] || estado;
}


// Convertir estados de asistencia

function adaptarAsistencia(estado) {
  const estados = {
    pending: "Pendiente",
    attended: "Asistió",
    absent: "No asistió"
  };

  return estados[estado] || "Pendiente";
}


// Convertir estados de la interfaz a la API

function estadoParaAPI(estado) {
  const estados = {
    Pendiente: "pending",
    Aceptada: "accepted",
    Denegada: "denied"
  };

  return estados[estado] || estado;
}


// Convertir asistencia de la interfaz a la API

function asistenciaParaAPI(asistencia) {
  const estados = {
    Pendiente: "pending",
    Asistió: "attended",
    "No asistió": "absent"
  };

  return estados[asistencia] || asistencia;
}


// Adaptar actividades de la base de datos

function adaptarActividad(actividad) {
  return {
    id: actividad.id,

    nombre: actividad.title,
    titulo: actividad.title,

    categoria: actividad.category,
    modalidad: actividad.modality,

    fecha: actividad.date
      ? String(actividad.date).split("T")[0]
      : "",

    hora: actividad.start_time
      ? String(actividad.start_time).slice(0, 5)
      : "",

    lugar: actividad.location,
    descripcion: actividad.description,

    plazasTotales: Number(
      actividad.plazas_totales ?? actividad.spots ?? 0
    ),

    plazasOcupadas: Number(
      actividad.plazas_ocupadas ?? 0
    ),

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


// Adaptar solicitudes de la base de datos

function adaptarSolicitud(solicitud) {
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

    asistencia: adaptarAsistencia(
      solicitud.attendance_status
    ),

    asistio: Boolean(solicitud.attended),

    horas: Number(solicitud.hours || 0),

    actividadNombre: solicitud.activity_title || "",
    actividadFecha: solicitud.activity_date || "",
    actividadHora: solicitud.activity_start_time || "",
    actividadLugar: solicitud.activity_location || ""
  };
}


// Adaptar voluntarios de la base de datos

function adaptarVoluntario(voluntario) {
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


// ==========================================
// PROVIDER
// ==========================================

export function VoluntariadoProvider({ children }) {

  const [solicitudes, setSolicitudes] = useState([]);
  const [actividadesBase, setActividadesBase] = useState([]);
  const [voluntarios, setVoluntarios] = useState([]);
  
  // NUEVO: clases disponibles
  const [clases, setClases] = useState([]);

  const [cargando, setCargando] = useState(true);
  const [errorCarga, setErrorCarga] = useState(null);


  // ==========================================
  // CARGAR DATOS DESDE RENDER
  // ==========================================

  const cargarDatos = useCallback(async () => {

    setCargando(true);
    setErrorCarga(null);

    try {
      const [
        respuestaActividades,
        respuestaVoluntarios,
        respuestaSolicitudes,
        respuestaClases
      ] = await Promise.all([
        fetch(`${API_URL}/activities`),
        fetch(`${API_URL}/volunteers`),
        fetch(`${API_URL}/admin/requests`),
        fetch(`${API_URL}/classes`)
      ]);

      if (!respuestaActividades.ok) {
        throw new Error(await obtenerError(respuestaActividades));
      }

      if (!respuestaVoluntarios.ok) {
        throw new Error(await obtenerError(respuestaVoluntarios));
      }

      if (!respuestaSolicitudes.ok) {
        throw new Error(await obtenerError(respuestaSolicitudes));
      }

      if (!respuestaClases.ok) {
        throw new Error(await obtenerError(respuestaClases));
      }

      const datosActividades = await respuestaActividades.json();
      const datosVoluntarios = await respuestaVoluntarios.json();
      const datosSolicitudes = await respuestaSolicitudes.json();
      const datosClases = await respuestaClases.json();

      setActividadesBase(
        datosActividades.map(adaptarActividad)
      );

      setVoluntarios(
        datosVoluntarios.map(adaptarVoluntario)
      );

      setSolicitudes(
        datosSolicitudes.map(adaptarSolicitud)
      );

      setClases(datosClases);

    } catch (error) {
      console.error("Error cargando los datos:", error);

      setErrorCarga(
        error.message || "No se pudieron cargar los datos."
      );

    } finally {
      setCargando(false);
    }

  }, []);


  // Cargar los datos al iniciar la aplicación

  useEffect(() => {
    cargarDatos();
  }, [cargarDatos]);


  // ==========================================
  // ACTIVIDADES Y VOLUNTARIOS
  // ==========================================

  const actividades = actividadesBase;


  // Obtener voluntarios que tienen al menos
  // una solicitud aceptada.
  // Evitar duplicados por correo electrónico.

  const voluntariosAceptados = Array.from(
    new Map(
      solicitudes
        .filter((solicitud) => solicitud.estado === "Aceptada")
        .map((solicitud) => [
          String(solicitud.email).trim().toLowerCase(),
          {
            id: solicitud.voluntarioId,
            nombre: solicitud.nombre,
            email: solicitud.email,
            telefono: solicitud.telefono,
            empresa: solicitud.empresa,
            disponibilidad: solicitud.disponibilidad,
            privacidad: solicitud.privacidad
          }
        ])
    ).values()
  );


  // ==========================================
  // CREAR CLASE
  // ==========================================

  const crearClase = async (nombre) => {

    const nombreNormalizado = String(nombre || "")
      .trim()
      .toUpperCase();

    if (!nombreNormalizado) {
      return {
        ok: false,
        mensaje: "Introduce el nombre de la clase."
      };
    }

    // Evitar duplicados antes de llamar a la API

    const yaExiste = clases.some(
      (clase) =>
        clase.name.trim().toLowerCase() ===
        nombreNormalizado.toLowerCase()
    );

    if (yaExiste) {
      return {
        ok: false,
        mensaje: "Esta clase ya existe."
      };
    }

    try {
      const response = await fetch(`${API_URL}/classes`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          name: nombreNormalizado
        })
      });

      if (!response.ok) {
        throw new Error(await obtenerError(response));
      }

      const nuevaClase = await response.json();

      setClases((actuales) =>
        [...actuales, nuevaClase].sort((a, b) =>
          a.name.localeCompare(b.name)
        )
      );

      return {
        ok: true,
        mensaje: "Clase creada correctamente.",
        clase: nuevaClase
      };

    } catch (error) {
      console.error("Error creando clase:", error);

      return {
        ok: false,
        mensaje: error.message
      };
    }
  };


  // ==========================================
  // CREAR ACTIVIDAD
  // ==========================================

  const crearActividad = async (datos) => {

    const plazasTotales = Number(datos.plazasTotales);

    if (!Number.isInteger(plazasTotales) || plazasTotales < 1) {
      return {
        ok: false,
        mensaje: "El número de plazas debe ser un entero mayor que cero."
      };
    }

    const nuevaActividad = {
      title: datos.nombre,
      description: datos.descripcion,
      date: datos.fecha,
      start_time: datos.hora,
      location: datos.lugar,
      spots: plazasTotales,
      category: datos.categoria,
      modality: datos.modalidad,
      image: datos.imagen,

      // NUEVO: clases seleccionadas
      class_ids: (datos.classIds || []).map(Number)
    };

    try {
      const response = await fetch(`${API_URL}/activities`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(nuevaActividad)
      });

      if (!response.ok) {
        throw new Error(await obtenerError(response));
      }

      await cargarDatos();

      return {
        ok: true,
        mensaje: "Actividad creada correctamente."
      };

    } catch (error) {
      console.error("Error creando actividad:", error);

      return {
        ok: false,
        mensaje: error.message
      };
    }
  };


  // ==========================================
  // EDITAR ACTIVIDAD
  // ==========================================

  const editarActividad = async (id, datos) => {

    const actividad = actividades.find(
      (item) => String(item.id) === String(id)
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
        mensaje: "Las plazas totales no pueden ser inferiores a las plazas ocupadas."
      };
    }

    const actividadActualizada = {
      title: datos.nombre,
      description: datos.descripcion,
      date: datos.fecha,
      start_time: datos.hora,
      location: datos.lugar,
      spots: plazasTotales,
      category: datos.categoria,
      modality: datos.modalidad,
      image: datos.imagen,

      // NUEVO: actualizar clases asignadas
      class_ids: (datos.classIds || []).map(Number)
    };

    try {
      const response = await fetch(
        `${API_URL}/activities/${id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(actividadActualizada)
        }
      );

      if (!response.ok) {
        throw new Error(await obtenerError(response));
      }

      await cargarDatos();

      return {
        ok: true,
        mensaje: "Actividad actualizada correctamente."
      };

    } catch (error) {
      console.error("Error editando actividad:", error);

      return {
        ok: false,
        mensaje: error.message
      };
    }
  };


  // ==========================================
  // ELIMINAR ACTIVIDAD
  // ==========================================

  const eliminarActividad = async (id) => {

    try {
      const response = await fetch(
        `${API_URL}/activities/${id}`,
        {
          method: "DELETE"
        }
      );

      if (!response.ok) {
        throw new Error(await obtenerError(response));
      }

      await cargarDatos();

      return {
        ok: true,
        mensaje: "Actividad eliminada correctamente."
      };

    } catch (error) {
      console.error("Error eliminando actividad:", error);

      return {
        ok: false,
        mensaje: error.message
      };
    }
  };


  // ==========================================
  // SOLICITUDES
  // ==========================================

  const actualizarEstadoSolicitud = async (id, nuevoEstado) => {

    const estado = estadoParaAPI(nuevoEstado);

    if (!["pending", "accepted", "denied"].includes(estado)) {
      return {
        ok: false,
        mensaje: "El estado indicado no es válido."
      };
    }

    try {
      const response = await fetch(
        `${API_URL}/enrollments/${id}/status`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            status: estado
          })
        }
      );

      if (!response.ok) {
        throw new Error(await obtenerError(response));
      }

      await cargarDatos();

      return {
        ok: true,
        mensaje: "Estado de la solicitud actualizado correctamente."
      };

    } catch (error) {
      console.error("Error actualizando solicitud:", error);

      return {
        ok: false,
        mensaje: error.message
      };
    }
  };


  // ==========================================
  // ASISTENCIA
  // ==========================================

  const actualizarAsistencia = async (id, nuevaAsistencia, horas = 0) => {

    const asistencia = asistenciaParaAPI(nuevaAsistencia);
    const horasNumericas = Number(horas);

    if (!["pending", "attended", "absent"].includes(asistencia)) {
      return {
        ok: false,
        mensaje: "El estado de asistencia no es válido."
      };
    }

    if (
      asistencia === "attended" &&
      (
        !Number.isFinite(horasNumericas) ||
        horasNumericas < 0 ||
        horasNumericas > 24
      )
    ) {
      return {
        ok: false,
        mensaje: "Introduce un número de horas entre 0 y 24."
      };
    }

    try {
      const response = await fetch(
        `${API_URL}/enrollments/${id}/attendance`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            attendance_status: asistencia,
            hours: asistencia === "attended" ? horasNumericas : 0
          })
        }
      );

      if (!response.ok) {
        throw new Error(await obtenerError(response));
      }

      await cargarDatos();

      return {
        ok: true,
        mensaje: "Asistencia y horas actualizadas correctamente."
      };

    } catch (error) {
      console.error("Error actualizando asistencia:", error);

      return {
        ok: false,
        mensaje: error.message || "No se pudo actualizar la asistencia."
      };
    }
  };


  // ==========================================
  // RESUMEN DEL DASHBOARD
  // ==========================================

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


  // ==========================================
  // CONTEXTO
  // ==========================================

  return (
    <VoluntariadoContext.Provider
      value={{
        solicitudes,
        setSolicitudes,

        actividades,
        voluntarios,
        voluntariosAceptados,
        resumen,

        // NUEVO: clases
        clases,
        crearClase,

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


// ==========================================
// HOOK
// ==========================================

export function useVoluntariado() {
  const contexto = useContext(VoluntariadoContext);

  if (!contexto) {
    throw new Error(
      "useVoluntariado debe utilizarse dentro de VoluntariadoProvider"
    );
  }

  return contexto;
}
