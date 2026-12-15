import { Building2 } from "lucide-react";

import CertificateButton from "../CertificateButton";
import { coloresAsistencia } from "../../../utils/estados";
import { estiloSelect } from "../../../utils/adminFormStyles";
import { obtenerIniciales } from "../../../utils/text";

// ==========================================
// TABLA DE PARTICIPANTES DE UNA ACTIVIDAD
// ==========================================

export default function TablaParticipantes({
  participantes = [],
  actividad,
  borradores,
  setBorradores,
  actualizandoId,
  registrarAsistencia
}) {
  return (
    <div className="w-full overflow-x-auto">

      <table
        className="
          w-full min-w-[950px]
          border-collapse text-left
        "
      >

        <thead>

          <tr
            className="
              bg-[#F6F6F6]
              text-xs text-[#555555]
              [&>th]:px-3
              [&>th]:py-[15px]
              [&>th]:font-semibold
              [&>th]:whitespace-nowrap
            "
          >

            <th>Voluntario</th>
            <th>Empresa</th>
            <th>Teléfono</th>
            <th>Asistencia</th>
            <th>Registrar asistencia</th>
            <th>Certificado</th>

          </tr>

        </thead>

        <tbody>

          {participantes.map((participante) => {

            const asistencia =
              participante.asistencia || "Pendiente";

            const iniciales = obtenerIniciales(
              participante.nombre
            );

            return (

              <tr
                key={participante.id}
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

                {/* VOLUNTARIO */}

                <td>

                  <div className="flex items-center gap-3">

                    <div
                      className="
                        flex items-center justify-center
                        w-[39px] h-[39px]
                        shrink-0 rounded-full
                        bg-[#FFF0E9]
                        text-naranja-oscuro
                        text-[13px] font-bold
                      "
                    >
                      {iniciales}
                    </div>

                    <div>

                      <strong
                        className="
                          block font-semibold
                          text-negro text-[13px]
                        "
                      >
                        {participante.nombre}
                      </strong>

                      <small
                        className="
                          block mt-1
                          text-[11px] text-[#777777]
                        "
                      >
                        {participante.email}
                      </small>

                    </div>

                  </div>

                </td>

                {/* EMPRESA */}

                <td>

                  <div className="flex items-center gap-2">

                    <Building2
                      size={16}
                      className="text-[#777777] shrink-0"
                    />

                    {participante.empresa}

                  </div>

                </td>

                {/* TELÉFONO */}

                <td className="whitespace-nowrap">
                  {participante.telefono}
                </td>

                {/* ESTADO DE ASISTENCIA */}

                <td>

                  <span
                    className={`
                      inline-block px-3 py-1
                      rounded-full text-[11px]
                      font-medium whitespace-nowrap
                      ${coloresAsistencia[asistencia]}
                    `}
                  >
                    {asistencia}
                  </span>

                </td>

                {/* REGISTRAR ASISTENCIA Y HORAS */}

                <td>
                  {(() => {
                    const borrador = borradores[participante.id] || {
                      asistencia: participante.asistencia || "Pendiente",
                      horas: participante.horas ?? 0
                    };

                    const guardando = actualizandoId === participante.id;

                    return (
                      <div className="flex flex-col gap-2 min-w-[170px]">

                        <select
                          aria-label={`Asistencia de ${participante.nombre}`}
                          className={estiloSelect}
                          value={borrador.asistencia}
                          disabled={actualizandoId !== null}
                          onChange={(e) => {
                            const nuevaAsistencia = e.target.value;

                            setBorradores((anteriores) => ({
                              ...anteriores,
                              [participante.id]: {
                                ...borrador,
                                asistencia: nuevaAsistencia,
                                horas:
                                  nuevaAsistencia === "Asistió"
                                    ? borrador.horas
                                    : 0
                              }
                            }));
                          }}
                        >
                          <option value="Pendiente">Pendiente</option>
                          <option value="Asistió">Asistió</option>
                          <option value="No asistió">No asistió</option>
                        </select>

                        {borrador.asistencia === "Asistió" && (
                          <input
                            type="number"
                            min="0"
                            max="100"
                            step="0.5"
                            required
                            aria-label={`Horas realizadas por ${participante.nombre}`}
                            placeholder="Horas realizadas"
                            value={borrador.horas}
                            disabled={actualizandoId !== null}
                            onChange={(e) => {
                              setBorradores((anteriores) => ({
                                ...anteriores,
                                [participante.id]: {
                                  ...borrador,
                                  horas: e.target.value
                                }
                              }));
                            }}
                            className={`
                              ${estiloSelect}
                              w-full
                            `}
                          />
                        )}

                        <button
                          type="button"
                          disabled={actualizandoId !== null}
                          onClick={() =>
                            registrarAsistencia(
                              participante.id,
                              borrador.asistencia,
                              borrador.horas
                            )
                          }
                          className="
                            px-3 py-2 rounded-lg
                            border-0 bg-corporativo
                            text-negro text-xs font-semibold
                            cursor-pointer
                            hover:bg-coral
                            disabled:opacity-50
                            disabled:cursor-not-allowed
                          "
                        >
                          {guardando ? "Guardando..." : "Guardar cambios"}
                        </button>

                      </div>
                    );
                  })()}
                </td>

                {/* CERTIFICADO DE VOLUNTARIADO */}

                <td>
                  <CertificateButton
                    participante={participante}
                    actividad={actividad}
                    disabled={
                      actualizandoId !== null ||
                      Boolean(borradores[participante.id])
                    }
                  />
                </td>

              </tr>

            );
          })}

        </tbody>

      </table>

    </div>
  );
}
