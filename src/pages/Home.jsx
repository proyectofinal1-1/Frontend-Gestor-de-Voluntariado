
import { Link } from "react-router-dom";
import {
  Code,
  Users,
  ClipboardList,
  MailCheck,
  HandHeart,
  CalendarDays,
  MapPin,
  ArrowRight,
} from "lucide-react";

import Carousel from "../components/Carousel";

const activities = [
  {
    id: 1,
    name: "Mentorías tecnológicas",
    date: "18 de abril · 17:00 h",
    place: "Campus Madrid / Online",
    desc: "Acompañamiento personalizado a estudiantes de bootcamp en buenas prácticas de programación y resolución de dudas técnicas.",
    capacity: 8,
    occupied: 1,
    photo: 1,
  },
  {
    id: 2,
    name: "Masterclass de React",
    date: "24 de abril · 18:00 h",
    place: "Online en directo",
    desc: "Sesión práctica sobre arquitectura de componentes, hooks y gestión de estado en aplicaciones web modernas.",
    capacity: 4,
    occupied: 1,
    photo: 2,
  },
  {
    id: 3,
    name: "Simulación de entrevistas laborales",
    date: "2 de mayo · 16:30 h",
    place: "Campus Barcelona / Online",
    desc: "Entrevistas de prueba con feedback constructivo para preparar procesos de selección junior.",
    capacity: 10,
    occupied: 0,
    photo: 3,
  },
];

export default function Home() {
  return (
    <>
      {/* Hero principal */}
      <section className="wrap hero">
        <div>
          <span className="eyebrow">
            #IMPULSAMOSTALENTODIGITAL
          </span>

          <h1>
            Comparte tu talento.
            <br />
            Transforma el futuro
          </h1>

          <p>
            Tu tiempo y tus conocimientos pueden abrir nuevas
            oportunidades. Acompaña a personas que están dando
            sus primeros pasos en el sector tecnológico.
          </p>

          <div className="actions">
            <Link className="btn" to="/formulario">
              Quiero ser voluntario/a
            </Link>

            <Link className="outline" to="/actividades">
              Explorar actividades
            </Link>
          </div>
        </div>

        <img
          src="/images/voluntariado-1.webp"
          alt="Profesionales colaborando en un entorno educativo"
        />
      </section>

      {/* Carrusel de fotografías */}
      <Carousel />

      {/* Nuestro voluntariado */}
      <section className="wrap intro">
        <div>
          <h2>Nuestro voluntariado</h2>

          <p>
            El programa de voluntariado tecnológico de Factoría F5
            conecta a profesionales en activo con estudiantes de
            nuestras escuelas digitales inclusivas.
          </p>

          <p>
            A través de mentorías, talleres prácticos y orientación
            laboral, contribuimos a derribar barreras de acceso al
            empleo tecnológico y a construir una industria más
            diversa y solidaria.
          </p>

          <Link className="accent" to="/sobre-nosotros">
            Conoce más sobre Factoría F5 →
          </Link>
        </div>

        <article className="tile">
          <Code />
          <h3>Aprendizaje práctico</h3>

          <p>
            Compartimos experiencia real de empresa mediante
            sesiones técnicas, revisión de proyectos y simulación
            de entrevistas.
          </p>
        </article>

        <article className="tile">
          <Users />
          <h3>Inclusión digital real</h3>

          <p>
            Acompañamos a personas para que encuentren en la
            tecnología un camino profesional sostenible.
          </p>
        </article>

        <div className="intro-decoration" aria-hidden="true">
          <span></span>
          <span></span>
          <span></span>
        </div>
      </section>

      {/* Cómo participar */}
      <section className="steps">
        <div className="wrap">
          <h2>Cómo participar</h2>

          <p>
            Unirte al equipo de voluntariado es un proceso
            sencillo y acompañado por nuestra coordinación.
          </p>

          <div className="three">
            <Link
              className="step step-link"
              to="/formulario"
            >
              <ClipboardList />

              <h3>Completa el formulario</h3>

              <p>
                Déjanos tus datos y selecciona las actividades
                en las que te gustaría colaborar.
              </p>

              <span className="step-cta">
                Inscribirme <ArrowRight size={18} />
              </span>
            </Link>

            <article className="step">
              <MailCheck />

              <h3>
                Espera la aceptación de tu solicitud
              </h3>

              <p>
                La responsable del programa revisará tu
                solicitud y se pondrá en contacto contigo.
              </p>
            </article>

            <article className="step">
              <HandHeart />

              <h3>
                Participa en las actividades asignadas
              </h3>

              <p>
                Súmate a mentorías, masterclasses o
                simulaciones de entrevistas.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Próximas actividades */}
      <section className="wrap upcoming">
        <div className="section-head">
          <div>
            <h2>Próximas actividades</h2>

            <p>
              Descubre las sesiones en las que podrás colaborar
              una vez aceptada tu solicitud.
            </p>
          </div>

          <Link className="accent" to="/actividades">
            Ver todas las actividades →
          </Link>
        </div>

        <div className="three">
          {activities.map((activity) => (
            <article className="activity" key={activity.id}>
              <img
                src={`/images/voluntariado-${activity.photo}.webp`}
                alt="Escena ilustrativa de voluntariado tecnológico"
                loading="lazy"
              />

              <div className="activity-body">
                <h3>{activity.name}</h3>

                <small>
                  <CalendarDays /> {activity.date}
                </small>

                <small>
                  <MapPin /> {activity.place}
                </small>

                <p>{activity.desc}</p>

                <div className="activity-bottom">
                  <div className="capacity">
                    <Users size={17} />

                    <span>Plazas ocupadas:</span>

                    <strong className="capacity-count">
                      {activity.occupied}/{activity.capacity}
                    </strong>
                  </div>

                  <Link className="btn" to="/actividades">
                    Ver detalles
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
