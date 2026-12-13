
import { useMemo, useState } from "react";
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

const voluntariosEjemplo = [
  { id: 1, nombre: "María García", email: "maria@email.com", actividades: 4, horas: 24 },
  { id: 2, nombre: "Carlos López", email: "carlos@email.com", actividades: 3, horas: 18 },
  { id: 3, nombre: "Ana Martínez", email: "ana@email.com", actividades: 5, horas: 32 },
  { id: 4, nombre: "Laura Sánchez", email: "laura@email.com", actividades: 2, horas: 12 },
  { id: 5, nombre: "David Fernández", email: "david@email.com", actividades: 6, horas: 40 },
  { id: 6, nombre: "Sofía Torres", email: "sofia@email.com", actividades: 3, horas: 16 },
  { id: 7, nombre: "Daniel Ruiz", email: "daniel@email.com", actividades: 4, horas: 28 },
  { id: 8, nombre: "Lucía Pérez", email: "lucia@email.com", actividades: 2, horas: 10 },
  { id: 9, nombre: "Pedro Gómez", email: "pedro@email.com", actividades: 5, horas: 35 },
  { id: 10, nombre: "Elena Díaz", email: "elena@email.com", actividades: 3, horas: 20 }
];

export default function Estadisticas() {
  const [busqueda, setBusqueda] = useState("");
  const [filtroHoras, setFiltroHoras] = useState("todas");
  const [tipoGrafico, setTipoGrafico] = useState("barras");

  const voluntariosGrafico = voluntariosEjemplo.slice(0, 5);

  const voluntariosFiltrados = useMemo(() => {
    return voluntariosEjemplo.filter((voluntario) => {
      const coincideBusqueda =
        voluntario.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
        voluntario.email.toLowerCase().includes(busqueda.toLowerCase());

      let coincideHoras = true;

      if (filtroHoras === "0-10") {
        coincideHoras = voluntario.horas <= 10;
      } else if (filtroHoras === "11-20") {
        coincideHoras = voluntario.horas >= 11 && voluntario.horas <= 20;
      } else if (filtroHoras === "21+") {
        coincideHoras = voluntario.horas >= 21;
      }

      return coincideBusqueda && coincideHoras;
    });
  }, [busqueda, filtroHoras]);

  const tarjetas = [
    {
      titulo: "Voluntarios participantes",
      valor: "48",
      descripcion: "Voluntarios registrados",
      icono: Users
    },
    {
      titulo: "Horas realizadas",
      valor: "326",
      descripcion: "Horas acumuladas",
      icono: Clock3
    },
    {
      titulo: "Participaciones completadas",
      valor: "72",
      descripcion: "Actividades finalizadas",
      icono: CalendarCheck
    },
    {
      titulo: "Media de horas",
      valor: "6.8 h",
      descripcion: "Por voluntario",
      icono: Clock3
    }
  ];

  const cambiarGrafico = () => {
    setTipoGrafico((actual) =>
      actual === "barras" ? "lineas" : "barras"
    );
  };

  return (
    <div className="space-y-8">

      {/* CABECERA */}
      <div>
        <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-[#FF4700]">
          Informes y resultados
        </p>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-[#020100]">
              Estadísticas
            </h1>
            <p className="mt-2 text-sm text-[#777]">
              Consulta los resultados y la participación del voluntariado.
            </p>
          </div>

          <span className="w-fit rounded-full bg-[#FFF0E9] px-3 py-1.5 text-xs font-semibold text-[#FF4700]">
            Datos de demostración
          </span>
        </div>
      </div>

      {/* TARJETAS DE RESUMEN */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {tarjetas.map((tarjeta) => {
          const Icono = tarjeta.icono;

          return (
            <div
              key={tarjeta.titulo}
              className="rounded-xl border border-[#EAEAEA] bg-white p-5 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-[#777]">
                  {tarjeta.titulo}
                </p>

                <div className="rounded-lg bg-[#FFF0E9] p-2">
                  <Icono size={21} className="text-[#FF4700]" />
                </div>
              </div>

              <p className="mt-4 text-3xl font-bold text-[#020100]">
                {tarjeta.valor}
              </p>

              <p className="mt-1 text-xs text-[#999]">
                {tarjeta.descripcion}
              </p>
            </div>
          );
        })}
      </div>

      {/* GRÁFICA DE PARTICIPACIÓN */}
      <div className="rounded-xl border border-[#EAEAEA] bg-white p-5 shadow-sm sm:p-6">

        <div className="mb-6 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-[#020100]">
              Participación de voluntarios
            </h2>

            <p className="mt-1 text-sm text-[#777]">
              Distribución de las horas registradas por voluntario.
            </p>
          </div>

          <button
            type="button"
            onClick={cambiarGrafico}
            title={
              tipoGrafico === "barras"
                ? "Ver gráfica de líneas"
                : "Ver gráfica de barras"
            }
            aria-label={
              tipoGrafico === "barras"
                ? "Cambiar a gráfica de líneas"
                : "Cambiar a gráfica de barras"
            }
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#FFE0D3] bg-[#FFF0E9] text-[#FF4700] transition hover:bg-[#FF4700] hover:text-white"
          >
            <ArrowLeftRight size={21} />
          </button>
        </div>

        <div className="h-[300px] w-full">

          {tipoGrafico === "barras" ? (
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={voluntariosGrafico}
                layout="vertical"
                margin={{
                  top: 5,
                  right: 20,
                  left: 10,
                  bottom: 5
                }}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  horizontal={false}
                  stroke="#EEEEEE"
                />

                <XAxis
                  type="number"
                  tick={{ fill: "#999", fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                  unit=" h"
                />

                <YAxis
                  type="category"
                  dataKey="nombre"
                  tickFormatter={(nombre) => nombre.split(" ")[0]}
                  tick={{ fill: "#777", fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                  width={65}
                />

                <Tooltip
                  formatter={(value) => [`${value} horas`, "Participación"]}
                  contentStyle={{
                    borderRadius: "10px",
                    border: "1px solid #EEEEEE",
                    fontSize: "13px"
                  }}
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
                margin={{
                  top: 15,
                  right: 15,
                  left: 0,
                  bottom: 5
                }}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="#EEEEEE"
                />

                <XAxis
                  dataKey="nombre"
                  tickFormatter={(nombre) => nombre.split(" ")[0]}
                  tick={{ fill: "#777", fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                />

                <YAxis
                  tick={{ fill: "#999", fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                  unit=" h"
                  width={45}
                />

                <Tooltip
                  formatter={(value) => [`${value} horas`, "Participación"]}
                  labelFormatter={(nombre) => nombre}
                  contentStyle={{
                    borderRadius: "10px",
                    border: "1px solid #EEEEEE",
                    fontSize: "13px"
                  }}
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
                  activeDot={{ r: 7 }}
                />
              </LineChart>
            </ResponsiveContainer>
          )}

        </div>

        <div className="mt-4 flex items-center gap-2 text-xs text-[#888]">
          <span className="h-2.5 w-2.5 rounded-full bg-[#FF4700]" />
          Horas realizadas
        </div>
      </div>

      {/* TABLA Y FILTROS */}
      <div className="overflow-hidden rounded-xl border border-[#EAEAEA] bg-white shadow-sm">

        <div className="border-b border-[#EEEEEE] p-5 sm:p-6">
          <div className="mb-5">
            <h2 className="text-lg font-bold text-[#020100]">
              Participación individual
            </h2>

            <p className="mt-1 text-sm text-[#777]">
              Consulta las horas y actividades de cada voluntario.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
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
                className="w-full rounded-lg border border-[#E5E5E5] py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-[#FF4700]"
              />
            </div>

            <div className="relative sm:w-56">
              <SlidersHorizontal
                size={17}
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#999]"
              />

              <select
                value={filtroHoras}
                onChange={(e) => setFiltroHoras(e.target.value)}
                className="w-full appearance-none rounded-lg border border-[#E5E5E5] bg-white py-2.5 pl-10 pr-4 text-sm text-[#444] outline-none transition focus:border-[#FF4700]"
              >
                <option value="todas">Todas las horas</option>
                <option value="0-10">De 0 a 10 horas</option>
                <option value="11-20">De 11 a 20 horas</option>
                <option value="21+">Más de 20 horas</option>
              </select>
            </div>
          </div>
        </div>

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
                        Activa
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

        <div className="border-t border-[#EEEEEE] px-6 py-4">
          <p className="text-xs text-[#999]">
            Mostrando {voluntariosFiltrados.length} de{" "}
            {voluntariosEjemplo.length} voluntarios
          </p>
        </div>
      </div>
    </div>
  );
}
