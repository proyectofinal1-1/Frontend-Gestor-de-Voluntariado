
import { useState } from "react";

import {
  Search,
  Eye,
  Check,
  X,
  Clock,
  CircleCheck,
  CircleX,
  ClipboardList,
  LoaderCircle
} from "lucide-react";

import { useVoluntariado } from "../../context/VoluntariadoContext";

// COLORES DE LOS CONTADORES

const coloresContadores = {
  Pendiente: "bg-[#FFF3DB] text-[#B45309]",
  Aceptada: "bg-[#E7F5EB] text-[#15803D]",
  Denegada: "bg-[#FEECEC] text-[#B91C1C]"
};

// COLORES DE LOS ESTADOS

const coloresEstados = {
  Pendiente: "bg-[#FFF3DB] text-[#92400E]",
  Aceptada: "bg-[#E7F5EB] text-[#166534]",
  Denegada: "bg-[#FEECEC] text-[#991B1B]"
};

// ESTILOS REUTILIZABLES

const estiloEstado = `
  inline-block rounded-full px-3 py-[5px]
  text-[11px] font-medium whitespace-nowrap
`;

const estiloAccion = `
  flex items-center justify-center
  w-[34px] h-[34px] shrink-0
  border border-solid border-transparent
  rounded-[7px] cursor-pointer
  transition-colors duration-200
  hover:border-current
  disabled:opacity-50 disabled:cursor-not-allowed
`;

const estiloOverlay = `
  fixed inset-0 z-[100]
  flex items-center justify-center
  p-5 bg-negro/60
`;

const estiloModal = `
  relative w-full max-h-[90dvh]
  overflow-y-auto p-7
  bg-white rounded-[14px]
  shadow-[0_15px_50px_rgba(0,0,0,0.2)]
  max-[700px]:p-[22px]
`;

const estiloBotonModal = `
  flex items-center justify-center gap-2
  px-5 py-[11px]
  border-0 rounded-lg
  font-poppins text-[13px] font-medium
  cursor-pointer transition-all
  hover:brightness-[0.92]
  disabled:opacity-50 disabled:cursor-not-allowed
  max-[700px]:flex-1
  max-[700px]:p-2.5
`;

const estiloAceptar = "bg-[#15803D] text-white";
const estiloDenegar = "bg-[#B91C1C] text-white";
const estiloCancelar = "bg-[#F0F0F0] text-negro";

// NORMALIZAR TEXTO

