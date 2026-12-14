
import {
    Flag,
    Heart,
    Monitor,
    Globe,
    ExternalLink
} from "lucide-react";

import Carousel from "../../components/common/Carousel";

const values = [
    {
        icon: Flag,
        title: "Nuestra misión",
        description:
            "Impulsar una transformación digital justa en la que ninguna persona quede atrás por su origen, género, edad o situación socioeconómica, abriendo caminos reales hacia el empleo tecnológico."
    },
    {
        icon: Heart,
        title: "Nuestros valores",
        description:
            "Creemos en la solidaridad, la diversidad, la autonomía en el aprendizaje y la colaboración abierta entre comunidad educativa, empresas y personas voluntarias."
    },
    {
        icon: Monitor,
        title: "Inclusión digital",
        description:
            "Trabajamos cada día para reducir la brecha digital mediante formación intensiva, gratuita y orientada a la práctica, acompañada de competencias profesionales para el entorno laboral actual."
    },
    {
        icon: Globe,
        title: "Impacto social",
        description:
            "Cada persona que accede a una oportunidad laboral en tecnología transforma su proyecto de vida, fortalece su entorno cercano y contribuye a construir equipos técnicos más representativos de la sociedad."
    }
];

export default function AboutUs() {
    return (
        <>
            <section className="wrap about">

                {/* QUIÉNES SOMOS */}

                <h1>Quiénes somos</h1>

                <div className="about-grid">
                    <div className="about-description">

                        <p className="about-highlight">
                            Factoría F5 es la primera red de escuelas
                            digitales inclusivas, gratuitas y solidarias,
                            comprometida con el acceso equitativo a las
                            profesiones tecnológicas.
                        </p>

                        <p>
                            Formamos a personas en situación de
                            vulnerabilidad o desempleo mediante pedagogías
                            activas y aprendizaje entre pares, conectando
                            el talento diverso con las necesidades reales
                            del sector digital.
                        </p>

                        <a
                            className="about-button"
                            href="https://www.factoriaf5.org"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            Visitar web oficial de Factoría F5
                            <ExternalLink size={16} />
                        </a>

                    </div>

                    <img
                        src="/images/voluntariado-3.webp"
                        alt="Escena ilustrativa de acompañamiento profesional"
                    />
                </div>

                {/* MISIÓN Y VALORES */}

                <div className="values">
                    {values.map(({ icon: Icon, title, description }) => (
                        <article className="tile" key={title}>
                            <Icon size={25} aria-hidden="true" />
                            <h3>{title}</h3>
                            <p>{description}</p>
                        </article>
                    ))}
                </div>

                {/* CONTACTO */}

                <section id="contacto" className="contact">

                    <h2>Contacto</h2>

                    <div className="contact-grid">

                        <div className="contact-information">

                            <h3>Leire García Soriano</h3>

                            <p className="contact-position">
                                Project Manager Programas Corporativos
                            </p>

                            <div className="contact-details">
                                <p>Escuela Madrid</p>

                                <a href="tel:+34692560408">
                                    692 56 04 08
                                </a>

                                <a
                                    href="https://www.factoriaf5.org"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    www.factoriaf5.org
                                </a>
                            </div>

                        </div>

                        <img
                            src="/images/leire-garcia-factoria-f5.jpg"
                            alt="Leire García Soriano"
                            className="contact-photo"
                        />

                    </div>

                </section>

            </section>

            {/* CARRUSEL */}

            <div className="about-carousel">
                <Carousel />
            </div>
        </>
    );
}
