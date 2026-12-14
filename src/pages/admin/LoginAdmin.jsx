
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const API_URL = (
  import.meta.env.VITE_API_URL ||
  "https://api-gestor-de-voluntariado.onrender.com"
).replace(/\/$/, "");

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

      const response = await fetch(`${API_URL}/estadisticas/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          email,
          password
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || 'Error al iniciar sesión.');
      }

      // Guardar el correo de la sesión actual
      sessionStorage.setItem('adminEmail', data.email);

      // Notificar a la aplicación
      if (onLoginExitoso) {
        onLoginExitoso(data);
      }

      // Ir a estadísticas
      navigate('/admin/estadisticas');

    } catch (err) {
      setError(err.message);
    } finally {
      setCargando(false);
    }
  };

  return (
    <div style={{
      maxWidth: '400px',
      margin: '60px auto',
      padding: '24px',
      borderRadius: '8px',
      boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
      background: '#fff'
    }}>

      <h2 style={{
        marginBottom: '20px',
        textAlign: 'center'
      }}>
        Acceso Administrador
      </h2>

      <form
        onSubmit={handleLogin}
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '16px'
        }}
      >

        <div>
          <label style={{ display: 'block', marginBottom: '6px' }}>
            Correo electrónico
          </label>

          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            placeholder="admin@ejemplo.com"
            style={{
              width: '100%',
              padding: '10px',
              borderRadius: '6px',
              border: '1px solid #ccc'
            }}
          />
        </div>

        <div>
          <label style={{ display: 'block', marginBottom: '6px' }}>
            Contraseña
          </label>

          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            placeholder="••••••••"
            style={{
              width: '100%',
              padding: '10px',
              borderRadius: '6px',
              border: '1px solid #ccc'
            }}
          />
        </div>

        {error && (
          <p style={{
            color: 'red',
            fontSize: '14px',
            margin: 0
          }}>
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={cargando}
          style={{
            padding: '12px',
            borderRadius: '6px',
            border: 'none',
            background: '#4F46E5',
            color: '#fff',
            fontWeight: 'bold',
            cursor: cargando ? 'not-allowed' : 'pointer'
          }}
        >
          {cargando ? 'Verificando...' : 'Entrar como Admin'}
        </button>

      </form>
    </div>
  );
}
