import { Check, Eye, X } from "lucide-react";

import { coloresEstadoSolicitud } from "../../../utils/estados";
import {
  estiloEstado,
  estiloAccionSolicitud
} from "../../../utils/adminFormStyles";
import { formatearFecha } from "../../../utils/fecha";

// ==========================================
// TABLA DE SOLICITUDES
// ==========================================

export default function TablaSolicitudes({
  solicitudes = [],
  obtenerActividad,
  procesando,
  onVerDetalle,
  onSolicitarConfirmacion
}) {
  return (
    <div className="w-full overflow-x-auto">

      <table
        className="
          w-full min-w-[850px]
          border-collapse
          text-left text-xs
        "
      >

        <thead>

          <tr
            className="
              bg-[#F6F6F6] text-[#555555]
              [&>th]:px-3
              [&>th]:py-[15px]
              [&>th]:font-semibold
              [&>th]:whitespace-nowrap
            "
          >

            <th>Solicitante</th>
            <th>Empresa</th>
            <th>Actividad</th>
            <th>Fecha</th>
            <th>Estado</th>
            <th>Acciones</th>

          </tr>

        </thead>

        <tbody>

          {solicitudes.map((solicitud) => {

            const actividad = obtenerActividad(
              solicitud.actividadId
            );

            return (

              <tr
                key={solicitud.id}
                className="
                  hover:bg-[#FAFAFA]
                  [&>td]:px-3
                  [&>td]:py-[18px]
                  [&>td]:align-middle
                  [&>td]:border-0
                  [&>td]:border-b
                  [&>td]:border-solid
                  [&>td]:border-[#EEEEEE]
                  last:[&>td]:border-b-0
                "
              >

                <td>

                  <strong className="block text-[13px] font-semibold">
                    {solicitud.nombre}
                  </strong>

                  <small className="block mt-1 text-[11px] text-[#777777]">
                    {solicitud.email}
                  </small>

                </td>

                <td>{solicitud.empresa || "No disponible"}</td>

                <td>
                  {actividad?.nombre ?? solicitud.actividadNombre ?? "No disponible"}
                </td>

                <td>
                  {formatearFecha(solicitud.actividadFecha)}
                </td>

                <td>

                  <span
                    className={`
                      ${estiloEstado}
                      ${coloresEstadoSolicitud[solicitud.estado] ||
                        "bg-gray-100 text-gray-600"}
                    `}
                  >
                    {solicitud.estado}
                  </span>

                </td>

                {/* ACCIONES */}

                <td>

                  <div className="flex items-center gap-[7px]">

                    <button
                      type="button"
                      className={`
                        ${estiloAccionSolicitud}
                        bg-[#F0F0F0] text-[#555555]
                      `}
                      title="Ver detalles"
                      aria-label={`Ver detalles de ${solicitud.nombre}`}
                      onClick={() => onVerDetalle(solicitud.id)}
                    >
                      <Eye size={18} />
                    </button>

                    {solicitud.estado === "Pendiente" && (

                      <>

                        <button
                          type="button"
                          disabled={procesando}
                          className={`
                            ${estiloAccionSolicitud}
                            bg-[#E7F5EB] text-[#15803D]
                          `}
                          title="Aceptar solicitud"
                          aria-label={`Aceptar solicitud de ${solicitud.nombre}`}
                          onClick={() =>
                            onSolicitarConfirmacion({
                              id: solicitud.id,
                              estado: "Aceptada"
                            })
                          }
                        >
                          <Check size={18} />
                        </button>

                        <button
                          type="button"
                          disabled={procesando}
                          className={`
                            ${estiloAccionSolicitud}
                            bg-[#FEECEC] text-[#B91C1C]
                          `}
                          title="Denegar solicitud"
                          aria-label={`Denegar solicitud de ${solicitud.nombre}`}
                          onClick={() =>
                            onSolicitarConfirmacion({
                              id: solicitud.id,
                              estado: "Denegada"
                            })
                          }
                        >
                          <X size={18} />
                        </button>

                      </>

                    )}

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
