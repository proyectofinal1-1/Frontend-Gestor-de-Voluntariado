import { Search } from "lucide-react";

import { estiloInput } from "../../../utils/adminFormStyles";

// ==========================================
// BUSCADOR Y FILTROS DE ACTIVIDADES
// ==========================================

export default function FiltrosActividades({
  busqueda,
  setBusqueda,
  categoria,
  setCategoria,
  modalidad,
  setModalidad,
  claseSeleccionada,
  setClaseSeleccionada,
  categorias = [],
  modalidades = [],
  clases = [],
  total = 0,
  limpiarFiltros
}) {

  const hayFiltrosActivos =
    busqueda ||
    categoria !== "Todas" ||
    modalidad !== "Todas" ||
    claseSeleccionada !== "Todas";

  return (
    <>

      {/* BUSCADOR Y FILTROS */}

      <div
        className="
          grid
          grid-cols-[minmax(0,1fr)_190px_190px_190px]
          items-center gap-3
          max-[1100px]:grid-cols-1
        "
      >

        {/* BUSCADOR */}

        <div
          className="
            flex items-center gap-2.5
            min-w-0 box-border
            px-3.5 py-3
            border border-solid border-[#DEDEDE]
            rounded-lg text-[#777777]
            focus-within:border-corporativo
            focus-within:ring-1
            focus-within:ring-corporativo
          "
        >

          <Search size={20} className="shrink-0" />

          <input
            type="search"
            aria-label="Buscar actividades"
            placeholder="Buscar por nombre, categoría o lugar..."
            className="
              w-full min-w-0
              border-0! outline-none!
              bg-transparent! p-0!
              font-poppins text-[13px]! text-negro
            "
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
          />

        </div>

        {/* FILTRO POR CATEGORÍA */}

        <select
          className={`
            ${estiloInput}
            w-full! min-w-0!
            cursor-pointer
          `}
          aria-label="Filtrar por categoría"
          value={categoria}
          onChange={(e) => setCategoria(e.target.value)}
        >

          <option value="Todas">
            Todas las categorías
          </option>

          {categorias.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}

        </select>

        {/* FILTRO POR MODALIDAD */}

        <select
          className={`
            ${estiloInput}
            w-full! min-w-0!
            cursor-pointer
          `}
          aria-label="Filtrar por modalidad"
          value={modalidad}
          onChange={(e) => setModalidad(e.target.value)}
        >

          <option value="Todas">
            Todas las modalidades
          </option>

          {modalidades.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}

        </select>

        {/* FILTRO POR CLASE */}

        <select
          className={`
            ${estiloInput}
            w-full! min-w-0!
            cursor-pointer
          `}
          aria-label="Filtrar por clase"
          value={claseSeleccionada}
          onChange={(e) => setClaseSeleccionada(e.target.value)}
        >

          <option value="Todas">
            Todas las clases
          </option>

          {clases.map((clase) => (
            <option key={clase.id} value={String(clase.id)}>
              {clase.name}
            </option>
          ))}

        </select>

      </div>

      {/* RESULTADOS */}

      <div
        className="
          flex items-center justify-between
          gap-3 my-[18px]
        "
      >

        <p className="m-0! text-xs text-[#777777]">

          {total}{" "}

          {total === 1
            ? "actividad encontrada"
            : "actividades encontradas"}

        </p>

        {hayFiltrosActivos && (

          <button
            type="button"
            className="
              border-0 bg-transparent
              text-xs! text-naranja-oscuro
              font-medium cursor-pointer
              hover:underline
            "
            onClick={limpiarFiltros}
          >
            Limpiar filtros
          </button>

        )}

      </div>

    </>
  );
}
