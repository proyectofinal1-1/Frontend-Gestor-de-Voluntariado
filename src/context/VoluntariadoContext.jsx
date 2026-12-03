
import { createContext, useContext, useState } from "react";
import { activities } from "../data/activities";
import { solicitudesIniciales } from "../data/solicitudes";

const VoluntariadoContext = createContext(null);

export function VoluntariadoProvider({ children }) {

  const [solicitudes, setSolicitudes] = useState(
    solicitudesIniciales
  );

  const [actividadesBase, setActividadesBase] = useState(
    activities
  );

  // CALCULAR LAS PLAZAS OCUPADAS

  const actividades = actividadesBase.map((actividad) => {

    const nuevasAceptadas = solicitudes.filter(
      (solicitud) =>
        solicitud.actividadId === actividad.id &&
        solicitud.estado === "Aceptada" &&
        solicitudesIniciales.find(
          (inicial) => inicial.id === solicitud.id
        )?.estado !== "Aceptada"
    ).length;

    return {
      ...actividad,
      plazasOcupadas:
        actividad.plazasOcupadas + nuevasAceptadas
    };
  });

  // CREAR ACTIVIDAD

  const crearActividad = (datos) => {

    const plazasTotales = Number(datos.plazasTotales);

    if (!Number.isInteger(plazasTotales) || plazasTotales < 1) {
      return {
        ok: false,
        mensaje: "El número de plazas debe ser un entero mayor que cero."
      };
    }

    const nuevaActividad = {
      ...datos,
      id: Date.now(),
      plazasTotales,
      plazasOcupadas: 0
    };

    setActividadesBase((anteriores) => [
      ...anteriores,
      nuevaActividad
    ]);

    return {
      ok: true,
      mensaje: "Actividad creada correctamente."
    };
  };

  // EDITAR ACTIVIDAD

  const editarActividad = (id, datos) => {

    const actividad = actividades.find(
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

    setActividadesBase((anteriores) =>
      anteriores.map((item) =>
        item.id === id
          ? {
              ...item,
              ...datos,
              id: item.id,
              plazasTotales,
              plazasOcupadas: item.plazasOcupadas
            }
          : item
      )
    );

    return {
      ok: true,
      mensaje: "Actividad actualizada correctamente."
    };
  };

  // ELIMINAR ACTIVIDAD

  const eliminarActividad = (id) => {

    const actividad = actividades.find(
      (item) => item.id === id
    );

    if (!actividad) {
      return {
        ok: false,
        mensaje: "La actividad no existe."
      };
    }

    const tieneSolicitudes = solicitudes.some(
      (solicitud) => solicitud.actividadId === id
    );

    if (actividad.plazasOcupadas > 0 || tieneSolicitudes) {
      return {
        ok: false,
        mensaje:
          "No se puede eliminar una actividad que tiene plazas ocupadas o solicitudes asociadas."
      };
    }

    setActividadesBase((anteriores) =>
      anteriores.filter((item) => item.id !== id)
    );

    return {
      ok: true,
      mensaje: "Actividad eliminada correctamente."
    };
  };

  // VOLUNTARIOS SIN DUPLICADOS

  const voluntarios = Array.from(
    new Map(
      solicitudes
        .filter((solicitud) => solicitud.estado === "Aceptada")
        .map((solicitud) => [
          solicitud.email.trim().toLowerCase(),
          {
            nombre: solicitud.nombre,
            email: solicitud.email,
            telefono: solicitud.telefono,
            empresa: solicitud.empresa,
            disponibilidad: solicitud.disponibilidad
          }
        ])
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

    voluntarios: voluntarios.length,

    actividades: actividades.length,

    plazasDisponibles: actividades.reduce(
      (total, actividad) =>
        total + Math.max(
          0,
          actividad.plazasTotales -
          actividad.plazasOcupadas
        ),
      0
    ),

    plazasOcupadas: actividades.reduce(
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
        actividades,
        voluntarios,
        resumen,
        crearActividad,
        editarActividad,
        eliminarActividad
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
