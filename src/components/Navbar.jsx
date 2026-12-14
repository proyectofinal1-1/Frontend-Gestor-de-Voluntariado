import { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { LogIn } from "lucide-react";
import { CircleUser } from "lucide-react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  const linkStyle = ({ isActive }) =>
    `text-sm font-medium transition-colors duration-200 hover:text-[#FF4700] ${isActive ? "!text-[#FF4700]" : "!text-[#020100]"
    }`;

  return (
    <header className="relative z-50 w-full bg-white border-b border-[#eeeeee]">

      <div className="max-w-[1440px] mx-auto px-5 md:px-8 py-4 flex items-center justify-between">

        {/* LOGO */}
        <Link
          to="/"
          onClick={closeMenu}
          aria-label="Inicio"
          className="shrink-0"
        >
          <img
            src="/logos/logo-naranja.webp"
            alt="Factoría F5"
            className="w-[130px] md:w-[150px] h-auto"
          />
        </Link>

        {/* MENÚ ESCRITORIO */}
        <nav
          aria-label="Navegación principal"
          className="hidden md:flex items-center gap-6 lg:gap-8"
        >
          <NavLink to="/" end className={linkStyle}>
            Inicio
          </NavLink>

          <NavLink to="/sobre-nosotros" className={linkStyle}>
            Sobre nosotros
          </NavLink>

          <NavLink to="/actividades" className={linkStyle}>
            Actividades
          </NavLink>

          <NavLink to="/seleccionados" className={linkStyle}>
            Seleccionados
          </NavLink>

          <Link
            to="/formulario"
            className="inline-flex items-center justify-center bg-[#FF4700] text-white text-sm font-medium px-5 py-3 rounded-full transition-all duration-200 hover:bg-[#FFA37F]"
          >
            Quiero ser voluntario/a
          </Link>

          {/* ICONO INICIO DE SESIÓN */}
          <Link
            to="/admin/login"
            aria-label="Iniciar sesión"
            title="Iniciar sesión"
            className="flex items-center justify-center !text-[#020100] transition-colors duration-200 hover:!text-[#FF4700]"
          >
            <CircleUser size={32} strokeWidth={1.75} />
          </Link>

        </nav>

        {/* BOTÓN HAMBURGUESA */}
        <button
          type="button"
          className="md:hidden flex flex-col justify-center items-center gap-[6px] text-[#FF4700] bg-transparent border-none p-0"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={menuOpen}
        >
          <span
            className={`block w-7 h-[2px] bg-current transition-all duration-300 ${menuOpen ? "rotate-45 translate-y-2" : ""
              }`}
          />

          <span
            className={`block w-7 h-[2px] bg-current transition-all duration-300 ${menuOpen ? "opacity-0" : ""
              }`}
          />

          <span
            className={`block w-7 h-[2px] bg-current transition-all duration-300 ${menuOpen ? "-rotate-45 -translate-y-2" : ""
              }`}
          />
        </button>

      </div>

     {/* MENÚ DESPLEGABLE MÓVIL */}
{menuOpen && (
  <nav
    aria-label="Navegación móvil"
    className="absolute top-full left-0 w-full bg-white border-t border-[#eeeeee] shadow-lg flex md:hidden flex-col items-center gap-6 py-8 px-5"
  >
    <NavLink to="/" end onClick={closeMenu} className={linkStyle}>
      Inicio
    </NavLink>

    <NavLink
      to="/sobre-nosotros"
      onClick={closeMenu}
      className={linkStyle}
    >
      Sobre nosotros
    </NavLink>

    <NavLink
      to="/actividades"
      onClick={closeMenu}
      className={linkStyle}
    >
      Actividades
    </NavLink>

    <NavLink
      to="/seleccionados"
      onClick={closeMenu}
      className={linkStyle}
    >
      Seleccionados
    </NavLink>

    <Link
      to="/formulario"
      onClick={closeMenu}
      className="inline-flex items-center justify-center bg-[#FF4700] text-white text-sm font-medium px-5 py-3 rounded-full transition-all duration-200 hover:bg-[#FFA37F]"
    >
      Quiero ser voluntario/a
    </Link>

    {/* INICIO DE SESIÓN (MÓVIL) */}
    <Link
      to="/admin"
      onClick={closeMenu}
      aria-label="Iniciar sesión"
      className="flex items-center justify-center !text-[#020100] transition-colors duration-200 hover:!text-[#FF4700]"
    >
      <CircleUser size={32} strokeWidth={1.75} />
    </Link>
  </nav>
)}

    </header>
  );
}


