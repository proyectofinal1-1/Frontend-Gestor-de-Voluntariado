import { useState } from "react";
import { FileDown, LoaderCircle } from "lucide-react";
import { generateCertificate } from "../../utils/generateCertificate";

export default function CertificateButton({
  participante,
  actividad,
  disabled = false,
}) {
  const [generando, setGenerando] = useState(false);

  const horas = Number(participante.horas);

  const puedeGenerar =
    participante.asistencia === "Asistió" &&
    Number.isFinite(horas) &&
    horas > 0 &&
    horas <= 24 &&
    !disabled &&
    !generando;

  const handleGenerate = async () => {
    if (!puedeGenerar) return;

    setGenerando(true);

    try {
      await generateCertificate(participante, actividad);
    } catch (error) {
      console.error("Error generando certificado:", error);
      alert("No se pudo generar el certificado.");
    } finally {
      setGenerando(false);
    }
  };

  return (
    <button
      type="button"
      disabled={!puedeGenerar}
      onClick={handleGenerate}
      title={
        puedeGenerar
          ? "Descargar certificado de voluntariado"
          : "Guarda la asistencia y las horas realizadas"
      }
      className="
        inline-flex items-center justify-center gap-2
        px-3 py-2.5 rounded-lg
        border-0
        bg-[#FFF0E9] text-naranja-oscuro
        text-xs! font-medium
        whitespace-nowrap
        cursor-pointer
        transition-colors
        hover:bg-coral
        disabled:bg-[#F0F0F0]
        disabled:text-[#999999]
        disabled:cursor-not-allowed
      "
    >
      {generando ? (
        <LoaderCircle size={17} className="animate-spin" />
      ) : (
        <FileDown size={17} />
      )}

      {generando ? "Generando..." : "Generar PDF"}
    </button>
  );
}