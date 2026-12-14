import {
  Building2,
  CalendarDays,
  Clock,
  Mail,
  Phone,
  UserRound,
  X
} from "lucide-react";

import { coloresAsistencia } from "../../../utils/estados";
import { estiloEstado } from "../../../utils/adminFormStyles";

// ==========================================
// MODAL DE DETALLE DE UN VOLUNTARIO
// ==========================================

export default function DetalleVoluntarioModal({
  dialogRef,
  voluntario,
  actividades = [],
  obtenerInscripciones,
  cerrarDetalle,
  onClose
}) {
  return (
    <dialog
      ref={dialogRef}
      className="
        fixed inset-0 m-auto!
        w-[calc(100%-32px)]
        max-w-[620px]
        max-h-[90dvh]
        p-0! border-0!
        rounded-2xl
        bg-white text-negro
        overflow-y-auto
        shadow-[0_20px_60px_rgba(0,0,0,0.2)]
        backdrop:bg-black/55
      "
      aria-labelledby="voluntario-detalle-titulo"
      onClose={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          cerrarDetalle();
        }
      }}
    >

      {voluntario && (

        <div className="p-[26px] max-[600px]:p-[18px]">

          {/* CABECERA DEL MODAL */}

          <div
            className="
              relative flex items-center gap-[15px]
              pr-8 pb-[22px]
              border-0 border-b border-solid
              border-[#EEEEEE]
            "
          >

            <div
              className="
                flex items-center justify-center
                w-[58px] h-[58px] shrink-0
                rounded-full
                bg-[#FFF0E9] text-corporativo
              "
            >
              <UserRound size={30} />
            </div>

            <div className="min-w-0">

              <h2
                id="voluntario-detalle-titulo"
                className="
                  mt-0! mb-1!
                  text-[21px]! font-bold!
                  max-[600px]:text-[17px]!
                  [overflow-wrap:anywhere]
                "
              >
                {voluntario.nombre}
              </h2>

              <p className="m-0! text-xs text-[#777777]">

                Voluntario ·{" "}

                {voluntario.empresa || "Sin empresa"}

              </p>

            </div>

            <button
              type="button"
              className="
                cursor-pointer
                focus-visible:outline-2
                focus-visible:outline-corporativo
                focus-visible:outline-offset-[3px]
                absolute top-0 right-0
                p-1 border-0
                bg-transparent text-[#555555]
                hover:text-corporativo
              "
              aria-label="Cerrar detalle"
              onClick={cerrarDetalle}
            >
              <X size={23} />
            </button>

          </div>

          {/* INFORMACIÓN PERSONAL */}

          <div
            className="
              py-[22px]
              border-0 border-b border-solid
              border-[#EEEEEE]
            "
          >

            <h3
              className="
                mt-0! mb-[18px]!
                text-[15px]! font-semibold!
              "
            >
              Información personal
            </h3>

            <div
              className="
                grid grid-cols-2 gap-5
                max-[600px]:grid-cols-1
              "
            >

              {[
                {
                  titulo: "Correo electrónico",
                  valor: voluntario.email,
                  icono: Mail
                },
                {
                  titulo: "Teléfono",
                  valor: voluntario.telefono,
                  icono: Phone
                },
                {
                  titulo: "Empresa",
                  valor:
                    voluntario.empresa ||
                    "Sin empresa",
                  icono: Building2
                },
                {
                  titulo: "Disponibilidad",
                  valor: voluntario.disponibilidad,
                  icono: Clock
                }
              ].map((item) => {

                const Icono = item.icono;

                return (

                  <div
                    key={item.titulo}
                    className="
                      flex items-start gap-2.5
                      min-w-0
                    "
                  >

                    <Icono
                      size={18}
                      className="
                        text-corporativo
                        shrink-0 mt-0.5
                      "
                    />

                    <div className="min-w-0">

                      <small
                        className="
                          block mb-1
                          text-[11px] text-[#777777]
                        "
                      >
                        {item.titulo}
                      </small>

                      <p
                        className="
                          m-0! text-[13px]
                          font-medium
                          [overflow-wrap:anywhere]
                        "
                      >
                        {item.valor || "No disponible"}
                      </p>

                    </div>

                  </div>

                );
              })}

            </div>

          </div>

          {/* HISTORIAL DE ACTIVIDADES */}

          <div
            className="
              py-[22px]
              border-0 border-b border-solid
              border-[#EEEEEE]
            "
          >

            <h3
              className="
                mt-0! mb-[18px]!
                text-[15px]! font-semibold!
              "
            >
              Historial de actividades
            </h3>

            <div className="flex flex-col gap-3">

              {obtenerInscripciones(
                voluntario.email
              ).map((solicitud) => {

                const actividad = actividades.find(
                  (item) =>
                    item.id === solicitud.actividadId
                );

                const asistencia =
                  solicitud.asistencia || "Pendiente";

                return (

                  <article
                    key={solicitud.id}
                    className="
                      flex items-center gap-3
                      p-[15px]
                      border border-solid border-[#E8E8E8]
                      rounded-[9px]
                      max-[600px]:flex-wrap
                    "
                  >

                    <CalendarDays
                      size={23}
                      className="text-corporativo shrink-0"
                    />

                    <div className="flex-1 min-w-0">

                      <strong
                        className="
                          block text-[13px]
                          font-semibold
                        "
                      >
                        {actividad?.nombre ||
                          "Actividad no disponible"}
                      </strong>

                      <small
                        className="
                          block mt-1
                          text-[11px] text-[#777777]
                        "
                      >
                        {actividad?.fecha ||
                          "Fecha no disponible"}
                      </small>

                      <small
                        className="
                          block mt-1
                          text-[11px] text-[#166534]
                        "
                      >
                        Inscripción aceptada
                      </small>

                    </div>

                    <span className={`${estiloEstado} ${coloresAsistencia[asistencia]}`}>
                      {asistencia}
                    </span>

                  </article>

                );
              })}

              {obtenerInscripciones(
                voluntario.email
              ).length === 0 && (

                <p className="text-[13px] text-[#777777]">
                  No hay actividades registradas.
                </p>

              )}

            </div>

          </div>

          {/* PIE DEL MODAL */}

          <div className="flex justify-end mt-[22px]">

            <button
              type="button"
              className="
                cursor-pointer
                focus-visible:outline-2
                focus-visible:outline-corporativo
                focus-visible:outline-offset-[3px]
                px-[26px] py-[11px]
                border-0 rounded-lg
                bg-corporativo text-negro
                font-poppins font-semibold text-[13px]
                hover:bg-coral
                transition-colors duration-200
              "
              onClick={cerrarDetalle}
            >
              Cerrar
            </button>

          </div>

        </div>

      )}

    </dialog>
  );
}
