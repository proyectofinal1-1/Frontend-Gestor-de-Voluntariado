import { Link } from "react-router-dom";
import {
  Code,
  Users,
  ClipboardList,
  MailCheck,
  HandHeart,
  ArrowRight,
} from "lucide-react";

import Carousel from "../../components/common/Carousel";
import ActivityCard from "../../components/activities/ActivityCard";
import { activities } from "../../data/activities";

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

      {/* Actividades destacadas */}
      <section className="wrap upcoming">
        <div className="section-head">
          <div>
            <h2>Próximas actividades</h2>

            <p>
              Descubre las diferentes formas de colaborar
              en nuestro programa de voluntariado corporativo.
            </p>
          </div>

          <Link className="accent" to="/actividades">
            Ver todas las actividades →
          </Link>
        </div>

        <div className="grid grid-cols-3 items-stretch gap-6 max-lg:grid-cols-2 max-sm:grid-cols-1">
          {activities.slice(0, 3).map((activity) => (
            <ActivityCard
              key={activity.id}
              activity={activity}
            />
          ))}
        </div>
      </section>
    </>
  );
}