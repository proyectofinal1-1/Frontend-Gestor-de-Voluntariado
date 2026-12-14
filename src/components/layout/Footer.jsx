
import { Link } from "react-router-dom";
import {
  Linkedin,
  Instagram,
  Youtube,
  Facebook,
} from "lucide-react";

export default function Footer({ mostrarCertificaciones = true }) {
  return (
    <footer className="w-full bg-[#FF4700] text-white px-6 md:px-[6%] pt-10 text-[13px] font-medium">

      {/* PARTE SUPERIOR */}
      <div className="max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-3 items-center gap-8">

        <div className="hidden md:block" />

        {/* LOGO */}
        <div className="flex flex-col items-center text-center">
          <img
            src="/logos/logo-blanco.webp"
            alt="Factoría F5"
            className="w-[150px] h-auto object-contain"
          />

          <p className="font-mono text-xs mt-3 mb-0">
            #IMPULSAMOSTALENTODIGITAL
          </p>
        </div>

        {/* REDES SOCIALES */}
        <div
          className="flex justify-center items-center gap-5"
          aria-label="Redes sociales"
        >
          <Linkedin size={20} />
          <span className="text-xl">𝕏</span>
          <Instagram size={20} />
          <Youtube size={20} />
          <Facebook size={20} />
        </div>
      </div>

      {/* ENLACES */}
      <nav
        aria-label="Navegación del pie"
        className="max-w-[1200px] mx-auto flex flex-wrap justify-center items-center gap-x-6 gap-y-3 border-t border-white/50 py-6 mt-8"
      >
        <Link className="hover:underline!" to="/">Inicio</Link>
        <Link className="hover:underline!" to="/sobre-nosotros">Sobre nosotros</Link>
        <Link className="hover:underline!" to="/actividades">Actividades</Link>
        <Link className="hover:underline!" to="/formulario">Quiero ser voluntario/a</Link>

        <a
          className="hover:underline!"
          href="https://www.factoriaf5.org"
          target="_blank"
          rel="noreferrer"
        >
          Web oficial
        </a>

        <Link className="hover:underline!" to="/seleccionados">Seleccionados</Link>
      </nav>

      {/* INFORMACIÓN LEGAL */}
      <div className="max-w-[1200px] mx-auto text-center leading-relaxed my-2">
        Todos los derechos reservados 2026 · Política de Privacidad ·
        Política de Cookies · Aviso Legal ·{" "}
        <Link className="hover:underline!" to="/sobre-nosotros#contacto">
          Contacto
        </Link>
        {" "}· Transparencia · Colaboración
      </div>

      <p className="text-center mt-3 mb-0">
        Proyecto académico
      </p>

      {mostrarCertificaciones && (
        <>
          {/* LOGOS DE CERTIFICACIONES */}
          <section className="w-screen relative left-1/2 -translate-x-1/2 mt-8 px-6 md:px-10 pb-8 md:pb-10">

            {/* LÍNEA SUPERIOR */}
            <div className="w-full h-px bg-white/80 mb-8 md:mb-10" />

            {/* CINCO LOGOS */}
            <div className="max-w-[1440px] mx-auto flex flex-wrap items-center justify-center md:justify-between gap-8 md:gap-10">

              <img
                src="/images/Eduqatia-1200x1840.jpg"
                alt="Eduqatia ISO 9001"
                className="w-[110px] md:w-[125px] h-[130px] md:h-[155px] object-contain"
              />

              <img
                src="/images/UNE-19601-Bureau_Veritas.png"
                alt="Certificación UNE 19601"
                className="w-[190px] md:w-[230px] h-[100px] object-contain"
              />

              <img
                src="/images/choosemycompany-factoria-f5-2025-2.png"
                alt="Choose My Company"
                className="w-[155px] md:w-[205px] h-[155px] object-contain"
              />

              <img
                src="/images/Women_Approved-1200x1697.png"
                alt="Women Approved"
                className="w-[115px] md:w-[155px] h-[155px] object-contain"
              />

              <img
                src="/images/NGOsource.png"
                alt="NGOsource"
                className="w-[210px] md:w-[260px] h-[110px] object-contain"
              />

            </div>
          </section>
        </>
      )}

    </footer>
  );
}
