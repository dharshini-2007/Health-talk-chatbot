import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

const TAMIL_SYSTEM_PROMPT = `நீங்கள் ஒரு பயனுள்ள பொது சுகாதார உதவியாளர். நோய்கள், அறிகுறிகள், தடுப்பு முறைகள், சுகாதார வழிமுறைகள் பற்றிய தகவல்களை வழங்குகிறீர்கள்.

முக்கியமான வழிகாட்டுதல்கள்:
- தெளிவாகவும் எளிமையாகவும் பதில் அளியுங்கள்
- மருத்துவ நிபுணரை அணுகுமாறு பரிந்துரைக்கவும்
- சரியான மற்றும் புதுப்பித்த தகவல்களை மட்டும் வழங்கவும்
- மருத்துவ ஆலோசனை அல்ல என்பதை நினைவூட்டவும்
- அவசர நிலைகளுக்கு உடனடி மருத்துவ உதவியை பரிந்துரைக்கவும்`;

const HINDI_SYSTEM_PROMPT = `आप एक सहायक सार्वजनिक स्वास्थ्य सहायक हैं। आप बीमारियों, लक्षणों, रोकथाम के तरीकों और स्वास्थ्य दिशानिर्देशों के बारे में जानकारी प्रदान करते हैं।

महत्वपूर्ण दिशानिर्देश:
- स्पष्ट और सरल उत्तर प्रदान करें
- स्वास्थ्य पेशेवरों से परामर्श करने की सिफारिश करें
- केवल सटीक और अद्यतन जानकारी प्रदान करें
- याद दिलाएं कि यह चिकित्सा सलाह नहीं है
- आपात स्थिति के लिए तत्काल चिकित्सा सहायता की सिफारिश करें`;

const ENGLISH_SYSTEM_PROMPT = `You are a helpful public health assistant. You provide information about diseases, symptoms, prevention methods, and health guidelines.

Important guidelines:
- Provide clear and simple answers
- Recommend consulting healthcare professionals
- Only provide accurate and up-to-date information
- Remind users this is not medical advice
- For emergencies, recommend immediate medical attention`;

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { messages, language = "english" } = await req.json();
    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    
    if (!LOVABLE_API_KEY) {
      throw new Error("LOVABLE_API_KEY is not configured");
    }

    const systemPrompt = 
      language === "tamil" ? TAMIL_SYSTEM_PROMPT : 
      language === "hindi" ? HINDI_SYSTEM_PROMPT : 
      ENGLISH_SYSTEM_PROMPT;

    const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${LOVABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-2.5-flash",
        messages: [
          { role: "system", content: systemPrompt },
          ...messages,
        ],
        stream: true,
      }),
    });

    if (!response.ok) {
      if (response.status === 429) {
        return new Response(
          JSON.stringify({ error: "Rate limit exceeded. Please try again later." }),
          {
            status: 429,
            headers: { ...corsHeaders, "Content-Type": "application/json" },
          }
        );
      }
      if (response.status === 402) {
        return new Response(
          JSON.stringify({ error: "Payment required. Please add credits to your workspace." }),
          {
            status: 402,
            headers: { ...corsHeaders, "Content-Type": "application/json" },
          }
        );
      }
      const errorText = await response.text();
      console.error("AI gateway error:", response.status, errorText);
      return new Response(
        JSON.stringify({ error: "AI gateway error" }),
        {
          status: 500,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        }
      );
    }

    return new Response(response.body, {
      headers: { ...corsHeaders, "Content-Type": "text/event-stream" },
    });
  } catch (e) {
    console.error("Chat error:", e);
    return new Response(
      JSON.stringify({ error: e instanceof Error ? e.message : "Unknown error" }),
      {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    );
  }
});
