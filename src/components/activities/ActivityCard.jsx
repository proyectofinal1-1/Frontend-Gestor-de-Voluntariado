
import { useState } from "react";
import {
  CalendarDays,
  MapPin,
  ArrowRight,
  Users
} from "lucide-react";

import ActivityModal from "./ActivityModal";

export default function ActivityCard({ activity }) {

  const [mostrarDetalles, setMostrarDetalles] = useState(false);

  const obtenerTextoPlazas = () => {
    if (activity.plazasTotales === null) {
      return activity.plazasMinimas
        ? "Sin límite establecido"
        : "Plazas variables";
    }

    if (activity.plazasMinimas != null) {
      return `${activity.plazasMinimas}-${activity.plazasTotales} plazas`;
    }

    const disponibles = Math.max(
      0,
      activity.plazasTotales - activity.plazasOcupadas
    );

    return disponibles > 0
      ? `${disponibles} plazas disponibles`
      : "Plazas agotadas";
  };

  return (
    <>
      <article className="flex h-full min-w-0 flex-col overflow-hidden rounded-xl border border-solid border-[#E5E5E5] bg-white transition-shadow duration-200 hover:shadow-lg">

        {/* IMAGEN Y CATEGORÍA */}

        <div className="relative overflow-hidden">

          <img
            src={activity.imagen}
            alt={activity.nombre}
            loading="lazy"
            className="block aspect-[16/10] w-full object-cover"
          />

          <span className="absolute left-3 top-3 max-w-[90%] rounded-full bg-[#FFA37F] px-3 py-1.5 text-xs font-medium text-[#020100]">
            {activity.categoria}
          </span>

        </div>

        {/* CONTENIDO */}

        <div className="flex flex-1 flex-col p-5">

          {/* CLASES ASIGNADAS */}

          {activity.clases?.length > 0 && (

            <div className="mb-3">

              <p className="mb-2! text-xs font-semibold text-[#666666]">
                Clases asignadas
              </p>

              <div className="flex flex-wrap gap-2">

                {activity.clases.map((clase) => (

                  <span
                    key={clase.id}
                    className="rounded-full border border-solid border-[#FFD0BE] bg-[#FFF0EA] px-3 py-1 text-xs font-semibold text-[#A83000]"
                  >
                    {clase.name}
                  </span>

                ))}

              </div>

            </div>

          )}

          {/* TÍTULO */}

          <h3 className="mb-4! text-lg! font-bold! leading-snug! text-[#020100]">
            {activity.nombre}
          </h3>

          {/* FECHA Y HORA */}

          <div className="mb-2 flex items-center gap-2 text-xs text-[#666666]">

            <CalendarDays
              size={17}
              className="shrink-0 text-[#A83000]"
            />

            <span>
              {activity.fecha === "Por confirmar"
                ? "Fecha por confirmar"
                : `${activity.fecha} · ${activity.hora}`}
            </span>

          </div>

          {/* UBICACIÓN */}

          <div className="mb-2 flex items-center gap-2 text-xs text-[#666666]">

            <MapPin
              size={17}
              className="shrink-0 text-[#A83000]"
            />

            <span>
              {activity.lugar === "Por confirmar"
                ? "Ubicación por confirmar"
                : activity.lugar}
            </span>

          </div>

          {/* DESCRIPCIÓN */}

          <p className="mt-3! mb-5! text-sm leading-relaxed text-[#555555]">
            {activity.descripcion}
          </p>

          {/* PLAZAS Y BOTÓN */}

          <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-0 border-t border-solid border-[#E5E5E5] pt-4">

            <div className="flex items-center gap-2 text-xs font-medium text-[#A83000]">

              <Users
                size={17}
                className="shrink-0"
              />

              <span>
                {obtenerTextoPlazas()}
              </span>

            </div>

            <button
              type="button"
              className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg border-0 bg-[#FF4700] px-4 py-2.5 text-xs! font-medium! text-[#020100] transition-colors duration-200 hover:bg-[#FFA37F]"
              onClick={() => setMostrarDetalles(true)}
            >
              Ver detalles
              <ArrowRight size={17} />
            </button>

          </div>

        </div>

      </article>

      {/* MODAL DE ACTIVIDAD */}

      {mostrarDetalles && (
        <ActivityModal
          activity={activity}
          onClose={() => setMostrarDetalles(false)}
        />
      )}

    </>
  );
}
