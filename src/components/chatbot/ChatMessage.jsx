import { Bot, User } from "lucide-react";

export default function ChatMessage({ message }) {
  const isUser = message.role === "user";

  return (
    <div
      className={`flex items-start gap-2 ${
        isUser ? "flex-row-reverse" : "flex-row"
      }`}
    >
      <div
        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${
          isUser
            ? "bg-[#020100] text-white"
            : "bg-[#FF4700] text-[#020100]"
        }`}
      >
        {isUser ? <User size={17} /> : <Bot size={19} />}
      </div>

      <div
        className={`max-w-[82%] whitespace-pre-wrap break-words rounded-2xl px-4 py-3 text-sm leading-relaxed ${
          isUser
            ? "rounded-tr-sm bg-[#FF4700] text-[#020100]"
            : "rounded-tl-sm bg-[#F2F2F2] text-[#020100]"
        }`}
      >
        {message.content}
      </div>
    </div>
  );
}