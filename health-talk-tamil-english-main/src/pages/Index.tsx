import { useState, useRef, useEffect } from "react";
import { ChatMessage } from "@/components/ChatMessage";
import { ChatInput } from "@/components/ChatInput";
import { SuggestedQuestions } from "@/components/SuggestedQuestions";
import { useHealthChat } from "@/hooks/useHealthChat";
import { Button } from "@/components/ui/button";
import { Activity, Globe } from "lucide-react";


const Index = () => {
  const [language, setLanguage] = useState<"english" | "tamil" | "hindi">("english");
  const { messages, isLoading, sendMessage } = useHealthChat(language);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const cycleLanguage = () => {
    setLanguage((prev) => 
      prev === "english" ? "hindi" : 
      prev === "hindi" ? "tamil" : 
      "english"
    );
  };

  const languageLabels = {
    english: { name: "English", native: "EN", next: "हिंदी" },
    hindi: { name: "Hindi", native: "हिं", next: "தமிழ்" },
    tamil: { name: "Tamil", native: "த", next: "EN" }
  };

  const headings = {
    english: "Public Health Assistant",
    hindi: "सार्वजनिक स्वास्थ्य सहायक",
    tamil: "பொது சுகாதார உதவியாளர்"
  };

  const descriptions = {
    english: "Get information about diseases, symptoms, and prevention methods. This is not medical advice.",
    hindi: "बीमारियों, लक्षणों और रोकथाम के तरीकों के बारे में जानकारी प्राप्त करें। यह चिकित्सा सलाह नहीं है।",
    tamil: "நோய்கள், அறிகுறிகள், தடுப்பு முறைகள் பற்றிய தகவல்களைப் பெறுங்கள். இது மருத்துவ ஆலோசனை அல்ல."
  };

  const disclaimers = {
    english: "⚠️ This is for informational purposes only. Always consult a qualified healthcare professional for medical advice.",
    hindi: "⚠️ यह केवल सूचनात्मक उद्देश्यों के लिए है। चिकित्सा सलाह के लिए हमेशा एक योग्य स्वास्थ्य पेशेवर से परामर्श करें।",
    tamil: "⚠️ இது பொது தகவல் மட்டுமே. மருத்துவ ஆலோசனைக்கு தகுதி வாய்ந்த மருத்துவரை அணுகவும்."
  };

  const placeholders = {
    english: "Type your health question here...",
    hindi: "अपना स्वास्थ्य प्रश्न यहां टाइप करें...",
    tamil: "உங்கள் கேள்வியை இங்கே தட்டச்சு செய்யுங்கள்..."
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-primary/5 to-accent/10 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-pulse [animation-delay:1s]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-br from-primary/5 to-accent/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto max-w-5xl px-4 py-8 relative z-10">
        {/* Header */}
        <header className="mb-10 text-center space-y-5 animate-fade-in">
          <div className="flex items-center justify-center gap-4">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-primary to-accent rounded-full blur-md opacity-50 animate-pulse" />
              <div className="relative w-16 h-16 rounded-full bg-gradient-to-br from-primary via-primary to-accent flex items-center justify-center shadow-soft">
                <Activity className="w-8 h-8 text-white drop-shadow-lg" />
              </div>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-primary via-primary/90 to-accent bg-clip-text text-transparent drop-shadow-sm">
              {headings[language]}
            </h1>
          </div>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg leading-relaxed">
            {descriptions[language]}
          </p>
          <Button
            onClick={cycleLanguage}
            variant="outline"
            size="lg"
            className="gap-2 border-2 hover:bg-gradient-to-br hover:from-primary/5 hover:to-accent/5 hover:border-primary/40 transition-all hover:scale-105 shadow-soft group px-6"
          >
            <Globe className="w-5 h-5 group-hover:rotate-12 transition-transform" />
            <span className="font-medium">{languageLabels[language].next}</span>
          </Button>
        </header>

        {/* Chat Area */}
        <div className="bg-card/80 backdrop-blur-xl rounded-3xl shadow-medium border-2 border-border/50 overflow-hidden hover:shadow-lg transition-all">
          <div className="h-[550px] overflow-y-auto p-8 space-y-5 scroll-smooth"
            style={{
              scrollbarWidth: 'thin',
              scrollbarColor: 'hsl(var(--primary) / 0.3) transparent'
            }}
          >
            {messages.length === 0 ? (
              <div className="h-full flex items-center justify-center">
                <SuggestedQuestions language={language} onSelectQuestion={sendMessage} />
              </div>
            ) : (
              <>
                {messages.map((msg, idx) => (
                  <ChatMessage key={idx} role={msg.role} content={msg.content} />
                ))}
                {isLoading && (
                  <div className="flex gap-4 p-5 rounded-xl bg-gradient-to-br from-accent/10 to-primary/5 mr-8 border border-primary/10 animate-fade-in">
                    <div className="relative">
                      <div className="absolute inset-0 bg-gradient-to-br from-primary to-accent rounded-full blur-sm opacity-50 animate-pulse" />
                      <div className="relative w-10 h-10 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                        <Activity className="w-5 h-5 text-white animate-pulse" />
                      </div>
                    </div>
                    <div className="flex-1 pt-2">
                      <div className="flex gap-1.5">
                        <div className="w-2.5 h-2.5 bg-primary/70 rounded-full animate-bounce [animation-delay:-0.3s]" />
                        <div className="w-2.5 h-2.5 bg-primary/70 rounded-full animate-bounce [animation-delay:-0.15s]" />
                        <div className="w-2.5 h-2.5 bg-primary/70 rounded-full animate-bounce" />
                      </div>
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </>
            )}
          </div>

          {/* Input Area */}
          <div className="border-t-2 border-border/50 bg-gradient-to-br from-muted/40 to-muted/20 backdrop-blur-sm p-6">
            <ChatInput
              onSend={sendMessage}
              disabled={isLoading}
              placeholder={placeholders[language]}
            />
          </div>
        </div>

        {/* Disclaimer */}
        <div className="mt-8 p-4 rounded-2xl bg-card/60 backdrop-blur-sm border border-border/50 shadow-soft animate-fade-in">
          <p className="text-sm text-center text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            {disclaimers[language]}
          </p>
        </div>
      </div>
    </div>
  );
};

export default Index;
