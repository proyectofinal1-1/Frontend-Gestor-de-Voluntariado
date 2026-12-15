# Gestor de Voluntariado – Factoría F5

<p align="center">
  <img src="public/logos/logo-naranja.webp" alt="Factoría F5" width="180" />
</p>

<p align="center">
  Plataforma web para la gestión de actividades, solicitudes y participación en programas de voluntariado de Factoría F5.
</p>

<p align="center">
  <a href="https://frontend-gestor-de-voluntariado.vercel.app/">
    Ver aplicación desplegada
  </a>
</p>

---

## 📌 Descripción del proyecto

El **Gestor de Voluntariado de Factoría F5** es una aplicación web desarrollada para facilitar la organización y gestión de actividades de voluntariado.

La plataforma cuenta con dos espacios diferenciados:

- **Web pública:** dirigida a las personas interesadas en participar en actividades de voluntariado. Permite conocer la organización, consultar actividades, enviar solicitudes y comprobar su estado.
- **Panel de administración:** permite gestionar las actividades, solicitudes, voluntarios, asistencia y estadísticas desde un único espacio.

El objetivo es centralizar la información y facilitar la comunicación y coordinación entre Factoría F5 y las personas voluntarias.

## ✨ Funcionalidades principales

### 🌐 Web pública

- **Inicio:** presentación de Factoría F5 y acceso a las principales secciones de la plataforma.
- **Sobre nosotros:** información sobre la organización y su actividad.
- **Actividades:** catálogo de actividades con información detallada, imágenes, fechas, modalidad, ubicación y plazas disponibles.
- **Formulario de voluntariado:** permite registrar solicitudes, indicar los datos personales y la empresa de procedencia, describir habilidades y seleccionar hasta tres actividades de interés.
- **Consulta de solicitudes:** permite consultar el estado de las candidaturas introduciendo el correo electrónico y el nombre del solicitante.
- **Chatbot:** asistente para responder consultas de los usuarios.

### 🔐 Panel de administración

- **Dashboard:** resumen general de la actividad de voluntariado, solicitudes, voluntarios y plazas disponibles.
- **Gestión de solicitudes:** consulta, búsqueda, filtrado y actualización del estado de las candidaturas (pendiente, aceptada o denegada).
- **Gestión de voluntarios:** consulta de voluntarios registrados, búsqueda, filtrado por empresa y visualización de sus datos.
- **Gestión de actividades:** creación, edición y eliminación de actividades, gestión de plazas y asignación de clases.
- **Detalle de actividad:** consulta de participantes y seguimiento de asistencia.
- **Gestión de asistencia:** registro del estado de asistencia y de las horas realizadas por los voluntarios.
- **Estadísticas:** visualización de datos de participación, horas realizadas y actividades completadas mediante tarjetas, gráficos y tablas.
- **Certificados:** generación y descarga de certificados de participación en formato PDF.

## 🛠️ Tecnologías utilizadas

| Tecnología | Aplicación |
|---|---|
| React 19 | Desarrollo de interfaces y componentes. |
| JavaScript | Lógica y funcionalidad de la aplicación. |
| Vite 6 | Entorno de desarrollo y compilación. |
| Tailwind CSS 4 | Estilos y diseño responsive. |
| React Router DOM | Navegación entre páginas. |
| Lucide React | Iconografía. |
| Recharts | Gráficos y visualización de estadísticas. |
| jsPDF | Generación de certificados PDF. |
| Fetch API | Comunicación con el backend. |
| Git y GitHub | Control de versiones y trabajo colaborativo. |
| Vercel | Despliegue del frontend. |
| Render | Alojamiento de la API. |

## 📁 Estructura del proyecto

```text
Frontend-Gestor-de-Voluntariado/
│
├── public/
│   ├── images/
│   │   ├── certificados e imágenes de voluntariado
│   │   └── imágenes de certificaciones
│   │
│   └── logos/
│       ├── logo-blanco.webp
│       └── logo-naranja.webp
│
├── src/
│   │
│   ├── components/
│   │   ├── activities/
│   │   ├── admin/
│   │   │   ├── actividades/
│   │   │   ├── dashboard/
│   │   │   ├── estadisticas/
│   │   │   ├── solicitudes/
│   │   │   └── voluntarios/
│   │   ├── chatbot/
│   │   ├── common/
│   │   └── layout/
│   │
│   ├── context/
│   │   └── VoluntariadoContext.jsx
│   │
│   ├── data/
│   │   ├── activities.js
│   │   ├── empresas.js
│   │   ├── opcionesActividades.js
│   │   └── solicitudes.js
│   │
│   ├── hooks/
│   │   └── useEstadisticas.js
│   │
│   ├── pages/
│   │   ├── admin/
│   │   │   ├── Dashboard.jsx
│   │   │   ├── DetalleActividad.jsx
│   │   │   ├── Estadisticas.jsx
│   │   │   ├── GestionActividades.jsx
│   │   │   ├── LoginAdmin.jsx
│   │   │   ├── Solicitudes.jsx
│   │   │   └── Voluntarios.jsx
│   │   │
│   │   └── public/
│   │       ├── AboutUs.jsx
│   │       ├── Activities.jsx
│   │       ├── Formulario.jsx
│   │       ├── Home.jsx
│   │       └── Selection.jsx
│   │
│   ├── services/
│   │   ├── api.js
│   │   ├── chatbotService.js
│   │   ├── estadisticasService.js
│   │   └── voluntariadoService.js
│   │
│   ├── styles/
│   │   └── global.css
│   │
│   ├── utils/
│   │   ├── adapters.js
│   │   ├── adminFormStyles.js
│   │   ├── estados.js
│   │   ├── fecha.js
│   │   ├── generateCertificate.js
│   │   └── text.js
│   │
│   ├── App.jsx
│   └── main.jsx
│
├── index.html
├── package.json
├── package-lock.json
├── vercel.json
├── vite.config.js
└── README.md
```

## ⚙️ Instalación y ejecución

### Requisitos previos

- Node.js
- npm
- Git

### 1. Clonar el repositorio

```bash
git clone https://github.com/proyectofinal1-1/Frontend-Gestor-de-Voluntariado.git
```

### 2. Acceder al proyecto

```bash
cd Frontend-Gestor-de-Voluntariado
```

### 3. Instalar las dependencias

```bash
npm install
```

### 4. Configurar las variables de entorno

Crear un archivo `.env` en la raíz del proyecto y configurar la dirección de la API:

```env
VITE_API_URL=URL_DE_TU_API
```

La aplicación utiliza esta variable para establecer la comunicación con el backend.

### 5. Iniciar el servidor de desarrollo

```bash
npm run dev
```

La aplicación estará disponible normalmente en:

```text
http://localhost:5173
```

## 📦 Scripts disponibles

| Comando | Descripción |
|---|---|
| `npm run dev` | Inicia el servidor de desarrollo. |
| `npm run build` | Genera la versión de producción. |
| `npm run preview` | Previsualiza la versión compilada. |

## 🔗 Despliegue

El frontend está publicado en Vercel:

**[Gestor de Voluntariado – Factoría F5](https://frontend-gestor-de-voluntariado.vercel.app/)**

El backend está alojado en Render y la comunicación entre ambas partes se realiza mediante peticiones HTTP a la API, configurada a través de `VITE_API_URL`.

## 👥 Participantes

Este proyecto fue desarrollado gracias a la colaboración de:

- **Emiliano**
- **Oscar**
- **Paula**
- **Kritzia**
- **Jonatan**

---

<p align="center">
  Desarrollado con ❤️ para Factoría F5.
</p>
