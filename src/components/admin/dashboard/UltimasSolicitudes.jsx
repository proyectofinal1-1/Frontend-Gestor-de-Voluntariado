import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

import { coloresEstadoSolicitud } from "../../../utils/estados";

// ==========================================
// ÚLTIMAS SOLICITUDES DEL DASHBOARD
// ==========================================

export default function UltimasSolicitudes({
  solicitudes = [],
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
            Últimas solicitudes
          </h2>

          <p className="m-0! text-xs text-[#666666]">
            Solicitudes recibidas recientemente
          </p>

        </div>

        <Link
          to="/admin/solicitudes"
          className="
            inline-flex items-center gap-2
            text-xs font-medium
            text-naranja-oscuro!
            whitespace-nowrap
            hover:underline!
          "
        >
          Ver todas
          <ArrowRight size={16} />
        </Link>

      </div>

      <div className="w-full overflow-x-auto">

        <table className="w-full border-collapse text-left text-[13px]">

          <thead>
            <tr className="
              bg-[#F6F6F6] text-[#555555]
              [&>th]:p-3.5
              [&>th]:font-medium
              [&>th]:whitespace-nowrap
            ">
              <th>Voluntario</th>
              <th>Empresa</th>
              <th>Actividad</th>
              <th>Estado</th>
            </tr>
          </thead>

          <tbody>

            {solicitudes.map((solicitud) => {

              const actividad = actividades.find(
                (item) =>
                  String(item.id) === String(solicitud.actividadId)
              );

              return (

                <tr
                  key={solicitud.id}
                  className="
                    hover:bg-[#FAFAFA]
                    [&>td]:px-3.5
                    [&>td]:py-[17px]
                    [&>td]:border-0
                    [&>td]:border-b
                    [&>td]:border-solid
                    [&>td]:border-[#EEEEEE]
                    last:[&>td]:border-b-0
                  "
                >

                  <td>{solicitud.nombre || "Sin nombre"}</td>

                  <td>{solicitud.empresa || "No indicada"}</td>

                  <td>
                    {actividad?.nombre ||
                      solicitud.actividadNombre ||
                      "No disponible"}
                  </td>

                  <td>
                    <span className={`
                      inline-block
                      px-3 py-[5px]
                      rounded-full
                      text-[11px] font-medium
                      ${coloresEstadoSolicitud[solicitud.estado] ||
                      "bg-gray-100 text-gray-600"}
                    `}>
                      {solicitud.estado || "Sin estado"}
                    </span>
                  </td>

                </tr>

              );
            })}

            {solicitudes.length === 0 && (

              <tr>
                <td
                  colSpan={4}
                  className="p-6 text-center text-[#666666]"
                >
                  No hay solicitudes registradas.
                </td>
              </tr>

            )}

          </tbody>

        </table>

      </div>

    </section>
  );
}
