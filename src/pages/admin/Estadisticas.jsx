import { useMemo, useState } from "react";
import {
  Users,
  Clock3,
  CalendarCheck
} from "lucide-react";

import { useEstadisticas } from "../../hooks/useEstadisticas";
import TarjetasEstadisticas from "../../components/admin/estadisticas/TarjetasEstadisticas";
import GraficoVoluntarios from "../../components/admin/estadisticas/GraficoVoluntarios";
import TablaParticipacion from "../../components/admin/estadisticas/TablaParticipacion";

export default function Estadisticas() {
  const [busqueda, setBusqueda] = useState("");
  const [filtroHoras, setFiltroHoras] = useState("todas");
  const [tipoGrafico, setTipoGrafico] = useState("barras");

  const { voluntarios, resumen, cargando, error } = useEstadisticas();

  // Mostrar los cinco primeros voluntarios en la gráfica
  const voluntariosGrafico = useMemo(() => {
    return [...voluntarios]
      .sort((a, b) => Number(b.horas) - Number(a.horas))
      .slice(0, 5);
  }, [voluntarios]);

  // Filtrar voluntarios por nombre, correo y horas
  const voluntariosFiltrados = useMemo(() => {
    return voluntarios.filter((voluntario) => {
      const texto = busqueda.toLowerCase().trim();

      const coincideBusqueda =
        voluntario.nombre?.toLowerCase().includes(texto) ||
        voluntario.email?.toLowerCase().includes(texto);

      const horas = Number(voluntario.horas) || 0;

      let coincideHoras = true;

      if (filtroHoras === "0-10") {
        coincideHoras = horas >= 0 && horas <= 10;
      } else if (filtroHoras === "11-20") {
        coincideHoras = horas >= 11 && horas <= 20;
      } else if (filtroHoras === "21+") {
        coincideHoras = horas > 20;
      }

      return coincideBusqueda && coincideHoras;
    });
  }, [voluntarios, busqueda, filtroHoras]);

  // Datos de las tarjetas
  const tarjetas = [
    {
      titulo: "Voluntarios participantes",
      valor: resumen.voluntarios_participantes,
      icono: Users,
      descripcion: "Voluntarios con asistencia completada"
    },
    {
      titulo: "Horas realizadas",
      valor: resumen.horas_realizadas,
      icono: Clock3,
      descripcion: "Total de horas acumuladas"
    },
    {
      titulo: "Participaciones completadas",
      valor: resumen.participaciones_completadas,
      icono: CalendarCheck,
      descripcion: "Actividades realizadas"
    },
    {
      titulo: "Media de horas",
      valor: resumen.media_horas,
      icono: Clock3,
      descripcion: "Horas por voluntario participante"
    }
  ];

  if (cargando) {
    return (
      <div className="flex min-h-[400px] items-center justify-center">
        <div className="text-center">
          <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-[#FFE0D3] border-t-[#FF4700]" />
          <p className="mt-4 text-sm text-[#777]">
            Cargando estadísticas...
          </p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-xl border border-red-200 bg-red-50 p-6 text-center">
        <p className="font-semibold text-red-600">
          Error al cargar las estadísticas
        </p>
        <p className="mt-2 text-sm text-red-500">
          {error}
        </p>
        <button
          onClick={() => window.location.reload()}
          className="mt-4 rounded-lg bg-[#FF4700] px-5 py-2 text-sm font-semibold text-white transition hover:bg-[#e64000]"
        >
          Volver a intentar
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">

      {/* ENCABEZADO */}
      <div>
        <h1 className="text-2xl font-bold text-[#020100]">
          Estadísticas
        </h1>
        <p className="mt-1 text-sm text-[#777]">
          Consulta los datos y la participación de los voluntarios.
        </p>
      </div>

      {/* TARJETAS DE RESUMEN */}
      <TarjetasEstadisticas tarjetas={tarjetas} />

      {/* GRÁFICA */}
      <GraficoVoluntarios
        voluntarios={voluntariosGrafico}
        tipoGrafico={tipoGrafico}
        onCambiarTipo={() =>
          setTipoGrafico(
            tipoGrafico === "barras" ? "lineas" : "barras"
          )
        }
      />

      {/* TABLA DE VOLUNTARIOS */}
      <TablaParticipacion
        voluntarios={voluntariosFiltrados}
        total={voluntarios.length}
        busqueda={busqueda}
        setBusqueda={setBusqueda}
        filtroHoras={filtroHoras}
        setFiltroHoras={setFiltroHoras}
      />

    </div>
  );
}
