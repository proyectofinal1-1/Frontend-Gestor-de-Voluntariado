import { Search, SlidersHorizontal } from "lucide-react";

// ==========================================
// TABLA DE PARTICIPACIÓN INDIVIDUAL
// ==========================================

export default function TablaParticipacion({
  voluntarios = [],
  total = 0,
  busqueda,
  setBusqueda,
  filtroHoras,
  setFiltroHoras
}) {
  return (
    <div className="overflow-hidden rounded-xl border border-[#EAEAEA] bg-white shadow-sm">
      <div className="border-b border-[#EEEEEE] p-5 sm:p-6">
        <h2 className="text-lg font-bold text-[#020100]">
          Participación individual
        </h2>
        <p className="mt-1 text-sm text-[#777]">
          Consulta las horas y actividades de cada voluntario.
        </p>

        {/* BUSCADOR Y FILTROS */}
        <div className="mt-5 flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-[#999]"
            />
            <input
              type="text"
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
              placeholder="Buscar por nombre o correo..."
              className="w-full rounded-lg border border-[#E5E5E5] py-2.5 pl-10 pr-4 text-sm outline-none focus:border-[#FF4700]"
            />
          </div>

          <div className="relative sm:w-56">
            <SlidersHorizontal
              size={17}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-[#999]"
            />
            <select
              value={filtroHoras}
              onChange={(e) => setFiltroHoras(e.target.value)}
              className="w-full appearance-none rounded-lg border border-[#E5E5E5] bg-white py-2.5 pl-10 pr-4 text-sm text-[#444] outline-none focus:border-[#FF4700]"
            >
              <option value="todas">Todas las horas</option>
              <option value="0-10">De 0 a 10 horas</option>
              <option value="11-20">De 11 a 20 horas</option>
              <option value="21+">Más de 20 horas</option>
            </select>
          </div>
        </div>
      </div>

      {/* CONTENIDO DE LA TABLA */}
      <div className="overflow-x-auto">
        <table className="w-full min-w-[600px] text-left">
          <thead className="bg-[#FAFAFA]">
            <tr className="text-xs uppercase tracking-wide text-[#888]">
              <th className="px-6 py-4 font-semibold">
                Voluntario
              </th>
              <th className="px-6 py-4 font-semibold">
                Actividades
              </th>
              <th className="px-6 py-4 font-semibold">
                Horas realizadas
              </th>
              <th className="px-6 py-4 font-semibold">
                Participación
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-[#EEEEEE]">
            {voluntarios.length > 0 ? (
              voluntarios.map((voluntario) => (
                <tr
                  key={voluntario.id}
                  className="transition hover:bg-[#FFFAF7]"
                >
                  <td className="px-6 py-4">
                    <p className="font-semibold text-[#222]">
                      {voluntario.nombre}
                    </p>
                    <p className="mt-1 text-xs text-[#999]">
                      {voluntario.email}
                    </p>
                  </td>

                  <td className="px-6 py-4 text-sm text-[#555]">
                    {voluntario.actividades}
                  </td>

                  <td className="px-6 py-4 text-sm font-semibold text-[#222]">
                    {voluntario.horas} h
                  </td>

                  <td className="px-6 py-4">
                    <span className="inline-flex rounded-full bg-[#FFF0E9] px-3 py-1 text-xs font-semibold text-[#FF4700]">
                      Completada
                    </span>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan={4}
                  className="px-6 py-10 text-center text-sm text-[#999]"
                >
                  No se encontraron voluntarios.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* PIE DE TABLA */}
      <div className="border-t border-[#EEEEEE] px-6 py-4">
        <p className="text-xs text-[#999]">
          Mostrando {voluntarios.length} de{" "}
          {total} voluntarios
        </p>
      </div>
    </div>
  );
}
