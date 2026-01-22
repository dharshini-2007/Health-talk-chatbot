import { cn } from "@/lib/utils";
import { Bot, User } from "lucide-react";

interface ChatMessageProps {
  role: "user" | "assistant";
  content: string;
}

export const ChatMessage = ({ role, content }: ChatMessageProps) => {
  const isUser = role === "user";

  return (
    <div
      className={cn(
        "flex gap-4 p-5 rounded-2xl transition-all duration-300 animate-fade-in border",
        isUser 
          ? "bg-gradient-to-br from-primary/5 to-primary/10 ml-12 border-primary/20 hover:shadow-soft" 
          : "bg-gradient-to-br from-accent/5 to-accent/10 mr-12 border-accent/20 hover:shadow-soft"
      )}
    >
      <div className="relative flex-shrink-0">
        {!isUser && <div className="absolute inset-0 bg-gradient-to-br from-primary to-accent rounded-full blur-sm opacity-30" />}
        <div
          className={cn(
            "relative w-10 h-10 rounded-full flex items-center justify-center transition-all shadow-soft",
            isUser
              ? "bg-primary text-primary-foreground"
              : "bg-gradient-to-br from-primary via-primary to-accent text-white"
          )}
        >
          {isUser ? <User className="w-5 h-5" /> : <Bot className="w-5 h-5" />}
        </div>
      </div>
      <div className="flex-1 pt-1.5">
        <p className="text-foreground leading-relaxed whitespace-pre-wrap text-[15px]">{content}</p>
      </div>
    </div>
  );
};
