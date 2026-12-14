import { LoaderCircle } from "lucide-react";

import {
  estiloAceptar,
  estiloBotonModal,
  estiloCancelar,
  estiloDenegar,
  estiloModal,
  estiloOverlay
} from "../../../utils/adminFormStyles";

// ==========================================
// MODAL DE CONFIRMACIÓN ACEPTAR / DENEGAR
// ==========================================

export default function ConfirmarEstadoModal({
  confirmacion,
  procesando,
  onCancel,
  onConfirmar
}) {
  return (
    <div
      className={estiloOverlay}
      onClick={() => !procesando && onCancel()}
    >

      <div
        className={`${estiloModal} max-w-[440px]`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="confirm-title"
        onClick={(e) => e.stopPropagation()}
      >

        <h2
          id="confirm-title"
          className="mt-0! mb-4! text-[21px]! font-bold!"
        >

          {confirmacion.estado === "Aceptada"
            ? "¿Aceptar solicitud?"
            : "¿Denegar solicitud?"}

        </h2>

        <p className="text-sm text-[#666666] leading-[1.7]">

          {confirmacion.estado === "Aceptada"
            ? "Se aprobará la participación del voluntario. Su plaza ya está reservada desde que presentó la solicitud."
            : "La solicitud se conservará en la base de datos, pero dejará de ocupar una plaza."}

        </p>

        <div className="flex justify-end gap-3 mt-6">

          <button
            type="button"
            disabled={procesando}
            className={`${estiloBotonModal} ${estiloCancelar}`}
            onClick={onCancel}
          >
            Cancelar
          </button>

          <button
            type="button"
            disabled={procesando}
            className={`
              ${estiloBotonModal}
              ${
                confirmacion.estado === "Aceptada"
                  ? estiloAceptar
                  : estiloDenegar
              }
            `}
            onClick={onConfirmar}
          >

            {procesando ? (
              <>
                <LoaderCircle size={16} className="animate-spin" />
                Procesando...
              </>
            ) : (
              "Confirmar"
            )}

          </button>

        </div>

      </div>

    </div>
  );
}
