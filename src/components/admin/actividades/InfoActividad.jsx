import { CalendarDays, Clock, MapPin } from "lucide-react";

import { estiloPanel } from "../../../utils/adminFormStyles";

// ==========================================
// INFORMACIÓN DE UNA ACTIVIDAD
// ==========================================

export default function InfoActividad({
  actividad,
  plazasDisponibles,
  porcentaje
}) {
  return (
    <article className={estiloPanel}>

      <div
        className="
          flex items-start gap-6
          max-[700px]:flex-col
        "
      >

        <img
          src={actividad.imagen}
          alt={actividad.nombre}
          className="
            w-[220px] h-[165px]
            object-cover rounded-xl
            shrink-0
            max-[700px]:w-full
            max-[700px]:h-[200px]
          "
        />

        <div className="flex-1 min-w-0">

          <div className="flex flex-wrap gap-2 mb-3">

            <span
              className="
                px-3 py-1 rounded-full
                bg-[#FFF0E9]
                text-naranja-oscuro
                text-xs font-medium
              "
            >
              {actividad.categoria}
            </span>

            <span
              className="
                px-3 py-1 rounded-full
                bg-[#F0F0F0]
                text-[#555555]
                text-xs font-medium
              "
            >
              {actividad.modalidad}
            </span>

          </div>

          <h2
            className="
              text-[24px]! font-bold!
              mb-4! text-negro
            "
          >
            {actividad.nombre}
          </h2>

          <div className="flex flex-wrap gap-5">

            <div className="flex items-center gap-2">

              <CalendarDays
                size={19}
                className="text-corporativo"
              />

              <span className="text-[13px]">
                {actividad.fecha}
              </span>

            </div>

            <div className="flex items-center gap-2">

              <Clock
                size={19}
                className="text-corporativo"
              />

              <span className="text-[13px]">
                {actividad.hora}
              </span>

            </div>

            <div className="flex items-center gap-2">

              <MapPin
                size={19}
                className="text-corporativo"
              />

              <span className="text-[13px]">
                {actividad.lugar}
              </span>

            </div>

          </div>

          <p
            className="
              mt-4! mb-0!
              text-[13px] text-[#666666]
              leading-relaxed
            "
          >
            {actividad.descripcion}
          </p>

        </div>

      </div>

      {/* OCUPACIÓN */}

      <div
        className="
          mt-6 pt-5
          border-0 border-t border-solid
          border-[#EEEEEE]
        "
      >

        <div
          className="
            flex items-center justify-between
            gap-3 mb-3
          "
        >

          <strong className="text-sm font-semibold">

            {actividad.plazasOcupadas}/
            {actividad.plazasTotales} plazas ocupadas

          </strong>

          <span className="text-xs text-[#777777]">
            {Math.round(porcentaje)}%
          </span>

        </div>

        <div
          className="
            w-full h-2.5 rounded-full
            bg-[#EEEEEE] overflow-hidden
          "
          role="progressbar"
          aria-label="Ocupación de plazas"
          aria-valuenow={Math.round(porcentaje)}
          aria-valuemin={0}
          aria-valuemax={100}
        >

          <div
            className="
              h-full rounded-full bg-corporativo
              w-[var(--ocupacion)]
              transition-[width] duration-300
            "
            style={{
              "--ocupacion": `${porcentaje}%`
            }}
          />

        </div>

        <p
          className="
            mt-2! mb-0!
            text-xs text-[#777777]
          "
        >

          {plazasDisponibles === 0
            ? "Sin plazas disponibles"
            : `${plazasDisponibles} plazas disponibles`}

        </p>

      </div>

    </article>
  );
}
