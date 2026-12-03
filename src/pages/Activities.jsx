
import { useState } from "react";
import { Search, SlidersHorizontal } from "lucide-react";
import ActivityCard from "../components/ActivityCard";
import { activities } from "../data/activities";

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
    <main className="min-h-[70vh]">

      {/* ENCABEZADO */}
      <section className="bg-[#fff0ea]">
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-10 md:py-[60px]">

          <span className="eyebrow">
            #IMPULSAMOSTALENTODIGITAL
          </span>

          <h1 className="text-3xl md:text-4xl font-bold mt-4 mb-5">
            Actividades de voluntariado
          </h1>

          <p className="max-w-[760px] mb-0 leading-relaxed">
            Descubre las oportunidades en las que puedes
            compartir tus conocimientos, acompañar al talento
            digital y generar un impacto positivo.
          </p>

        </div>
      </section>

      {/* CONTENIDO */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 pt-10 pb-20">

        {/* BUSCADOR Y FILTROS */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_auto] items-end gap-5 p-5 md:p-6 border border-[#e5e5e5] rounded-xl bg-white mb-10">

          {/* BUSCADOR */}
          <div>

            <label
              htmlFor="buscar"
              className="block text-sm font-medium mb-2"
            >
              Buscar actividad
            </label>

            <div className="flex items-center gap-2.5 border border-[#d5d5d5] rounded-lg px-3 focus-within:border-[#FF4700] focus-within:ring-2 focus-within:ring-[#FFA37F]">

              <Search
                size={20}
                className="text-[#FF4700] shrink-0"
              />

              <input
                id="buscar"
                type="search"
                placeholder="Buscar por nombre o palabra clave..."
                value={busqueda}
                onChange={(e) => setBusqueda(e.target.value)}
                className="w-full min-w-0 bg-transparent py-3 text-[13px] outline-none"
              />

            </div>

          </div>

          {/* FILTRO CATEGORÍA */}
          <div>

            <label
              htmlFor="categoria"
              className="block text-sm font-medium mb-2"
            >
              Tipo de actividad
            </label>

            <select
              id="categoria"
              value={categoria}
              onChange={(e) => setCategoria(e.target.value)}
              className="w-full p-3 border border-[#d5d5d5] rounded-lg bg-white text-[13px] cursor-pointer"
            >
              {categorias.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>

          </div>

          {/* FILTRO MODALIDAD */}
          <div>

            <label
              htmlFor="modalidad"
              className="block text-sm font-medium mb-2"
            >
              Modalidad
            </label>

            <select
              id="modalidad"
              value={modalidad}
              onChange={(e) => setModalidad(e.target.value)}
              className="w-full p-3 border border-[#d5d5d5] rounded-lg bg-white text-[13px] cursor-pointer"
            >
              <option value="Todas">Todas</option>
              <option value="Presencial">Presencial</option>
              <option value="Online">Online</option>
              <option value="Híbrida">Híbrida</option>
            </select>

          </div>

          {/* LIMPIAR FILTROS */}
          <button
            type="button"
            onClick={limpiarFiltros}
            className="flex items-center justify-center gap-2 px-4 py-3 border border-[#FF4700] rounded-lg bg-transparent text-[#020100] text-[13px] font-medium whitespace-nowrap hover:bg-[#fff0ea] transition-colors md:col-span-2 lg:col-span-1"
          >
            <SlidersHorizontal size={18} />
            Limpiar filtros
          </button>

        </div>

        {/* RESULTADOS */}
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2 mb-6">

          <h2 className="text-2xl font-bold mb-0">
            Próximas actividades
          </h2>

          <span
            aria-live="polite"
            className="text-[#666] text-sm"
          >
            {actividadesFiltradas.length} actividades encontradas
          </span>

        </div>

        {/* TARJETAS */}
        {actividadesFiltradas.length > 0 ? (

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

            {actividadesFiltradas.map((activity) => (
              <ActivityCard
                key={activity.id}
                activity={activity}
              />
            ))}

          </div>

        ) : (

          /* SIN RESULTADOS */
          <div className="text-center py-[70px] px-5 bg-[#f8f8f8] rounded-[14px]">

            <Search
              size={42}
              className="text-[#FF4700] mx-auto mb-5"
            />

            <h3 className="text-xl font-bold mb-3">
              No encontramos actividades
            </h3>

            <p className="mb-6">
              Prueba con otra búsqueda o modifica los filtros.
            </p>

            <button
              type="button"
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
