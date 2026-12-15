import { useRef, useState } from "react";

import { CalendarDays, Armchair, Users, Plus, Check, CircleX, X } from "lucide-react";

import { useVoluntariado } from "../../context/VoluntariadoContext";
import { categorias, modalidades, imagenes, formularioInicial } from "../../data/opcionesActividades";
import { fechaParaInput, horaParaInput } from "../../utils/fecha";
import { normalizar } from "../../utils/text";
import { estiloBotonPrincipal } from "../../utils/adminFormStyles";
import TarjetasResumen from "../../components/admin/TarjetasResumen";
import FiltrosActividades from "../../components/admin/actividades/FiltrosActividades";
import TablaActividades from "../../components/admin/actividades/TablaActividades";
import FormularioActividadModal from "../../components/admin/actividades/FormularioActividadModal";
import EliminarActividadModal from "../../components/admin/actividades/EliminarActividadModal";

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
      fecha: fechaParaInput(actividad.fecha),
      hora: horaParaInput(actividad.hora),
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

      <TarjetasResumen items={estadisticas} />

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

        <FiltrosActividades
          busqueda={busqueda}
          setBusqueda={setBusqueda}
          categoria={categoria}
          setCategoria={setCategoria}
          modalidad={modalidad}
          setModalidad={setModalidad}
          claseSeleccionada={claseSeleccionada}
          setClaseSeleccionada={setClaseSeleccionada}
          categorias={categorias}
          modalidades={modalidades}
          clases={clases}
          total={actividadesFiltradas.length}
          limpiarFiltros={limpiarFiltros}
        />

        {/* TABLA DE ACTIVIDADES */}

        <TablaActividades
          actividades={actividadesFiltradas}
          imagenes={imagenes}
          abrirEditar={abrirEditar}
          abrirEliminar={abrirEliminar}
        />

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

      <FormularioActividadModal
        formularioRef={formularioRef}
        formulario={formulario}
        actividadEditando={actividadEditando}
        clases={clases}
        categorias={categorias}
        modalidades={modalidades}
        imagenes={imagenes}
        nuevaClaseNombre={nuevaClaseNombre}
        setNuevaClaseNombre={setNuevaClaseNombre}
        creandoClase={creandoClase}
        guardando={guardando}
        errorFormulario={errorFormulario}
        cerrarFormulario={cerrarFormulario}
        guardarActividad={guardarActividad}
        cambiarCampo={cambiarCampo}
        cambiarClaseActividad={cambiarClaseActividad}
        gestionarNuevaClase={gestionarNuevaClase}
        setFormulario={setFormulario}
      />

      {/* MODAL CONFIRMAR ELIMINACIÓN */}

      <EliminarActividadModal
        eliminarRef={eliminarRef}
        actividadEliminar={actividadEliminar}
        eliminacionBloqueada={eliminacionBloqueada}
        error={error}
        eliminando={eliminando}
        cerrarEliminar={cerrarEliminar}
        confirmarEliminar={confirmarEliminar}
        onClose={() => {
          if (!eliminando) {
            setActividadEliminar(null);
          }
        }}
      />

    </section>

  );
}
