// ==========================================
// TARJETAS DE RESUMEN DEL PANEL DE ADMINISTRACIÓN
// ==========================================

export default function TarjetasResumen({
  items = [],
  borde = "border-borde"
}) {
  return (
    <div
      className="
        grid grid-cols-3 gap-[18px]
        max-[900px]:gap-3
        max-[600px]:grid-cols-1
      "
    >

      {items.map((item) => {

        const Icono = item.icono;

        return (

          <article
            key={item.titulo}
            className={`
              flex flex-col items-start gap-2.5
              bg-white
              border border-solid ${borde}
              rounded-xl p-[22px]
              shadow-[0_2px_6px_rgba(0,0,0,0.03)]
              max-[900px]:p-[17px]
            `}
          >

            <div
              className="
                flex items-center justify-center
                w-[43px] h-[43px]
                rounded-[10px]
                bg-[#FFF0E9] text-corporativo
              "
            >
              <Icono size={23} />
            </div>

            <strong
              className="
                text-[30px] font-bold
                text-negro leading-[1.2]
                max-[900px]:text-[25px]
              "
            >
              {item.cantidad}
            </strong>

            <span className="text-[13px] text-[#666666]">
              {item.titulo}
            </span>

          </article>

        );
      })}

    </div>
  );
}
