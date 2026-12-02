
import { useState } from "react";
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
import { activities } from "../data/activities";
import "../styles/formulario.css";

// Empresas de ejemplo.
// Pendiente del listado oficial.
const empresas = [
  "Accenture",
  "Microsoft",
  "Telefónica",
  "NTT DATA",
  "Capgemini",
  "Fundación Telefónica"
];

const normalizar = (texto) =>
  texto
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim()
    .replace(/\s+/g, " ");

export default function Formulario() {
  const location = useLocation();

  const actividadInicial = activities.find(
    (actividad) =>
      actividad.id === location.state?.actividadId &&
      actividad.plazasOcupadas < actividad.plazasTotales
  );

  const [empresa, setEmpresa] = useState("");
  const [otraEmpresa, setOtraEmpresa] = useState(false);
  const [nombreEmpresa, setNombreEmpresa] = useState("");

  const [seleccionadas, setSeleccionadas] = useState(
    actividadInicial ? [actividadInicial.id] : []
  );

  const [mensaje, setMensaje] = useState("");
  const [error, setError] = useState("");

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

  const enviarFormulario = (e) => {
    e.preventDefault();

    setError("");
    setMensaje("");

    if (seleccionadas.length < 1) {
      setError("Debes seleccionar al menos una actividad.");
      return;
    }

    const empresaIntroducida = otraEmpresa
      ? nombreEmpresa.trim()
      : empresa;

    if (!empresaIntroducida) {
      setError("Debes indicar tu empresa de procedencia.");
      return;
    }

    const empresaExistente = empresas.find(
      (item) =>
        normalizar(item) === normalizar(empresaIntroducida)
    );

    const datos = new FormData(e.currentTarget);

    const solicitud = {
      nombre: datos.get("nombre"),
      email: datos.get("email"),
      telefono: datos.get("telefono"),
      disponibilidad: datos.get("disponibilidad"),
      empresa: empresaExistente || empresaIntroducida,
      actividades: seleccionadas,
      privacidad: datos.get("privacidad") === "on"
    };

    // Pendiente: conectar con FastAPI.
    // Por ahora no se envían ni almacenan datos.

    setMensaje(
      "Formulario validado correctamente. Envío pendiente de conexión con el backend."
    );
  };

  return (
    <section className="volunteer-page">

      {/* ENCABEZADO */}

      <div className="volunteer-heading">
        <span className="volunteer-eyebrow">
          <HeartHandshake size={15} />
          Voluntariado en Factoría F5
        </span>

        <h1>Solicitud de voluntariado</h1>

        <p>
          Cuéntanos un poco sobre ti, elige las actividades
          que más te interesan, indícanos tu empresa y envía
          tu solicitud. ¡Nos encantará contar contigo!
        </p>
      </div>

      <div className="volunteer-container">

        {/* TARJETA INFORMATIVA */}

        <aside className="volunteer-sidebar">

          <div className="volunteer-icon">
            <HeartHandshake size={26} />
          </div>

          <h2>Únete a nuestro voluntariado</h2>

          <ul>
            {[
              "Comparte tu experiencia",
              "Acompaña al alumnado",
              "Impulsa la inclusión digital",
              "Forma parte de la comunidad Factoría F5"
            ].map((texto) => (
              <li key={texto}>
                <CheckCircle2 size={16} />
                <span>{texto}</span>
              </li>
            ))}
          </ul>

          <img
            src="/images/voluntariado-1.webp"
            alt="Personas colaborando en una actividad de voluntariado"
          />

        </aside>

        {/* FORMULARIO */}

        <form
          className="volunteer-form"
          onSubmit={enviarFormulario}
        >

          {/* DATOS PERSONALES */}

          <h2 className="volunteer-section-title">
            <User size={20} />
            Tus datos
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

            <div className="volunteer-field">
              <label htmlFor="nombre">
                Nombre completo *
              </label>

              <input
                id="nombre"
                name="nombre"
                type="text"
                placeholder="Ej. Laura Martínez Gómez"
                autoComplete="name"
                required
              />
            </div>

            <div className="volunteer-field">
              <label htmlFor="email">
                Correo electrónico *
              </label>

              <input
                id="email"
                name="email"
                type="email"
                placeholder="tu.nombre@ejemplo.es"
                autoComplete="email"
                required
              />
            </div>

            <div className="volunteer-field">
              <label htmlFor="telefono">
                Teléfono *
              </label>

              <input
                id="telefono"
                name="telefono"
                type="tel"
                placeholder="612 345 678"
                autoComplete="tel"
                required
              />
            </div>

            <div className="volunteer-field">
              <label htmlFor="disponibilidad">
                Disponibilidad *
              </label>

              <select
                id="disponibilidad"
                name="disponibilidad"
                required
              >
                <option value="">
                  Selecciona tu disponibilidad
                </option>
                <option value="Mañanas">Mañanas</option>
                <option value="Tardes">Tardes</option>
                <option value="Horario flexible">
                  Horario flexible
                </option>
              </select>
            </div>

          </div>

          {/* EMPRESA */}

          <h2 className="volunteer-section-title">
            <Briefcase size={20} />
            Empresa de procedencia *
          </h2>

          <div className="volunteer-field">

            <select
              aria-label="Empresa de procedencia"
              value={empresa}
              onChange={(e) => setEmpresa(e.target.value)}
              disabled={otraEmpresa}
              required={!otraEmpresa}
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

          </div>

          <div className="volunteer-other-company">

            <label>
              <input
                type="checkbox"
                checked={otraEmpresa}
                onChange={(e) => {
                  setOtraEmpresa(e.target.checked);
                  setEmpresa("");
                  setNombreEmpresa("");
                }}
              />

              Mi empresa no aparece en la lista
            </label>

            <input
              type="text"
              aria-label="Nombre de otra empresa"
              placeholder="Escribe tu empresa"
              value={nombreEmpresa}
              onChange={(e) =>
                setNombreEmpresa(e.target.value)
              }
              disabled={!otraEmpresa}
              required={otraEmpresa}
            />

          </div>

          {/* ACTIVIDADES */}

          <div className="volunteer-activities-heading">

            <h2 className="volunteer-section-title">
              <Layers size={20} />
              Actividades de tu interés
            </h2>

            <span className="volunteer-counter">
              Seleccionadas: {seleccionadas.length}/3
            </span>

          </div>

          <p className="volunteer-help">
            Elige entre 1 y 3 actividades en las que
            te gustaría colaborar.
          </p>

          <div className="volunteer-activities">

            {activities.map((actividad) => {

              const seleccionada = seleccionadas.includes(
                actividad.id
              );

              const disponibles = Math.max(
                0,
                actividad.plazasTotales -
                actividad.plazasOcupadas
              );

              return (
                <button
                  key={actividad.id}
                  type="button"
                  aria-pressed={seleccionada}
                  disabled={
                    disponibles === 0 ||
                    (seleccionadas.length >= 3 &&
                      !seleccionada)
                  }
                  onClick={() =>
                    seleccionarActividad(actividad.id)
                  }
                  className={`volunteer-activity-card ${
                    seleccionada ? "selected" : ""
                  }`}
                >

                  <div className="volunteer-card-image">

                    <img
                      src={actividad.imagen}
                      alt={actividad.nombre}
                    />

                    {seleccionada && (
                      <span className="volunteer-check">
                        <Check size={16} />
                      </span>
                    )}

                  </div>

                  <h3>{actividad.nombre}</h3>

                  <p>{actividad.descripcion}</p>

                  <div className="volunteer-card-capacity">

                    <span>Plazas disponibles:</span>

                    <strong>
                      {disponibles}/{actividad.plazasTotales}
                    </strong>

                  </div>

                </button>
              );
            })}

          </div>

          <p className="volunteer-help">
            Desliza para descubrir más actividades →
          </p>

          {/* PRIVACIDAD */}

          <label className="volunteer-privacy">

            <input
              type="checkbox"
              name="privacidad"
              required
            />

            <span>
              He leído y acepto la política de privacidad
              para el tratamiento de mis datos. *
            </span>

          </label>

          {error && (
            <p className="volunteer-error" role="alert">
              {error}
            </p>
          )}

          {mensaje && (
            <p className="volunteer-success" role="status">
              {mensaje}
            </p>
          )}

          <button
            type="submit"
            className="volunteer-submit"
          >
            <Send size={17} />
            Enviar solicitud
          </button>

        </form>

      </div>

    </section>
  );
}
