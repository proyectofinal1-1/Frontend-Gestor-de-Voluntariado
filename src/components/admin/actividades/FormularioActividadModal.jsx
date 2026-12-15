import { Check, CircleX, ImagePlus, Plus, X } from "lucide-react";

import {
  estiloBotonCancelar,
  estiloBotonPrincipal,
  estiloDialog,
  estiloInput,
  estiloLabel
} from "../../../utils/adminFormStyles";

// ==========================================
// MODAL PARA CREAR Y EDITAR ACTIVIDADES
// ==========================================

export default function FormularioActividadModal({
  formularioRef,
  formulario,
  actividadEditando,
  clases = [],
  categorias = [],
  modalidades = [],
  imagenes = [],
  nuevaClaseNombre,
  setNuevaClaseNombre,
  creandoClase,
  guardando,
  errorFormulario,
  cerrarFormulario,
  guardarActividad,
  cambiarCampo,
  cambiarClaseActividad,
  gestionarNuevaClase,
  setFormulario
}) {
  return (
    <dialog
      ref={formularioRef}
      className={`${estiloDialog} max-w-[720px]`}
      aria-labelledby="actividad-formulario-titulo"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          cerrarFormulario();
        }
      }}
    >

      <div className="p-7 max-[600px]:p-[18px]">

        {/* CABECERA */}

        <div
          className="
            flex items-start justify-between
            gap-3 pb-5 mb-5
            border-0 border-b border-solid
            border-[#EEEEEE]
          "
        >

          <div>

            <h2
              id="actividad-formulario-titulo"
              className="text-[22px]! font-bold! mb-1.5!"
            >

              {actividadEditando
                ? "Editar actividad"
                : "Nueva actividad"}

            </h2>

            <p className="m-0! text-xs text-[#777777]">

              {actividadEditando
                ? "Modifica la información de la actividad."
                : "Completa los datos para crear una actividad."}

            </p>

          </div>

          <button
            type="button"
            className="
              flex items-center justify-center
              w-[34px] h-[34px] shrink-0
              border-0 rounded-full
              bg-[#F5F5F5] text-negro
              cursor-pointer hover:bg-coral
            "
            aria-label="Cerrar formulario"
            onClick={cerrarFormulario}
            disabled={guardando || creandoClase}
          >
            <X size={22} />
          </button>

        </div>

        {/* FORMULARIO */}

        <form onSubmit={guardarActividad}>

          <div
            className="
              grid grid-cols-2 gap-5
              max-[600px]:grid-cols-1
            "
          >

            {/* NOMBRE */}

            <div className="col-span-full">

              <label
                htmlFor="actividad-nombre"
                className={estiloLabel}
              >
                Nombre de la actividad *
              </label>

              <input
                id="actividad-nombre"
                name="nombre"
                type="text"
                className={estiloInput}
                placeholder="Ej. Taller de JavaScript"
                value={formulario.nombre}
                onChange={cambiarCampo}
                required
              />

            </div>

            {/* CATEGORÍA */}

            <div>

              <label
                htmlFor="actividad-categoria"
                className={estiloLabel}
              >
                Categoría *
              </label>

              <select
                id="actividad-categoria"
                name="categoria"
                className={estiloInput}
                value={formulario.categoria}
                onChange={cambiarCampo}
                required
              >

                <option value="">
                  Selecciona una categoría
                </option>

                {categorias.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}

              </select>

            </div>

            {/* MODALIDAD */}

            <div>

              <label
                htmlFor="actividad-modalidad"
                className={estiloLabel}
              >
                Modalidad *
              </label>

              <select
                id="actividad-modalidad"
                name="modalidad"
                className={estiloInput}
                value={formulario.modalidad}
                onChange={cambiarCampo}
                required
              >

                <option value="">
                  Selecciona una modalidad
                </option>

                {modalidades.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}

              </select>

            </div>

            {/* CLASES ASIGNADAS */}

            <fieldset
              className="
                col-span-full min-w-0
                border border-solid border-[#DEDEDE]
                rounded-lg p-4
              "
            >

              <legend className={`${estiloLabel} px-2`}>
                Clases asignadas
              </legend>

              <p className="text-xs text-[#777777] mb-3!">
                Selecciona una o varias clases para esta actividad.
              </p>

              {clases.length > 0 ? (

                <div
                  className="
                    grid grid-cols-2 gap-3 mb-5
                    max-[600px]:grid-cols-1
                  "
                >

                  {clases.map((clase) => {

                    const seleccionada = (
                      formulario.classIds || []
                    ).includes(Number(clase.id));

                    return (

                      <label
                        key={clase.id}
                        className={`
                          flex items-center gap-3
                          p-3 rounded-lg
                          border border-solid
                          cursor-pointer transition-colors
                          ${
                            seleccionada
                              ? "border-corporativo bg-[#FFF0E9]"
                              : "border-[#DEDEDE] hover:border-coral"
                          }
                        `}
                      >

                        <input
                          type="checkbox"
                          checked={seleccionada}
                          onChange={() =>
                            cambiarClaseActividad(clase.id)
                          }
                          className="
                            w-4 h-4
                            accent-[#F28C66]
                            cursor-pointer
                          "
                        />

                        <span className="text-[13px] font-medium">
                          {clase.name}
                        </span>

                        {seleccionada && (
                          <Check
                            size={17}
                            className="ml-auto text-corporativo"
                          />
                        )}

                      </label>

                    );
                  })}

                </div>

              ) : (

                <p className="text-xs text-[#777777] mb-5!">
                  No hay clases disponibles. Puedes crear una nueva abajo.
                </p>

              )}

              {/* CREAR NUEVA CLASE */}

              <div
                className="
                  pt-4
                  border-0 border-t border-solid
                  border-[#EEEEEE]
                "
              >

                <label
                  htmlFor="nueva-clase"
                  className={estiloLabel}
                >
                  Añadir una nueva clase
                </label>

                <div
                  className="
                    flex items-center gap-2
                    max-[500px]:flex-col
                  "
                >

                  <input
                    id="nueva-clase"
                    type="text"
                    className={estiloInput}
                    placeholder="Ej. P11"
                    value={nuevaClaseNombre}
                    onChange={(e) =>
                      setNuevaClaseNombre(e.target.value)
                    }
                    maxLength={50}
                  />

                  <button
                    type="button"
                    className={`
                      ${estiloBotonPrincipal}
                      shrink-0
                      max-[500px]:w-full
                    `}
                    onClick={gestionarNuevaClase}
                    disabled={
                      creandoClase ||
                      !nuevaClaseNombre.trim()
                    }
                  >

                    <Plus size={17} />

                    {creandoClase
                      ? "Creando..."
                      : "Añadir clase"}

                  </button>

                </div>

                <p className="mt-2! mb-0! text-[11px] text-[#777777]">
                  La nueva clase se creará y quedará seleccionada automáticamente.
                </p>

              </div>

            </fieldset>

            {/* FECHA */}

            <div>

              <label
                htmlFor="actividad-fecha"
                className={estiloLabel}
              >
                Fecha *
              </label>

              <input
                id="actividad-fecha"
                type="date"
                name="fecha"
                className={estiloInput}
                value={formulario.fecha}
                onChange={cambiarCampo}
                required
              />

            </div>

            {/* HORA */}

            <div>

              <label
                htmlFor="actividad-hora"
                className={estiloLabel}
              >
                Hora *
              </label>

              <input
                id="actividad-hora"
                type="time"
                name="hora"
                className={estiloInput}
                value={formulario.hora}
                onChange={cambiarCampo}
                required
              />

            </div>

            {/* LUGAR */}

            <div>

              <label
                htmlFor="actividad-lugar"
                className={estiloLabel}
              >
                Lugar *
              </label>

              <input
                id="actividad-lugar"
                type="text"
                name="lugar"
                className={estiloInput}
                placeholder="Ej. Campus Madrid"
                value={formulario.lugar}
                onChange={cambiarCampo}
                required
              />

            </div>

            {/* PLAZAS */}

            <div>

              <label
                htmlFor="actividad-plazas"
                className={estiloLabel}
              >
                Plazas totales *
              </label>

              <input
                id="actividad-plazas"
                type="number"
                name="plazasTotales"
                min={Math.max(
                  1,
                  actividadEditando?.plazasOcupadas ?? 0
                )}
                step="1"
                className={estiloInput}
                placeholder="Ej. 12"
                value={formulario.plazasTotales}
                onChange={cambiarCampo}
                required
              />

              {actividadEditando && (

                <small
                  className="
                    block mt-1 text-[11px]
                    text-[#777777]
                  "
                >

                  Plazas ocupadas actualmente:{" "}
                  {actividadEditando.plazasOcupadas}

                </small>

              )}

            </div>

            {/* DESCRIPCIÓN */}

            <div className="col-span-full">

              <label
                htmlFor="actividad-descripcion"
                className={estiloLabel}
              >
                Descripción *
              </label>

              <textarea
                id="actividad-descripcion"
                name="descripcion"
                rows={4}
                className={`${estiloInput} resize-y`}
                placeholder="Describe en qué consiste la actividad..."
                value={formulario.descripcion}
                onChange={cambiarCampo}
                required
              />

            </div>

            {/* SELECCIÓN DE IMAGEN */}

            <fieldset
              className="
                col-span-full min-w-0
                border-0 p-0 m-0
              "
            >

              <legend className={estiloLabel}>

                <span className="flex items-center gap-2">

                  <ImagePlus
                    size={18}
                    className="text-corporativo"
                  />

                  Imagen de la actividad *

                </span>

              </legend>

              <div
                className="
                  grid grid-cols-4 gap-3
                  max-[600px]:grid-cols-2
                "
              >

                {imagenes.map((imagen, indice) => (

                  <button
                    key={imagen}
                    type="button"
                    aria-label={`Seleccionar imagen ${indice + 1}`}
                    aria-pressed={formulario.imagen === imagen}
                    className={`
                      relative p-1
                      rounded-lg cursor-pointer
                      border-2 border-solid
                      bg-white
                      ${formulario.imagen === imagen
                        ? "border-corporativo"
                        : "border-transparent hover:border-coral"
                      }
                    `}
                    onClick={() =>
                      setFormulario((anterior) => ({
                        ...anterior,
                        imagen
                      }))
                    }
                  >

                    <img
                      src={imagen}
                      alt={`Imagen de voluntariado ${indice + 1}`}
                      className="
                        w-full h-[85px]
                        object-cover rounded-md
                      "
                    />

                    {formulario.imagen === imagen && (

                      <span
                        className="
                          absolute top-2 right-2
                          flex items-center justify-center
                          w-6 h-6 rounded-full
                          bg-corporativo text-negro
                        "
                      >
                        <Check size={15} />
                      </span>

                    )}

                  </button>

                ))}

              </div>

              <p className="mt-2! mb-0! text-[11px] text-[#777777]">
                Selecciona una de las imágenes disponibles.
              </p>

            </fieldset>

          </div>

          {/* ERRORES DEL FORMULARIO */}

          {errorFormulario && (

            <div
              role="alert"
              className="
                flex items-center gap-2.5
                p-3.5 mt-5 rounded-lg
                bg-[#FEECEC] text-[#991B1B]
                text-[13px]
              "
            >

              <CircleX size={18} className="shrink-0" />

              {errorFormulario}

            </div>

          )}

          {/* BOTONES */}

          <div
            className="
              flex items-center justify-end gap-3
              mt-6 pt-5
              border-0 border-t border-solid
              border-[#EEEEEE]
              max-[600px]:flex-wrap
            "
          >

            <button
              type="button"
              className={estiloBotonCancelar}
              onClick={cerrarFormulario}
              disabled={guardando || creandoClase}
            >
              Cancelar
            </button>

            <button
              type="submit"
              className={estiloBotonPrincipal}
              disabled={guardando || creandoClase}
            >

              <Check size={18} />

              {guardando
                ? "Guardando..."
                : actividadEditando
                  ? "Guardar cambios"
                  : "Crear actividad"}

            </button>

          </div>

        </form>

      </div>

    </dialog>
  );
}
