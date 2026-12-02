import { useState } from "react";
import { Search, SlidersHorizontal } from "lucide-react";
import ActivityCard from "../components/ActivityCard";
import { activities } from "../data/activities";
import "../styles/activities.css";

export default function Activities() {

  const [busqueda, setBusqueda] = useState("");
  const [categoria, setCategoria] = useState("Todas");
  const [modalidad, setModalidad] = useState("Todas");

  const categorias = [
    "Todas",
    ...new Set(activities.map((activity) => activity.categoria))
  ];

  const normalizar = (texto) =>
    texto
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase();

  const actividadesFiltradas = activities.filter((activity) => {

    const coincideBusqueda = normalizar(
      `${activity.nombre} ${activity.descripcion}`
    ).includes(normalizar(busqueda.trim()));

    const coincideCategoria =
      categoria === "Todas" ||
      activity.categoria === categoria;

    const coincideModalidad =
      modalidad === "Todas" ||
      activity.modalidad === modalidad;

    return (
      coincideBusqueda &&
      coincideCategoria &&
      coincideModalidad
    );
  });

  const limpiarFiltros = () => {
    setBusqueda("");
    setCategoria("Todas");
    setModalidad("Todas");
  };

  return (
    <main className="activities-page">

      <section className="activities-hero">
        <div className="wrap">

          <span className="eyebrow">
            #IMPULSAMOSTALENTODIGITAL
          </span>

          <h1>Actividades de voluntariado</h1>

          <p>
            Descubre las oportunidades en las que puedes
            compartir tus conocimientos, acompañar al talento
            digital y generar un impacto positivo.
          </p>

        </div>
      </section>

      <section className="wrap activities-content">

        <div className="activities-filters">

          <div className="activities-search">

            <label htmlFor="buscar">
              Buscar actividad
            </label>

            <div className="search-field">

              <Search size={20} />

              <input
                id="buscar"
                type="search"
                placeholder="Buscar por nombre o palabra clave..."
                value={busqueda}
                onChange={(e) => setBusqueda(e.target.value)}
              />

            </div>

          </div>

          <div className="filter-field">

            <label htmlFor="categoria">
              Tipo de actividad
            </label>

            <select
              id="categoria"
              value={categoria}
              onChange={(e) => setCategoria(e.target.value)}
            >
              {categorias.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>

          </div>

          <div className="filter-field">

            <label htmlFor="modalidad">
              Modalidad
            </label>

            <select
              id="modalidad"
              value={modalidad}
              onChange={(e) => setModalidad(e.target.value)}
            >
              <option value="Todas">Todas</option>
              <option value="Presencial">Presencial</option>
              <option value="Online">Online</option>
              <option value="Híbrida">Híbrida</option>
            </select>

          </div>

          <button
            className="clear-filters"
            onClick={limpiarFiltros}
          >
            <SlidersHorizontal size={18} />
            Limpiar filtros
          </button>

        </div>

        <div className="activities-results">

          <h2>Próximas actividades</h2>

          <span aria-live="polite">
            {actividadesFiltradas.length} actividades encontradas
          </span>

        </div>

        {actividadesFiltradas.length > 0 ? (

          <div className="activities-grid">

            {actividadesFiltradas.map((activity) => (
              <ActivityCard
                key={activity.id}
                activity={activity}
              />
            ))}

          </div>

        ) : (

          <div className="activities-empty">

            <Search size={42} />

            <h3>No encontramos actividades</h3>

            <p>
              Prueba con otra búsqueda o modifica los filtros.
            </p>

            <button
              className="btn"
              onClick={limpiarFiltros}
            >
              Ver todas las actividades
            </button>

          </div>

        )}

      </section>

    </main>
  );
}