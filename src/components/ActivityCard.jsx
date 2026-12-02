import { useState } from "react";
import {
  CalendarDays,
  MapPin,
  ArrowRight
} from "lucide-react";

import ActivityModal from "./ActivityModal";

export default function ActivityCard({ activity }) {

  const [mostrarDetalles, setMostrarDetalles] =
    useState(false);

  const disponibles = Math.max(
    0,
    activity.plazasTotales - activity.plazasOcupadas
  );

  return (
    <>
      <article className="activity activity-card">

        <div className="activity-image">

          <img
            src={activity.imagen}
            alt={activity.nombre}
          />

          <span className="activity-category">
            {activity.categoria}
          </span>

        </div>

        <div className="activity-body">

          <h3>{activity.nombre}</h3>

          <small>
            <CalendarDays />
            {activity.fecha} · {activity.hora}
          </small>

          <small>
            <MapPin />
            {activity.lugar}
          </small>

          <p>{activity.descripcion}</p>

          <div className="activity-bottom">

            <span>
              {disponibles > 0
                ? `${disponibles} plazas disponibles`
                : "Plazas agotadas"}
            </span>

            <button
              type="button"
              className="btn activity-detail-button"
              onClick={() => setMostrarDetalles(true)}
            >
              Ver detalles
              <ArrowRight size={17} />
            </button>

          </div>

        </div>

      </article>

      {mostrarDetalles && (
        <ActivityModal
          activity={activity}
          onClose={() => setMostrarDetalles(false)}
        />
      )}
    </>
  );
}