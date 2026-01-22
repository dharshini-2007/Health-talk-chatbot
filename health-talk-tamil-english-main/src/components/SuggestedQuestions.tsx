import { Button } from "@/components/ui/button";
import { Sparkles } from "lucide-react";

interface SuggestedQuestionsProps {
  language: "english" | "tamil" | "hindi";
  onSelectQuestion: (question: string) => void;
}

const ENGLISH_SUGGESTIONS = [
  "What are the symptoms of dengue fever?",
  "How can I prevent malaria?",
  "What should I do if I have a fever?",
  "Tell me about diabetes management",
];

const TAMIL_SUGGESTIONS = [
  "டெங்கு காய்ச்சலின் அறிகுறிகள் என்ன?",
  "மலேரியாவை எவ்வாறு தடுக்கலாம்?",
  "காய்ச்சல் இருந்தால் என்ன செய்ய வேண்டும்?",
  "நீரிழிவு நோய் கட்டுப்பாடு பற்றி சொல்லுங்கள்",
];

const HINDI_SUGGESTIONS = [
  "डेंगू बुखार के लक्षण क्या हैं?",
  "मलेरिया को कैसे रोकें?",
  "बुखार होने पर क्या करें?",
  "मधुमेह प्रबंधन के बारे में बताएं",
];

export const SuggestedQuestions = ({ language, onSelectQuestion }: SuggestedQuestionsProps) => {
  const suggestions = 
    language === "tamil" ? TAMIL_SUGGESTIONS : 
    language === "hindi" ? HINDI_SUGGESTIONS : 
    ENGLISH_SUGGESTIONS;

  const title = 
    language === "tamil" ? "பரிந்துரைக்கப்பட்ட கேள்விகள்:" : 
    language === "hindi" ? "सुझाए गए प्रश्न:" : 
    "Suggested questions:";

  return (
    <div className="space-y-4 animate-fade-in">
      <div className="flex items-center gap-2 justify-center">
        <Sparkles className="w-5 h-5 text-primary animate-pulse" />
        <p className="text-sm text-muted-foreground font-medium">{title}</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {suggestions.map((question, index) => (
          <Button
            key={index}
            variant="outline"
            onClick={() => onSelectQuestion(question)}
            className="h-auto py-4 px-5 text-left justify-start whitespace-normal border-2 border-primary/20 hover:bg-gradient-to-br hover:from-primary/5 hover:to-accent/5 hover:border-primary/40 transition-all hover:scale-105 hover:shadow-soft group"
          >
            <span className="group-hover:text-primary transition-colors">{question}</span>
          </Button>
        ))}
      </div>
    </div>
  );
};
