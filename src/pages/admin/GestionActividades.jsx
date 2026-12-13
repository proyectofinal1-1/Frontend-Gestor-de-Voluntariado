
import { useState, useRef } from "react";
import { Link } from "react-router-dom";

import {
  CalendarDays,
  Armchair,
  Users,
  Search,
  Plus,
  Eye,
  Pencil,
  Trash2,
  X,
  Check,
  CircleX,
  ImagePlus
} from "lucide-react";

import { useVoluntariado } from "../../context/VoluntariadoContext";

// CATEGORÍAS Y MODALIDADES

const categorias = [
  "Mentorías",
  "Masterclasses",
  "Entrevistas",
  "Talleres",
  "Orientación laboral"
];

const modalidades = [
  "Presencial",
  "Online",
  "Híbrida"
];

// IMÁGENES DISPONIBLES

const imagenes = [
  "/images/voluntariado-1.webp",
  "/images/voluntariado-2.webp",
  "/images/voluntariado-3.webp",
  "/images/voluntariado-4.webp"
];

// FORMULARIO INICIAL

const formularioInicial = {
  nombre: "",
  categoria: "",
  fecha: "",
  hora: "",
  lugar: "",
  modalidad: "",
  descripcion: "",
  plazasTotales: "",
  imagen: "/images/voluntariado-1.webp",
  classIds: []
};

// ESTILOS REUTILIZABLES

const estiloInput = `
  w-full min-w-0 box-border
  px-3.5 py-3
  border border-solid border-[#DEDEDE]
  rounded-lg bg-white
  font-poppins text-[13px]! text-negro
  focus:border-corporativo
  focus:outline-none!
  focus:ring-1
  focus:ring-corporativo
`;

const estiloLabel = `
  block mb-1.5
  text-[13px] font-medium text-negro
`;

const estiloBotonPrincipal = `
  inline-flex items-center justify-center gap-2
  px-5 py-3
  border-0 rounded-lg
  bg-corporativo text-negro
  font-poppins text-[13px]! font-semibold
  cursor-pointer
  hover:bg-coral
  transition-colors duration-200
  disabled:opacity-50 disabled:cursor-not-allowed
`;

const estiloBotonCancelar = `
  inline-flex items-center justify-center
  px-5 py-3
  border-0 rounded-lg
  bg-[#F0F0F0] text-negro
  font-poppins text-[13px]! font-medium
  cursor-pointer
  hover:bg-[#E5E5E5]
`;

const estiloAccion = `
  inline-flex items-center justify-center
  w-[34px] h-[34px] shrink-0
  border border-solid border-transparent
  rounded-[7px] cursor-pointer
  transition-colors duration-200
  hover:border-current
`;

const estiloDialog = `
  fixed inset-0 m-auto!
  w-[calc(100%-32px)]
  max-h-[90dvh]
  p-0! border-0!
  rounded-2xl
  bg-white text-negro
  overflow-y-auto
  shadow-[0_20px_60px_rgba(0,0,0,0.2)]
  backdrop:bg-black/55
`;

// NORMALIZAR TEXTO

