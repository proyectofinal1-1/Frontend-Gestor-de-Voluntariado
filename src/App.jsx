import { Routes, Route } from 'react-router-dom';
import PublicLayout from './components/layout/PublicLayout';
import AdminLayout from './components/layout/AdminLayout';

import Home from "./pages/public/Home";
import Activities from "./pages/public/Activities";
import AboutUs from "./pages/public/AboutUs";
import Formulario from "./pages/public/Formulario";

import Dashboard from "./pages/admin/Dashboard";
import Solicitudes from "./pages/admin/Solicitudes";
import Voluntarios from "./pages/admin/Voluntarios";
import GestionActividades from "./pages/admin/GestionActividades";
import DetalleActividad from "./pages/admin/DetalleActividad";
import Estadisticas from './pages/admin/Estadisticas';
import LoginAdmin from './pages/admin/LoginAdmin';

import ScrollToTop from './components/layout/ScrollToTop';
import Seleccionados from "./pages/public/Selection";

export default function App() {

  return (
    <>
      <ScrollToTop />

      <Routes>

        {/* PÁGINAS PÚBLICAS */}
        <Route element={<PublicLayout />}>
          <Route index element={<Home />} />
          <Route path="actividades" element={<Activities />} />
          <Route path="sobre-nosotros" element={<AboutUs />} />
          <Route path="formulario" element={<Formulario />} />
          <Route path="seleccionados" element={<Seleccionados />} />
        </Route>

        {/* LOGIN ADMINISTRADOR */}
        <Route path="admin/login" element={<LoginAdmin />} />

        {/* PANEL ADMINISTRADOR */}
        <Route path="admin" element={<AdminLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="solicitudes" element={<Solicitudes />} />
          <Route path="voluntarios" element={<Voluntarios />} />
          <Route path="actividades" element={<GestionActividades />} />
          <Route path="actividades/:id" element={<DetalleActividad />} />
          <Route path="estadisticas" element={<Estadisticas />} />
        </Route>

      </Routes>
    </>
  );
}
