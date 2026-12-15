import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback
} from "react";

import {
  obtenerActividades,
  obtenerVoluntarios,
  obtenerSolicitudes,
  obtenerClases,
  crearClase as crearClaseAPI,
  crearActividad as crearActividadAPI,
  actualizarActividad as actualizarActividadAPI,
  eliminarActividad as eliminarActividadAPI,
  actualizarEstadoSolicitud as actualizarEstadoSolicitudAPI,
  actualizarAsistencia as actualizarAsistenciaAPI
} from "../services/voluntariadoService";

import {
  adaptarActividad,
  adaptarSolicitud,
  adaptarVoluntario,
  estadoParaAPI,
  asistenciaParaAPI
} from "../utils/adapters";

const VoluntariadoContext = createContext(null);

// ==========================================
// PROVIDER
// ==========================================

export function VoluntariadoProvider({ children }) {

  const [solicitudes, setSolicitudes] = useState([]);
  const [actividadesBase, setActividadesBase] = useState([]);
  const [voluntarios, setVoluntarios] = useState([]);

  // Clases disponibles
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
      const resultados = await Promise.allSettled([
        obtenerActividades(),
        obtenerVoluntarios(),
        obtenerSolicitudes(),
        obtenerClases()
      ]);

      // Conservar el orden de comprobación original de los errores
      const fallido = resultados.find(
        (resultado) => resultado.status === "rejected"
      );

      if (fallido) {
        throw fallido.reason;
      }

      const [
        datosActividades,
        datosVoluntarios,
        datosSolicitudes,
        datosClases
      ] = resultados.map((resultado) => resultado.value);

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
      const nuevaClase = await crearClaseAPI(nombreNormalizado);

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

      // Clases seleccionadas
      class_ids: (datos.classIds || []).map(Number)
    };

    try {
      await crearActividadAPI(nuevaActividad);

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

      // Actualizar clases asignadas
      class_ids: (datos.classIds || []).map(Number)
    };

    try {
      await actualizarActividadAPI(id, actividadActualizada);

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
      await eliminarActividadAPI(id);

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
      await actualizarEstadoSolicitudAPI(id, estado);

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
      await actualizarAsistenciaAPI(
        id,
        asistencia,
        asistencia === "attended" ? horasNumericas : 0
      );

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

        // Clases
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
