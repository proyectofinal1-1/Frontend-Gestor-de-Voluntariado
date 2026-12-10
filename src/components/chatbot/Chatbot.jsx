import { useState, useEffect, useRef } from "react";
import { Bot, X, Send, RotateCcw } from "lucide-react";
import ChatButton from "./ChatButton";
import ChatMessage from "./ChatMessage";
import { sendMessage } from "../../services/chatbotService";

const API_URL = import.meta.env.VITE_API_URL;

const initialMessage = {
  role: "assistant",
  content:
    "¡Hola! 👋 Soy el asistente de Factoría F5. ¿Cómo puedo ayudarte?",
};

const suggestedQuestions = [
    "¿Cómo puedo ser voluntario/a?",
    "¿Qué actividades hay disponibles?",
    "¿Puedo elegir varias actividades?",
    "¿Cómo contacto con Factoría F5?",
    "¿Qué horarios teneis?",
    "¿Qué requisitos debo cumplir para ser voluntario/a?",
    "¿Qué tipo de modalidades teneis?",

];

export default function Chatbot() {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([initialMessage]);
    const [input, setInput] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    const messagesEndRef = useRef(null);
    const inputRef = useRef(null);
    const sendingRef = useRef(false);

    useEffect(() => {
        if (isOpen) {
            messagesEndRef.current?.scrollIntoView({
                behavior: "smooth",
                block: "nearest",
            });
        }
    }, [messages, isLoading, isOpen]);

    useEffect(() => {
        if (isOpen) {
            inputRef.current?.focus();
        }
    }, [isOpen]);

    const handleSend = async (question) => {
        const text = question.trim();

        if (!text || sendingRef.current) return;

        sendingRef.current = true;

        setMessages((previous) => [
            ...previous,
            { role: "user", content: text },
        ]);

        setInput("");
        setIsLoading(true);

        try {
            const response = await sendMessage(text);

            setMessages((previous) => [
                ...previous,
                { role: "assistant", content: response },
            ]);
        } catch {
            setMessages((previous) => [
                ...previous,
                {
                    role: "assistant",
                    content:
                        "Lo sentimos, ha ocurrido un error. Inténtalo nuevamente.",
                },
            ]);
        } finally {
            sendingRef.current = false;
            setIsLoading(false);
        }
    };

    const handleSubmit = (event) => {
        event.preventDefault();
        handleSend(input);
    };

    const resetChat = () => {
        if (sendingRef.current) return;

        setMessages([initialMessage]);
        setInput("");
    };

    return (
        <>
            <ChatButton
                isOpen={isOpen}
                onClick={() => setIsOpen(!isOpen)}
            />

            {isOpen && (
                <section
                    aria-label="Asistente virtual de Factoría F5"
                    className="fixed bottom-24 right-5 z-50 flex h-[500px] max-h-[70dvh] w-[365px] flex-col overflow-hidden rounded-2xl border border-solid border-[#E5E5E5] bg-white shadow-xl max-sm:bottom-20 max-sm:right-3 max-sm:w-[calc(100%-24px)]"
                >
                    {/* HEADER */}
                    <header className="flex shrink-0 items-center gap-2 bg-[#FF4700] p-3 text-[#020100]">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white">
                            <Bot size={26} />
                        </div>

                        <div className="min-w-0 flex-1">
                            <h2 className="mb-0! text-base! font-bold!">
                                Asistente Factoría F5
                            </h2>

                            <span className="block text-[11px] leading-tight">
                                Asistente virtual de voluntariado
                            </span>
                        </div>

                        <button
                            type="button"
                            onClick={resetChat}
                            disabled={isLoading}
                            aria-label="Reiniciar conversación"
                            title="Reiniciar conversación"
                            className="cursor-pointer border-0 bg-transparent p-1 text-[#020100] disabled:opacity-40"
                        >
                            <RotateCcw size={19} />
                        </button>

                        <button
                            type="button"
                            onClick={() => setIsOpen(false)}
                            aria-label="Cerrar chatbot"
                            className="cursor-pointer border-0 bg-transparent p-1 text-[#020100]"
                        >
                            <X size={23} />
                        </button>
                    </header>

                    {/* MESSAGES */}
                    <div
                        role="log"
                        aria-live="polite"
                        className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto bg-white p-4"
                    >
                        {messages.map((message, index) => (
                            <ChatMessage
                                key={index}
                                message={message}
                            />
                        ))}

                        {/* SUGGESTED QUESTIONS */}
                        {messages.length === 1 && (
                            <div className="flex flex-col gap-2 pl-10">
                                <span className="text-xs font-medium text-[#666666]">
                                    Preguntas frecuentes
                                </span>

                                {suggestedQuestions.map((question) => (
                                    <button
                                        key={question}
                                        type="button"
                                        onClick={() => handleSend(question)}
                                        className="cursor-pointer rounded-lg border border-solid border-[#FF4700] bg-white px-3 py-2.5 text-left text-xs! text-[#A83000] transition-colors hover:bg-[#FFF0EA]"
                                    >
                                        {question}
                                    </button>
                                ))}
                            </div>
                        )}

                        {/* LOADING */}
                        {isLoading && (
                            <div className="flex items-center gap-2">
                                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#FF4700]">
                                    <Bot size={19} />
                                </div>

                                <div className="flex gap-1 rounded-xl bg-[#F2F2F2] px-4 py-4">
                                    <span className="h-2 w-2 animate-bounce rounded-full bg-[#FF4700]" />
                                    <span className="h-2 w-2 animate-bounce rounded-full bg-[#FF4700] [animation-delay:150ms]" />
                                    <span className="h-2 w-2 animate-bounce rounded-full bg-[#FF4700] [animation-delay:300ms]" />
                                </div>
                            </div>
                        )}

                        <div ref={messagesEndRef} />
                    </div>

                    {/* MESSAGE INPUT */}
                    <div className="shrink-0 border-0 border-t border-solid border-[#E5E5E5] bg-white p-3">
                        <form
                            onSubmit={handleSubmit}
                            className="flex items-center gap-2"
                        >
                            <input
                                ref={inputRef}
                                type="text"
                                value={input}
                                onChange={(event) => setInput(event.target.value)}
                                placeholder="Escribe tu pregunta..."
                                aria-label="Escribe tu pregunta"
                                maxLength={500}
                                className="min-w-0 flex-1 rounded-lg border border-solid border-[#E5E5E5] bg-white px-3 py-3 text-sm! text-[#020100] outline-none! focus:border-[#FF4700] focus:ring-2 focus:ring-[#FFA37F]"
                            />

                            <button
                                type="submit"
                                disabled={!input.trim() || isLoading}
                                aria-label="Enviar mensaje"
                                className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-lg border-0 bg-[#FF4700] text-[#020100] transition-colors hover:bg-[#FFA37F] disabled:cursor-not-allowed disabled:opacity-50"
                            >
                                <Send size={20} />
                            </button>
                        </form>

                        <p className="mb-0! mt-2! text-center text-[10px] text-[#666666]">
                            Asistente virtual · Versión de prueba
                        </p>
                    </div>
                </section>
            )}
        </>
    );
}