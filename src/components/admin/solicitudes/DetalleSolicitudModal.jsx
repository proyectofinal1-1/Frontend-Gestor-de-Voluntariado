import { Check, X } from "lucide-react";

import { coloresEstadoSolicitud } from "../../../utils/estados";
import {
  estiloAceptar,
  estiloBotonModal,
  estiloDenegar,
  estiloEstado,
  estiloModal,
  estiloOverlay
} from "../../../utils/adminFormStyles";
import { formatearFecha } from "../../../utils/fecha";

// ==========================================
// MODAL CON EL DETALLE DE UNA SOLICITUD
// ==========================================

export default function DetalleSolicitudModal({
  solicitud,
  obtenerActividad,
  obtenerPlazas,
  procesando,
  onClose,
  onSolicitarConfirmacion
}) {
  return (
    <div
      className={estiloOverlay}
      onClick={onClose}
    >

      <div
        className={`${estiloModal} max-w-[580px]`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="solicitud-modal-title"
        onClick={(e) => e.stopPropagation()}
      >

        <button
          type="button"
          className="
            absolute top-4 right-4
            flex items-center justify-center
            w-[34px] h-[34px]
            border-0 rounded-full
            bg-[#F5F5F5] text-negro
            cursor-pointer hover:bg-coral
          "
          aria-label="Cerrar detalles"
          onClick={onClose}
        >
          <X size={22} />
        </button>

        <h2
          id="solicitud-modal-title"
          className="
            mt-0! mr-[30px]! mb-4!
            text-[21px]! font-bold!
          "
        >
          Detalles de la solicitud
        </h2>

        <span
          className={`
            ${estiloEstado}
            ${coloresEstadoSolicitud[solicitud.estado] ||
              "bg-gray-100 text-gray-600"}
          `}
        >
          {solicitud.estado}
        </span>

        {/* DATOS DEL SOLICITANTE */}

        <div
          className="
            grid grid-cols-2
            gap-x-[18px] gap-y-[22px]
            my-6 py-5
            border-0 border-y border-solid
            border-[#EEEEEE]
            max-[700px]:grid-cols-1
            max-[700px]:gap-4
          "
        >

          {[
            ["Nombre completo", solicitud.nombre],
            ["Correo electrónico", solicitud.email],
            ["Teléfono", solicitud.telefono],
            ["Empresa", solicitud.empresa],
            ["Disponibilidad", solicitud.disponibilidad],
            ["Fecha de actividad", formatearFecha(solicitud.actividadFecha)],
            [
              "Actividad",
              obtenerActividad(solicitud.actividadId)?.nombre ||
                solicitud.actividadNombre
            ],
            [
              "Plazas disponibles",
              obtenerPlazas(solicitud.actividadId)
            ]
          ].map(([titulo, valor]) => (

            <div
              key={titulo}
              className="
                flex flex-col gap-1.5
                min-w-0 [overflow-wrap:anywhere]
              "
            >

              <span className="text-xs text-[#777777]">
                {titulo}
              </span>

              <strong className="text-sm font-medium">
                {valor ?? "No disponible"}
              </strong>

            </div>

          ))}

        </div>

        {/* BOTONES DEL MODAL */}

        {solicitud.estado === "Pendiente" && (

          <div className="flex justify-end gap-3 mt-6">

            <button
              type="button"
              disabled={procesando}
              className={`${estiloBotonModal} ${estiloDenegar}`}
              onClick={() =>
                onSolicitarConfirmacion({
                  id: solicitud.id,
                  estado: "Denegada"
                })
              }
            >
              <X size={17} />
              Denegar
            </button>

            <button
              type="button"
              disabled={procesando}
              className={`${estiloBotonModal} ${estiloAceptar}`}
              onClick={() =>
                onSolicitarConfirmacion({
                  id: solicitud.id,
                  estado: "Aceptada"
                })
              }
            >
              <Check size={17} />
              Aceptar
            </button>

          </div>

        )}

      </div>

    </div>
  );
}
