import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

import { coloresEstadistica } from "../../../utils/estados";

// ==========================================
// TARJETAS ENLAZADAS DEL DASHBOARD
// ==========================================

export default function TarjetasDashboard({ estadisticas = [] }) {
  return (
    <div
      className="
        grid grid-cols-3 gap-[18px] mb-6
        max-[1100px]:grid-cols-2
        max-[600px]:gap-3
        max-[360px]:grid-cols-1
      "
    >

      {estadisticas.map((item) => {

        const Icono = item.icono;

        return (

          <Link
            key={item.titulo}
            to={item.ruta}
            className="
              flex flex-col gap-1.5
              px-[22px] py-[18px]
              bg-white
              border border-solid border-borde
              rounded-xl
              text-negro! no-underline
              transition-[border-color,transform]
              duration-200
              hover:border-corporativo
              hover:-translate-y-[3px]
              max-[600px]:p-[15px]
            "
          >

            <div className="flex items-center justify-between mb-1">

              <div
                className={`
                  flex items-center justify-center
                  w-[46px] h-[46px]
                  rounded-[10px]
                  ${coloresEstadistica[item.color]}
                `}
              >
                <Icono size={23} />
              </div>

              <ArrowRight
                size={17}
                className="text-gris"
              />

            </div>

            <strong className="
              text-[32px] font-bold leading-[1.2]
              max-[600px]:text-[26px]
            ">
              {item.cantidad}
            </strong>

            <span className="text-[13px] text-[#666666] max-[600px]:text-[11px]">
              {item.titulo}
            </span>

          </Link>

        );
      })}

    </div>
  );
}
