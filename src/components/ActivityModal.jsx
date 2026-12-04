import { useEffect, useRef, useId } from "react";
import { Link } from "react-router-dom";
import {
    CalendarDays,
    MapPin,
    X,
    Users,
    Tag,
    Monitor,
    ArrowRight
} from "lucide-react";

export default function ActivityModal({ activity, onClose }) {

    const dialogRef = useRef(null);
    const titleId = useId();

    const sinLimite = activity.plazasTotales === null;

    const esTipoActividad =
        activity.fecha === "Por confirmar";

    const disponibles = sinLimite
        ? null
        : Math.max(
            0,
            activity.plazasTotales - activity.plazasOcupadas
        );

    const puedeInscribirse =
        esTipoActividad || sinLimite || disponibles > 0;

    const obtenerTextoPlazas = () => {

        if (sinLimite) {
            return activity.plazasMinimas
                ? `Desde ${activity.plazasMinimas} persona, sin límite establecido`
                : "Según capacidad de acogida de la empresa";
        }

        if (esTipoActividad && activity.plazasMinimas != null) {
            return `${activity.plazasMinimas}-${activity.plazasTotales} personas voluntarias`;
        }

        return `${disponibles}/${activity.plazasTotales} plazas disponibles`;
    };

    useEffect(() => {

        const dialog = dialogRef.current;
        const previousOverflow = document.body.style.overflow;

        if (!dialog.open) {
            dialog.showModal();
        }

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
            className="fixed inset-0 m-auto max-h-[90dvh] w-[calc(100%-32px)] max-w-[650px] overflow-y-auto rounded-2xl border-0 bg-white p-0 text-[#020100] shadow-2xl backdrop:bg-black/60"
            aria-labelledby={titleId}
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

            <div className="relative">

                {/* IMAGEN PRINCIPAL */}

                <div className="relative">

                    <img
                        className="block h-[230px] w-full object-cover max-sm:h-[180px]"
                        src={activity.imagen}
                        alt={activity.nombre}
                    />

                    {/* CATEGORÍA */}

                    <span className="absolute bottom-4 left-4 max-w-[85%] rounded-full bg-[#FFA37F] px-4 py-1.5 text-xs font-medium text-[#020100]">
                        {activity.categoria}
                    </span>

                    {/* BOTÓN CERRAR */}

                    <button
                        type="button"
                        className="absolute right-4 top-4 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border-0 bg-white text-[#020100] shadow-md transition-colors hover:bg-[#FFA37F]"
                        onClick={onClose}
                        aria-label="Cerrar detalles"
                    >
                        <X size={20} />
                    </button>

                </div>

                {/* CONTENIDO */}

                <div className="p-7 max-sm:p-5">

                    <h2
                        id={titleId}
                        className="mb-5! text-[26px]! font-bold! leading-tight! max-sm:text-[22px]!"
                    >
                        {activity.nombre}
                    </h2>

                    {/* FECHA Y UBICACIÓN */}

                    <div className="mb-5 flex flex-col gap-3">

                        <div className="flex items-center gap-3 text-sm text-[#666666]">

                            <CalendarDays
                                size={19}
                                className="shrink-0 text-[#A83000]"
                            />

                            <span>
                                {activity.fecha === "Por confirmar"
                                    ? "Fecha y horario por confirmar"
                                    : `${activity.fecha} · ${activity.hora}`}
                            </span>

                        </div>

                        <div className="flex items-center gap-3 text-sm text-[#666666]">

                            <MapPin
                                size={19}
                                className="shrink-0 text-[#A83000]"
                            />

                            <span>
                                {activity.lugar === "Por confirmar"
                                    ? "Ubicación por confirmar"
                                    : activity.lugar}
                            </span>

                        </div>

                    </div>

                    {/* DESCRIPCIÓN */}

                    <div className="border-0 border-t border-solid border-[#E5E5E5] py-5">

                        <h3 className="mb-3! text-base! font-bold!">
                            Sobre esta actividad
                        </h3>

                        <p className="mb-0! text-sm leading-relaxed text-[#555555]">
                            {activity.descripcion}
                        </p>

                    </div>

                    {/* PLAZAS DE VOLUNTARIADO */}

                    <div className="mb-5 flex items-center gap-4 rounded-xl border border-solid border-[#FFD5C5] bg-[#FFF0EA] p-4">

                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-[#A83000]">

                            <Users size={23} />

                        </div>

                        <div>

                            <p className="mb-1! text-xs font-medium text-[#A83000]">
                                Plazas de voluntariado
                            </p>

                            <strong className="text-sm font-bold text-[#020100]">
                                {obtenerTextoPlazas()}
                            </strong>

                            {esTipoActividad && (
                                <p className="mb-0! mt-1! text-xs text-[#666666]">
                                    Capacidad orientativa según la actividad.
                                </p>
                            )}

                        </div>

                    </div>

                    {/* INFORMACIÓN ADICIONAL */}

                    <div className="mb-6 flex flex-col gap-3">

                        <div className="flex items-center gap-3 text-sm">

                            <Tag
                                size={18}
                                className="shrink-0 text-[#A83000]"
                            />

                            <span>
                                <strong>Categoría:</strong>{" "}
                                {activity.categoria}
                            </span>

                        </div>

                        <div className="flex items-center gap-3 text-sm">

                            <Monitor
                                size={18}
                                className="shrink-0 text-[#A83000]"
                            />

                            <span>
                                <strong>Modalidad:</strong>{" "}
                                {activity.modalidad}
                            </span>

                        </div>

                    </div>

                    {/* BOTÓN DE INSCRIPCIÓN */}

                    {puedeInscribirse ? (

                        <Link
                            className="flex w-full items-center justify-center gap-3 rounded-lg bg-[#FF4700] px-5 py-3.5 text-sm font-medium text-[#020100]! no-underline transition-colors hover:bg-[#FFA37F]"
                            to="/formulario"
                            state={{ actividadId: activity.id }}
                            onClick={onClose}
                        >
                            Inscribirme

                            <ArrowRight size={19} />

                        </Link>

                    ) : (

                        <button
                            type="button"
                            className="w-full cursor-not-allowed rounded-lg border-0 bg-[#E5E5E5] px-5 py-3.5 text-sm font-medium text-[#666666]"
                            disabled
                        >
                            Plazas agotadas
                        </button>

                    )}

                </div>

            </div>

        </dialog>
    );
}