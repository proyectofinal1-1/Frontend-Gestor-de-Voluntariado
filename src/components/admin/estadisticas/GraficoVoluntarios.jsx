import { ArrowLeftRight } from "lucide-react";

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

// ==========================================
// GRÁFICA DE HORAS POR VOLUNTARIO
// ==========================================

export default function GraficoVoluntarios({
  voluntarios = [],
  tipoGrafico,
  onCambiarTipo
}) {
  return (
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
          onClick={onCambiarTipo}
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#FFE0D3] bg-[#FFF0E9] text-[#FF4700] transition hover:bg-[#FF4700] hover:text-white"
          title="Cambiar tipo de gráfica"
        >
          <ArrowLeftRight size={21} />
        </button>
      </div>

      {voluntarios.length > 0 ? (
        <div className="h-[300px] w-full">
          {tipoGrafico === "barras" ? (
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={voluntarios}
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
                data={voluntarios}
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
  );
}
