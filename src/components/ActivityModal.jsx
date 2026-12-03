
import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { CalendarDays, MapPin, X } from "lucide-react";

export default function ActivityModal({ activity, onClose }) {

  const dialogRef = useRef(null);

  const disponibles = Math.max(
    0,
    activity.plazasTotales - activity.plazasOcupadas
  );

  useEffect(() => {
    const dialog = dialogRef.current;
    const previousOverflow = document.body.style.overflow;

    dialog.showModal();
    document.body.style.overflow = "hidden";

    return () => {
      if (dialog.open) {
        dialog.close();
      }
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      className="m-auto p-0 w-[calc(100%-24px)] max-w-[620px] max-h-[94dvh] border-0 rounded-xl md:rounded-2xl bg-white text-[#020100] overflow-y-auto shadow-[0_15px_60px_rgba(0,0,0,0.25)] backdrop:bg-[rgba(2,1,0,0.65)]"
      aria-labelledby="modal-title"

      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}

      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >

      <div className="relative w-full">

        {/* BOTÓN CERRAR */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar detalles"
          className="absolute top-3.5 right-3.5 z-10 w-9 h-9 flex items-center justify-center rounded-full bg-white text-[#020100] shadow-md hover:bg-[#FF4700] transition-colors"
        >
          <X size={19} />
        </button>

        {/* IMAGEN */}
        <img
          src={activity.imagen}
          alt={activity.nombre}
          className="block w-full aspect-[16/9] md:aspect-[2.15/1] object-cover"
        />

        {/* CONTENIDO */}
        <div className="p-[18px] md:px-6 md:py-5">

          {/* TÍTULO */}
          <div className="flex justify-between items-start gap-4 mb-4">

            <h2
              id="modal-title"
              className="text-lg md:text-[21px] font-bold tracking-tight leading-relaxed m-0"
            >
              {activity.nombre}
            </h2>

          </div>

          {/* FECHA Y UBICACIÓN */}
          <div className="flex flex-col gap-2">

            <div className="flex items-center gap-2.5 text-[13px]">
              <CalendarDays
                size={18}
                className="text-[#FF4700] shrink-0"
              />

              <span>
                {activity.fecha} · {activity.hora}
              </span>
            </div>

            <div className="flex items-center gap-2.5 text-[13px]">
              <MapPin
                size={18}
                className="text-[#FF4700] shrink-0"
              />

              <span>{activity.lugar}</span>
            </div>

          </div>

          <hr className="border-0 border-t border-[#e5e5e5] my-4" />

          {/* DESCRIPCIÓN */}
          <p className="text-[13px] md:text-sm leading-[1.7] m-0">
            {activity.descripcion}
          </p>

          <hr className="border-0 border-t border-[#e5e5e5] my-4" />

          {/* PLAZAS DISPONIBLES */}
          <div className="flex items-baseline flex-wrap gap-1.5 mb-2">

            <strong className="text-[#a83000] text-[21px] md:text-[23px] font-bold">
              {disponibles}/{activity.plazasTotales}
            </strong>

            <span className="text-sm font-medium">
              plazas disponibles
            </span>

          </div>

          {/* INFORMACIÓN EXTRA */}
          <div className="mb-[18px]">

            <p className="text-sm mb-1">
              <strong className="text-[#a83000] font-medium">
                Categoría:
              </strong>{" "}
              {activity.categoria}
            </p>

            <p className="text-sm m-0">
              <strong className="text-[#a83000] font-medium">
                Modalidad:
              </strong>{" "}
              {activity.modalidad}
            </p>

          </div>

          {/* BOTÓN INSCRIPCIÓN */}
          {disponibles > 0 ? (

            <Link
              className="flex justify-center items-center w-full py-3 px-5 rounded-full bg-[#FF4700] text-[#020100] font-medium text-sm hover:bg-[#FFA37F] transition-colors"
              to="/formulario"
              state={{ actividadId: activity.id }}
              onClick={onClose}
            >
              Inscribirme
            </Link>

          ) : (

            <button
              type="button"
              disabled
              className="flex justify-center items-center w-full py-3 px-5 rounded-full bg-[#e5e5e5] text-[#666] font-medium text-sm cursor-not-allowed"
            >
              Plazas agotadas
            </button>

          )}

        </div>

      </div>

    </dialog>
  );
}
