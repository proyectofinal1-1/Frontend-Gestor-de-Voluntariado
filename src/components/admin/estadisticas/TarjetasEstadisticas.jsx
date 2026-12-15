// ==========================================
// TARJETAS DE RESUMEN DE ESTADÍSTICAS
// ==========================================

export default function TarjetasEstadisticas({ tarjetas = [] }) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {tarjetas.map((tarjeta, index) => {
        const Icono = tarjeta.icono;

        return (
          <div
            key={index}
            className="rounded-xl border border-[#EAEAEA] bg-white p-5 shadow-sm"
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-[#777]">
                  {tarjeta.titulo}
                </p>
                <h2 className="mt-3 text-3xl font-bold text-[#020100]">
                  {tarjeta.valor}
                  {index === 1 || index === 3 ? " h" : ""}
                </h2>
              </div>

              <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#FFF0E9] text-[#FF4700]">
                <Icono size={22} />
              </div>
            </div>

            <p className="mt-4 text-xs text-[#999]">
              {tarjeta.descripcion}
            </p>
          </div>
        );
      })}
    </div>
  );
}