const normalizar = (texto) =>
  String(texto ?? "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();

// FORMATEAR FECHA

const formatearFecha = (fecha) => {
  if (!fecha) return "No disponible";

  const fechaLimpia = String(fecha).split("T")[0];

  const partes = fechaLimpia.split("-");

  if (partes.length !== 3) return "No disponible";

  const [anio, mes, dia] = partes;

  return `${dia}/${mes}/${anio}`;
};

export default function Solicitudes() {

  const {
    solicitudes,
    actividades,
    actualizarEstadoSolicitud,
    cargando,
    errorCarga
  } = useVoluntariado();

  const [busqueda, setBusqueda] = useState("");
  const [filtro, setFiltro] = useState("Todas");

  const [detalle, setDetalle] = useState(null);
  const [confirmacion, setConfirmacion] = useState(null);

  const [mensaje, setMensaje] = useState("");
  const [error, setError] = useState("");

  const [procesando, setProcesando] = useState(false);

  // BUSCAR ACTIVIDAD POR ID

  const obtenerActividad = (id) =>
    actividades.find((actividad) => actividad.id === id);

  // OBTENER PLAZAS DISPONIBLES

  const obtenerPlazas = (id) => {

    const actividad = obtenerActividad(id);

    if (!actividad) return 0;

    return Math.max(
      0,
      actividad.plazasTotales - actividad.plazasOcupadas
    );
  };

  // CONTADORES

  const contadores = [
    {
      titulo: "Pendientes",
      estado: "Pendiente",
      icono: Clock
    },
    {
      titulo: "Aceptadas",
      estado: "Aceptada",
      icono: CircleCheck
    },
    {
      titulo: "Denegadas",
      estado: "Denegada",
      icono: CircleX
    }
  ];

  // BUSCADOR Y FILTROS

  const solicitudesFiltradas = solicitudes.filter(
    (solicitud) => {

      const actividad = obtenerActividad(
        solicitud.actividadId
      );

      const texto = normalizar(`
        ${solicitud.nombre}
        ${solicitud.email}
        ${solicitud.empresa}
        ${actividad?.nombre ?? solicitud.actividadNombre ?? ""}
      `);

      const coincideBusqueda = texto.includes(
        normalizar(busqueda)
      );

      const coincideEstado =
        filtro === "Todas" ||
        solicitud.estado === filtro;

      return coincideBusqueda && coincideEstado;
    }
  );

  // ACEPTAR O DENEGAR SOLICITUD EN SUPABASE

  const cambiarEstado = async (id, nuevoEstado) => {

    if (procesando) return;

    setMensaje("");
    setError("");
    setProcesando(true);

    try {

      const resultado = await actualizarEstadoSolicitud(
        id,
        nuevoEstado
      );

      if (!resultado.ok) {
        setError(resultado.mensaje);
        return;
      }

      setMensaje(resultado.mensaje);

      setConfirmacion(null);
      setDetalle(null);

    } catch (error) {

      setError(
        error.message || "No se pudo actualizar la solicitud."
      );

    } finally {

      setProcesando(false);

    }
  };

  // SOLICITUD SELECCIONADA

  const solicitudDetalle = solicitudes.find(
    (item) => item.id === detalle
  );

  // CARGANDO DATOS

  if (cargando) {
    return (
      <section className="w-full max-w-[1500px] mx-auto flex flex-col items-center justify-center py-20 gap-4">
        <LoaderCircle
          size={35}
          className="animate-spin text-corporativo"
        />

        <p className="text-sm text-[#666666]">
          Cargando solicitudes...
        </p>
      </section>
    );
  }

  return (

    <section className="w-full max-w-[1500px] mx-auto">

      {/* ENCABEZADO */}

      <div className="mb-5">

        <h1 className="text-[28px]! font-bold! mb-2!">
          Solicitudes de voluntariado
        </h1>

        <p className="m-0! text-sm text-[#666666]">
          Revisa y gestiona las solicitudes recibidas.
        </p>

      </div>

      {/* ERROR DE CARGA */}

      {errorCarga && (

        <p
          className="p-3.5 rounded-lg mb-5! text-[13px] bg-[#FEECEC] text-[#991B1B]"
          role="alert"
        >
          No se han podido cargar los datos: {errorCarga}
        </p>

      )}

      {/* CONTADORES */}

      <div
        className="
          grid grid-cols-3 gap-5 mb-7
          max-[700px]:gap-2.5
          max-[360px]:grid-cols-1
        "
      >

        {contadores.map((item) => {

          const Icono = item.icono;

          const cantidad = solicitudes.filter(
            (solicitud) =>
              solicitud.estado === item.estado
          ).length;

          return (

            <button
              type="button"
              key={item.estado}
              className={`
                flex flex-col items-start gap-2.5
                p-5 rounded-xl
                border border-solid
                font-poppins text-negro text-left
                cursor-pointer
                transition-colors duration-200
                hover:border-corporativo
                max-[700px]:p-3.5
                ${
                  filtro === item.estado
                    ? "border-corporativo bg-[#FFF9F6]"
                    : "border-borde bg-white"
                }
              `}
              onClick={() =>
                setFiltro(
                  filtro === item.estado
                    ? "Todas"
                    : item.estado
                )
              }
              aria-pressed={filtro === item.estado}
            >

              <div
                className={`
                  flex items-center justify-center
                  w-[46px] h-[46px]
                  rounded-[10px]
                  ${coloresContadores[item.estado]}
                `}
              >
                <Icono size={23} />
              </div>

              <strong className="text-[30px] font-bold max-[700px]:text-2xl">
                {cantidad}
              </strong>

              <span className="text-[13px] text-[#666666] max-[700px]:text-[11px]">
                {item.titulo}
              </span>

            </button>

          );

        })}

      </div>

      {/* MENSAJES */}

      {mensaje && (

        <p
          className="
            flex items-center gap-2.5
            p-3.5 rounded-lg mb-5!
            text-[13px]
            bg-[#E7F5EB] text-[#166534]
          "
          role="status"
        >
          <Check size={18} className="shrink-0" />
          {mensaje}
        </p>

      )}

      {error && (

        <p
          className="
            flex items-center gap-2.5
            p-3.5 rounded-lg mb-5!
            text-[13px]
            bg-[#FEECEC] text-[#991B1B]
          "
          role="alert"
        >
          <CircleX size={18} className="shrink-0" />
          {error}
        </p>

      )}

      {/* PANEL PRINCIPAL */}

      <div
        className="
          bg-white
          border border-solid border-borde
          rounded-xl p-6
          max-[700px]:p-4
        "
      >

        {/* BUSCADOR Y FILTROS */}

        <div
          className="
            flex items-center justify-between
            gap-4 mb-[18px]
            max-[700px]:flex-col
            max-[700px]:items-stretch
          "
        >

          <div
            className="
              flex flex-1 items-center gap-2.5
              max-w-[500px]
              px-3.5 py-[11px]
              border border-solid border-[#DEDEDE]
              rounded-lg text-[#777777]
              focus-within:border-corporativo
              focus-within:outline-1
              focus-within:outline-corporativo
              max-[700px]:max-w-none
            "
          >

            <Search size={19} className="shrink-0" />

            <input
              type="search"
              className="
                w-full min-w-0
                border-0! outline-none!
                bg-transparent!
                p-0!
                font-poppins text-[13px]
                text-negro
              "
              aria-label="Buscar solicitudes"
              placeholder="Buscar por nombre, empresa o actividad..."
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
            />

          </div>

          <select
            className="
              border border-solid border-[#DEDEDE]
              rounded-lg
              px-3.5 py-[11px]
              bg-white font-poppins
              text-[13px] text-negro
              cursor-pointer
              focus:border-corporativo
              focus:outline-corporativo
            "
            aria-label="Filtrar por estado"
            value={filtro}
            onChange={(e) => setFiltro(e.target.value)}
          >

            <option value="Todas">
              Todos los estados
            </option>

            <option value="Pendiente">
              Pendientes
            </option>

            <option value="Aceptada">
              Aceptadas
            </option>

            <option value="Denegada">
              Denegadas
            </option>

          </select>

        </div>

        <p className="text-xs text-[#666666] mb-4!">
          {solicitudesFiltradas.length} solicitudes encontradas
        </p>

        {/* TABLA */}

        <div className="w-full overflow-x-auto">

          <table
            className="
              w-full min-w-[850px]
              border-collapse
              text-left text-xs
            "
          >

            <thead>

              <tr
                className="
                  bg-[#F6F6F6] text-[#555555]
                  [&>th]:px-3
                  [&>th]:py-[15px]
                  [&>th]:font-semibold
                  [&>th]:whitespace-nowrap
                "
              >

                <th>Solicitante</th>
                <th>Empresa</th>
                <th>Actividad</th>
                <th>Fecha</th>
                <th>Estado</th>
                <th>Acciones</th>

              </tr>

            </thead>

            <tbody>

              {solicitudesFiltradas.map((solicitud) => {

                const actividad = obtenerActividad(
                  solicitud.actividadId
                );

                return (

                  <tr
                    key={solicitud.id}
                    className="
                      hover:bg-[#FAFAFA]
                      [&>td]:px-3
                      [&>td]:py-[18px]
                      [&>td]:align-middle
                      [&>td]:border-0
                      [&>td]:border-b
                      [&>td]:border-solid
                      [&>td]:border-[#EEEEEE]
                      last:[&>td]:border-b-0
                    "
                  >

                    <td>

                      <strong className="block text-[13px] font-semibold">
                        {solicitud.nombre}
                      </strong>

                      <small className="block mt-1 text-[11px] text-[#777777]">
                        {solicitud.email}
                      </small>

                    </td>

                    <td>{solicitud.empresa || "No disponible"}</td>

                    <td>
                      {actividad?.nombre ?? solicitud.actividadNombre ?? "No disponible"}
                    </td>

                    <td>
                      {formatearFecha(solicitud.actividadFecha)}
                    </td>

                    <td>

                      <span
                        className={`
                          ${estiloEstado}
                          ${coloresEstados[solicitud.estado] ||
                            "bg-gray-100 text-gray-600"}
                        `}
                      >
                        {solicitud.estado}
                      </span>

                    </td>

                    {/* ACCIONES */}

                    <td>

                      <div className="flex items-center gap-[7px]">

                        <button
                          type="button"
                          className={`
                            ${estiloAccion}
                            bg-[#F0F0F0] text-[#555555]
                          `}
                          title="Ver detalles"
                          aria-label={`Ver detalles de ${solicitud.nombre}`}
                          onClick={() => setDetalle(solicitud.id)}
                        >
                          <Eye size={18} />
                        </button>

                        {solicitud.estado === "Pendiente" && (

                          <>

                            <button
                              type="button"
                              disabled={procesando}
                              className={`
                                ${estiloAccion}
                                bg-[#E7F5EB] text-[#15803D]
                              `}
                              title="Aceptar solicitud"
                              aria-label={`Aceptar solicitud de ${solicitud.nombre}`}
                              onClick={() =>
                                setConfirmacion({
                                  id: solicitud.id,
                                  estado: "Aceptada"
                                })
                              }
                            >
                              <Check size={18} />
                            </button>

                            <button
                              type="button"
                              disabled={procesando}
                              className={`
                                ${estiloAccion}
                                bg-[#FEECEC] text-[#B91C1C]
                              `}
                              title="Denegar solicitud"
                              aria-label={`Denegar solicitud de ${solicitud.nombre}`}
                              onClick={() =>
                                setConfirmacion({
                                  id: solicitud.id,
                                  estado: "Denegada"
                                })
                              }
                            >
                              <X size={18} />
                            </button>

                          </>

                        )}

                      </div>

                    </td>

                  </tr>

                );

              })}

            </tbody>

          </table>

        </div>

        {/* SIN RESULTADOS */}

        {solicitudesFiltradas.length === 0 && (

          <div
            className="
              flex flex-col items-center gap-3
              px-5 py-[50px]
              text-center text-[#777777]
            "
          >

            <ClipboardList size={40} />

            <h3 className="m-0! text-base! font-semibold! text-negro">
              No se encontraron solicitudes
            </h3>

            <p className="m-0! text-[13px]">
              Prueba con otros filtros de búsqueda.
            </p>

            <button
              type="button"
              className="
                border-0 bg-transparent
                text-naranja-oscuro
                font-medium cursor-pointer
                hover:underline
              "
              onClick={() => {
                setBusqueda("");
                setFiltro("Todas");
              }}
            >
              Limpiar filtros
            </button>

          </div>

        )}

      </div>

      {/* MODAL DE DETALLES */}

      {solicitudDetalle && !confirmacion && (

        <div
          className={estiloOverlay}
          onClick={() => setDetalle(null)}
        >

          <div
            className={`${estiloModal} max-w-[580px]`}
            role="dialog"
            aria-modal="true"
            aria-labelledby="solicitud-modal-title"
            onClick={(e) => e.stopPropagation()}
          >

            <button
              type="button"
              className="
                absolute top-4 right-4
                flex items-center justify-center
                w-[34px] h-[34px]
                border-0 rounded-full
                bg-[#F5F5F5] text-negro
                cursor-pointer hover:bg-coral
              "
              aria-label="Cerrar detalles"
              onClick={() => setDetalle(null)}
            >
              <X size={22} />
            </button>

            <h2
              id="solicitud-modal-title"
              className="
                mt-0! mr-[30px]! mb-4!
                text-[21px]! font-bold!
              "
            >
              Detalles de la solicitud
            </h2>

            <span
              className={`
                ${estiloEstado}
                ${coloresEstados[solicitudDetalle.estado] ||
                  "bg-gray-100 text-gray-600"}
              `}
            >
              {solicitudDetalle.estado}
            </span>

            {/* DATOS DEL SOLICITANTE */}

            <div
              className="
                grid grid-cols-2
                gap-x-[18px] gap-y-[22px]
                my-6 py-5
                border-0 border-y border-solid
                border-[#EEEEEE]
                max-[700px]:grid-cols-1
                max-[700px]:gap-4
              "
            >

              {[
                ["Nombre completo", solicitudDetalle.nombre],
                ["Correo electrónico", solicitudDetalle.email],
                ["Teléfono", solicitudDetalle.telefono],
                ["Empresa", solicitudDetalle.empresa],
                ["Disponibilidad", solicitudDetalle.disponibilidad],
                ["Fecha de actividad", formatearFecha(solicitudDetalle.actividadFecha)],
                [
                  "Actividad",
                  obtenerActividad(solicitudDetalle.actividadId)?.nombre ||
                    solicitudDetalle.actividadNombre
                ],
                [
                  "Plazas disponibles",
                  obtenerPlazas(solicitudDetalle.actividadId)
                ]
              ].map(([titulo, valor]) => (

                <div
                  key={titulo}
                  className="
                    flex flex-col gap-1.5
                    min-w-0 [overflow-wrap:anywhere]
                  "
                >

                  <span className="text-xs text-[#777777]">
                    {titulo}
                  </span>

                  <strong className="text-sm font-medium">
                    {valor ?? "No disponible"}
                  </strong>

                </div>

              ))}

            </div>

            {/* BOTONES DEL MODAL */}

            {solicitudDetalle.estado === "Pendiente" && (

              <div className="flex justify-end gap-3 mt-6">

                <button
                  type="button"
                  disabled={procesando}
                  className={`${estiloBotonModal} ${estiloDenegar}`}
                  onClick={() =>
                    setConfirmacion({
                      id: solicitudDetalle.id,
                      estado: "Denegada"
                    })
                  }
                >
                  <X size={17} />
                  Denegar
                </button>

                <button
                  type="button"
                  disabled={procesando}
                  className={`${estiloBotonModal} ${estiloAceptar}`}
                  onClick={() =>
                    setConfirmacion({
                      id: solicitudDetalle.id,
                      estado: "Aceptada"
                    })
                  }
                >
                  <Check size={17} />
                  Aceptar
                </button>

              </div>

            )}

          </div>

        </div>

      )}

      {/* MODAL DE CONFIRMACIÓN */}

      {confirmacion && (

        <div
          className={estiloOverlay}
          onClick={() => !procesando && setConfirmacion(null)}
        >

          <div
            className={`${estiloModal} max-w-[440px]`}
            role="dialog"
            aria-modal="true"
            aria-labelledby="confirm-title"
            onClick={(e) => e.stopPropagation()}
          >

            <h2
              id="confirm-title"
              className="mt-0! mb-4! text-[21px]! font-bold!"
            >

              {confirmacion.estado === "Aceptada"
                ? "¿Aceptar solicitud?"
                : "¿Denegar solicitud?"}

            </h2>

            <p className="text-sm text-[#666666] leading-[1.7]">

              {confirmacion.estado === "Aceptada"
                ? "Se aprobará la participación del voluntario. Su plaza ya está reservada desde que presentó la solicitud."
                : "La solicitud se conservará en la base de datos, pero dejará de ocupar una plaza."}

            </p>

            <div className="flex justify-end gap-3 mt-6">

              <button
                type="button"
                disabled={procesando}
                className={`${estiloBotonModal} ${estiloCancelar}`}
                onClick={() => setConfirmacion(null)}
              >
                Cancelar
              </button>

              <button
                type="button"
                disabled={procesando}
                className={`
                  ${estiloBotonModal}
                  ${
                    confirmacion.estado === "Aceptada"
                      ? estiloAceptar
                      : estiloDenegar
                  }
                `}
                onClick={() =>
                  cambiarEstado(
                    confirmacion.id,
                    confirmacion.estado
                  )
                }
              >

                {procesando ? (
                  <>
                    <LoaderCircle size={16} className="animate-spin" />
                    Procesando...
                  </>
                ) : (
                  "Confirmar"
                )}

              </button>

            </div>

          </div>

        </div>

      )}

    </section>

  );
}
