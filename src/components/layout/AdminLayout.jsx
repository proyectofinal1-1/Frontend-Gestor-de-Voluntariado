import { useState } from "react";
import {
  Outlet,
  NavLink,
  useLocation
} from "react-router-dom";

import {
  LayoutDashboard,
  ClipboardList,
  Users,
  CalendarDays,
  ChartNoAxesCombined,
  ExternalLink,
  UserRound,
  Menu,
  X
} from "lucide-react";

import { useVoluntariado } from "../../context/VoluntariadoContext";

const menuItems = [
  {
    nombre: "Panel principal",
    ruta: "/admin",
    icono: LayoutDashboard,
    end: true
  },
  {
    nombre: "Solicitudes",
    ruta: "/admin/solicitudes",
    icono: ClipboardList
  },
  {
    nombre: "Voluntarios",
    ruta: "/admin/voluntarios",
    icono: Users
  },
  {
    nombre: "Actividades",
    ruta: "/admin/actividades",
    icono: CalendarDays
  },
  {
    nombre: "Estadísticas",
    ruta: "/admin/estadisticas",
    icono: ChartNoAxesCombined
  }
];

export default function AdminLayout() {

  const [menuAbierto, setMenuAbierto] = useState(false);

  const { resumen } = useVoluntariado();

  const solicitudesPendientes = resumen.pendientes;

  const location = useLocation();

  const paginaActual = menuItems.find((item) =>
    item.end
      ? location.pathname === item.ruta
      : location.pathname === item.ruta ||
        location.pathname.startsWith(item.ruta + "/")
  );

  return (

    <div className="flex min-h-dvh bg-[#F6F6F6] font-poppins text-negro">

      {/* FONDO DEL MENÚ EN MÓVILES */}

      {menuAbierto && (
        <button
          type="button"
          className="fixed inset-0 z-40 border-0 bg-negro/55 min-[901px]:hidden"
          aria-label="Cerrar menú"
          onClick={() => setMenuAbierto(false)}
        />
      )}

      {/* MENÚ LATERAL */}

      <aside
        id="menu-administrativo"
        className={`
          fixed top-0 left-0 bottom-0 z-50
          flex flex-col
          w-[265px] h-dvh shrink-0
          px-[18px] py-7
          bg-negro text-white
          overflow-y-auto
          transition-transform duration-300 ease-in-out
          motion-reduce:transition-none
          min-[901px]:sticky
          min-[901px]:translate-x-0
          ${
            menuAbierto
              ? "translate-x-0 visible"
              : "-translate-x-full invisible min-[901px]:visible"
          }
        `}
      >

        {/* LOGOTIPO */}

        <div className="relative px-3 pt-2 pb-[25px] border-0">

          <img
            src="/logos/logo-blanco.webp"
            alt="Factoría F5"
            width="150"
            className="block w-[150px] h-auto"
          />

          <button
            type="button"
            className="absolute top-0 right-0 flex items-center justify-center p-1.5 border-0 bg-transparent text-white min-[901px]:hidden"
            aria-label="Cerrar menú"
            onClick={() => setMenuAbierto(false)}
          >
            <X size={24} />
          </button>

          <p className="mt-[15px]! mb-0! text-[11px] text-gris uppercase tracking-[0.6px]">
            Gestor de voluntariado
          </p>

        </div>

        {/* TÍTULO DEL MENÚ */}

        <div className="mt-7 mx-3 mb-[15px] text-[11px] font-medium text-gris uppercase tracking-[1px]">
          Administración
        </div>

        {/* NAVEGACIÓN */}

        <nav
          className="flex! flex-col items-stretch! justify-start flex-nowrap! w-full p-0 gap-2!"
          aria-label="Menú administrativo"
        >

          {menuItems.map((item) => {

            const Icono = item.icono;

            return (

              <NavLink
                key={item.ruta}
                to={item.ruta}
                end={item.end}
                onClick={() => setMenuAbierto(false)}
                className={({ isActive }) =>
                  `
                    group flex items-center justify-start
                    w-full gap-3
                    px-[15px] py-[13px]
                    rounded-lg text-left
                    text-[14px] no-underline
                    transition-colors duration-200
                    ${
                      isActive
                        ? "bg-corporativo text-negro! font-semibold"
                        : "text-white! font-normal hover:bg-[#242424]"
                    }
                  `
                }
              >

                <Icono
                  size={20}
                  className="shrink-0"
                />

                <span>{item.nombre}</span>

                {/* CONTADOR DE SOLICITUDES */}

                {item.ruta === "/admin/solicitudes" &&
                  solicitudesPendientes > 0 && (

                    <span
                      className="
                        ml-auto shrink-0
                        min-w-6 h-6 px-1.5
                        inline-flex items-center justify-center
                        rounded-full
                        bg-corporativo text-negro
                        text-xs font-bold leading-none
                        group-aria-[current=page]:bg-negro
                        group-aria-[current=page]:text-white
                      "
                      aria-label={`${solicitudesPendientes} solicitudes pendientes`}
                      title={`${solicitudesPendientes} solicitudes pendientes`}
                    >
                      {solicitudesPendientes}
                    </span>

                )}

              </NavLink>

            );
          })}

        </nav>

        {/* VOLVER A LA WEB PÚBLICA */}

        <div className="mt-auto pt-5 border-0">

          <NavLink
            to="/"
            onClick={() => setMenuAbierto(false)}
            className="
              flex items-center gap-2.5
              p-3 rounded-lg
              text-white! text-xs no-underline
              hover:bg-[#242424]
              hover:text-coral!
              transition-colors duration-200
            "
          >

            <ExternalLink
              size={19}
              className="shrink-0"
            />

            <span>Volver a la web pública</span>

          </NavLink>

        </div>

      </aside>

      {/* CONTENIDO PRINCIPAL */}

      <div className="flex flex-col flex-1 min-w-0 min-h-dvh">

        {/* CABECERA */}

        <header
          className="
            sticky top-0 z-20
            flex items-center justify-between gap-[15px]
            min-h-[76px]
            px-[30px] py-[15px]
            bg-white
            border-b border-solid border-borde
            max-[900px]:px-5
            max-[480px]:min-h-[65px]
            max-[480px]:px-4
            max-[480px]:py-3
          "
        >

          <div className="flex items-center gap-[15px] text-base font-semibold max-[480px]:gap-2 max-[480px]:text-sm">

            <button
              type="button"
              className="
                flex items-center justify-center
                p-1.5 border-0 bg-transparent
                text-negro
                min-[901px]:hidden
              "
              aria-label="Abrir menú"
              aria-expanded={menuAbierto}
              aria-controls="menu-administrativo"
              onClick={() => setMenuAbierto(true)}
            >
              <Menu size={25} />
            </button>

            <span>
              {paginaActual?.nombre || "Administración"}
            </span>

          </div>

          {/* PERFIL DEL ADMINISTRADOR */}

          <div className="flex items-center gap-3">

            <div
              className="
                flex items-center justify-center
                w-[42px] h-[42px]
                rounded-full
                bg-[#FFE7DC] text-naranja-oscuro
                max-[480px]:w-9
                max-[480px]:h-9
              "
            >
              <UserRound size={22} />
            </div>

            <div className="flex flex-col max-[480px]:hidden">

              <strong className="text-[13px] font-semibold">
                Administrador
              </strong>

              <small className="text-[11px] text-[#666666]">
                Factoría F5
              </small>

            </div>

          </div>

        </header>

        {/* CONTENIDO DE CADA PÁGINA */}

        <main
          className="
            flex-1 w-full min-w-0 p-8
            max-[900px]:p-6
            max-[480px]:px-4
            max-[480px]:py-5
            [&_h1]:text-[28px]!
            [&_h1]:font-bold!
            [&_h1]:mb-2.5!
            max-[480px]:[&_h1]:text-[23px]!
          "
        >

          <Outlet />

        </main>

      </div>

    </div>

  );
}
