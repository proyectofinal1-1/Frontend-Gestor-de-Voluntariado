
import { useState } from "react";
import {
  CalendarDays,
  MapPin,
  ArrowRight
} from "lucide-react";

import ActivityModal from "./ActivityModal";

export default function ActivityCard({ activity }) {

  const [mostrarDetalles, setMostrarDetalles] = useState(false);

  const disponibles = Math.max(
    0,
    activity.plazasTotales - activity.plazasOcupadas
  );

  return (
    <>
      {/* TARJETA */}
      <article className="bg-white border border-[#e5e5e5] rounded-xl overflow-hidden flex flex-col hover:shadow-lg transition-shadow">

        {/* IMAGEN */}
        <div className="relative overflow-hidden">

          <img
            src={activity.imagen}
            alt={activity.nombre}
            className="w-full aspect-[16/10] object-cover"
          />

          <span className="absolute top-3.5 left-3.5 bg-white text-[#020100] px-3 py-1.5 rounded-full text-[11px] font-medium">
            {activity.categoria}
          </span>

        </div>

        {/* CONTENIDO */}
        <div className="p-5 flex flex-col flex-1">

          <h3 className="text-xl font-bold mb-4">
            {activity.nombre}
          </h3>

          {/* FECHA */}
          <small className="flex items-center gap-2 text-sm text-[#666] mb-2">
            <CalendarDays
              size={17}
              className="text-[#FF4700] shrink-0"
            />
            {activity.fecha} · {activity.hora}
          </small>

          {/* UBICACIÓN */}
          <small className="flex items-center gap-2 text-sm text-[#666] mb-3">
            <MapPin
              size={17}
              className="text-[#FF4700] shrink-0"
            />
            {activity.lugar}
          </small>

          {/* DESCRIPCIÓN */}
          <p className="text-sm leading-relaxed text-[#555] mb-5">
            {activity.descripcion}
          </p>

          {/* PLAZAS Y BOTÓN */}
          <div className="flex items-center justify-between gap-3 flex-wrap mt-auto pt-4 border-t border-[#e5e5e5]">

            <span className={`text-sm font-medium ${
              disponibles > 0
                ? "text-[#020100]"
                : "text-[#a83000]"
            }`}>
              {disponibles > 0
                ? `${disponibles} plazas disponibles`
                : "Plazas agotadas"}
            </span>

            <button
              type="button"
              className="btn flex items-center gap-2 activity-detail-button"
              onClick={() => setMostrarDetalles(true)}
            >
              Ver detalles
              <ArrowRight size={17} />
            </button>

          </div>

        </div>

      </article>

      {/* MODAL */}
      {mostrarDetalles && (
        <ActivityModal
          activity={activity}
          onClose={() => setMostrarDetalles(false)}
        />
      )}
    </>
  );
}
