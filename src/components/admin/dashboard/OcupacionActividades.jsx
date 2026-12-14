import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

// ==========================================
// OCUPACIÓN DE ACTIVIDADES DEL DASHBOARD
// ==========================================

export default function OcupacionActividades({
  actividades = []
}) {
  return (
    <section className="
      bg-white
      border border-solid border-borde
      rounded-xl p-6 mb-6
      max-[600px]:p-4
    ">

      <div className="
        flex items-center justify-between
        gap-4 mb-6
        max-[600px]:items-start
        max-[600px]:flex-wrap
      ">

        <div>

          <h2 className="text-lg! font-semibold! mt-0! mb-[5px]!">
            Ocupación de actividades
          </h2>

          <p className="m-0! text-xs text-[#666666]">
            Consulta las plazas ocupadas y disponibles
          </p>

        </div>

        <Link
          to="/admin/actividades"
          className="
            inline-flex items-center gap-2
            text-xs font-medium
            text-naranja-oscuro!
            whitespace-nowrap
            hover:underline!
          "
        >
          Ver actividades
          <ArrowRight size={16} />
        </Link>

      </div>

      <div className="flex flex-col gap-4">

        {actividades.map((actividad) => {

          const plazasTotales = Number(actividad.plazasTotales) || 0;
          const plazasOcupadas = Number(actividad.plazasOcupadas) || 0;

          const porcentaje = plazasTotales > 0
            ? Math.min(
                100,
                (plazasOcupadas / plazasTotales) * 100
              )
            : 0;

          const disponibles = Math.max(
            0,
            plazasTotales - plazasOcupadas
          );

          return (

            <Link
              key={actividad.id}
              to={`/admin/actividades/${actividad.id}`}
              className="
                flex items-center gap-4 p-3.5
                border border-solid border-[#EEEEEE]
                rounded-[10px]
                text-negro! no-underline
                hover:border-corporativo
                hover:bg-[#FFF9F6]
                transition-colors duration-200
                max-[600px]:p-2.5
                max-[600px]:gap-2.5
              "
            >

              <img
                src={actividad.imagen || ""}
                alt={actividad.nombre || "Actividad"}
                className="
                  w-[85px] h-[65px]
                  object-cover rounded-[7px]
                  shrink-0
                  max-[600px]:w-[55px]
                  max-[600px]:h-[55px]
                "
              />

              <div className="flex-1 min-w-0">

                <div className="flex items-center justify-between gap-2.5 mb-2.5">

                  <h3 className="
                    m-0! text-[13px]!
                    font-semibold!
                    max-[600px]:text-[11px]!
                  ">
                    {actividad.nombre}
                  </h3>

                  <span className="text-xs font-medium whitespace-nowrap">
                    {plazasOcupadas}/{plazasTotales}
                  </span>

                </div>

                <div
                  className="
                    h-2 bg-[#EEEEEE]
                    rounded-full overflow-hidden
                    mb-1.5
                  "
                  role="progressbar"
                  aria-label={`Ocupación de ${actividad.nombre}`}
                  aria-valuenow={Math.round(porcentaje)}
                  aria-valuemin={0}
                  aria-valuemax={100}
                >

                  <div
                    className="
                      h-full bg-corporativo
                      rounded-full
                      transition-[width]
                      duration-300
                    "
                    style={{ width: `${porcentaje}%` }}
                  />

                </div>

                <small className="text-[11px] text-[#666666]">
                  {disponibles} plazas disponibles
                </small>

              </div>

              <ArrowRight
                size={18}
                className="text-naranja-oscuro shrink-0"
              />

            </Link>

          );
        })}

        {actividades.length === 0 && (

          <p className="text-sm text-[#666666] text-center py-5">
            No hay actividades registradas.
          </p>

        )}

      </div>

    </section>
  );
}
