
import { useState } from "react";
import { Search, ClipboardCheck } from "lucide-react";
import { API_URL } from "../../services/api.js";
export default function Seleccionados() {
    const [email, setEmail] = useState("");
    const [nombre, setNombre] = useState("");
    const [mensaje, setMensaje] = useState("");

    const consultarSolicitud = async (e) => {
        e.preventDefault();

        setMensaje("Consultando solicitud...");

        try {
            const response = await fetch(
                `${API_URL}/enrollments/consultar`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        email,
                        nombre
                    })
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.detail || "No se pudo consultar la solicitud.");
            }

            setMensaje(
                data.map((solicitud) => {
                    const estado = {
                        pending: "Pendiente",
                        accepted: "Aceptada",
                        denied: "Rechazada"
                    };

                    return `${solicitud.actividad}: ${estado[solicitud.estado] || solicitud.estado}`;
                }).join("\n")
            );

        } catch (error) {
            setMensaje(error.message);
        }
    };
    return (
        <section className="max-w-[1200px] mx-auto px-6 py-16 md:py-24 font-['Poppins',sans-serif] text-[#020100]">

            {/* ENCABEZADO */}
            <div className="text-center max-w-[700px] mx-auto mb-12">

                <div className="inline-flex items-center gap-2 bg-[#fff0e9] text-[#a83000] rounded-full px-4 py-2 text-xs font-medium mb-4">
                    <ClipboardCheck size={16} />
                    Seguimiento de voluntariado
                </div>

                <h1 className="text-3xl md:text-4xl font-bold mb-4">
                    Consulta tu solicitud
                </h1>

                <p className="text-sm md:text-base leading-relaxed text-[#666]">
                    ¿Has enviado tu solicitud de voluntariado?
                    Introduce tus datos para consultar el estado de tu candidatura.
                </p>

            </div>

            {/* FORMULARIO */}
            <div className="max-w-[600px] mx-auto border border-[#dedede] rounded-2xl p-6 md:p-10 shadow-sm bg-white">

                <h2 className="text-xl md:text-2xl font-bold mb-3">
                    Estado de tu solicitud
                </h2>

                <p className="text-sm text-[#666] mb-8">
                    Introduce el correo electrónico y el nombre
                    con los que registraste tu solicitud.
                </p>

                <form onSubmit={consultarSolicitud} className="flex flex-col gap-5">

                    {/* CORREO */}
                    <div>
                        <label
                            htmlFor="email"
                            className="block text-sm font-medium mb-2"
                        >
                            Correo electrónico *
                        </label>

                        <input
                            id="email"
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="tu.nombre@ejemplo.es"
                            required
                            className="w-full border border-[#dedede] rounded-lg px-4 py-3 text-sm focus:outline-2 focus:outline-[#FFA37F] focus:border-[#FF4700]"
                        />
                    </div>

                    {/* NOMBRE DEL SOLICITANTE */}
                    <div>
                        <label
                            htmlFor="nombre"
                            className="block text-sm font-medium mb-2"
                        >
                            Nombre del solicitante *
                        </label>

                        <input
                            id="nombre"
                            type="text"
                            value={nombre}
                            onChange={(e) => setNombre(e.target.value)}
                            placeholder="Nombre y apellidos"
                            required
                            className="w-full border border-[#dedede] rounded-lg px-4 py-3 text-sm focus:outline-2 focus:outline-[#FFA37F] focus:border-[#FF4700]"
                        />
                    </div>
                    {/* MENSAJE */}
                    {mensaje && (
                        <p className="text-sm text-[#a83000] bg-[#fff0e9] rounded-lg p-3 whitespace-pre-line">
                            {mensaje}
                        </p>
                    )}

                    {/* BOTÓN */}
                    <button
                        type="submit"
                        className="flex items-center justify-center gap-2 w-full bg-[#FF4700] hover:bg-[#FFA37F] text-white rounded-lg px-5 py-3 font-medium transition-colors"
                    >
                        <Search size={18} />
                        Consultar solicitud
                    </button>

                </form>

                <p className="text-xs text-[#888] text-center mt-6 leading-relaxed">
                    ¿No tienes tu código de solicitud? Ponte en contacto
                    con el equipo de Factoría F5.
                </p>

            </div>

        </section>
    );
}
