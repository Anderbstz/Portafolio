"use client";
import React, { useEffect } from 'react';

const logo = "/NuitCod.png";
const foto = "/Ander_Foto.jpg";
const proyecto = "/Proyecto.jpeg";
const podio = "/Podio_PeruHubDigital.jpg";
const certificado = "/Certificado_PeruHubDigital.png";

const Portfolio = () => {
  useEffect(() => {
    if (!window.location.hash) {
      window.location.hash = "#inicio";
    }
  }, []);

  return (
    <div className="portfolio-content">
      {/* NAVBAR */}
      <header className="navbar">
        <div className="nav-left">
          <img src={logo} alt="Logo" className="brand-logo" />
          <span>NuitCod</span>
        </div>

        <nav className="nav-links">
          <a href="#inicio">Inicio</a>
          <a href="#proyectos">Proyectos</a>
          <a href="#experiencia">Experiencia</a>
          <a href="#logros">Logros</a>
          <a href="#skills">Skills</a> 
          <a href="#contacto">Contacto</a>
        </nav>

        <div className="nav-icons">
          <a href="https://www.linkedin.com/in/anderbstz/" target="_blank" rel="noopener noreferrer">
            <i className="fa-brands fa-linkedin"></i>
          </a>
          <a href="https://github.com/anderbstz" target="_blank" rel="noopener noreferrer">
            <i className="fa-brands fa-github"></i>
          </a>
        </div>
      </header>

      {/* HERO SECTION */}
      <section className="hero-section" id="inicio">
        <div className="hero-box">

          {/* TEXTO A LA IZQUIERDA */}
          <div className="hero-content">
            <h1 className="hero-title">
              Hola, soy <span className="primary">Ander</span>
            </h1>

            <h3 className="hero-subtitle">
              Desarrollador <span className="highlight">Fullstack</span>
            </h3>

            <p className="hero-description">
              Tengo un año de experiencia como desarrollador web, mientras voy aprendiendo cosas nuevas.
              Especializado en crear soluciones web robustas, accesibles y escalables.
              Apasionado más por el Backend y el trabajo en equipo.
              <br /><br /><br />
              Tu puedes ser lo que quieras ser :).
            </p>

            {/* BUTTONS */}
            <div className="hero-buttons">
              <a href="https://www.linkedin.com/in/anderbstz/" className="btn-icon" target="_blank">
                <i className="fa-brands fa-linkedin"></i> LinkedIn
              </a>

              <a href="https://github.com/anderbstz" className="btn-icon" target="_blank">
                <i className="fa-brands fa-github"></i> GitHub
              </a>

              <a href="/CV.pdf" className="btn-icon" download>
                <i className="fa-solid fa-file"></i> Curriculum
              </a>
            </div>
          </div>

          {/* FOTO A LA DERECHA */}
          <div className="hero-avatar">
            <img 
              src={foto} 
              alt="Foto de Ander"
            />
          </div>

        </div>
      </section>

      {/* PROYECTOS */}
      <section id="proyectos" className="section">
        <h2>Mis <span className="mark">Proyectos</span></h2>

        <div className="projects-grid">
          <div className="project-card">
            <img src={proyecto} alt="Proyecto" />
          </div>
        </div>
      </section>


      {/* EXPERIENCIA */}
      <section id="experiencia" className="section">
        <h2>Mi <span className="mark">Experiencia</span></h2>
        
        <div className="experience-grid">
          {/* Proyecto 1 */}
          <div className="experience-card">
            <h3>Proyecto Monasterio Santa Teresa</h3>
            <p className="role">Diseñador UX/UI · Figma</p>
            <p className="location">Arequipa, Perú · Julio 2024 – Agosto 2024</p>
            <ul>
              <li>Diseño y prototipado de más de 20 pantallas en Figma.</li>
              <li>Enfoque en experiencia de usuario, flujo de navegación y coherencia visual.</li>
              <li>Entrega del diseño final con guías de estilo y estructura de componentes.</li>
            </ul>
          </div>

          {/* Proyecto 2 */}
          <div className="experience-card">
            <h3>Proyecto: Figaro</h3>
            <p className="role">Diseñador y Desarrollador de Software</p>
            <p className="location">Arequipa, Perú · Mayo 2025 – Junio 2025</p>
            <ul>
              <li>Levantamiento y análisis de requerimientos junto al cliente.</li>
              <li>Modelado del sistema mediante diagramas UML (casos de uso, clases y secuencia).</li>
              <li>Diseño de interfaz de toda la aplicación en Figma (UI/UX).</li>
              <li>Implementación del Backend y documentación técnica completa.</li>
            </ul>
          </div>

          {/* Proyecto 3 */}
          <div className="experience-card">
            <h3>Proyecto: BlindForge</h3>
            <p className="role">Desarrollador Unity, ESP32, IoT</p>
            <p className="location">Arequipa, Perú · Septiembre 2025 – Actualidad</p>
            <ul>
              <li>Desarrollo de un videojuego accesible para personas con discapacidad visual en Unity.</li>
              <li>Programación del juego con integración de retroalimentación háptica y auditiva.</li>
              <li>Backend desarrollado en NODE-RED (red de flujos).</li>
              <li>Frontend web desarrollado en dashboard de NODE-RED.</li>
              <li>Creación de guantes hápticos inteligentes con ESP32, sensores de flexión, fuerza y módulos vibratorios.</li>
              <li>Documentación técnica del sistema.</li>
              <li>Documentación técnica del sistema.</li>
            </ul>
          </div>

          {/* Proyecto 4 */}
          <div className="experience-card">
            <h3>Proyecto: SeelTgc</h3>
            <p className="role">Desarrollador Full Stack · Django, React, SQLite</p>
            <p className="location">Arequipa, Perú · Octubre – Diciembre 2025</p>
            <ul>
              <li>Análisis de requerimientos.</li>
              <li>Modelado del sistema mediante diagramas UML (casos de uso, clases y secuencia).</li>
              <li>Diseño de interfaz de toda la aplicación en Figma (UI/UX).</li>
              <li>Implementación del Backend y documentación técnica completa.</li>
              <li>Implementación del Frontend y documentación técnica completa.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* LOGROS */}
      <section id="logros" className="section">
        <h2>Mis <span className="mark">Logros</span></h2>

        <p>
          Logré Segundo lugar en la Hackathon de PerúHubDigital{" "}
          <a 
            href="https://www.linkedin.com/posts/peru-hub-digital_peruhubdigitaluniversitario-phdu-ciberseguridad-activity-7399105719624445953-PI8I"
            target="_blank"
            rel="noopener noreferrer"
          >
            PeruHubDigital
          </a>
        </p>

        {/* UN SOLO GRID */}
        <div className="projects-grid">
          <div className="project-card">
            <img src={podio} alt="Podio" />
          </div>

          <div className="project-card">
            <img 
              src={certificado} 
              alt="Certificado"
              className="img-certificado"
            />
          </div>
        </div>

      </section>


      {/* SKILLS */}
      <section id="skills" className="section">
        <h2>Mis <span className="mark">Skills</span></h2>
        <div className="skills-grid">
          <div className="skill-card">
            <h3>Backend</h3>
            <div className="icons-row">
              <span className="icon-badge"><i className="devicon-php-plain colored"></i></span>
              <span className="icon-badge"><i className="devicon-python-plain colored"></i></span>
              <span className="icon-badge"><i className="devicon-java-plain colored"></i></span>
              <span className="icon-badge"><i className="devicon-laravel-plain colored"></i></span>
            </div>
          </div>

          <div className="skill-card">
            <h3>Frontend</h3>
            <div className="icons-row">
              <span className="icon-badge"><i className="devicon-javascript-plain colored"></i></span>
              <span className="icon-badge"><i className="devicon-react-original colored"></i></span>
              <span className="icon-badge"><i className="devicon-tailwindcss-original colored"></i></span>
            </div>
          </div>

          <div className="skill-card">
            <h3>Herramientas</h3>
            <div className="icons-row">
              <span className="icon-badge"><i className="devicon-git-plain colored"></i></span>
              <span className="icon-badge"><i className="devicon-figma-plain colored"></i></span>
              <span className="icon-badge"><i className="devicon-docker-plain colored"></i></span>
            </div>
          </div>

          <div className="skill-card">
            <h3>Aprendiendo</h3>
            <div className="icons-row">
              <span className="icon-badge"><i className="devicon-spring-plain colored"></i></span>
              <span className="icon-badge"><i className="devicon-react-original colored"></i></span>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACTO */}
      <section id="contacto" className="section">
        <h2>Mis <span className="mark">Contactos</span></h2>
        <div className="contact-buttons">
          <a href="mailto:anderbstz@gmail.com" className="btn-icon">
            <i className="fa-solid fa-envelope"></i> anderbstz@gmail.com
          </a>
          <a href="https://www.instagram.com/anderbstz/" className="btn-icon"><i className="fa-brands fa-instagram"></i> Instagram</a>
          <a href="https://www.facebook.com/ithalo.bustamantetorres" className="btn-icon"><i className="fa-brands fa-facebook"></i> Facebook</a>
          <a href="https://x.com/sdpander" className="btn-icon"><i className="fa-brands fa-x-twitter"></i> X</a>
          <a href="https://www.tiktok.com/@anderbstz" className="btn-icon"><i className="fa-brands fa-tiktok"></i> TikTok</a>
        </div>
      </section>
      
    </div>
  );
}

export default Portfolio;