const normalizar = (texto) =>
  String(texto ?? "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();

// CONVERTIR FECHA DE LA API A YYYY-MM-DD

const obtenerFechaInput = (fecha) => {
  if (!fecha) return "";

  return String(fecha).slice(0, 10);
};

// CONVERTIR HORA DE LA API A HH:MM

const obtenerHoraInput = (hora) => {
  if (!hora) return "";

  return String(hora).slice(0, 5);
};

// MOSTRAR FECHA EN FORMATO ESPAÑOL

const formatearFecha = (fecha) => {
  if (!fecha) return "Sin fecha";

  const fechaISO = obtenerFechaInput(fecha);
  const partes = fechaISO.split("-");

  if (partes.length !== 3) return fecha;

  return `${partes[2]}/${partes[1]}/${partes[0]}`;
};

export default function GestionActividades() {

  const {
    actividades = [],
    solicitudes = [],
    clases = [],
    resumen = {
      plazasDisponibles: 0,
      plazasOcupadas: 0
    },
    crearActividad,
    editarActividad,
    eliminarActividad,
    crearClase
  } = useVoluntariado();

  // ESTADOS

  const [busqueda, setBusqueda] = useState("");
  const [categoria, setCategoria] = useState("Todas");
  const [modalidad, setModalidad] = useState("Todas");
  const [claseSeleccionada, setClaseSeleccionada] = useState("Todas");

  const [nuevaClaseNombre, setNuevaClaseNombre] = useState("");
  const [creandoClase, setCreandoClase] = useState(false);

  const [formulario, setFormulario] = useState({
    ...formularioInicial
  });

  const [actividadEditando, setActividadEditando] =
    useState(null);

  const [actividadEliminar, setActividadEliminar] =
    useState(null);

  const [mensaje, setMensaje] = useState("");
  const [error, setError] = useState("");
  const [errorFormulario, setErrorFormulario] = useState("");

  const [guardando, setGuardando] = useState(false);
  const [eliminando, setEliminando] = useState(false);

  const formularioRef = useRef(null);
  const eliminarRef = useRef(null);

  // ESTADÍSTICAS

  const estadisticas = [
    {
      titulo: "Actividades registradas",
      cantidad: actividades.length,
      icono: CalendarDays
    },
    {
      titulo: "Plazas disponibles",
      cantidad: resumen.plazasDisponibles ?? 0,
      icono: Armchair
    },
    {
      titulo: "Plazas ocupadas",
      cantidad: resumen.plazasOcupadas ?? 0,
      icono: Users
    }
  ];

  // BUSCADOR Y FILTROS

  const actividadesFiltradas = actividades.filter(
    (actividad) => {

      const texto = normalizar(`
        ${actividad.nombre}
        ${actividad.categoria}
        ${actividad.lugar}
        ${actividad.modalidad}
      `);

      const coincideBusqueda = texto.includes(
        normalizar(busqueda)
      );

      const coincideCategoria =
        categoria === "Todas" ||
        actividad.categoria === categoria;

      const coincideModalidad =
        modalidad === "Todas" ||
        actividad.modalidad === modalidad;

      const coincideClase =
        claseSeleccionada === "Todas" ||
        (actividad.classIds || []).some(
          (id) => String(id) === String(claseSeleccionada)
        );

      return (
        coincideBusqueda &&
        coincideCategoria &&
        coincideModalidad &&
        coincideClase
      );
    }
  );

  // LIMPIAR FILTROS

  const limpiarFiltros = () => {
    setBusqueda("");
    setCategoria("Todas");
    setModalidad("Todas");
    setClaseSeleccionada("Todas");
  };

  // ABRIR FORMULARIO DE CREACIÓN

  const abrirCrear = () => {

    setActividadEditando(null);
    setFormulario({ ...formularioInicial });
    setNuevaClaseNombre("");
    setErrorFormulario("");
    setMensaje("");
    setError("");

    formularioRef.current?.showModal();
  };

  // ABRIR FORMULARIO DE EDICIÓN

  const abrirEditar = (actividad) => {

    setActividadEditando(actividad);

    setFormulario({
      nombre: actividad.nombre ?? "",
      categoria: actividad.categoria ?? "",
      fecha: obtenerFechaInput(actividad.fecha),
      hora: obtenerHoraInput(actividad.hora),
      lugar: actividad.lugar ?? "",
      modalidad: actividad.modalidad ?? "",
      descripcion: actividad.descripcion ?? "",
      plazasTotales: String(actividad.plazasTotales ?? ""),
      imagen: actividad.imagen ?? imagenes[0],
      classIds: (actividad.classIds || []).map(Number)
    });

    setNuevaClaseNombre("");
    setErrorFormulario("");
    setMensaje("");
    setError("");

    formularioRef.current?.showModal();
  };

  // CERRAR FORMULARIO

  const cerrarFormulario = () => {

    if (guardando || creandoClase) return;

    formularioRef.current?.close();
  };

  // ACTUALIZAR CAMPOS

  const cambiarCampo = (e) => {

    const { name, value } = e.target;

    setFormulario((anterior) => ({
      ...anterior,
      [name]: value
    }));

    setErrorFormulario("");
  };

  // CAMBIAR CLASES ASIGNADAS A LA ACTIVIDAD

  const cambiarClaseActividad = (id) => {

    const idNumerico = Number(id);

    setFormulario((anterior) => {

      const seleccionadas = anterior.classIds || [];

      const yaSeleccionada = seleccionadas.includes(idNumerico);

      return {
        ...anterior,
        classIds: yaSeleccionada
          ? seleccionadas.filter(
              (classId) => classId !== idNumerico
            )
          : [...seleccionadas, idNumerico]
      };
    });

    setErrorFormulario("");
  };

  // CREAR UNA NUEVA CLASE

  const gestionarNuevaClase = async () => {

    if (creandoClase || !nuevaClaseNombre.trim()) return;

    setCreandoClase(true);
    setErrorFormulario("");

    try {

      const resultado = await crearClase(nuevaClaseNombre);

      if (!resultado?.ok) {

        setErrorFormulario(
          resultado?.mensaje || "No se pudo crear la clase."
        );

        return;
      }

      // Seleccionar automáticamente la nueva clase

      setFormulario((anterior) => ({
        ...anterior,
        classIds: [
          ...(anterior.classIds || []),
          Number(resultado.clase.id)
        ]
      }));

      setNuevaClaseNombre("");

    } catch (error) {

      setErrorFormulario(
        error.message || "Error al crear la clase."
      );

    } finally {

      setCreandoClase(false);

    }
  };

  // GUARDAR ACTIVIDAD

  const guardarActividad = async (e) => {

    e.preventDefault();

    if (guardando) return;

    setErrorFormulario("");
    setMensaje("");
    setError("");

    const datos = {
      ...formulario,
      nombre: formulario.nombre.trim(),
      fecha: formulario.fecha,
      hora: formulario.hora,
      lugar: formulario.lugar.trim(),
      descripcion: formulario.descripcion.trim(),
      plazasTotales: Number(formulario.plazasTotales),
      classIds: (formulario.classIds || []).map(Number)
    };

    // VALIDAR CAMPOS OBLIGATORIOS

    if (
      !datos.nombre ||
      !datos.categoria ||
      !datos.fecha ||
      !datos.hora ||
      !datos.lugar ||
      !datos.modalidad ||
      !datos.descripcion ||
      !datos.imagen
    ) {

      setErrorFormulario(
        "Completa todos los campos obligatorios."
      );

      return;
    }

    // VALIDAR NÚMERO DE PLAZAS

    if (
      !Number.isInteger(datos.plazasTotales) ||
      datos.plazasTotales < 1
    ) {

      setErrorFormulario(
        "Introduce un número de plazas entero mayor que cero."
      );

      return;
    }

    setGuardando(true);

    try {

      const resultado = actividadEditando
        ? await editarActividad(actividadEditando.id, datos)
        : await crearActividad(datos);

      if (!resultado?.ok) {

        setErrorFormulario(
          resultado?.mensaje ||
          "No se ha podido guardar la actividad."
        );

        return;
      }

      setMensaje(
        resultado.mensaje ||
        "Actividad guardada correctamente."
      );

      limpiarFiltros();
      formularioRef.current?.close();

    } catch (err) {

      console.error("Error al guardar actividad:", err);

      setErrorFormulario(
        err.message ||
        "Ha ocurrido un error al guardar la actividad."
      );

    } finally {

      setGuardando(false);

    }
  };

  // ABRIR CONFIRMACIÓN DE ELIMINACIÓN

  const abrirEliminar = (actividad) => {

    setActividadEliminar(actividad);
    setMensaje("");
    setError("");

    eliminarRef.current?.showModal();
  };

  const cerrarEliminar = () => {

    if (eliminando) return;

    eliminarRef.current?.close();
  };

  // COMPROBAR SI SE PUEDE ELIMINAR

  const tieneSolicitudes = actividadEliminar
    ? solicitudes.some(
        (solicitud) =>
          Number(solicitud.actividadId) ===
          Number(actividadEliminar.id)
      )
    : false;

  const eliminacionBloqueada = actividadEliminar
    ? Number(actividadEliminar.plazasOcupadas ?? 0) > 0 ||
      tieneSolicitudes
    : false;

  // ELIMINAR ACTIVIDAD

  const confirmarEliminar = async () => {

    if (
      !actividadEliminar ||
      eliminacionBloqueada ||
      eliminando
    ) {
      return;
    }

    setEliminando(true);
    setMensaje("");
    setError("");

    try {

      const resultado = await eliminarActividad(
        actividadEliminar.id
      );

      if (!resultado?.ok) {

        setError(
          resultado?.mensaje ||
          "No se ha podido eliminar la actividad."
        );

        return;
      }

      setMensaje(
        resultado.mensaje ||
        "Actividad eliminada correctamente."
      );

      eliminarRef.current?.close();
      setActividadEliminar(null);

    } catch (err) {

      console.error("Error al eliminar actividad:", err);

      setError(
        err.message ||
        "Ha ocurrido un error al eliminar la actividad."
      );

    } finally {

      setEliminando(false);

    }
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

      <div
        className="
          flex items-center justify-between
          gap-4 flex-wrap
          max-[600px]:items-stretch
        "
      >

        <div>

          <h1 className="text-[28px]! font-bold! mb-2!">
            Gestión de actividades
          </h1>

          <p className="m-0! text-sm text-[#666666]">
            Crea, edita y administra las actividades
            de voluntariado.
          </p>

        </div>

        <button
          type="button"
          className={`
            ${estiloBotonPrincipal}
            max-[600px]:w-full
          `}
          onClick={abrirCrear}
        >
          <Plus size={19} />
          Nueva actividad
        </button>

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
                border border-solid border-borde
                rounded-xl p-[22px]
                shadow-[0_2px_6px_rgba(0,0,0,0.03)]
                max-[900px]:p-[17px]
              "
            >

              <div
                className="
                  flex items-center justify-center
                  w-[43px] h-[43px]
                  rounded-[10px]
                  bg-[#FFF0E9] text-corporativo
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

      {/* MENSAJE DE ÉXITO */}

      {mensaje && (

        <div
          role="status"
          className="
            flex items-center gap-2.5
            p-3.5 rounded-lg
            text-[13px]
            bg-[#E7F5EB] text-[#166534]
          "
        >

          <Check size={19} className="shrink-0" />

          <span className="flex-1">{mensaje}</span>

          <button
            type="button"
            aria-label="Cerrar mensaje"
            className="
              border-0 bg-transparent
              text-current cursor-pointer
            "
            onClick={() => setMensaje("")}
          >
            <X size={18} />
          </button>

        </div>

      )}

      {/* MENSAJE DE ERROR */}

      {error && (

        <div
          role="alert"
          className="
            flex items-center gap-2.5
            p-3.5 rounded-lg
            text-[13px]
            bg-[#FEECEC] text-[#991B1B]
          "
        >

          <CircleX size={19} className="shrink-0" />

          <span className="flex-1">{error}</span>

          <button
            type="button"
            aria-label="Cerrar mensaje de error"
            className="
              border-0 bg-transparent
              text-current cursor-pointer
            "
            onClick={() => setError("")}
          >
            <X size={18} />
          </button>

        </div>

      )}

      {/* PANEL PRINCIPAL */}

      <div
        className="
          bg-white min-w-0
          border border-solid border-borde
          rounded-xl p-6
          max-[600px]:p-[15px]
        "
      >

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

            {actividadesFiltradas.length}{" "}

            {actividadesFiltradas.length === 1
              ? "actividad encontrada"
              : "actividades encontradas"}

          </p>

          {(
            busqueda ||
            categoria !== "Todas" ||
            modalidad !== "Todas" ||
            claseSeleccionada !== "Todas"
          ) && (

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

        {/* TABLA DE ACTIVIDADES */}

        <div className="w-full overflow-x-auto">

          <table
            className="
              w-full min-w-[900px]
              border-collapse text-left
            "
          >

            <thead>

              <tr
                className="
                  bg-[#F6F6F6] text-[#555555]
                  text-xs
                  [&>th]:px-3
                  [&>th]:py-[15px]
                  [&>th]:font-semibold
                  [&>th]:whitespace-nowrap
                "
              >

                <th>Actividad</th>
                <th>Fecha y hora</th>
                <th>Modalidad</th>
                <th>Ocupación</th>
                <th>Acciones</th>

              </tr>

            </thead>

            <tbody>

              {actividadesFiltradas.map((actividad) => {

                const plazasTotales = Number(
                  actividad.plazasTotales ?? 0
                );

                const plazasOcupadas = Number(
                  actividad.plazasOcupadas ?? 0
                );

                const disponibles = Math.max(
                  0,
                  plazasTotales - plazasOcupadas
                );

                const porcentaje =
                  plazasTotales > 0
                    ? Math.min(
                        100,
                        Math.max(
                          0,
                          plazasOcupadas / plazasTotales * 100
                        )
                      )
                    : 0;

                return (

                  <tr
                    key={actividad.id}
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

                    {/* INFORMACIÓN DE LA ACTIVIDAD */}

                    <td>

                      <div className="flex items-center gap-3">

                        <img
                          src={actividad.imagen || imagenes[0]}
                          alt={actividad.nombre}
                          className="
                            w-[70px] h-[55px]
                            object-cover rounded-lg
                            shrink-0
                          "
                        />

                        <div>

                          <strong
                            className="
                              block text-[13px]
                              font-semibold text-negro
                            "
                          >
                            {actividad.nombre}
                          </strong>

                          <small
                            className="
                              block mt-1 text-[11px]
                              text-[#777777]
                            "
                          >
                            {actividad.categoria || "Sin categoría"}
                          </small>

                          {(actividad.clases || []).length > 0 && (

                            <div className="flex flex-wrap gap-1 mt-2">

                              {actividad.clases.map((clase) => (

                                <span
                                  key={clase.id}
                                  className="
                                    inline-block px-2 py-0.5
                                    rounded-md
                                    bg-[#FFF0E9] text-[#A34D2D]
                                    text-[10px] font-medium
                                  "
                                >
                                  {clase.name}
                                </span>

                              ))}

                            </div>

                          )}

                        </div>

                      </div>

                    </td>

                    {/* FECHA Y HORA */}

                    <td>

                      <span className="block whitespace-nowrap">
                        {formatearFecha(actividad.fecha)}
                      </span>

                      <small
                        className="
                          block mt-1 text-[11px]
                          text-[#777777]
                        "
                      >
                        {obtenerHoraInput(actividad.hora)}
                      </small>

                    </td>

                    {/* MODALIDAD */}

                    <td>

                      <span
                        className="
                          inline-block px-2.5 py-1
                          rounded-md
                          bg-[#F0F0F0] text-[#555555]
                          text-[11px] font-medium
                        "
                      >
                        {actividad.modalidad || "Sin modalidad"}
                      </span>

                    </td>

                    {/* OCUPACIÓN DE PLAZAS */}

                    <td>

                      <div className="min-w-[140px] max-w-[180px]">

                        <div
                          className="
                            flex items-center
                            justify-between gap-2 mb-1.5
                          "
                        >

                          <strong className="text-xs font-semibold">

                            {plazasOcupadas}/{plazasTotales} plazas

                          </strong>

                          <span className="text-[10px] text-[#777777]">
                            {Math.round(porcentaje)}%
                          </span>

                        </div>

                        <div
                          className="
                            h-2 rounded-full
                            bg-[#EEEEEE]
                            overflow-hidden
                          "
                          role="progressbar"
                          aria-label={`Ocupación de ${actividad.nombre}`}
                          aria-valuenow={Math.round(porcentaje)}
                          aria-valuemin={0}
                          aria-valuemax={100}
                        >

                          <div
                            className="
                              h-full rounded-full
                              bg-corporativo
                              transition-[width] duration-300
                            "
                            style={{
                              width: `${porcentaje}%`
                            }}
                          />

                        </div>

                        <small
                          className={`
                            block mt-1.5 text-[11px]
                            ${disponibles === 0
                              ? "text-[#B91C1C] font-medium"
                              : "text-[#777777]"
                            }
                          `}
                        >

                          {disponibles === 0
                            ? "Sin plazas disponibles"
                            : `${disponibles} plazas disponibles`}

                        </small>

                      </div>

                    </td>

                    {/* ACCIONES */}

                    <td>

                      <div className="flex items-center gap-[7px]">

                        <Link
                          to={`/admin/actividades/${actividad.id}`}
                          className={`
                            ${estiloAccion}
                            bg-[#F0F0F0] text-[#555555]!
                          `}
                          title="Ver actividad"
                          aria-label={`Ver ${actividad.nombre}`}
                        >
                          <Eye size={18} />
                        </Link>

                        <button
                          type="button"
                          className={`
                            ${estiloAccion}
                            bg-[#FFF0E9] text-naranja-oscuro
                          `}
                          title="Editar actividad"
                          aria-label={`Editar ${actividad.nombre}`}
                          onClick={() => abrirEditar(actividad)}
                        >
                          <Pencil size={17} />
                        </button>

                        <button
                          type="button"
                          className={`
                            ${estiloAccion}
                            bg-[#FEECEC] text-[#B91C1C]
                          `}
                          title="Eliminar actividad"
                          aria-label={`Eliminar ${actividad.nombre}`}
                          onClick={() => abrirEliminar(actividad)}
                        >
                          <Trash2 size={17} />
                        </button>

                      </div>

                    </td>

                  </tr>

                );
              })}

            </tbody>

          </table>

        </div>

        {/* ESTADO VACÍO */}

        {actividadesFiltradas.length === 0 && (

          <div className="px-5 py-[45px] text-center">

            <CalendarDays
              size={42}
              className="block mx-auto mb-4 text-corporativo"
            />

            <h3 className="text-[17px]! font-semibold! mb-2!">
              No se encontraron actividades
            </h3>

            <p className="text-[13px] text-[#777777]">
              Prueba con otros filtros o crea una actividad.
            </p>

            <button
              type="button"
              className={estiloBotonPrincipal}
              onClick={limpiarFiltros}
            >
              Limpiar filtros
            </button>

          </div>

        )}

      </div>

      {/* MODAL CREAR Y EDITAR */}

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

      {/* MODAL CONFIRMAR ELIMINACIÓN */}

      <dialog
        ref={eliminarRef}
        className={`${estiloDialog} max-w-[460px]`}
        aria-labelledby="eliminar-actividad-titulo"
        onClose={() => {
          if (!eliminando) {
            setActividadEliminar(null);
          }
        }}
        onClick={(e) => {
          if (e.target === e.currentTarget) {
            cerrarEliminar();
          }
        }}
      >

        {actividadEliminar && (

          <div className="p-7 max-[600px]:p-5">

            <div
              className="
                flex items-center justify-center
                w-[50px] h-[50px]
                rounded-full mb-4
                bg-[#FEECEC] text-[#B91C1C]
              "
            >
              <Trash2 size={24} />
            </div>

            <h2
              id="eliminar-actividad-titulo"
              className="text-[21px]! font-bold! mb-3!"
            >
              {eliminacionBloqueada
                ? "No se puede eliminar"
                : "¿Eliminar actividad?"}
            </h2>

            <p className="text-sm text-[#666666]">

              Actividad:{" "}

              <strong className="text-negro">
                {actividadEliminar.nombre}
              </strong>.

            </p>

            {eliminacionBloqueada ? (

              <p
                className="
                  bg-[#FFF3DB] text-[#92400E]
                  rounded-lg p-3 text-xs
                "
              >
                Esta actividad tiene plazas ocupadas
                o solicitudes asociadas y no puede
                eliminarse.
              </p>

            ) : (

              <p className="text-sm text-[#666666]">
                Esta acción no se puede deshacer.
              </p>

            )}

            {error && (

              <p
                role="alert"
                className="
                  mt-3 p-3 rounded-lg
                  bg-[#FEECEC] text-[#991B1B]
                  text-xs
                "
              >
                {error}
              </p>

            )}

            <div className="flex justify-end gap-3 mt-6">

              <button
                type="button"
                className={estiloBotonCancelar}
                onClick={cerrarEliminar}
                disabled={eliminando}
              >
                {eliminacionBloqueada
                  ? "Cerrar"
                  : "Cancelar"}
              </button>

              {!eliminacionBloqueada && (

                <button
                  type="button"
                  className="
                    inline-flex items-center justify-center
                    gap-2 px-5 py-3
                    border-0 rounded-lg
                    bg-[#B91C1C] text-white
                    text-[13px]! font-medium
                    cursor-pointer
                    hover:bg-[#991B1B]
                    disabled:opacity-50 disabled:cursor-not-allowed
                  "
                  onClick={confirmarEliminar}
                  disabled={eliminando}
                >

                  <Trash2 size={17} />

                  {eliminando ? "Eliminando..." : "Eliminar"}

                </button>

              )}

            </div>

          </div>

        )}

      </dialog>

    </section>

  );
}
