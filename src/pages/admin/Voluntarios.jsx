import { useRef, useState } from "react";

import {
  Users,
  Building2,
  ClipboardCheck,
  Search
} from "lucide-react";

import { useVoluntariado } from "../../context/VoluntariadoContext";
import { normalizar } from "../../utils/text";
import TarjetasResumen from "../../components/admin/TarjetasResumen";
import TablaVoluntarios from "../../components/admin/voluntarios/TablaVoluntarios";
import DetalleVoluntarioModal from "../../components/admin/voluntarios/DetalleVoluntarioModal";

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

      <TarjetasResumen
        items={estadisticas}
        borde="border-[#E8E8E8]"
      />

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

        <TablaVoluntarios
          voluntarios={voluntariosFiltrados}
          obtenerInscripciones={obtenerInscripciones}
          onVerDetalle={abrirDetalle}
        />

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
              className="
                cursor-pointer
                focus-visible:outline-2
                focus-visible:outline-corporativo
                focus-visible:outline-offset-[3px]
                mt-[18px] px-[18px] py-2.5
                border-0 rounded-[7px]
                bg-corporativo text-negro
                font-poppins font-semibold
                hover:bg-coral
                transition-colors duration-200
              "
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

      <DetalleVoluntarioModal
        dialogRef={dialogRef}
        voluntario={voluntarioDetalle}
        actividades={actividades}
        obtenerInscripciones={obtenerInscripciones}
        cerrarDetalle={cerrarDetalle}
        onClose={() => setVoluntarioDetalle(null)}
      />

    </section>

  );
}
