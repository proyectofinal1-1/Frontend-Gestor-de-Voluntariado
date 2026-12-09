
import { Link } from "react-router-dom";

import {
    Clock,
    CircleCheck,
    CircleX,
    Users,
    CalendarDays,
    Armchair,
    ArrowRight
} from "lucide-react";

import { useVoluntariado } from "../../context/VoluntariadoContext";

// COLORES DE LAS ESTADÍSTICAS

const coloresEstadisticas = {
    pendiente: "bg-[#FFF3DB] text-[#B45309]",
    aceptada: "bg-[#E7F5EB] text-[#15803D]",
    denegada: "bg-[#FEECEC] text-[#B91C1C]",
    corporativo: "bg-[#FFF0E9] text-naranja-oscuro"
};

// COLORES DE LOS ESTADOS

const coloresEstados = {
    Pendiente: "bg-[#FFF3DB] text-[#92400E]",
    Aceptada: "bg-[#E7F5EB] text-[#166534]",
    Denegada: "bg-[#FEECEC] text-[#991B1B]"
};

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

            <div
                className="
                    grid grid-cols-3 gap-[18px] mb-6
                    max-[1100px]:grid-cols-2
                    max-[600px]:gap-3
                    max-[360px]:grid-cols-1
                "
            >

                {estadisticas.map((item) => {

                    const Icono = item.icono;

                    return (

                        <Link
                            key={item.titulo}
                            to={item.ruta}
                            className="
                                flex flex-col gap-1.5
                                px-[22px] py-[18px]
                                bg-white
                                border border-solid border-borde
                                rounded-xl
                                text-negro! no-underline
                                transition-[border-color,transform]
                                duration-200
                                hover:border-corporativo
                                hover:-translate-y-[3px]
                                max-[600px]:p-[15px]
                            "
                        >

                            <div className="flex items-center justify-between mb-1">

                                <div
                                    className={`
                                        flex items-center justify-center
                                        w-[46px] h-[46px]
                                        rounded-[10px]
                                        ${coloresEstadisticas[item.color]}
                                    `}
                                >
                                    <Icono size={23} />
                                </div>

                                <ArrowRight
                                    size={17}
                                    className="text-gris"
                                />

                            </div>

                            <strong className="
                                text-[32px] font-bold leading-[1.2]
                                max-[600px]:text-[26px]
                            ">
                                {item.cantidad}
                            </strong>

                            <span className="text-[13px] text-[#666666] max-[600px]:text-[11px]">
                                {item.titulo}
                            </span>

                        </Link>

                    );
                })}

            </div>

            {/* ÚLTIMAS SOLICITUDES */}

            <section className="
                bg-white
                border border-solid border-borde
                rounded-xl p-6 mb-6
                max-[600px]:p-4
            ">

                <div className="
                    flex items-center justify-between
                    gap-4 mb-6
                    max-[600px]:items-start
                    max-[600px]:flex-wrap
                ">

                    <div>

                        <h2 className="text-lg! font-semibold! mt-0! mb-[5px]!">
                            Últimas solicitudes
                        </h2>

                        <p className="m-0! text-xs text-[#666666]">
                            Solicitudes recibidas recientemente
                        </p>

                    </div>

                    <Link
                        to="/admin/solicitudes"
                        className="
                            inline-flex items-center gap-2
                            text-xs font-medium
                            text-naranja-oscuro!
                            whitespace-nowrap
                            hover:underline!
                        "
                    >
                        Ver todas
                        <ArrowRight size={16} />
                    </Link>

                </div>

                <div className="w-full overflow-x-auto">

                    <table className="w-full border-collapse text-left text-[13px]">

                        <thead>
                            <tr className="
                                bg-[#F6F6F6] text-[#555555]
                                [&>th]:p-3.5
                                [&>th]:font-medium
                                [&>th]:whitespace-nowrap
                            ">
                                <th>Voluntario</th>
                                <th>Empresa</th>
                                <th>Actividad</th>
                                <th>Estado</th>
                            </tr>
                        </thead>

                        <tbody>

                            {ultimasSolicitudes.map((solicitud) => {

                                const actividad = actividades.find(
                                    (item) =>
                                        String(item.id) === String(solicitud.actividadId)
                                );

                                return (

                                    <tr
                                        key={solicitud.id}
                                        className="
                                            hover:bg-[#FAFAFA]
                                            [&>td]:px-3.5
                                            [&>td]:py-[17px]
                                            [&>td]:border-0
                                            [&>td]:border-b
                                            [&>td]:border-solid
                                            [&>td]:border-[#EEEEEE]
                                            last:[&>td]:border-b-0
                                        "
                                    >

                                        <td>{solicitud.nombre || "Sin nombre"}</td>

                                        <td>{solicitud.empresa || "No indicada"}</td>

                                        <td>
                                            {actividad?.nombre ||
                                                solicitud.actividadNombre ||
                                                "No disponible"}
                                        </td>

                                        <td>
                                            <span className={`
                                                inline-block
                                                px-3 py-[5px]
                                                rounded-full
                                                text-[11px] font-medium
                                                ${coloresEstados[solicitud.estado] ||
                                                "bg-gray-100 text-gray-600"}
                                            `}>
                                                {solicitud.estado || "Sin estado"}
                                            </span>
                                        </td>

                                    </tr>

                                );
                            })}

                            {ultimasSolicitudes.length === 0 && (

                                <tr>
                                    <td
                                        colSpan={4}
                                        className="p-6 text-center text-[#666666]"
                                    >
                                        No hay solicitudes registradas.
                                    </td>
                                </tr>

                            )}

                        </tbody>

                    </table>

                </div>

            </section>

            {/* OCUPACIÓN DE ACTIVIDADES */}

            <section className="
                bg-white
                border border-solid border-borde
                rounded-xl p-6 mb-6
                max-[600px]:p-4
            ">

                <div className="
                    flex items-center justify-between
                    gap-4 mb-6
                    max-[600px]:items-start
                    max-[600px]:flex-wrap
                ">

                    <div>

                        <h2 className="text-lg! font-semibold! mt-0! mb-[5px]!">
                            Ocupación de actividades
                        </h2>

                        <p className="m-0! text-xs text-[#666666]">
                            Consulta las plazas ocupadas y disponibles
                        </p>

                    </div>

                    <Link
                        to="/admin/actividades"
                        className="
                            inline-flex items-center gap-2
                            text-xs font-medium
                            text-naranja-oscuro!
                            whitespace-nowrap
                            hover:underline!
                        "
                    >
                        Ver actividades
                        <ArrowRight size={16} />
                    </Link>

                </div>

                <div className="flex flex-col gap-4">

                    {actividades.slice(0, 4).map((actividad) => {

                        const plazasTotales = Number(actividad.plazasTotales) || 0;
                        const plazasOcupadas = Number(actividad.plazasOcupadas) || 0;

                        const porcentaje = plazasTotales > 0
                            ? Math.min(
                                100,
                                (plazasOcupadas / plazasTotales) * 100
                            )
                            : 0;

                        const disponibles = Math.max(
                            0,
                            plazasTotales - plazasOcupadas
                        );

                        return (

                            <Link
                                key={actividad.id}
                                to={`/admin/actividades/${actividad.id}`}
                                className="
                                    flex items-center gap-4 p-3.5
                                    border border-solid border-[#EEEEEE]
                                    rounded-[10px]
                                    text-negro! no-underline
                                    hover:border-corporativo
                                    hover:bg-[#FFF9F6]
                                    transition-colors duration-200
                                    max-[600px]:p-2.5
                                    max-[600px]:gap-2.5
                                "
                            >

                                <img
                                    src={actividad.imagen || ""}
                                    alt={actividad.nombre || "Actividad"}
                                    className="
                                        w-[85px] h-[65px]
                                        object-cover rounded-[7px]
                                        shrink-0
                                        max-[600px]:w-[55px]
                                        max-[600px]:h-[55px]
                                    "
                                />

                                <div className="flex-1 min-w-0">

                                    <div className="flex items-center justify-between gap-2.5 mb-2.5">

                                        <h3 className="
                                            m-0! text-[13px]!
                                            font-semibold!
                                            max-[600px]:text-[11px]!
                                        ">
                                            {actividad.nombre}
                                        </h3>

                                        <span className="text-xs font-medium whitespace-nowrap">
                                            {plazasOcupadas}/{plazasTotales}
                                        </span>

                                    </div>

                                    <div
                                        className="
                                            h-2 bg-[#EEEEEE]
                                            rounded-full overflow-hidden
                                            mb-1.5
                                        "
                                        role="progressbar"
                                        aria-label={`Ocupación de ${actividad.nombre}`}
                                        aria-valuenow={Math.round(porcentaje)}
                                        aria-valuemin={0}
                                        aria-valuemax={100}
                                    >

                                        <div
                                            className="
                                                h-full bg-corporativo
                                                rounded-full
                                                transition-[width]
                                                duration-300
                                            "
                                            style={{ width: `${porcentaje}%` }}
                                        />

                                    </div>

                                    <small className="text-[11px] text-[#666666]">
                                        {disponibles} plazas disponibles
                                    </small>

                                </div>

                                <ArrowRight
                                    size={18}
                                    className="text-naranja-oscuro shrink-0"
                                />

                            </Link>

                        );
                    })}

                    {actividades.length === 0 && (

                        <p className="text-sm text-[#666666] text-center py-5">
                            No hay actividades registradas.
                        </p>

                    )}

                </div>

            </section>

        </section>

    );
}
