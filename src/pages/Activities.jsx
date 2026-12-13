
import { useState } from "react";
import {
  Search,
  SlidersHorizontal,
  CalendarDays
} from "lucide-react";

import ActivityCard from "../components/ActivityCard";
import { useVoluntariado } from "../context/VoluntariadoContext";

export default function Activities() {

  const {
    actividades = [],
    cargando
  } = useVoluntariado();

  const [busqueda, setBusqueda] = useState("");
  const [categoria, setCategoria] = useState("Todas");
  const [modalidad, setModalidad] = useState("Todas");
  const [clase, setClase] = useState("Todas");

  // CATEGORÍAS DINÁMICAS

  const categorias = [
    "Todas",
    ...new Set(
      actividades.map((activity) => activity.categoria).filter(Boolean)
    )
  ];

  // MODALIDADES DINÁMICAS

  const modalidades = [
    "Todas",
    ...new Set(
      actividades
        .map((activity) => activity.modalidad)
        .filter(Boolean)
    )
  ];
  const clases = [
    "Todas",
    ...new Set(
      actividades.flatMap((activity) =>
        (activity.clases || []).map((item) => item.name)
      )
    )
  ];
  // NORMALIZAR BÚSQUEDA

  const normalizar = (texto) =>
    (texto || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .trim();

  // FILTRAR ACTIVIDADES

  const actividadesFiltradas = actividades.filter((activity) => {

    const coincideClase =
      clase === "Todas" ||
      (activity.clases || []).some(
        (item) => item.name === clase
      );

    const coincideBusqueda = normalizar(
      activity.nombre
    ).includes(normalizar(busqueda));

    const coincideCategoria =
      categoria === "Todas" ||
      activity.categoria === categoria;

    const coincideModalidad =
      modalidad === "Todas" ||
      activity.modalidad === modalidad;

    return (
      coincideBusqueda &&
      coincideCategoria &&
      coincideModalidad &&
      coincideClase
    );
  });

  // LIMPIAR FILTROS

  const limpiarFiltros = () => {
    setBusqueda("");
    setCategoria("Todas");
    setModalidad("Todas");
    setClase("Todas");
  };

  return (
    <main className="min-h-screen bg-white text-[#020100]">

      {/* HERO */}

      <section className="bg-[#FFF0EA]">

        <div className="mx-auto max-w-[1240px] px-7 py-16 max-sm:px-5 max-sm:py-10">

          <span className="mb-5 inline-block rounded-full bg-[#FFA37F] px-4 py-1.5 font-['Fira_Code'] text-xs text-[#020100]">
            #IMPULSAMOSTALENTODIGITAL
          </span>

          <h1 className="mb-5! max-w-[850px] text-[44px]! font-bold! leading-tight! max-sm:text-[30px]!">
            Actividades de voluntariado
          </h1>

          <p className="mb-0! max-w-[750px] text-base leading-relaxed text-[#555555] max-sm:text-sm">
            Descubre las oportunidades en las que puedes
            compartir tus conocimientos, acompañar al talento
            digital y generar un impacto positivo.
          </p>

        </div>

      </section>

      {/* CONTENIDO PRINCIPAL */}

      <section className="mx-auto max-w-[1240px] px-7 py-12 max-sm:px-5 max-sm:py-8">

        {/* FILTROS */}

        <div className="mb-10 grid grid-cols-[2fr_1fr_1fr_1fr_auto] items-end gap-4 rounded-xl border border-solid border-[#E5E5E5] bg-white p-5 max-lg:grid-cols-2 max-sm:grid-cols-1">
          {/* BUSCADOR */}

          <div className="flex min-w-0 flex-col gap-2">

            <label htmlFor="buscar" className="text-sm font-medium">
              Buscar actividad
            </label>

            <div className="flex h-12 items-center gap-3 rounded-lg border border-solid border-[#DEDEDE] bg-white px-3 focus-within:border-[#FF4700]">

              <Search
                size={20}
                className="shrink-0 text-[#A83000]"
              />

              <input
                id="buscar"
                type="search"
                placeholder="Buscar por palabra clave..."
                value={busqueda}
                onChange={(e) => setBusqueda(e.target.value)}
                className="min-w-0 flex-1 border-0 bg-transparent text-sm! outline-none! placeholder:text-[#777777]"
              />

            </div>

          </div>

          {/* FILTRO DE CATEGORÍA */}

          <div className="flex min-w-0 flex-col gap-2">

            <label htmlFor="categoria" className="text-sm font-medium">
              Tipo de actividad
            </label>

            <select
              id="categoria"
              value={categoria}
              onChange={(e) => setCategoria(e.target.value)}
              className="h-12 w-full cursor-pointer rounded-lg border border-solid border-[#DEDEDE] bg-white px-3 text-sm! text-[#020100] focus:border-[#FF4700]"
            >

              {categorias.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}

            </select>

          </div>

          {/* FILTRO DE MODALIDAD */}

          <div className="flex min-w-0 flex-col gap-2">

            <label htmlFor="modalidad" className="text-sm font-medium">
              Modalidad
            </label>

            <select
              id="modalidad"
              value={modalidad}
              onChange={(e) => setModalidad(e.target.value)}
              className="h-12 w-full cursor-pointer rounded-lg border border-solid border-[#DEDEDE] bg-white px-3 text-sm! text-[#020100] focus:border-[#FF4700]"
            >

              {modalidades.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}

            </select>

          </div>
          {/* FILTRO DE CLASE */}

          <div className="flex min-w-0 flex-col gap-2">

            <label htmlFor="clase" className="text-sm font-medium">
              Clase
            </label>

            <select
              id="clase"
              value={clase}
              onChange={(e) => setClase(e.target.value)}
              className="h-12 w-full cursor-pointer rounded-lg border border-solid border-[#DEDEDE] bg-white px-3 text-sm! text-[#020100] focus:border-[#FF4700]"
            >
              {clases.map((item) => (
                <option key={item} value={item}>
                  {item === "Todas" ? "Todas las clases" : item}
                </option>
              ))}
            </select>

          </div>
          {/* LIMPIAR FILTROS */}

          <button
            type="button"
            onClick={limpiarFiltros}
            className="flex h-12 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-solid border-[#FF4700] bg-white px-4 text-sm! font-medium! text-[#A83000] transition-colors hover:bg-[#FFF0EA]"
          >

            <SlidersHorizontal size={18} />
            Limpiar filtros

          </button>

        </div>

        {/* ENCABEZADO DE RESULTADOS */}

        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">

          <div className="flex items-center gap-3">

            <CalendarDays
              size={25}
              className="shrink-0 text-[#A83000]"
            />

            <h2 className="mb-0! text-[26px]! font-bold! max-sm:text-[22px]!">
              Explora nuestras actividades
            </h2>

          </div>

          <span
            aria-live="polite"
            className="text-sm text-[#666666]"
          >
            {actividadesFiltradas.length === 1
              ? "1 actividad encontrada"
              : `${actividadesFiltradas.length} actividades encontradas`}
          </span>

        </div>

        {/* INFORMACIÓN DEL PROGRAMA */}

        <p className="mb-7! text-sm leading-relaxed text-[#666666]">
          Conoce las diferentes formas de participar en nuestro
          programa de voluntariado corporativo. Las fechas,
          horarios y modalidades se confirmarán según cada
          convocatoria.
        </p>

        {/* CARGANDO */}

        {cargando ? (

          <div className="py-16 text-center text-sm text-[#666666]">
            Cargando actividades...
          </div>

        ) : actividadesFiltradas.length > 0 ? (

          /* TARJETAS DE ACTIVIDADES */

          <div className="grid grid-cols-3 items-stretch gap-6 max-lg:grid-cols-2 max-sm:grid-cols-1">

            {actividadesFiltradas.map((activity) => (

              <div key={activity.id} className="flex flex-col">

                <ActivityCard activity={activity} />

                {/* CLASES ASIGNADAS */}

                <div className="mt-3 rounded-lg border border-solid border-[#E5E5E5] bg-[#FAFAFA] p-3">

                  <p className="mb-2! text-xs font-semibold text-[#555555]">
                    Clases asignadas
                  </p>

                  {activity.clases?.length > 0 ? (

                    <div className="flex flex-wrap gap-2">

                      {activity.clases.map((clase) => (

                        <span
                          key={clase.id}
                          className="rounded-full border border-solid border-[#FFD0BE] bg-[#FFF0EA] px-3 py-1 text-xs font-semibold text-[#A83000]"
                        >
                          {clase.name}
                        </span>

                      ))}

                    </div>

                  ) : (

                    <span className="text-xs text-[#888888]">
                      Sin clases asignadas
                    </span>

                  )}

                </div>

              </div>

            ))}

          </div>

        ) : (

          /* SIN RESULTADOS */

          <div className="flex min-h-[300px] flex-col items-center justify-center rounded-xl border border-dashed border-[#DEDEDE] bg-[#F8F8F8] px-5 py-12 text-center">

            <div className="mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-[#FFF0EA] text-[#A83000]">
              <Search size={36} />
            </div>

            <h3 className="mb-3! text-xl! font-bold!">
              No encontramos actividades
            </h3>

            <p className="mb-6! text-sm text-[#666666]">
              Prueba con otra búsqueda o modifica los filtros.
            </p>

            <button
              type="button"
              onClick={limpiarFiltros}
              className="cursor-pointer rounded-lg border-0 bg-[#FF4700] px-5 py-3 text-sm! font-medium! text-[#020100] transition-colors hover:bg-[#FFA37F]"
            >
              Ver todas las actividades
            </button>

          </div>

        )}

      </section>

    </main>
  );
}
