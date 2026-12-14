import {
  Clock,
  CircleCheck,
  CircleX,
  Users,
  CalendarDays,
  Armchair
} from "lucide-react";

import { useVoluntariado } from "../../context/VoluntariadoContext";
import TarjetasDashboard from "../../components/admin/dashboard/TarjetasDashboard";
import UltimasSolicitudes from "../../components/admin/dashboard/UltimasSolicitudes";
import OcupacionActividades from "../../components/admin/dashboard/OcupacionActividades";

export default function Dashboard() {

  const {
    solicitudes = [],
    actividades = [],
    resumen = {},
    cargando = false,
    errorCarga = null
  } = useVoluntariado();

  // VALORES POR DEFECTO

  const estadisticasResumen = {
    pendientes: 0,
    aceptadas: 0,
    denegadas: 0,
    voluntarios: 0,
    plazasDisponibles: 0,
    ...resumen
  };

  // ÚLTIMAS SOLICITUDES

  const ultimasSolicitudes = [...solicitudes]
    .sort((a, b) => {
      const fechaA = new Date(a.fecha || 0).getTime();
      const fechaB = new Date(b.fecha || 0).getTime();

      return fechaB - fechaA;
    })
    .slice(0, 5);

  // ACTIVIDADES DESTACADAS

  const actividadesDestacadas = actividades.slice(0, 4);

  // ESTADÍSTICAS

  const estadisticas = [
    {
      titulo: "Solicitudes pendientes",
      cantidad: estadisticasResumen.pendientes,
      icono: Clock,
      color: "pendiente",
      ruta: "/admin/solicitudes"
    },
    {
      titulo: "Solicitudes aceptadas",
      cantidad: estadisticasResumen.aceptadas,
      icono: CircleCheck,
      color: "aceptada",
      ruta: "/admin/solicitudes"
    },
    {
      titulo: "Solicitudes denegadas",
      cantidad: estadisticasResumen.denegadas,
      icono: CircleX,
      color: "denegada",
      ruta: "/admin/solicitudes"
    },
    {
      titulo: "Voluntarios registrados",
      cantidad: estadisticasResumen.voluntarios,
      icono: Users,
      color: "corporativo",
      ruta: "/admin/voluntarios"
    },
    {
      titulo: "Actividades registradas",
      cantidad: actividades.length,
      icono: CalendarDays,
      color: "corporativo",
      ruta: "/admin/actividades"
    },
    {
      titulo: "Plazas disponibles",
      cantidad: estadisticasResumen.plazasDisponibles,
      icono: Armchair,
      color: "corporativo",
      ruta: "/admin/actividades"
    }
  ];

  // CARGANDO DATOS

  if (cargando) {
    return (
      <section className="w-full max-w-[1500px] mx-auto">
        <h1 className="text-[28px]! font-bold! mb-2!">
          Resumen del voluntariado
        </h1>

        <p className="text-sm text-[#666666]">
          Cargando los datos del voluntariado...
        </p>
      </section>
    );
  }

  // ERROR DE CARGA

  if (errorCarga) {
    return (
      <section className="w-full max-w-[1500px] mx-auto">
        <h1 className="text-[28px]! font-bold! mb-2!">
          Resumen del voluntariado
        </h1>

        <div className="bg-[#FEECEC] border border-[#FECACA] rounded-xl p-5">
          <p className="text-sm text-[#B91C1C]">
            No se han podido cargar los datos del Dashboard.
          </p>

          <p className="text-xs text-[#666666]">
            {typeof errorCarga === "string"
              ? errorCarga
              : "Comprueba la conexión con la API."}
          </p>
        </div>
      </section>
    );
  }

  return (

    <section className="w-full max-w-[1500px] mx-auto">

      {/* ENCABEZADO */}

      <div className="mb-5">

        <h1 className="text-[28px]! font-bold! mb-2! max-[600px]:text-[23px]!">
          Resumen del voluntariado
        </h1>

        <p className="m-0! text-sm text-[#666666]">
          Gestiona las solicitudes, los voluntarios
          y las actividades de Factoría F5.
        </p>

      </div>

      {/* ESTADÍSTICAS */}

      <TarjetasDashboard estadisticas={estadisticas} />

      {/* ÚLTIMAS SOLICITUDES */}

      <UltimasSolicitudes
        solicitudes={ultimasSolicitudes}
        actividades={actividades}
      />

      {/* OCUPACIÓN DE ACTIVIDADES */}

      <OcupacionActividades actividades={actividadesDestacadas} />

    </section>

  );
}
