import { Eye } from "lucide-react";

import { obtenerIniciales } from "../../../utils/text";

// ==========================================
// TABLA DE VOLUNTARIOS
// ==========================================

export default function TablaVoluntarios({
  voluntarios = [],
  obtenerInscripciones,
  onVerDetalle
}) {
  return (
    <div className="w-full overflow-x-auto">

      <table
        className="
          w-full min-w-[720px]
          border-collapse text-left
        "
      >

        <thead>

          <tr
            className="
              bg-[#F7F7F7]
              text-xs text-[#555555]
              [&>th]:px-3
              [&>th]:py-[15px]
              [&>th]:font-semibold
              [&>th]:whitespace-nowrap
            "
          >

            <th>Voluntario</th>
            <th>Empresa</th>
            <th>Disponibilidad</th>
            <th>Actividades</th>
            <th>Acciones</th>

          </tr>

        </thead>

        <tbody>

          {voluntarios.map((voluntario) => (

            <tr
              key={voluntario.email}
              className="
                hover:bg-[#FFFAF7]
                text-[13px] text-[#444444]
                [&>td]:px-3
                [&>td]:py-[17px]
                [&>td]:border-0
                [&>td]:border-b
                [&>td]:border-solid
                [&>td]:border-[#EEEEEE]
                last:[&>td]:border-b-0
              "
            >

              {/* INFORMACIÓN DEL VOLUNTARIO */}

              <td>

                <div className="flex items-center gap-3">

                  <div
                    className="
                      flex items-center justify-center
                      w-[39px] h-[39px] shrink-0
                      rounded-full
                      bg-[#FFF0E9] text-[#B83200]
                      text-[13px] font-bold
                    "
                  >
                    {obtenerIniciales(voluntario.nombre)}
                  </div>

                  <div>

                    <strong
                      className="
                        block text-[13px]
                        font-semibold text-negro
                      "
                    >
                      {voluntario.nombre}
                    </strong>

                    <small
                      className="
                        block mt-1
                        text-[11px] text-[#777777]
                      "
                    >
                      {voluntario.email}
                    </small>

                  </div>

                </div>

              </td>

              <td>
                {voluntario.empresa || "Sin empresa"}
              </td>

              <td>
                {voluntario.disponibilidad}
              </td>

              {/* CONTADOR DE ACTIVIDADES */}

              <td>

                <span
                  className="
                    inline-flex items-center justify-center
                    min-w-[30px] h-7 px-2
                    bg-[#FFF0E9] text-[#B83200]
                    rounded-md font-semibold
                  "
                >
                  {obtenerInscripciones(
                    voluntario.email
                  ).length}
                </span>

              </td>

              {/* BOTÓN VER DETALLE */}

              <td>

                <button
                  type="button"
                  className="
                    cursor-pointer
                    focus-visible:outline-2
                    focus-visible:outline-corporativo
                    focus-visible:outline-offset-[3px]
                    inline-flex items-center justify-center
                    w-[34px] h-[34px]
                    border border-solid border-[#FFD8C8]
                    rounded-[7px]
                    bg-[#FFF0E9] text-[#B83200]
                    transition-colors duration-200
                    hover:bg-corporativo
                    hover:text-negro
                  "
                  title="Ver detalle"
                  aria-label={`Ver detalle de ${voluntario.nombre}`}
                  onClick={() => onVerDetalle(voluntario)}
                >
                  <Eye size={19} />
                </button>

              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>
  );
}
