
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Mail, Lock, ArrowRight } from 'lucide-react';

import { iniciarSesionAdmin } from '../../services/estadisticasService';
import Footer from '../../components/layout/Footer';

export default function LoginAdmin({ onLoginExitoso }) {
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const [cargando, setCargando] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();

    setCargando(true);
    setError(null);

    try {
      const data = await iniciarSesionAdmin({
        email,
        password
      });

      sessionStorage.setItem('adminEmail', data.email);

      if (onLoginExitoso) {
        onLoginExitoso(data);
      }

      navigate('/admin/estadisticas');

    } catch (err) {
      setError(err.message);
    } finally {
      setCargando(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FFF9F5]">

      {/* CABECERA */}
      <header className="bg-white border-b border-gray-100 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <img
            src="/logos/logo-naranja.webp"
            alt="Factoría F5"
            className="w-36 md:w-44 h-auto object-contain"
          />

          <a
            href="/"
            className="text-sm md:text-base font-semibold text-[#1A1A1A] hover:text-[#FF4700] transition-colors"
          >
            Volunteer
          </a>
        </div>
      </header>

      {/* CONTENIDO PRINCIPAL */}
      <main className="flex-1 flex items-center justify-center px-5 py-14">

        <div className="w-full max-w-md">

          <div className="bg-white rounded-2xl shadow-lg border border-[#F1E8E2] p-7 md:p-9">

            {/* ICONO */}
            <div className="w-14 h-14 rounded-full bg-[#FFF0E8] flex items-center justify-center mx-auto mb-5">
              <Lock size={25} className="text-[#FF4700]" />
            </div>

            <div className="text-center mb-8">
              <p className="text-[#FF4700] text-xs font-bold uppercase tracking-[0.18em] mb-2">
                Área privada
              </p>

              <h1 className="text-2xl md:text-3xl font-bold text-[#1A1A1A]">
                Acceso administrador
              </h1>

              <p className="text-gray-500 text-sm mt-2">
                Introduce tus credenciales para acceder al panel de gestión.
              </p>
            </div>

            <form onSubmit={handleLogin} className="flex flex-col gap-5">

              {/* CORREO */}
              <div>
                <label className="block text-sm font-semibold text-[#333333] mb-2">
                  Correo electrónico
                </label>

                <div className="relative">
                  <Mail
                    size={18}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                  />

                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    placeholder="admin@ejemplo.com"
                    className="w-full border border-gray-200 rounded-lg pl-10 pr-4 py-3 outline-none transition focus:border-[#FF4700] focus:ring-2 focus:ring-[#FF4700]/10"
                  />
                </div>
              </div>

              {/* CONTRASEÑA */}
              <div>
                <label className="block text-sm font-semibold text-[#333333] mb-2">
                  Contraseña
                </label>

                <div className="relative">
                  <Lock
                    size={18}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                  />

                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    placeholder="Introduce tu contraseña"
                    className="w-full border border-gray-200 rounded-lg pl-10 pr-4 py-3 outline-none transition focus:border-[#FF4700] focus:ring-2 focus:ring-[#FF4700]/10"
                  />
                </div>
              </div>

              {/* ERROR */}
              {error && (
                <p className="text-red-600 bg-red-50 border border-red-100 rounded-lg p-3 text-sm">
                  {error}
                </p>
              )}

              {/* BOTÓN */}
              <button
                type="submit"
                disabled={cargando}
                className="w-full flex items-center justify-center gap-2 bg-[#FF4700] hover:bg-[#E64000] disabled:opacity-60 text-white font-bold py-3.5 rounded-lg transition-all shadow-md shadow-orange-200"
              >
                {cargando ? 'Verificando...' : 'Entrar como administrador'}

                {!cargando && <ArrowRight size={18} />}
              </button>

            </form>

          </div>

          <p className="text-center text-gray-500 text-xs mt-6">
            Acceso exclusivo para el equipo administrador.
          </p>

        </div>
      </main>

      {/* FOOTER ORIGINAL */}
      <Footer mostrarCertificaciones={false} />

    </div>
  );
}
