import { Trash2 } from "lucide-react";

import {
  estiloBotonCancelar,
  estiloDialog
} from "../../../utils/adminFormStyles";

// ==========================================
// MODAL DE CONFIRMACIÓN PARA ELIMINAR ACTIVIDADES
// ==========================================

export default function EliminarActividadModal({
  eliminarRef,
  actividadEliminar,
  eliminacionBloqueada,
  error,
  eliminando,
  cerrarEliminar,
  confirmarEliminar,
  onClose
}) {
  return (
    <dialog
      ref={eliminarRef}
      className={`${estiloDialog} max-w-[460px]`}
      aria-labelledby="eliminar-actividad-titulo"
      onClose={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          cerrarEliminar();
        }
      }}
    >

      {actividadEliminar && (

        <div className="p-7 max-[600px]:p-5">

          <div
            className="
              flex items-center justify-center
              w-[50px] h-[50px]
              rounded-full mb-4
              bg-[#FEECEC] text-[#B91C1C]
            "
          >
            <Trash2 size={24} />
          </div>

          <h2
            id="eliminar-actividad-titulo"
            className="text-[21px]! font-bold! mb-3!"
          >
            {eliminacionBloqueada
              ? "No se puede eliminar"
              : "¿Eliminar actividad?"}
          </h2>

          <p className="text-sm text-[#666666]">

            Actividad:{" "}

            <strong className="text-negro">
              {actividadEliminar.nombre}
            </strong>.

          </p>

          {eliminacionBloqueada ? (

            <p
              className="
                bg-[#FFF3DB] text-[#92400E]
                rounded-lg p-3 text-xs
              "
            >
              Esta actividad tiene plazas ocupadas
              o solicitudes asociadas y no puede
              eliminarse.
            </p>

          ) : (

            <p className="text-sm text-[#666666]">
              Esta acción no se puede deshacer.
            </p>

          )}

          {error && (

            <p
              role="alert"
              className="
                mt-3 p-3 rounded-lg
                bg-[#FEECEC] text-[#991B1B]
                text-xs
              "
            >
              {error}
            </p>

          )}

          <div className="flex justify-end gap-3 mt-6">

            <button
              type="button"
              className={estiloBotonCancelar}
              onClick={cerrarEliminar}
              disabled={eliminando}
            >
              {eliminacionBloqueada
                ? "Cerrar"
                : "Cancelar"}
            </button>

            {!eliminacionBloqueada && (

              <button
                type="button"
                className="
                  inline-flex items-center justify-center
                  gap-2 px-5 py-3
                  border-0 rounded-lg
                  bg-[#B91C1C] text-white
                  text-[13px]! font-medium
                  cursor-pointer
                  hover:bg-[#991B1B]
                  disabled:opacity-50 disabled:cursor-not-allowed
                "
                onClick={confirmarEliminar}
                disabled={eliminando}
              >

                <Trash2 size={17} />

                {eliminando ? "Eliminando..." : "Eliminar"}

              </button>

            )}

          </div>

        </div>

      )}

    </dialog>
  );
}
