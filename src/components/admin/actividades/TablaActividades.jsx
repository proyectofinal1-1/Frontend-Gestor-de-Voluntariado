import { Link } from "react-router-dom";
import { Eye, Pencil, Trash2 } from "lucide-react";

import { estiloAccion } from "../../../utils/adminFormStyles";
import {
  formatearFechaActividad,
  horaParaInput
} from "../../../utils/fecha";

// ==========================================
// TABLA DE ACTIVIDADES
// ==========================================

export default function TablaActividades({
  actividades = [],
  imagenes = [],
  abrirEditar,
  abrirEliminar
}) {
  return (
    <div className="w-full overflow-x-auto">

      <table
        className="
          w-full min-w-[900px]
          border-collapse text-left
        "
      >

        <thead>

          <tr
            className="
              bg-[#F6F6F6] text-[#555555]
              text-xs
              [&>th]:px-3
              [&>th]:py-[15px]
              [&>th]:font-semibold
              [&>th]:whitespace-nowrap
            "
          >

            <th>Actividad</th>
            <th>Fecha y hora</th>
            <th>Modalidad</th>
            <th>Ocupación</th>
            <th>Acciones</th>

          </tr>

        </thead>

        <tbody>

          {actividades.map((actividad) => {

            const plazasTotales = Number(
              actividad.plazasTotales ?? 0
            );

            const plazasOcupadas = Number(
              actividad.plazasOcupadas ?? 0
            );

            const disponibles = Math.max(
              0,
              plazasTotales - plazasOcupadas
            );

            const porcentaje =
              plazasTotales > 0
                ? Math.min(
                    100,
                    Math.max(
                      0,
                      plazasOcupadas / plazasTotales * 100
                    )
                  )
                : 0;

            return (

              <tr
                key={actividad.id}
                className="
                  text-[13px] text-[#444444]
                  hover:bg-[#FFFAF7]
                  [&>td]:px-3
                  [&>td]:py-[17px]
                  [&>td]:align-middle
                  [&>td]:border-0
                  [&>td]:border-b
                  [&>td]:border-solid
                  [&>td]:border-[#EEEEEE]
                  last:[&>td]:border-b-0
                "
              >

                {/* INFORMACIÓN DE LA ACTIVIDAD */}

                <td>

                  <div className="flex items-center gap-3">

                    <img
                      src={actividad.imagen || imagenes[0]}
                      alt={actividad.nombre}
                      className="
                        w-[70px] h-[55px]
                        object-cover rounded-lg
                        shrink-0
                      "
                    />

                    <div>

                      <strong
                        className="
                          block text-[13px]
                          font-semibold text-negro
                        "
                      >
                        {actividad.nombre}
                      </strong>

                      <small
                        className="
                          block mt-1 text-[11px]
                          text-[#777777]
                        "
                      >
                        {actividad.categoria || "Sin categoría"}
                      </small>

                      {(actividad.clases || []).length > 0 && (

                        <div className="flex flex-wrap gap-1 mt-2">

                          {actividad.clases.map((clase) => (

                            <span
                              key={clase.id}
                              className="
                                inline-block px-2 py-0.5
                                rounded-md
                                bg-[#FFF0E9] text-[#A34D2D]
                                text-[10px] font-medium
                              "
                            >
                              {clase.name}
                            </span>

                          ))}

                        </div>

                      )}

                    </div>

                  </div>

                </td>

                {/* FECHA Y HORA */}

                <td>

                  <span className="block whitespace-nowrap">
                    {formatearFechaActividad(actividad.fecha)}
                  </span>

                  <small
                    className="
                      block mt-1 text-[11px]
                      text-[#777777]
                    "
                  >
                    {horaParaInput(actividad.hora)}
                  </small>

                </td>

                {/* MODALIDAD */}

                <td>

                  <span
                    className="
                      inline-block px-2.5 py-1
                      rounded-md
                      bg-[#F0F0F0] text-[#555555]
                      text-[11px] font-medium
                    "
                  >
                    {actividad.modalidad || "Sin modalidad"}
                  </span>

                </td>

                {/* OCUPACIÓN DE PLAZAS */}

                <td>

                  <div className="min-w-[140px] max-w-[180px]">

                    <div
                      className="
                        flex items-center
                        justify-between gap-2 mb-1.5
                      "
                    >

                      <strong className="text-xs font-semibold">

                        {plazasOcupadas}/{plazasTotales} plazas

                      </strong>

                      <span className="text-[10px] text-[#777777]">
                        {Math.round(porcentaje)}%
                      </span>

                    </div>

                    <div
                      className="
                        h-2 rounded-full
                        bg-[#EEEEEE]
                        overflow-hidden
                      "
                      role="progressbar"
                      aria-label={`Ocupación de ${actividad.nombre}`}
                      aria-valuenow={Math.round(porcentaje)}
                      aria-valuemin={0}
                      aria-valuemax={100}
                    >

                      <div
                        className="
                          h-full rounded-full
                          bg-corporativo
                          transition-[width] duration-300
                        "
                        style={{
                          width: `${porcentaje}%`
                        }}
                      />

                    </div>

                    <small
                      className={`
                        block mt-1.5 text-[11px]
                        ${disponibles === 0
                          ? "text-[#B91C1C] font-medium"
                          : "text-[#777777]"
                        }
                      `}
                    >

                      {disponibles === 0
                        ? "Sin plazas disponibles"
                        : `${disponibles} plazas disponibles`}

                    </small>

                  </div>

                </td>

                {/* ACCIONES */}

                <td>

                  <div className="flex items-center gap-[7px]">

                    <Link
                      to={`/admin/actividades/${actividad.id}`}
                      className={`
                        ${estiloAccion}
                        bg-[#F0F0F0] text-[#555555]!
                      `}
                      title="Ver actividad"
                      aria-label={`Ver ${actividad.nombre}`}
                    >
                      <Eye size={18} />
                    </Link>

                    <button
                      type="button"
                      className={`
                        ${estiloAccion}
                        bg-[#FFF0E9] text-naranja-oscuro
                      `}
                      title="Editar actividad"
                      aria-label={`Editar ${actividad.nombre}`}
                      onClick={() => abrirEditar(actividad)}
                    >
                      <Pencil size={17} />
                    </button>

                    <button
                      type="button"
                      className={`
                        ${estiloAccion}
                        bg-[#FEECEC] text-[#B91C1C]
                      `}
                      title="Eliminar actividad"
                      aria-label={`Eliminar ${actividad.nombre}`}
                      onClick={() => abrirEliminar(actividad)}
                    >
                      <Trash2 size={17} />
                    </button>

                  </div>

                </td>

              </tr>

            );
          })}

        </tbody>

      </table>

    </div>
  );
}
