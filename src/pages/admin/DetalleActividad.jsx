import { useState } from "react";
import { Link, useParams } from "react-router-dom";

import {
  ArrowLeft,
  Clock,
  Users,
  UserCheck,
  UserX,
  Search,
  CheckCircle2,
  ClipboardList,
  AlertCircle
} from "lucide-react";

import { useVoluntariado } from "../../context/VoluntariadoContext";
import { estiloPanel, estiloSelect } from "../../utils/adminFormStyles";
import { normalizar } from "../../utils/text";
import InfoActividad from "../../components/admin/actividades/InfoActividad";
import TarjetasAsistencia from "../../components/admin/actividades/TarjetasAsistencia";
import TablaParticipantes from "../../components/admin/actividades/TablaParticipantes";

export default function DetalleActividad() {

  const { id } = useParams();

  const {
    actividades,
    solicitudes,
    actualizarAsistencia
  } = useVoluntariado();

  // ESTADOS

  const [busqueda, setBusqueda] = useState("");
  const [filtroAsistencia, setFiltroAsistencia] =
    useState("Todos");

  const [mensaje, setMensaje] = useState("");
  const [esError, setEsError] = useState(false);
  const [actualizandoId, setActualizandoId] = useState(null);
  const [borradores, setBorradores] = useState({});

  // BUSCAR ACTIVIDAD

  const actividad = actividades.find(
    (item) => String(item.id) === id
  );

  // ACTIVIDAD NO ENCONTRADA

  if (!actividad) {

    return (

      <section className="w-full max-w-[1500px] mx-auto">

        <Link
          to="/admin/actividades"
          className="
            inline-flex items-center gap-2
            text-sm text-naranja-oscuro!
            font-medium mb-6
            hover:underline
          "
        >
          <ArrowLeft size={18} />
          Volver a actividades
        </Link>

        <div className={`${estiloPanel} text-center`}>

          <AlertCircle
            size={45}
            className="mx-auto mb-4 text-corporativo"
          />

          <h1 className="text-[24px]! font-bold!">
            Actividad no encontrada
          </h1>

          <p className="text-sm text-[#777777]">
            La actividad no existe o ha sido eliminada.
          </p>

        </div>

      </section>

    );
  }

  // PARTICIPANTES CON SOLICITUD ACEPTADA

  const participantes = solicitudes.filter(
    (solicitud) =>
      String(solicitud.actividadId) === String(actividad.id) &&
      solicitud.estado === "Aceptada"
  );

  // CALCULAR PLAZAS

  const plazasDisponibles = Math.max(
    0,
    actividad.plazasTotales -
    actividad.plazasOcupadas
  );

  const porcentaje =
    actividad.plazasTotales > 0
      ? Math.min(
        100,
        Math.max(
          0,
          actividad.plazasOcupadas /
          actividad.plazasTotales * 100
        )
      )
      : 0;

  // ESTADÍSTICAS DE ASISTENCIA

  const asistieron = participantes.filter(
    (item) => item.asistencia === "Asistió"
  ).length;

  const noAsistieron = participantes.filter(
    (item) => item.asistencia === "No asistió"
  ).length;

  const pendientes = participantes.filter(
    (item) =>
      !item.asistencia ||
      item.asistencia === "Pendiente"
  ).length;

  const estadisticas = [
    {
      titulo: "Inscripciones registradas",
      cantidad: participantes.length,
      icono: Users,
      color: "bg-[#FFF0E9] text-corporativo"
    },
    {
      titulo: "Asistencia pendiente",
      cantidad: pendientes,
      icono: Clock,
      color: "bg-[#FFF3DB] text-[#B45309]"
    },
    {
      titulo: "Asistieron",
      cantidad: asistieron,
      icono: UserCheck,
      color: "bg-[#E7F5EB] text-[#15803D]"
    },
    {
      titulo: "No asistieron",
      cantidad: noAsistieron,
      icono: UserX,
      color: "bg-[#FEECEC] text-[#B91C1C]"
    }
  ];

  // BUSCADOR Y FILTROS

  const participantesFiltrados = participantes.filter(
    (participante) => {

      const texto = normalizar(
        `${participante.nombre}
         ${participante.email}
         ${participante.empresa}`
      );

      const coincideBusqueda = texto.includes(
        normalizar(busqueda)
      );

      const asistencia =
        participante.asistencia || "Pendiente";

      const coincideAsistencia =
        filtroAsistencia === "Todos" ||
        asistencia === filtroAsistencia;

      return coincideBusqueda && coincideAsistencia;
    }
  );

  // REGISTRAR ASISTENCIA EN EL SERVIDOR

  const registrarAsistencia = async (
    solicitudId,
    nuevaAsistencia,
    horas
  ) => {
    const estadosValidos = [
      "Pendiente",
      "Asistió",
      "No asistió"
    ];

    if (
      !estadosValidos.includes(nuevaAsistencia) ||
      actualizandoId !== null
    ) {
      return;
    }

    const horasNumericas =
      horas === "" || horas === null || horas === undefined
        ? NaN
        : Number(horas);

    if (
      nuevaAsistencia === "Asistió" &&
      (
        !Number.isFinite(horasNumericas) ||
        horasNumericas < 0 ||
        horasNumericas > 24
      )
    ) {
      setEsError(true);
      setMensaje("Introduce un número de horas entre 0 y 24.");
      return;
    }

    setActualizandoId(solicitudId);
    setMensaje("");
    setEsError(false);

    try {
      const resultado = await actualizarAsistencia(
        solicitudId,
        nuevaAsistencia,
        nuevaAsistencia === "Asistió" ? horasNumericas : 0
      );

      if (!resultado.ok) {
        throw new Error(
          resultado.mensaje ||
          "No se pudo actualizar la asistencia."
        );
      }

      setBorradores((anteriores) => {
        const nuevos = { ...anteriores };
        delete nuevos[solicitudId];
        return nuevos;
      });

      setMensaje(
        resultado.mensaje ||
        "Asistencia y horas actualizadas correctamente."
      );

    } catch (error) {
      console.error("Error registrando asistencia:", error);

      setEsError(true);
      setMensaje(
        error.message ||
        "No se pudo actualizar la asistencia."
      );

    } finally {
      setActualizandoId(null);
    }
  };

  // LIMPIAR FILTROS

  const limpiarFiltros = () => {
    setBusqueda("");
    setFiltroAsistencia("Todos");
  };

  return (

    <section
      className="
        flex flex-col gap-6
        w-full min-w-0 max-w-[1500px]
        mx-auto font-poppins
        max-[600px]:gap-[18px]
      "
    >

      {/* VOLVER A ACTIVIDADES */}

      <Link
        to="/admin/actividades"
        className="
          inline-flex items-center gap-2
          self-start text-[13px]
          text-naranja-oscuro!
          font-medium hover:underline
        "
      >
        <ArrowLeft size={18} />
        Volver a actividades
      </Link>

      {/* ENCABEZADO */}

      <div>

        <h1 className="text-[28px]! font-bold! mb-2!">
          Participantes y seguimiento
        </h1>

        <p className="m-0! text-sm text-[#666666]">
          Consulta los participantes y registra su
          asistencia a la actividad.
        </p>

      </div>

      {/* INFORMACIÓN DE LA ACTIVIDAD */}

      <InfoActividad
        actividad={actividad}
        plazasDisponibles={plazasDisponibles}
        porcentaje={porcentaje}
      />

      {/* ESTADÍSTICAS */}

      <TarjetasAsistencia estadisticas={estadisticas} />

      {/* MENSAJE DE CONFIRMACIÓN O ERROR */}

      {mensaje && (

        <div
          role="status"
          className={`
            flex items-center gap-2.5
            p-3.5 rounded-lg
            ${esError
              ? "bg-[#FEECEC] text-[#991B1B]"
              : "bg-[#E7F5EB] text-[#166534]"
            }
            text-[13px]
          `}
        >

          {esError ? (
            <AlertCircle size={20} className="shrink-0" />
          ) : (
            <CheckCircle2 size={20} className="shrink-0" />
          )}

          <span className="flex-1">{mensaje}</span>

          <button
            type="button"
            className="
              border-0 bg-transparent
              text-current cursor-pointer
              text-xs! font-medium
            "
            onClick={() => setMensaje("")}
          >
            Cerrar
          </button>

        </div>

      )}

      {/* PANEL DE PARTICIPANTES */}

      <div className={estiloPanel}>

        <h2 className="text-[20px]! font-bold! mb-2!">
          Participantes inscritos
        </h2>

        <p className="text-xs text-[#777777] mb-5!">
          Consulta los voluntarios aceptados y gestiona
          su asistencia.
        </p>

        {/* BUSCADOR Y FILTRO */}

        <div
          className="
            grid grid-cols-[minmax(0,1fr)_220px]
            items-center gap-3
            max-[700px]:grid-cols-1
          "
        >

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
              aria-label="Buscar participante"
              placeholder="Buscar por nombre, correo o empresa..."
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
              className="
                w-full min-w-0
                border-0! outline-none!
                bg-transparent! p-0!
                font-poppins text-[13px]! text-negro
              "
            />

          </div>

          <select
            aria-label="Filtrar por asistencia"
            value={filtroAsistencia}
            onChange={(e) =>
              setFiltroAsistencia(e.target.value)
            }
            className={`${estiloSelect} w-full py-3`}
          >

            <option value="Todos">
              Todos los estados
            </option>

            <option value="Pendiente">
              Asistencia pendiente
            </option>

            <option value="Asistió">
              Asistieron
            </option>

            <option value="No asistió">
              No asistieron
            </option>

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

            {participantesFiltrados.length}{" "}

            {participantesFiltrados.length === 1
              ? "participante encontrado"
              : "participantes encontrados"}

          </p>

          {(busqueda || filtroAsistencia !== "Todos") && (

            <button
              type="button"
              className="
                border-0 bg-transparent
                text-xs! font-medium
                text-naranja-oscuro
                cursor-pointer hover:underline
              "
              onClick={limpiarFiltros}
            >
              Limpiar filtros
            </button>

          )}

        </div>

        {/* TABLA */}

        <TablaParticipantes
          participantes={participantesFiltrados}
          actividad={actividad}
          borradores={borradores}
          setBorradores={setBorradores}
          actualizandoId={actualizandoId}
          registrarAsistencia={registrarAsistencia}
        />

        {/* ESTADO VACÍO */}

        {participantesFiltrados.length === 0 && (

          <div
            className="
              flex flex-col items-center
              gap-3 px-5 py-[45px]
              text-center
            "
          >

            <ClipboardList
              size={45}
              className="text-corporativo"
            />

            <h3 className="m-0! text-[17px]! font-semibold!">

              {participantes.length === 0
                ? "Todavía no hay participantes registrados"
                : "No se encontraron participantes"}

            </h3>

            <p className="m-0! text-[13px] text-[#777777]">

              {participantes.length === 0
                ? "Los voluntarios aparecerán aquí cuando se acepten sus solicitudes."
                : "Prueba con otros términos de búsqueda o filtros."}

            </p>

            {participantes.length === 0 ? (

              <Link
                to="/admin/solicitudes"
                className="
                  inline-flex items-center justify-center
                  mt-2 px-5 py-3 rounded-lg
                  bg-corporativo text-negro!
                  text-[13px] font-semibold
                  hover:bg-coral
                "
              >
                Ir a solicitudes
              </Link>

            ) : (

              <button
                type="button"
                onClick={limpiarFiltros}
                className="
                  mt-2 px-5 py-3
                  border-0 rounded-lg
                  bg-corporativo text-negro
                  text-[13px]! font-semibold
                  cursor-pointer hover:bg-coral
                "
              >
                Limpiar filtros
              </button>

            )}

          </div>

        )}

      </div>

    </section>

  );
}
