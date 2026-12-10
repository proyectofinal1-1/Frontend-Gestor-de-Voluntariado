import { useState } from "react";
import { Link, useParams } from "react-router-dom";

import {
  ArrowLeft,
  CalendarDays,
  Clock,
  MapPin,
  Users,
  UserCheck,
  UserX,
  Search,
  Building2,
  CheckCircle2,
  ClipboardList,
  AlertCircle
} from "lucide-react";

import { useVoluntariado } from "../../context/VoluntariadoContext";
import CertificateButton from "../../components/admin/CertificateButton";

// NORMALIZAR TEXTO

const normalizar = (texto) =>
  String(texto ?? "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();

// ESTILOS REUTILIZABLES

const estiloPanel = `
  bg-white min-w-0
  border border-solid border-borde
  rounded-xl p-6
  max-[600px]:p-4
`;

const estiloSelect = `
  box-border min-w-0
  px-3 py-2.5
  border border-solid border-[#DEDEDE]
  rounded-lg bg-white
  font-poppins text-[12px]!
  text-negro cursor-pointer
  focus:border-corporativo
  focus:outline-none!
  focus:ring-1 focus:ring-corporativo
`;

const coloresAsistencia = {
  Pendiente: "bg-[#FFF3DB] text-[#92400E]",
  "Asistió": "bg-[#E7F5EB] text-[#166534]",
  "No asistió": "bg-[#FEECEC] text-[#991B1B]"
};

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

  // REGISTRAR ASISTENCIA EN SUPABASE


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

      <article className={estiloPanel}>

        <div
          className="
            flex items-start gap-6
            max-[700px]:flex-col
          "
        >

          <img
            src={actividad.imagen}
            alt={actividad.nombre}
            className="
              w-[220px] h-[165px]
              object-cover rounded-xl
              shrink-0
              max-[700px]:w-full
              max-[700px]:h-[200px]
            "
          />

          <div className="flex-1 min-w-0">

            <div className="flex flex-wrap gap-2 mb-3">

              <span
                className="
                  px-3 py-1 rounded-full
                  bg-[#FFF0E9]
                  text-naranja-oscuro
                  text-xs font-medium
                "
              >
                {actividad.categoria}
              </span>

              <span
                className="
                  px-3 py-1 rounded-full
                  bg-[#F0F0F0]
                  text-[#555555]
                  text-xs font-medium
                "
              >
                {actividad.modalidad}
              </span>

            </div>

            <h2
              className="
                text-[24px]! font-bold!
                mb-4! text-negro
              "
            >
              {actividad.nombre}
            </h2>

            <div className="flex flex-wrap gap-5">

              <div className="flex items-center gap-2">

                <CalendarDays
                  size={19}
                  className="text-corporativo"
                />

                <span className="text-[13px]">
                  {actividad.fecha}
                </span>

              </div>

              <div className="flex items-center gap-2">

                <Clock
                  size={19}
                  className="text-corporativo"
                />

                <span className="text-[13px]">
                  {actividad.hora}
                </span>

              </div>

              <div className="flex items-center gap-2">

                <MapPin
                  size={19}
                  className="text-corporativo"
                />

                <span className="text-[13px]">
                  {actividad.lugar}
                </span>

              </div>

            </div>

            <p
              className="
                mt-4! mb-0!
                text-[13px] text-[#666666]
                leading-relaxed
              "
            >
              {actividad.descripcion}
            </p>

          </div>

        </div>

        {/* OCUPACIÓN */}

        <div
          className="
            mt-6 pt-5
            border-0 border-t border-solid
            border-[#EEEEEE]
          "
        >

          <div
            className="
              flex items-center justify-between
              gap-3 mb-3
            "
          >

            <strong className="text-sm font-semibold">

              {actividad.plazasOcupadas}/
              {actividad.plazasTotales} plazas ocupadas

            </strong>

            <span className="text-xs text-[#777777]">
              {Math.round(porcentaje)}%
            </span>

          </div>

          <div
            className="
              w-full h-2.5 rounded-full
              bg-[#EEEEEE] overflow-hidden
            "
            role="progressbar"
            aria-label="Ocupación de plazas"
            aria-valuenow={Math.round(porcentaje)}
            aria-valuemin={0}
            aria-valuemax={100}
          >

            <div
              className="
                h-full rounded-full bg-corporativo
                w-[var(--ocupacion)]
                transition-[width] duration-300
              "
              style={{
                "--ocupacion": `${porcentaje}%`
              }}
            />

          </div>

          <p
            className="
              mt-2! mb-0!
              text-xs text-[#777777]
            "
          >

            {plazasDisponibles === 0
              ? "Sin plazas disponibles"
              : `${plazasDisponibles} plazas disponibles`}

          </p>

        </div>

      </article>

      {/* ESTADÍSTICAS */}

      <div
        className="
          grid grid-cols-4 gap-[18px]
          max-[1100px]:grid-cols-2
          max-[600px]:gap-3
          max-[360px]:grid-cols-1
        "
      >

        {estadisticas.map((item) => {

          const Icono = item.icono;

          return (

            <article
              key={item.titulo}
              className="
                flex flex-col items-start gap-2.5
                bg-white rounded-xl
                border border-solid border-borde
                p-5 max-[600px]:p-4
              "
            >

              <div
                className={`
                  flex items-center justify-center
                  w-[43px] h-[43px]
                  rounded-[10px]
                  ${item.color}
                `}
              >
                <Icono size={23} />
              </div>

              <strong
                className="
                  text-[30px] font-bold
                  leading-[1.2] text-negro
                  max-[600px]:text-[25px]
                "
              >
                {item.cantidad}
              </strong>

              <span className="text-xs text-[#666666]">
                {item.titulo}
              </span>

            </article>

          );
        })}

      </div>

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

        <div className="w-full overflow-x-auto">

          <table
            className="
              w-full min-w-[950px]
              border-collapse text-left
            "
          >

            <thead>

              <tr
                className="
                  bg-[#F6F6F6]
                  text-xs text-[#555555]
                  [&>th]:px-3
                  [&>th]:py-[15px]
                  [&>th]:font-semibold
                  [&>th]:whitespace-nowrap
                "
              >

                <th>Voluntario</th>
                <th>Empresa</th>
                <th>Teléfono</th>
                <th>Asistencia</th>
                <th>Registrar asistencia</th>
                <th>Certificado</th>

              </tr>

            </thead>

            <tbody>

              {participantesFiltrados.map((participante) => {

                const asistencia =
                  participante.asistencia || "Pendiente";

                const iniciales = participante.nombre
                  .trim()
                  .split(/\s+/)
                  .slice(0, 2)
                  .map((palabra) => palabra[0])
                  .join("")
                  .toUpperCase();

                return (

                  <tr
                    key={participante.id}
                    className="
                      text-[13px] text-[#444444]
                      hover:bg-[#FFFAF7]
                      [&>td]:px-3
                      [&>td]:py-[17px]
                      [&>td]:align-middle
                      [&>td]:border-0
                      [&>td]:border-b
                      [&>td]:border-solid
                      [&>td]:border-[#EEEEEE]
                      last:[&>td]:border-b-0
                    "
                  >

                    {/* VOLUNTARIO */}

                    <td>

                      <div className="flex items-center gap-3">

                        <div
                          className="
                            flex items-center justify-center
                            w-[39px] h-[39px]
                            shrink-0 rounded-full
                            bg-[#FFF0E9]
                            text-naranja-oscuro
                            text-[13px] font-bold
                          "
                        >
                          {iniciales}
                        </div>

                        <div>

                          <strong
                            className="
                              block font-semibold
                              text-negro text-[13px]
                            "
                          >
                            {participante.nombre}
                          </strong>

                          <small
                            className="
                              block mt-1
                              text-[11px] text-[#777777]
                            "
                          >
                            {participante.email}
                          </small>

                        </div>

                      </div>

                    </td>

                    {/* EMPRESA */}

                    <td>

                      <div className="flex items-center gap-2">

                        <Building2
                          size={16}
                          className="text-[#777777] shrink-0"
                        />

                        {participante.empresa}

                      </div>

                    </td>

                    {/* TELÉFONO */}

                    <td className="whitespace-nowrap">
                      {participante.telefono}
                    </td>

                    {/* ESTADO DE ASISTENCIA */}

                    <td>

                      <span
                        className={`
                          inline-block px-3 py-1
                          rounded-full text-[11px]
                          font-medium whitespace-nowrap
                          ${coloresAsistencia[asistencia]}
                        `}
                      >
                        {asistencia}
                      </span>

                    </td>


                    {/* REGISTRAR ASISTENCIA Y HORAS */}

                    <td>
                      {(() => {
                        const borrador = borradores[participante.id] || {
                          asistencia: participante.asistencia || "Pendiente",
                          horas: participante.horas ?? 0
                        };

                        const guardando = actualizandoId === participante.id;

                        return (
                          <div className="flex flex-col gap-2 min-w-[170px]">

                            <select
                              aria-label={`Asistencia de ${participante.nombre}`}
                              className={estiloSelect}
                              value={borrador.asistencia}
                              disabled={actualizandoId !== null}
                              onChange={(e) => {
                                const nuevaAsistencia = e.target.value;

                                setBorradores((anteriores) => ({
                                  ...anteriores,
                                  [participante.id]: {
                                    ...borrador,
                                    asistencia: nuevaAsistencia,
                                    horas:
                                      nuevaAsistencia === "Asistió"
                                        ? borrador.horas
                                        : 0
                                  }
                                }));
                              }}
                            >
                              <option value="Pendiente">Pendiente</option>
                              <option value="Asistió">Asistió</option>
                              <option value="No asistió">No asistió</option>
                            </select>

                            {borrador.asistencia === "Asistió" && (
                              <input
                                type="number"
                                min="0"
                                max="24"
                                step="0.5"
                                required
                                aria-label={`Horas realizadas por ${participante.nombre}`}
                                placeholder="Horas realizadas"
                                value={borrador.horas}
                                disabled={actualizandoId !== null}
                                onChange={(e) => {
                                  setBorradores((anteriores) => ({
                                    ...anteriores,
                                    [participante.id]: {
                                      ...borrador,
                                      horas: e.target.value
                                    }
                                  }));
                                }}
                                className={`
              ${estiloSelect}
              w-full
            `}
                              />
                            )}

                            <button
                              type="button"
                              disabled={actualizandoId !== null}
                              onClick={() =>
                                registrarAsistencia(
                                  participante.id,
                                  borrador.asistencia,
                                  borrador.horas
                                )
                              }
                              className="
            px-3 py-2 rounded-lg
            border-0 bg-corporativo
            text-negro text-xs font-semibold
            cursor-pointer
            hover:bg-coral
            disabled:opacity-50
            disabled:cursor-not-allowed
          "
                            >
                              {guardando ? "Guardando..." : "Guardar cambios"}
                            </button>

                          </div>
                        );
                      })()}
                    </td>

                    {/* CERTIFICADO DE VOLUNTARIADO */}

                    <td>
                      <CertificateButton
                        participante={participante}
                        actividad={actividad}
                        disabled={
                          actualizandoId !== null ||
                          Boolean(borradores[participante.id])
                        }
                      />
                    </td>

                  </tr>

            );
              })}

          </tbody>

        </table>

      </div>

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

    </section >

  );
}
