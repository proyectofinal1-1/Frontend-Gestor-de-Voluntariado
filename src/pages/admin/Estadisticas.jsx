
import { useEffect, useMemo, useState } from "react";
import {
  Users,
  Clock3,
  CalendarCheck,
  ArrowLeftRight,
  Search,
  SlidersHorizontal
} from "lucide-react";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip
} from "recharts";

const API_URL = import.meta.env.VITE_API_URL;

export default function Estadisticas() {
  const [busqueda, setBusqueda] = useState("");
  const [filtroHoras, setFiltroHoras] = useState("todas");
  const [tipoGrafico, setTipoGrafico] = useState("barras");

  const [voluntarios, setVoluntarios] = useState([]);

  const [resumen, setResumen] = useState({
    voluntarios_participantes: 0,
    horas_realizadas: 0,
    participaciones_completadas: 0,
    media_horas: 0
  });

  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  // Cargar estadísticas desde la API
  useEffect(() => {
    const cargarEstadisticas = async () => {
      try {
        setCargando(true);
        setError("");

        const respuesta = await fetch(
          `${API_URL}/estadisticas/resumen`,
          {
            method: "GET"
          }
        );

        if (!respuesta.ok) {
          throw new Error(
            "No se pudieron cargar las estadísticas."
          );
        }

        const datos = await respuesta.json();

        setResumen(datos.resumen);
        setVoluntarios(datos.voluntarios);
      } catch (err) {
        setError(
          err.message || "Error al conectar con el servidor."
        );
      } finally {
        setCargando(false);
      }
    };

    cargarEstadisticas();
  }, []);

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
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {tarjetas.map((tarjeta, index) => {
          const Icono = tarjeta.icono;

          return (
            <div
              key={index}
              className="rounded-xl border border-[#EAEAEA] bg-white p-5 shadow-sm"
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm font-medium text-[#777]">
                    {tarjeta.titulo}
                  </p>
                  <h2 className="mt-3 text-3xl font-bold text-[#020100]">
                    {tarjeta.valor}
                    {index === 1 || index === 3 ? " h" : ""}
                  </h2>
                </div>

                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#FFF0E9] text-[#FF4700]">
                  <Icono size={22} />
                </div>
              </div>

              <p className="mt-4 text-xs text-[#999]">
                {tarjeta.descripcion}
              </p>
            </div>
          );
        })}
      </div>

      {/* GRÁFICA */}
      <div className="rounded-xl border border-[#EAEAEA] bg-white p-5 shadow-sm sm:p-6">
        <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-lg font-bold text-[#020100]">
              Voluntarios con más horas
            </h2>
            <p className="mt-1 text-sm text-[#777]">
              Comparativa de las horas realizadas.
            </p>
          </div>

          <button
            onClick={() =>
              setTipoGrafico(
                tipoGrafico === "barras" ? "lineas" : "barras"
              )
            }
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#FFE0D3] bg-[#FFF0E9] text-[#FF4700] transition hover:bg-[#FF4700] hover:text-white"
            title="Cambiar tipo de gráfica"
          >
            <ArrowLeftRight size={21} />
          </button>
        </div>

        {voluntariosGrafico.length > 0 ? (
          <div className="h-[300px] w-full">
            {tipoGrafico === "barras" ? (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={voluntariosGrafico}
                  layout="vertical"
                  margin={{ top: 5, right: 20, left: 10, bottom: 5 }}
                >
                  <CartesianGrid
                    strokeDasharray="3 3"
                    horizontal={false}
                  />
                  <XAxis type="number" />
                  <YAxis
                    type="category"
                    dataKey="nombre"
                    width={100}
                  />
                  <Tooltip
                    formatter={(value) => [
                      `${value} horas`,
                      "Horas"
                    ]}
                  />
                  <Bar
                    dataKey="horas"
                    fill="#FF4700"
                    radius={[0, 6, 6, 0]}
                    barSize={22}
                  />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <LineChart
                  data={voluntariosGrafico}
                  margin={{ top: 5, right: 20, left: 10, bottom: 5 }}
                >
                  <CartesianGrid
                    strokeDasharray="3 3"
                    vertical={false}
                  />
                  <XAxis
                    dataKey="nombre"
                    tickFormatter={(nombre) =>
                      nombre.split(" ")[0]
                    }
                  />
                  <YAxis />
                  <Tooltip
                    formatter={(value) => [
                      `${value} horas`,
                      "Horas"
                    ]}
                  />
                  <Line
                    type="monotone"
                    dataKey="horas"
                    stroke="#FF4700"
                    strokeWidth={3}
                    dot={{
                      fill: "#FF4700",
                      stroke: "#FFFFFF",
                      strokeWidth: 2,
                      r: 5
                    }}
                  />
                </LineChart>
              </ResponsiveContainer>
            )}
          </div>
        ) : (
          <div className="flex h-[300px] items-center justify-center text-sm text-[#999]">
            Todavía no hay datos para mostrar.
          </div>
        )}
      </div>

      {/* TABLA DE VOLUNTARIOS */}
      <div className="overflow-hidden rounded-xl border border-[#EAEAEA] bg-white shadow-sm">
        <div className="border-b border-[#EEEEEE] p-5 sm:p-6">
          <h2 className="text-lg font-bold text-[#020100]">
            Participación individual
          </h2>
          <p className="mt-1 text-sm text-[#777]">
            Consulta las horas y actividades de cada voluntario.
          </p>

          {/* BUSCADOR Y FILTROS */}
          <div className="mt-5 flex flex-col gap-3 sm:flex-row">
            <div className="relative flex-1">
              <Search
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-[#999]"
              />
              <input
                type="text"
                value={busqueda}
                onChange={(e) => setBusqueda(e.target.value)}
                placeholder="Buscar por nombre o correo..."
                className="w-full rounded-lg border border-[#E5E5E5] py-2.5 pl-10 pr-4 text-sm outline-none focus:border-[#FF4700]"
              />
            </div>

            <div className="relative sm:w-56">
              <SlidersHorizontal
                size={17}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-[#999]"
              />
              <select
                value={filtroHoras}
                onChange={(e) => setFiltroHoras(e.target.value)}
                className="w-full appearance-none rounded-lg border border-[#E5E5E5] bg-white py-2.5 pl-10 pr-4 text-sm text-[#444] outline-none focus:border-[#FF4700]"
              >
                <option value="todas">Todas las horas</option>
                <option value="0-10">De 0 a 10 horas</option>
                <option value="11-20">De 11 a 20 horas</option>
                <option value="21+">Más de 20 horas</option>
              </select>
            </div>
          </div>
        </div>

        {/* CONTENIDO DE LA TABLA */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[600px] text-left">
            <thead className="bg-[#FAFAFA]">
              <tr className="text-xs uppercase tracking-wide text-[#888]">
                <th className="px-6 py-4 font-semibold">
                  Voluntario
                </th>
                <th className="px-6 py-4 font-semibold">
                  Actividades
                </th>
                <th className="px-6 py-4 font-semibold">
                  Horas realizadas
                </th>
                <th className="px-6 py-4 font-semibold">
                  Participación
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-[#EEEEEE]">
              {voluntariosFiltrados.length > 0 ? (
                voluntariosFiltrados.map((voluntario) => (
                  <tr
                    key={voluntario.id}
                    className="transition hover:bg-[#FFFAF7]"
                  >
                    <td className="px-6 py-4">
                      <p className="font-semibold text-[#222]">
                        {voluntario.nombre}
                      </p>
                      <p className="mt-1 text-xs text-[#999]">
                        {voluntario.email}
                      </p>
                    </td>

                    <td className="px-6 py-4 text-sm text-[#555]">
                      {voluntario.actividades}
                    </td>

                    <td className="px-6 py-4 text-sm font-semibold text-[#222]">
                      {voluntario.horas} h
                    </td>

                    <td className="px-6 py-4">
                      <span className="inline-flex rounded-full bg-[#FFF0E9] px-3 py-1 text-xs font-semibold text-[#FF4700]">
                        Completada
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan={4}
                    className="px-6 py-10 text-center text-sm text-[#999]"
                  >
                    No se encontraron voluntarios.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* PIE DE TABLA */}
        <div className="border-t border-[#EEEEEE] px-6 py-4">
          <p className="text-xs text-[#999]">
            Mostrando {voluntariosFiltrados.length} de{" "}
            {voluntarios.length} voluntarios
          </p>
        </div>
      </div>
    </div>
  );
}
