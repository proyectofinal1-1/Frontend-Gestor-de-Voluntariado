import { Bot, X } from "lucide-react";

export default function ChatButton({ isOpen, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={
        isOpen
          ? "Cerrar asistente virtual"
          : "Abrir asistente virtual"
      }
      aria-expanded={isOpen}
      title="Asistente Factoría F5"
      className="fixed bottom-5 right-5 z-50 flex h-14 w-14 cursor-pointer items-center justify-center rounded-full border-0 bg-[#FF4700] text-white shadow-lg transition-all duration-300 hover:scale-105 hover:bg-[#A83000] max-sm:bottom-3 max-sm:right-3"
    >
      {isOpen ? <X size={26} /> : <Bot size={32} />}
    </button>
  );
}