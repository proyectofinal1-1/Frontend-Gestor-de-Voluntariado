
import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import {
  User,
  Briefcase,
  Layers,
  HeartHandshake,
  CheckCircle2,
  Check,
  Send
} from "lucide-react";
import { activities as actividadesLocales } from "../data/activities";

const API_URL = import.meta.env.VITE_API_URL;

const empresas = [
  "Accenture",
  "Microsoft",
  "Telefónica",
  "NTT DATA",
  "Capgemini",
  "Fundación Telefónica"
];

export default function Formulario() {
  const location = useLocation();

  const [actividades, setActividades] = useState([]);
  const [cargandoActividades, setCargandoActividades] = useState(true);
  const [errorActividades, setErrorActividades] = useState("");

  const [empresa, setEmpresa] = useState("");
  const [otraEmpresa, setOtraEmpresa] = useState(false);
  const [nombreEmpresa, setNombreEmpresa] = useState("");

  const [seleccionadas, setSeleccionadas] = useState([]);

  const [mensaje, setMensaje] = useState("");
  const [error, setError] = useState("");
  const [enviando, setEnviando] = useState(false);

  // CARGAR ACTIVIDADES DESDE RENDER
  const cargarActividades = async () => {
    try {
      setCargandoActividades(true);
      setErrorActividades("");

      if (!API_URL) {
        throw new Error(
          "No está configurada la dirección de la API."
        );
      }

      const respuesta = await fetch(`${API_URL}/activities`);

      if (!respuesta.ok) {
        throw new Error(
          "No se pudieron cargar las actividades."
        );
      }

      const datos = await respuesta.json();

      const actividadesPreparadas = datos.map((actividad) => {
        // Buscamos la imagen local correspondiente al ID
        const actividadLocal = actividadesLocales.find(
          (local) => Number(local.id) === Number(actividad.id)
        );

        return {
          ...actividad,
          nombre: actividad.title,
          descripcion: actividad.description,
          plazasOcupadas: Number(
            actividad.plazas_ocupadas ?? 0
          ),
          plazasTotales: Number(
            actividad.plazas_totales ?? actividad.spots ?? 0
          ),
          plazasDisponibles: Number(
            actividad.plazas_disponibles ??
            Math.max(
              Number(actividad.plazas_totales ?? actividad.spots ?? 0) -
              Number(actividad.plazas_ocupadas ?? 0),
              0
            )
          ),
          imagen:
            actividadLocal?.imagen ??
            "/images/voluntariado-1.webp"
        };
      });

      setActividades(actividadesPreparadas);

      // Seleccionar automáticamente la actividad elegida
      // en la página anterior, si todavía tiene plazas.
      const idInicial = location.state?.actividadId;

      if (idInicial !== undefined && idInicial !== null) {
        const actividadInicial = actividadesPreparadas.find(
          (actividad) =>
            Number(actividad.id) === Number(idInicial) &&
            actividad.plazasDisponibles > 0
        );

        if (actividadInicial) {
          setSeleccionadas([actividadInicial.id]);
        }
      }

    } catch (error) {
      console.error("Error cargando actividades:", error);
      setErrorActividades(error.message);

    } finally {
      setCargandoActividades(false);
    }
  };

  // CARGA INICIAL
  useEffect(() => {
    cargarActividades();
  }, []);

  // SELECCIONAR ACTIVIDADES
  const seleccionarActividad = (id) => {
    setError("");
    setMensaje("");

    setSeleccionadas((anteriores) => {
      if (anteriores.includes(id)) {
        return anteriores.filter((item) => item !== id);
      }

      if (anteriores.length >= 3) {
        return anteriores;
      }

      return [...anteriores, id];
    });
  };

  // ENVIAR FORMULARIO A RENDER
  const enviarFormulario = async (e) => {
    e.preventDefault();

    if (enviando) return;

    setError("");
    setMensaje("");

    if (seleccionadas.length === 0) {
      setError("Selecciona al menos una actividad.");
      return;
    }

    const datos = new FormData(e.target);

    const empresaFinal = otraEmpresa
      ? nombreEmpresa.trim()
      : empresa;

    if (!empresaFinal) {
      setError("Selecciona o introduce tu empresa.");
      return;
    }

    if (!API_URL) {
      setError("No está configurada la dirección de la API.");
      return;
    }

    // Datos adaptados al esquema de FastAPI
    const payload = {
      name: datos.get("nombre"),
      email: datos.get("email"),
      phone: datos.get("telefono") || null,
      empresa: empresaFinal,
      disponibilidad: datos.get("disponibilidad"),
      privacidad: datos.get("privacidad") === "on",
      activities: seleccionadas
    };

    try {
      setEnviando(true);
      setMensaje("Enviando solicitud...");

      const respuesta = await fetch(
        `${API_URL}/volunteers`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(payload)
        }
      );

      const resultado = await respuesta.json().catch(() => ({}));

      if (!respuesta.ok) {
        throw new Error(
          resultado.detail ||
          "No se pudo registrar la solicitud."
        );
      }

      setMensaje("¡Solicitud enviada correctamente!");

      // Limpiar formulario
      e.target.reset();

      setSeleccionadas([]);
      setEmpresa("");
      setOtraEmpresa(false);
      setNombreEmpresa("");

      // Actualizar plazas después de la inscripción
      await cargarActividades();

    } catch (error) {
      setMensaje("");

      setError(
        error.message === "Failed to fetch"
          ? "No se pudo conectar con el servidor. Comprueba que la API está disponible."
          : error.message
      );

    } finally {
      setEnviando(false);
    }
  };

  return (
    <section className="max-w-[1440px] mx-auto px-3.5 sm:px-6 pt-10 md:pt-20 pb-16 md:pb-24 font-['Poppins',sans-serif] text-[#020100]">

      {/* ENCABEZADO */}
      <div className="text-center mb-9">
        <span className="inline-flex items-center gap-1.5 bg-[#fff0e9] text-[#a83000] rounded-full px-3.5 py-1.5 text-xs font-medium">
          <HeartHandshake size={15} />
          Voluntariado en Factoría F5
        </span>

        <h1 className="text-[26px] md:text-4xl font-bold my-3">
          Solicitud de voluntariado
        </h1>

        <p className="min-w-[330px]  leading-[1.7] text-[#666]">
          Cuéntanos un poco sobre ti, elige las actividades
          que más te interesan, indícanos tu empresa y envía
          tu solicitud. ¡Nos encantará contar contigo!
        </p>
      </div>

      {/* CONTENEDOR PRINCIPAL */}
      <div className="grid grid-cols-1 min-[901px]:grid-cols-[minmax(240px,32%)_minmax(0,1fr)] items-start gap-6 md:gap-8 p-4 md:p-8 border border-[#d5d5d5] rounded-lg bg-white">

        {/* TARJETA LATERAL */}
        <aside className="bg-[#ffd8c9] p-5 md:p-6 rounded-2xl">

          <div className="flex justify-center items-center w-11 h-11 rounded-xl bg-white text-[#FF4700] mb-[18px]">
            <HeartHandshake size={26} />
          </div>

          <h2 className="text-[21px] md:text-[23px] font-bold leading-tight mb-[18px]">
            Únete a nuestro voluntariado
          </h2>

          <ul className="list-none p-0 m-0 mb-6">
            {[
              "Comparte tu experiencia",
              "Acompaña al alumnado",
              "Impulsa la inclusión digital",
              "Forma parte de la comunidad Factoría F5"
            ].map((texto) => (
              <li
                key={texto}
                className="flex items-start gap-2.5 mb-3 text-[13px]"
              >
                <CheckCircle2
                  size={16}
                  className="text-[#a83000] shrink-0 mt-0.5"
                />
                <span>{texto}</span>
              </li>
            ))}
          </ul>

          <img
            src="/images/voluntariado-1.webp"
            alt="Personas colaborando en una actividad de voluntariado"
            className="block w-full aspect-[16/10] max-[900px]:max-h-[240px] object-cover rounded-xl"
          />
        </aside>

        {/* FORMULARIO */}
        <form
          className="min-w-0"
          onSubmit={enviarFormulario}
        >

          {/* DATOS PERSONALES */}
          <h2 className="flex items-center gap-2.5 text-[15px] md:text-[17px] font-semibold mt-0 mb-4">
            <User size={20} className="text-[#a83000] shrink-0" />
            Tus datos
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

            <div>
              <label
                htmlFor="nombre"
                className="block text-xs font-medium mb-1.5"
              >
                Nombre completo *
              </label>

              <input
                id="nombre"
                name="nombre"
                type="text"
                placeholder="Ej. Laura Martínez Gómez"
                autoComplete="name"
                required
                className="w-full min-w-0 border border-[#dedede] rounded-[7px] px-3 py-2.5 bg-white text-[13px] focus:outline-2 focus:outline-[#FFA37F] focus:border-[#FF4700]"
              />
            </div>

            <div>
              <label
                htmlFor="email"
                className="block text-xs font-medium mb-1.5"
              >
                Correo electrónico *
              </label>

              <input
                id="email"
                name="email"
                type="email"
                placeholder="tu.nombre@ejemplo.es"
                autoComplete="email"
                required
                className="w-full min-w-0 border border-[#dedede] rounded-[7px] px-3 py-2.5 bg-white text-[13px] focus:outline-2 focus:outline-[#FFA37F] focus:border-[#FF4700]"
              />
            </div>

            <div>
              <label
                htmlFor="telefono"
                className="block text-xs font-medium mb-1.5"
              >
                Teléfono *
              </label>

              <input
                id="telefono"
                name="telefono"
                type="tel"
                placeholder="612 345 678"
                autoComplete="tel"
                required
                className="w-full min-w-0 border border-[#dedede] rounded-[7px] px-3 py-2.5 bg-white text-[13px] focus:outline-2 focus:outline-[#FFA37F] focus:border-[#FF4700]"
              />
            </div>

            {/* DESCRIPCIÓN DE HABILIDADES */}
            <div className="sm:col-span-2">
              <label
                htmlFor="habilidades"
                className="block text-xs font-medium mb-1.5"
              >
                Cuéntanos tus habilidades *
              </label>

              <textarea
                id="habilidades"
                name="habilidades"
                required
                rows={4}
                placeholder="Ej. Utilizo Python, JavaScript, etc. También tengo conocimientos de diseño gráfico, comunicación..."
                onChange={(e) => {
                  const palabras = e.target.value.trim().split(/\s+/).filter(Boolean);

                  if (palabras.length > 250) {
                    e.target.value = palabras.slice(0, 250).join(" ");
                  }
                }}
                className="w-full min-w-0 border border-[#dedede] rounded-[7px] px-3 py-3 bg-white text-[13px] resize-y focus:outline-2 focus:outline-[#FFA37F] focus:border-[#FF4700]"
              />
              <p className="text-[11px] text-[#888] mt-1">
                Describe tus conocimientos, habilidades y experiencia (máximo 250 palabras).
              </p>
            </div>

          </div>

          {/* EMPRESA */}
          <h2 className="flex items-center gap-2.5 text-[15px] md:text-[17px] font-semibold mt-[22px] mb-[14px]">
            <Briefcase size={20} className="text-[#a83000] shrink-0" />
            Empresa de procedencia *
          </h2>

          <select
            aria-label="Empresa de procedencia"
            value={empresa}
            onChange={(e) => setEmpresa(e.target.value)}
            disabled={otraEmpresa}
            required={!otraEmpresa}
            className="w-full min-w-0 border border-[#dedede] rounded-[7px] px-3 py-2.5 bg-white text-[13px] disabled:bg-[#f5f5f5] disabled:cursor-not-allowed focus:outline-2 focus:outline-[#FFA37F] focus:border-[#FF4700]"
          >
            <option value="">
              Selecciona tu empresa
            </option>

            {empresas.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>

          <div className="grid grid-cols-1 sm:grid-cols-2 items-center gap-3 mt-3">

            <label className="flex items-center gap-2 text-xs">
              <input
                type="checkbox"
                checked={otraEmpresa}
                onChange={(e) => {
                  setOtraEmpresa(e.target.checked);
                  setEmpresa("");
                  setNombreEmpresa("");
                }}
                className="w-4 h-4 shrink-0 accent-[#FF4700] cursor-pointer"
              />
              Mi empresa no aparece en la lista
            </label>

            <input
              type="text"
              aria-label="Nombre de otra empresa"
              placeholder="Escribe tu empresa"
              value={nombreEmpresa}
              onChange={(e) => setNombreEmpresa(e.target.value)}
              disabled={!otraEmpresa}
              required={otraEmpresa}
              className="w-full min-w-0 border border-[#dedede] rounded-[7px] px-3 py-2.5 bg-white text-[13px] disabled:bg-[#f5f5f5] disabled:cursor-not-allowed focus:outline-2 focus:outline-[#FFA37F] focus:border-[#FF4700]"
            />

          </div>

          {/* ACTIVIDADES */}
          <div className="flex items-center justify-between flex-wrap gap-2 mt-6">

            <h2 className="flex items-center gap-2.5 text-[15px] md:text-[17px] font-semibold m-0">
              <Layers size={20} className="text-[#a83000] shrink-0" />
              Actividades de tu interés
            </h2>

            <span className="bg-[#fff0e9] text-[#a83000] px-2.5 py-1 rounded-full text-[11px] font-medium">
              Seleccionadas: {seleccionadas.length}/3
            </span>

          </div>

          <p className="text-xs text-[#666] my-2.5">
            Elige entre 1 y 3 actividades en las que
            te gustaría colaborar.
          </p>

          {/* ESTADO DE CARGA Y ERRORES */}
          {cargandoActividades && (
            <p className="text-xs text-[#666] my-3" role="status">
              Cargando actividades...
            </p>
          )}

          {errorActividades && (
            <p className="text-red-700 text-xs my-3" role="alert">
              {errorActividades}
            </p>
          )}

          {!cargandoActividades &&
            !errorActividades &&
            actividades.length === 0 && (
              <p className="text-xs text-[#666] my-3">
                No hay actividades disponibles actualmente.
              </p>
            )}

          {/* CARRUSEL DE ACTIVIDADES */}
          <div className="grid grid-flow-col auto-cols-[78%] sm:auto-cols-[calc((100%-24px)/3)] gap-3 overflow-x-auto snap-x snap-mandatory px-0.5 pt-1 pb-3 [scrollbar-width:thin] [scrollbar-color:#FFA37F_#f5f5f5]">

            {actividades.map((actividad) => {

              const seleccionada = seleccionadas.includes(
                actividad.id
              );

              const disponibles = actividad.plazasDisponibles;

              const deshabilitada =
                disponibles === 0 ||
                (seleccionadas.length >= 3 && !seleccionada);

              return (
                <button
                  key={actividad.id}
                  type="button"
                  aria-pressed={seleccionada}
                  disabled={deshabilitada || enviando || cargandoActividades}
                  onClick={() =>
                    seleccionarActividad(actividad.id)
                  }
                  className={`relative flex flex-col text-left min-w-0 p-[9px] border rounded-xl bg-white text-[#020100] font-['Poppins',sans-serif] cursor-pointer snap-start transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${seleccionada
                      ? "border-[#FF4700] outline-1 outline-[#FF4700] bg-[#fff4ee]"
                      : "border-[#dedede] hover:border-[#FF4700]"
                    }`}
                >

                  {/* IMAGEN */}
                  <div className="relative">

                    <img
                      src={actividad.imagen}
                      alt={actividad.nombre}
                      className="block w-full aspect-video object-cover rounded-lg"
                    />

                    {seleccionada && (
                      <span className="absolute top-2 right-2 flex items-center justify-center w-[25px] h-[25px] rounded-full bg-[#FF4700] text-[#020100]">
                        <Check size={16} />
                      </span>
                    )}

                  </div>

                  <h3 className="text-[13px] font-semibold leading-snug mt-2.5 mb-1.5">
                    {actividad.nombre}
                  </h3>

                  <p className="text-[11px] leading-relaxed text-[#666] mb-3.5 line-clamp-3">
                    {actividad.descripcion}
                  </p>

                  <div className="flex items-center justify-between flex-wrap gap-1.5 mt-auto text-[10px] text-[#666]">

                    <span>Plazas disponibles:</span>

                    <strong className="bg-[#fff0e9] text-[#a83000] px-2 py-1 rounded-md text-[11px]">
                      {disponibles}/{actividad.plazasTotales}
                    </strong>

                  </div>

                </button>
              );
            })}

          </div>

          <p className="text-xs text-[#666] mt-2.5">
            Desliza para descubrir más actividades →
          </p>

          {/* PRIVACIDAD */}
          <label className="flex items-start gap-2.5 text-[11px] text-[#555] mt-[22px] mb-[18px]">

            <input
              type="checkbox"
              name="privacidad"
              required
              className="w-4 h-4 shrink-0 accent-[#FF4700] cursor-pointer"
            />

            <span>
              He leído y acepto la política de privacidad
              para el tratamiento de mis datos. *
            </span>

          </label>

          {/* MENSAJES */}
          {error && (
            <p
              className="text-red-700 text-[13px] mb-3"
              role="alert"
            >
              {error}
            </p>
          )}

          {mensaje && (
            <p
              className="bg-emerald-50 text-green-800 rounded-lg p-3 text-[13px] mb-3"
              role="status"
            >
              {mensaje}
            </p>
          )}

          {/* ENVIAR */}
          <button
            type="submit"
            disabled={enviando || cargandoActividades || !!errorActividades}
            className="flex items-center justify-center gap-2 w-full bg-[#FF4700] text-[#020100] border-0 rounded-[7px] px-5 py-3 font-['Poppins',sans-serif] text-[15px] font-medium cursor-pointer hover:bg-[#FFA37F] transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
          >
            <Send size={17} />
            {enviando ? "Enviando..." : "Enviar solicitud"}
          </button>

        </form>

      </div>

    </section>
  );
}
