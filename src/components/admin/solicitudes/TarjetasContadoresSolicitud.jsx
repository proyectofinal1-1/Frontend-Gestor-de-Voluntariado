import { coloresContadorSolicitud } from "../../../utils/estados";

// ==========================================
// CONTADORES DE SOLICITUDES POR ESTADO
// ==========================================

export default function TarjetasContadoresSolicitud({
  contadores = [],
  solicitudes = [],
  filtro,
  setFiltro
}) {
  return (
    <div
      className="
        grid grid-cols-3 gap-5 mb-7
        max-[700px]:gap-2.5
        max-[360px]:grid-cols-1
      "
    >

      {contadores.map((item) => {

        const Icono = item.icono;

        const cantidad = solicitudes.filter(
          (solicitud) =>
            solicitud.estado === item.estado
        ).length;

        return (

          <button
            type="button"
            key={item.estado}
            className={`
              flex flex-col items-start gap-2.5
              p-5 rounded-xl
              border border-solid
              font-poppins text-negro text-left
              cursor-pointer
              transition-colors duration-200
              hover:border-corporativo
              max-[700px]:p-3.5
              ${
                filtro === item.estado
                  ? "border-corporativo bg-[#FFF9F6]"
                  : "border-borde bg-white"
              }
            `}
            onClick={() =>
              setFiltro(
                filtro === item.estado
                  ? "Todas"
                  : item.estado
              )
            }
            aria-pressed={filtro === item.estado}
          >

            <div
              className={`
                flex items-center justify-center
                w-[46px] h-[46px]
                rounded-[10px]
                ${coloresContadorSolicitud[item.estado]}
              `}
            >
              <Icono size={23} />
            </div>

            <strong className="text-[30px] font-bold max-[700px]:text-2xl">
              {cantidad}
            </strong>

            <span className="text-[13px] text-[#666666] max-[700px]:text-[11px]">
              {item.titulo}
            </span>

          </button>

        );

      })}

    </div>
  );
}
