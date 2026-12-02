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
            dialog.close();
            document.body.style.overflow = previousOverflow;
        };
    }, []);

    return (
        <dialog
            ref={dialogRef}
            className="activity-modal"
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
            <div className="modal-container">

                <button
                    type="button"
                    className="modal-close"
                    onClick={onClose}
                    aria-label="Cerrar detalles"
                >
                    <X size={19} />
                </button>

                <img
                    className="modal-image"
                    src={activity.imagen}
                    alt={activity.nombre}
                />

                <div className="modal-content">

                    <div className="modal-header">
                        <h2 id="modal-title">
                            {activity.nombre}
                        </h2>
                    </div>

                    <div className="modal-info">

                        <div>
                            <CalendarDays size={18} />
                            <span>
                                {activity.fecha} · {activity.hora}
                            </span>
                        </div>

                        <div>
                            <MapPin size={18} />
                            <span>{activity.lugar}</span>
                        </div>

                    </div>

                    <hr />

                    <p className="modal-description">
                        {activity.descripcion}
                    </p>

                    <hr />

                    <div className="modal-capacity">

                        <strong>
                            {disponibles}/{activity.plazasTotales}
                        </strong>

                        <span> plazas disponibles</span>

                    </div>

                    <div className="modal-extra">

                        <p>
                            <strong>Categoría:</strong>{" "}
                            {activity.categoria}
                        </p>

                        <p>
                            <strong>Modalidad:</strong>{" "}
                            {activity.modalidad}
                        </p>

                    </div>

                    {disponibles > 0 ? (
                        <Link
                            className="modal-register"
                            to="/formulario"
                            state={{ actividadId: activity.id }}
                            onClick={onClose}
                        >
                            Inscribirme
                        </Link>
                    ) : (
                        <button
                            className="modal-register"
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