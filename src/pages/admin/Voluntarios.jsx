
import { useState, useRef } from "react";

import {
  Users,
  Building2,
  ClipboardCheck,
  Search,
  Eye,
  X,
  CalendarDays,
  UserRound,
  Mail,
  Phone,
  Clock
} from "lucide-react";

import { useVoluntariado } from "../../context/VoluntariadoContext";

// ESTILOS REUTILIZABLES

const estiloBoton = `
  cursor-pointer
  focus-visible:outline-2
  focus-visible:outline-corporativo
  focus-visible:outline-offset-[3px]
`;

const estiloSeccionModal = `
  py-[22px]
  border-0 border-b border-solid
  border-[#EEEEEE]
`;

const estiloEstado = `
  inline-block rounded-full
  px-3 py-[5px]
  text-[11px] font-medium
  whitespace-nowrap
`;

const coloresAsistencia = {
  Pendiente: "bg-[#FFF3DB] text-[#92400E]",
  "Asistió": "bg-[#E7F5EB] text-[#166534]",
  "No asistió": "bg-[#FEECEC] text-[#991B1B]"
};

// NORMALIZAR TEXTO

const normalizar = (texto) =>
  String(texto ?? "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();

export default function Voluntarios() {

  const {
    voluntarios,
    solicitudes,
    actividades
  } = useVoluntariado();

  const [busqueda, setBusqueda] = useState("");

  const [empresaSeleccionada, setEmpresaSeleccionada] =
    useState("Todas");

  const [voluntarioDetalle, setVoluntarioDetalle] =
    useState(null);

  const dialogRef = useRef(null);

  // OBTENER INSCRIPCIONES ACEPTADAS

  const obtenerInscripciones = (email) =>
    solicitudes.filter(
      (solicitud) =>
        normalizar(solicitud.email) === normalizar(email) &&
        solicitud.estado === "Aceptada"
    );

  // OBTENER EMPRESAS SIN DUPLICADOS

  const empresas = Array.from(
    new Map(
      voluntarios
        .filter((voluntario) => voluntario.empresa?.trim())
        .map((voluntario) => [
          normalizar(voluntario.empresa),
          voluntario.empresa.trim()
        ])
    ).values()
  ).sort((a, b) => a.localeCompare(b, "es"));

  // ESTADÍSTICAS

  const estadisticas = [
    {
      titulo: "Voluntarios registrados",
      cantidad: voluntarios.length,
      icono: Users
    },
    {
      titulo: "Empresas colaboradoras",
      cantidad: empresas.length,
      icono: Building2
    },
    {
      titulo: "Inscripciones aceptadas",
      cantidad: solicitudes.filter(
        (solicitud) => solicitud.estado === "Aceptada"
      ).length,
      icono: ClipboardCheck
    }
  ];

  // BUSCADOR Y FILTRO POR EMPRESA

  const voluntariosFiltrados = voluntarios.filter(
    (voluntario) => {

      const texto = normalizar(
        `${voluntario.nombre}
         ${voluntario.email}
         ${voluntario.empresa}`
      );

      const coincideBusqueda = texto.includes(
        normalizar(busqueda)
      );

      const coincideEmpresa =
        empresaSeleccionada === "Todas" ||
        normalizar(voluntario.empresa) ===
          normalizar(empresaSeleccionada);

      return coincideBusqueda && coincideEmpresa;
    }
  );

  // OBTENER INICIALES DEL NOMBRE

  const obtenerIniciales = (nombre) =>
    nombre
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((palabra) => palabra.charAt(0))
      .join("")
      .toUpperCase();

  // ABRIR Y CERRAR MODAL

  const abrirDetalle = (voluntario) => {
    setVoluntarioDetalle(voluntario);
    dialogRef.current?.showModal();
  };

  const cerrarDetalle = () => {
    dialogRef.current?.close();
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

      {/* ENCABEZADO */}

      <div>

        <h1
          className="
            text-[28px]! font-bold!
            text-negro mb-2!
            max-[600px]:text-[22px]!
          "
        >
          Gestión de voluntarios
        </h1>

        <p className="mt-0! mb-2.5! text-sm text-[#666666]">
          Consulta los voluntarios registrados y su historial
          de participación.
        </p>

        <span
          className="
            inline-block
            text-[11px] text-[#777777]
            bg-[#EAEAEA]
            px-2.5 py-[5px]
            rounded-md
          "
        >
          Vista de demostración · Datos provisionales
        </span>

      </div>

      {/* ESTADÍSTICAS */}

      <div
        className="
          grid grid-cols-3 gap-[18px]
          max-[900px]:gap-3
          max-[600px]:grid-cols-1
        "
      >

        {estadisticas.map((item) => {

          const Icono = item.icono;

          return (

            <article
              key={item.titulo}
              className="
                flex flex-col items-start gap-2.5
                bg-white
                border border-solid border-[#E8E8E8]
                rounded-xl p-[22px]
                shadow-[0_2px_6px_rgba(0,0,0,0.03)]
                max-[900px]:p-[17px]
              "
            >

              <div
                className="
                  flex items-center justify-center
                  w-[43px] h-[43px]
                  bg-[#FFF0E9] text-corporativo
                  rounded-[10px]
                "
              >
                <Icono size={23} />
              </div>

              <strong
                className="
                  text-[30px] font-bold
                  text-negro leading-[1.2]
                  max-[900px]:text-[25px]
                "
              >
                {item.cantidad}
              </strong>

              <span className="text-[13px] text-[#666666]">
                {item.titulo}
              </span>

            </article>

          );
        })}

      </div>

      {/* PANEL DE VOLUNTARIOS */}

      <div
        className="
          bg-white min-w-0
          border border-solid border-[#E8E8E8]
          rounded-xl p-[22px]
          max-[600px]:p-[15px]
        "
      >

        {/* BUSCADOR Y FILTROS */}

        <div
          className="
            flex items-center flex-wrap gap-[15px]
            max-[600px]:flex-col
            max-[600px]:items-stretch
          "
        >

          <div
            className="
              flex flex-1 items-center gap-2.5
              min-w-0 px-3.5 py-3
              border border-solid border-[#DEDEDE]
              rounded-lg text-[#777777]
              focus-within:border-corporativo
            "
          >

            <Search size={20} className="shrink-0" />

            <input
              type="search"
              className="
                w-full min-w-0
                border-0! outline-none!
                bg-transparent! p-0!
                font-poppins text-[13px]!
                text-negro
              "
              placeholder="Buscar por nombre, correo o empresa..."
              aria-label="Buscar voluntarios"
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
            />

          </div>

          <select
            className="
              min-w-[210px]
              px-3.5 py-3
              border border-solid border-[#DEDEDE]
              rounded-lg bg-white
              font-poppins text-[13px]!
              text-[#333333] cursor-pointer
              focus:outline-1
              focus:outline-corporativo
              focus:border-corporativo
              max-[600px]:w-full
              max-[600px]:min-w-0
            "
            aria-label="Filtrar por empresa"
            value={empresaSeleccionada}
            onChange={(e) =>
              setEmpresaSeleccionada(e.target.value)
            }
          >

            <option value="Todas">
              Todas las empresas
            </option>

            {empresas.map((empresa) => (

              <option key={empresa} value={empresa}>
                {empresa}
              </option>

            ))}

          </select>

        </div>

        {/* RESULTADOS */}

        <p className="text-xs text-[#777777] my-[18px]!">

          {voluntariosFiltrados.length}{" "}

          {voluntariosFiltrados.length === 1
            ? "voluntario encontrado"
            : "voluntarios encontrados"}

        </p>

        {/* TABLA */}

        <div className="w-full overflow-x-auto">

          <table
            className="
              w-full min-w-[720px]
              border-collapse text-left
            "
          >

            <thead>

              <tr
                className="
                  bg-[#F7F7F7]
                  text-xs text-[#555555]
                  [&>th]:px-3
                  [&>th]:py-[15px]
                  [&>th]:font-semibold
                  [&>th]:whitespace-nowrap
                "
              >

                <th>Voluntario</th>
                <th>Empresa</th>
                <th>Disponibilidad</th>
                <th>Actividades</th>
                <th>Acciones</th>

              </tr>

            </thead>

            <tbody>

              {voluntariosFiltrados.map((voluntario) => (

                <tr
                  key={voluntario.email}
                  className="
                    hover:bg-[#FFFAF7]
                    text-[13px] text-[#444444]
                    [&>td]:px-3
                    [&>td]:py-[17px]
                    [&>td]:border-0
                    [&>td]:border-b
                    [&>td]:border-solid
                    [&>td]:border-[#EEEEEE]
                    last:[&>td]:border-b-0
                  "
                >

                  {/* INFORMACIÓN DEL VOLUNTARIO */}

                  <td>

                    <div className="flex items-center gap-3">

                      <div
                        className="
                          flex items-center justify-center
                          w-[39px] h-[39px] shrink-0
                          rounded-full
                          bg-[#FFF0E9] text-[#B83200]
                          text-[13px] font-bold
                        "
                      >
                        {obtenerIniciales(voluntario.nombre)}
                      </div>

                      <div>

                        <strong
                          className="
                            block text-[13px]
                            font-semibold text-negro
                          "
                        >
                          {voluntario.nombre}
                        </strong>

                        <small
                          className="
                            block mt-1
                            text-[11px] text-[#777777]
                          "
                        >
                          {voluntario.email}
                        </small>

                      </div>

                    </div>

                  </td>

                  <td>
                    {voluntario.empresa || "Sin empresa"}
                  </td>

                  <td>
                    {voluntario.disponibilidad}
                  </td>

                  {/* CONTADOR DE ACTIVIDADES */}

                  <td>

                    <span
                      className="
                        inline-flex items-center justify-center
                        min-w-[30px] h-7 px-2
                        bg-[#FFF0E9] text-[#B83200]
                        rounded-md font-semibold
                      "
                    >
                      {obtenerInscripciones(
                        voluntario.email
                      ).length}
                    </span>

                  </td>

                  {/* BOTÓN VER DETALLE */}

                  <td>

                    <button
                      type="button"
                      className={`
                        ${estiloBoton}
                        inline-flex items-center justify-center
                        w-[34px] h-[34px]
                        border border-solid border-[#FFD8C8]
                        rounded-[7px]
                        bg-[#FFF0E9] text-[#B83200]
                        transition-colors duration-200
                        hover:bg-corporativo
                        hover:text-negro
                      `}
                      title="Ver detalle"
                      aria-label={`Ver detalle de ${voluntario.nombre}`}
                      onClick={() => abrirDetalle(voluntario)}
                    >
                      <Eye size={19} />
                    </button>

                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

        {/* ESTADO VACÍO */}

        {voluntariosFiltrados.length === 0 && (

          <div
            className="
              px-5 py-[45px]
              text-center text-[#777777]
            "
          >

            <Users
              size={42}
              className="block mx-auto mb-[15px] text-corporativo"
            />

            <h3
              className="
                text-[17px]! font-semibold!
                text-negro mb-2!
              "
            >
              No se encontraron voluntarios
            </h3>

            <p className="text-[13px]">
              Prueba con otra búsqueda o modifica los filtros.
            </p>

            <button
              type="button"
              className={`
                ${estiloBoton}
                mt-[18px] px-[18px] py-2.5
                border-0 rounded-[7px]
                bg-corporativo text-negro
                font-poppins font-semibold
                hover:bg-coral
                transition-colors duration-200
              `}
              onClick={() => {
                setBusqueda("");
                setEmpresaSeleccionada("Todas");
              }}
            >
              Limpiar filtros
            </button>

          </div>

        )}

      </div>

      {/* MODAL DE DETALLE */}

      <dialog
        ref={dialogRef}
        className="
          fixed inset-0 m-auto!
          w-[calc(100%-32px)]
          max-w-[620px]
          max-h-[90dvh]
          p-0! border-0!
          rounded-2xl
          bg-white text-negro
          overflow-y-auto
          shadow-[0_20px_60px_rgba(0,0,0,0.2)]
          backdrop:bg-black/55
        "
        aria-labelledby="voluntario-detalle-titulo"
        onClose={() => setVoluntarioDetalle(null)}
        onClick={(e) => {
          if (e.target === e.currentTarget) {
            cerrarDetalle();
          }
        }}
      >

        {voluntarioDetalle && (

          <div className="p-[26px] max-[600px]:p-[18px]">

            {/* CABECERA DEL MODAL */}

            <div
              className="
                relative flex items-center gap-[15px]
                pr-8 pb-[22px]
                border-0 border-b border-solid
                border-[#EEEEEE]
              "
            >

              <div
                className="
                  flex items-center justify-center
                  w-[58px] h-[58px] shrink-0
                  rounded-full
                  bg-[#FFF0E9] text-corporativo
                "
              >
                <UserRound size={30} />
              </div>

              <div className="min-w-0">

                <h2
                  id="voluntario-detalle-titulo"
                  className="
                    mt-0! mb-1!
                    text-[21px]! font-bold!
                    max-[600px]:text-[17px]!
                    [overflow-wrap:anywhere]
                  "
                >
                  {voluntarioDetalle.nombre}
                </h2>

                <p className="m-0! text-xs text-[#777777]">

                  Voluntario ·{" "}

                  {voluntarioDetalle.empresa || "Sin empresa"}

                </p>

              </div>

              <button
                type="button"
                className={`
                  ${estiloBoton}
                  absolute top-0 right-0
                  p-1 border-0
                  bg-transparent text-[#555555]
                  hover:text-corporativo
                `}
                aria-label="Cerrar detalle"
                onClick={cerrarDetalle}
              >
                <X size={23} />
              </button>

            </div>

            {/* INFORMACIÓN PERSONAL */}

            <div className={estiloSeccionModal}>

              <h3
                className="
                  mt-0! mb-[18px]!
                  text-[15px]! font-semibold!
                "
              >
                Información personal
              </h3>

              <div
                className="
                  grid grid-cols-2 gap-5
                  max-[600px]:grid-cols-1
                "
              >

                {[
                  {
                    titulo: "Correo electrónico",
                    valor: voluntarioDetalle.email,
                    icono: Mail
                  },
                  {
                    titulo: "Teléfono",
                    valor: voluntarioDetalle.telefono,
                    icono: Phone
                  },
                  {
                    titulo: "Empresa",
                    valor:
                      voluntarioDetalle.empresa ||
                      "Sin empresa",
                    icono: Building2
                  },
                  {
                    titulo: "Disponibilidad",
                    valor: voluntarioDetalle.disponibilidad,
                    icono: Clock
                  }
                ].map((item) => {

                  const Icono = item.icono;

                  return (

                    <div
                      key={item.titulo}
                      className="
                        flex items-start gap-2.5
                        min-w-0
                      "
                    >

                      <Icono
                        size={18}
                        className="
                          text-corporativo
                          shrink-0 mt-0.5
                        "
                      />

                      <div className="min-w-0">

                        <small
                          className="
                            block mb-1
                            text-[11px] text-[#777777]
                          "
                        >
                          {item.titulo}
                        </small>

                        <p
                          className="
                            m-0! text-[13px]
                            font-medium
                            [overflow-wrap:anywhere]
                          "
                        >
                          {item.valor || "No disponible"}
                        </p>

                      </div>

                    </div>

                  );
                })}

              </div>

            </div>

            {/* HISTORIAL DE ACTIVIDADES */}

            <div className={estiloSeccionModal}>

              <h3
                className="
                  mt-0! mb-[18px]!
                  text-[15px]! font-semibold!
                "
              >
                Historial de actividades
              </h3>

              <div className="flex flex-col gap-3">

                {obtenerInscripciones(
                  voluntarioDetalle.email
                ).map((solicitud) => {

                  const actividad = actividades.find(
                    (item) =>
                      item.id === solicitud.actividadId
                  );

                  const asistencia =
                    solicitud.asistencia || "Pendiente";

                  return (

                    <article
                      key={solicitud.id}
                      className="
                        flex items-center gap-3
                        p-[15px]
                        border border-solid border-[#E8E8E8]
                        rounded-[9px]
                        max-[600px]:flex-wrap
                      "
                    >

                      <CalendarDays
                        size={23}
                        className="text-corporativo shrink-0"
                      />

                      <div className="flex-1 min-w-0">

                        <strong
                          className="
                            block text-[13px]
                            font-semibold
                          "
                        >
                          {actividad?.nombre ||
                            "Actividad no disponible"}
                        </strong>

                        <small
                          className="
                            block mt-1
                            text-[11px] text-[#777777]
                          "
                        >
                          {actividad?.fecha ||
                            "Fecha no disponible"}
                        </small>

                        <small
                          className="
                            block mt-1
                            text-[11px] text-[#166534]
                          "
                        >
                          Inscripción aceptada
                        </small>

                      </div>

                      <span className={`${estiloEstado} ${coloresAsistencia[asistencia]}`}>
                        {asistencia}
                      </span>

                    </article>

                  );
                })}

                {obtenerInscripciones(
                  voluntarioDetalle.email
                ).length === 0 && (

                  <p className="text-[13px] text-[#777777]">
                    No hay actividades registradas.
                  </p>

                )}

              </div>

            </div>

            {/* PIE DEL MODAL */}

            <div className="flex justify-end mt-[22px]">

              <button
                type="button"
                className={`
                  ${estiloBoton}
                  px-[26px] py-[11px]
                  border-0 rounded-lg
                  bg-corporativo text-negro
                  font-poppins font-semibold text-[13px]
                  hover:bg-coral
                  transition-colors duration-200
                `}
                onClick={cerrarDetalle}
              >
                Cerrar
              </button>

            </div>

          </div>

        )}

      </dialog>

    </section>

  );
}
