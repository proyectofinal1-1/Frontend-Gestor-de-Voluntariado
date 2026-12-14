import { useState } from "react";

import {
  Search,
  Check,
  Clock,
  CircleCheck,
  CircleX,
  ClipboardList,
  LoaderCircle
} from "lucide-react";

import { useVoluntariado } from "../../context/VoluntariadoContext";
import { normalizar } from "../../utils/text";
import TarjetasContadoresSolicitud from "../../components/admin/solicitudes/TarjetasContadoresSolicitud";
import TablaSolicitudes from "../../components/admin/solicitudes/TablaSolicitudes";
import DetalleSolicitudModal from "../../components/admin/solicitudes/DetalleSolicitudModal";
import ConfirmarEstadoModal from "../../components/admin/solicitudes/ConfirmarEstadoModal";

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

  // ACEPTAR O DENEGAR SOLICITUD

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

      <TarjetasContadoresSolicitud
        contadores={contadores}
        solicitudes={solicitudes}
        filtro={filtro}
        setFiltro={setFiltro}
      />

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

        <TablaSolicitudes
          solicitudes={solicitudesFiltradas}
          obtenerActividad={obtenerActividad}
          procesando={procesando}
          onVerDetalle={setDetalle}
          onSolicitarConfirmacion={setConfirmacion}
        />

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

        <DetalleSolicitudModal
          solicitud={solicitudDetalle}
          obtenerActividad={obtenerActividad}
          obtenerPlazas={obtenerPlazas}
          procesando={procesando}
          onClose={() => setDetalle(null)}
          onSolicitarConfirmacion={setConfirmacion}
        />

      )}

      {/* MODAL DE CONFIRMACIÓN */}

      {confirmacion && (

        <ConfirmarEstadoModal
          confirmacion={confirmacion}
          procesando={procesando}
          onCancel={() => setConfirmacion(null)}
          onConfirmar={() =>
            cambiarEstado(
              confirmacion.id,
              confirmacion.estado
            )
          }
        />

      )}

    </section>

  );
}
