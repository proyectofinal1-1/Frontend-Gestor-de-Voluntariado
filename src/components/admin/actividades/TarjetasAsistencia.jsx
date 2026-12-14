// ==========================================
// TARJETAS DE ESTADÍSTICAS DE ASISTENCIA
// ==========================================

export default function TarjetasAsistencia({ estadisticas = [] }) {
  return (
    <div
      className="
        grid grid-cols-4 gap-[18px]
        max-[1100px]:grid-cols-2
        max-[600px]:gap-3
        max-[360px]:grid-cols-1
      "
    >

      {estadisticas.map((item) => {

        const Icono = item.icono;

        return (

          <article
            key={item.titulo}
            className="
              flex flex-col items-start gap-2.5
              bg-white rounded-xl
              border border-solid border-borde
              p-5 max-[600px]:p-4
            "
          >

            <div
              className={`
                flex items-center justify-center
                w-[43px] h-[43px]
                rounded-[10px]
                ${item.color}
              `}
            >
              <Icono size={23} />
            </div>

            <strong
              className="
                text-[30px] font-bold
                leading-[1.2] text-negro
                max-[600px]:text-[25px]
              "
            >
              {item.cantidad}
            </strong>

            <span className="text-xs text-[#666666]">
              {item.titulo}
            </span>

          </article>

        );
      })}

    </div>
  );
}
