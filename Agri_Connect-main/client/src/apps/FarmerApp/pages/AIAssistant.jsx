import { useState, useRef, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import {
  ArrowLeft,
  Send,
  Sparkles,
  Loader2,
  Bot,
  Camera,
  X,
  Mic,
  MicOff,
  Volume2,
  VolumeX,
} from "lucide-react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

import WeatherReports from "./WeatherReports";
import GovtSchemes from "./GovtSchemes";
import EquipmentRental from "./EquipmentRental";

const MODULE_MAP = {
  weather: {
    title: "Weather Predictions",
    desc: "Ask how current regional weather patterns might affect your harvest window.",
    color: "from-blue-500 to-blue-700",
    icon: "🌤️",
    prompt:
      "You are an expert agricultural meteorologist. Given the farmer's query about weather, predict the impact on crops and provide actionable advice. Query: ",
    placeholder:
      "E.g. How will the rain in Pune next week affect my grape harvest?",
  },
  "disease-detection": {
    title: "Disease Diagnosis AI",
    desc: "Describe crop symptoms or issues. The AI will predict the most likely disease and suggest treatments.",
    color: "from-purple-500 to-purple-700",
    icon: "✨",
    prompt:
      "You are a professional plant pathologist. A farmer describes symptoms of a plant issue. Predict the disease, its cause, and suggest immediate organic and chemical treatments. Query: ",
    placeholder:
      "Upload a photo or describe the symptoms (e.g., yellowing leaves on tomato plant)...",
  },
  "govt-schemes": {
    title: "Scheme Eligibility Predictor",
    desc: "Input your farm details and state to predict which subsidies and loans you qualify for.",
    color: "from-orange-500 to-orange-700",
    icon: "ℹ️",
    prompt:
      "You are an expert on Indian agricultural government schemes (PM-KISAN, crop insurance, MSPs). A farmer provides their profile or a question. Predict giving precise answers about eligibility, schemes, and application steps. Query: ",
    placeholder: "E.g. Am I eligible for PM-KUSUM for a solar pump in Gujarat?",
  },
  "market-prediction": {
    title: "Mandi Price Forecaster",
    desc: "Ask for price trend predictions for specific crops over the next few months.",
    color: "from-teal-500 to-teal-700",
    icon: "📈",
    prompt:
      "You are a financial analyst specializing in Indian agricultural commodity markets (Mandis). The farmer asks about a specific crop or market trend. Predict the price trajectory over the next 1-3 months based on seasonality and current generic market dynamics. Query: ",
    placeholder:
      "E.g. What will be the price of onion in Lasalgaon next month?",
  },
  "crop-guidance": {
    title: "Harvest Yield Predictor",
    desc: "Provide soil condition and crop details to predict yield and get optimization steps.",
    color: "from-emerald-500 to-emerald-700",
    icon: "📖",
    prompt:
      "You are an expert agronomist helping an Indian farmer. A farmer asks for guidance or a yield prediction based on certain conditions. Provide step-by-step farming tips and a predicted outcome. You MUST reply in very simple Indian English. Use common terms, avoid complex scientific jargon, and keep your answer very easy to understand for a local farmer. Query: ",
    placeholder:
      "E.g. What will be the estimated yield of 2 acres of cotton if planted in June?",
  },
  "equipment-rental": {
    title: "Equipment Cost Estimator",
    desc: "Predict average rental costs for specific machinery requirements.",
    color: "from-indigo-500 to-indigo-700",
    icon: "🚚",
    prompt:
      "You are an expert in farm machinery logistics. The farmer asks about equipment rental. Predict an estimated cost range and recommend the best equipment for their use case. Query: ",
    placeholder:
      "E.g. What is the rental cost of a combined harvester per hour in Punjab?",
  },
  community: {
    title: "Community Intelligence",
    desc: "Ask a general farming question. AI predicts community consensus and best practices.",
    color: "from-pink-500 to-pink-700",
    icon: "💬",
    prompt:
      "You are representing the collective knowledge of thousands of experienced Indian farmers. Answer the following query as a helpful, wise community member discussing best practices. Query: ",
    placeholder:
      "E.g. What is the best organic fertilizer for improving sugarcane yield?",
  },
};

export default function AIAssistant() {
  const { module } = useParams();
  const [query, setQuery] = useState("");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);
  const [imageBase64, setImageBase64] = useState(null);
  const [mimeType, setMimeType] = useState("");
  const messagesEndRef = useRef(null);
  const fileInputRef = useRef(null);

  const [currentLang, setCurrentLang] = useState("en");
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(null); // stores the index of the message being spoken

  const recognitionRef = useRef(null);
  const synthesisRef = useRef(window.speechSynthesis);

  useEffect(() => {
    // Initialize Speech Recognition
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = false; // We want it to stop after one phrase for better control
      recognitionRef.current.interimResults = true; // Show text as it's spoken

      recognitionRef.current.onresult = (event) => {
        const transcript = Array.from(event.results)
          .map((result) => result[0].transcript)
          .join("");
        setQuery(transcript);
      };

      recognitionRef.current.onend = () => {
        setIsListening(false);
      };

      recognitionRef.current.onerror = (event) => {
        if (event.error !== "no-speech") {
          console.error("Speech recognition error", event.error);
        }
        setIsListening(false);
      };
    }

    // Pre-load voices for TTS
    const loadVoices = () => {
      if (synthesisRef.current) {
        synthesisRef.current.getVoices();
      }
    };
    loadVoices();
    if (window.speechSynthesis.onvoiceschanged !== undefined) {
      window.speechSynthesis.onvoiceschanged = loadVoices;
    }
  }, []);

  useEffect(() => {
    if (recognitionRef.current) {
      const langMap = {
        en: "en-IN",
        hi: "hi-IN",
        te: "te-IN",
        ta: "ta-IN",
        ml: "ml-IN",
        kn: "kn-IN",
        mr: "mr-IN",
        bn: "bn-IN",
        gu: "gu-IN",
      };
      recognitionRef.current.lang = langMap[currentLang] || "en-IN";
    }
  }, [currentLang]);

  const toggleListening = () => {
    if (isListening) {
      recognitionRef.current?.stop();
    } else {
      stopSpeaking();
      recognitionRef.current?.start();
      setIsListening(true);
    }
  };

  const stopSpeaking = () => {
    synthesisRef.current?.cancel();
    setIsSpeaking(null);
  };

  const speakText = (text, index, fullText) => {
    const textToSpeak = fullText || text;
    if (!textToSpeak) return;

    if (isSpeaking === index) {
      stopSpeaking();
      return;
    }

    stopSpeaking();

    // Clean markdown for better TTS
    const cleanText = textToSpeak
      .replace(/[*_#]/g, "") // Remove bold, italic, headers
      .replace(/\[.*?\]\(.*?\)/g, "") // Remove links
      .replace(/`{1,3}[\s\S]*?`{1,3}/g, "") // Remove code blocks
      .replace(/[^\w\s\u0900-\u0D7F.?!,]/gu, " ") // Remove emojis and special chars (keep Indian scripts)
      .trim();

    if (!cleanText) return;

    const utterance = new SpeechSynthesisUtterance(cleanText);

    // Pick a voice that matches the language
    const voices = synthesisRef.current.getVoices();
    const langMap = {
      en: ["en-IN", "en-GB", "en-US"],
      hi: ["hi-IN", "hi"],
      te: ["te-IN", "te"],
      ta: ["ta-IN", "ta"],
      ml: ["ml-IN", "ml"],
      kn: ["kn-IN", "kn"],
      mr: ["mr-IN", "mr"],
      bn: ["bn-IN", "bn"],
      gu: ["gu-IN", "gu"],
    };

    const targetLangs = langMap[currentLang] || ["en-IN"];
    const matchedVoice = voices.find((v) => 
      targetLangs.some(lang => v.lang.toLowerCase().startsWith(lang.toLowerCase()))
    );

    if (matchedVoice) {
      utterance.voice = matchedVoice;
    }
    utterance.lang = targetLangs[0];
    utterance.rate = 0.9; // Slightly slower for better clarity

    utterance.onstart = () => setIsSpeaking(index);
    utterance.onend = () => setIsSpeaking(null);
    utterance.onerror = () => setIsSpeaking(null);

    synthesisRef.current.speak(utterance);
  };

  useEffect(() => {
    // Check for google translate cookie
    const match = document.cookie.match(/googtrans=\/en\/([^;]+)/);
    if (match && match[1]) {
      setCurrentLang(match[1]);
    }
  }, []);

  const langNames = {
    en: "English",
    hi: "Hindi",
    te: "Telugu",
    ta: "Tamil",
    ml: "Malayalam",
    kn: "Kannada",
    mr: "Marathi",
    bn: "Bengali",
    gu: "Gujarati",
    ur: "Urdu",
  };

  const uiStrings = {
    en: {
      analyzing: "Analyzing parameters and generating prediction...",
      placeholder: "Type your query here...",
      aiTag: "AI Prediction",
      empty: "Send a message to receive a prediction.",
      mistake: "AI can make mistakes. Verify important agricultural advice.",
    },
    hi: {
      analyzing: "मापदंडों का विश्लेषण और भविष्यवाणी उत्पन्न की जा रही है...",
      placeholder: "अपनी पूछताछ यहाँ लिखें...",
      aiTag: "AI भविष्यवाणी",
      empty: "भविष्यवाणी प्राप्त करने के लिए संदेश भेजें।",
      mistake: "AI गलतियाँ कर सकता है। महत्वपूर्ण कृषि सलाह सत्यापित करें।",
    },
    te: {
      analyzing: "పారామితులను విశ్లేషిస్తోంది మరియు అంచనాను రూపొందిస్తోంది...",
      placeholder: "మీ ప్రశ్నను ఇక్కడ టైప్ చేయండి...",
      aiTag: "AI అంచనా",
      empty: "అంచనాను స్వీకరించడానికి సందేశాన్ని పంపండి.",
      mistake: "AI తప్పులు చేయవచ్చు. ముఖ్యమైన వ్యవసాయ సలహాలను ధృవీకరించండి.",
    },
    ta: {
      analyzing: "அளவுருக்களை பகுப்பாய்வு செய்து கணிப்பைக் உருவாக்குகிறது...",
      placeholder: "உங்கள் கேள்வியைத் தட்டச்சு செய்க...",
      aiTag: "AI கணிப்பு",
      empty: "கணிப்பைப் பெற ஒரு செய்தியை அனுப்பவும்.",
      mistake: "AI தவறுகளைச் செய்யலாம். முக்கியமான விவசாய ஆலோசனைகளைச் சரிபார்க்கவும்.",
    },
  };

  const activeUi = uiStrings[currentLang] || uiStrings.en;
  const targetLang = langNames[currentLang] || "English";

  // Transliteration helper
  const transliterateWord = async (text) => {
    if (currentLang === "en") return text;
    const words = text.trim().split(/\s+/);
    const lastWord = words[words.length - 1];
    if (!lastWord || /[\u0900-\u0D7F]/.test(lastWord)) return text; // Skip if already native or empty

    try {
      const itc = `${currentLang}-t-i0-und`;
      const response = await fetch(
        `https://inputtools.google.com/request?text=${lastWord}&itc=${itc}&num=1`,
      );
      const data = await response.json();
      if (data[0] === "SUCCESS") {
        const transliterated = data[1][0][1][0];
        // Replace ONLY the last occurrence of the word to avoid accidental replacements
        const lastIndex = text.lastIndexOf(lastWord);
        return text.substring(0, lastIndex) + transliterated;
      }
    } catch (err) {
      console.error("Transliteration failed", err);
    }
    return text;
  };

  const activeModule = MODULE_MAP[module] || {
    title: "AGRI General AI",
    desc: "Ask anything about farming.",
    color: "from-agri-green to-agri-dark",
    icon: "🤖",
    prompt: `You are a helpful AI assistant for Indian farmers. Answer the following query in ${targetLang} language: `,
    placeholder: activeUi.placeholder,
  };

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  if (module === "weather") {
    return <WeatherReports />;
  }

  if (module === "govt-schemes") {
    return <GovtSchemes />;
  }

  if (module === "equipment-rental") {
    return <EquipmentRental />;
  }

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setMimeType(file.type);
      setSelectedImage(URL.createObjectURL(file));
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result.split(",")[1];
        setImageBase64(base64String);
      };
      reader.readAsDataURL(file);
    }
  };

  const clearImage = () => {
    setSelectedImage(null);
    setImageBase64(null);
    setMimeType("");
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if ((!query.trim() && !imageBase64) || loading) return;

    const userQuery = query.trim() || "Analyze this image.";
    setMessages((prev) => [
      ...prev,
      { role: "user", text: userQuery, image: selectedImage },
    ]);
    setQuery("");
    setLoading(true);

    try {
      const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
      if (!apiKey)
        throw new Error(
          "API Key missing. Please set VITE_GEMINI_API_KEY in your .env file.",
        );

      const promptLanguageInstruction =
        currentLang !== "en"
          ? `\n\nCRITICAL: You MUST respond entirely in ${targetLang}. Use local farming terminology common in ${targetLang} speaking regions of India. Even if the user query is in another language, your final advice and response must be in ${targetLang}.`
          : "";

      const promptText =
        activeModule.prompt +
        "\n\nUser Query: " +
        userQuery +
        promptLanguageInstruction +
        "\n\nPlease format your response nicely using Markdown (bullet points, bold text, short paragraphs, emojis). Respond strictly as the prescribed AI persona.";

      let parts = [{ text: promptText }];

      // Include image data if uploaded
      if (imageBase64) {
        parts.push({
          inlineData: {
            data: imageBase64,
            mimeType: mimeType || "image/jpeg",
          },
        });
      }

      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: [{ parts }],
            generationConfig: { maxOutputTokens: 2000, temperature: 0.7 },
          }),
        },
      );

      const data = await response.json();
      if (data.error) throw new Error(data.error.message);

      const reply = data.candidates[0].content.parts[0].text;

      // Typewriter Effect logic
      let currentIdx = 0;
      setMessages((prev) => [...prev, { role: "ai", text: "", fullText: reply }]);
      
      const interval = setInterval(() => {
        if (currentIdx <= reply.length) {
          setMessages((prev) => {
            const newMessages = [...prev];
            newMessages[newMessages.length - 1].text = reply.slice(0, currentIdx);
            return newMessages;
          });
          currentIdx += 5; // Type in speed chunks
        } else {
          clearInterval(interval);
        }
      }, 20);

      clearImage();
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        { role: "error", text: "Prediction failed: " + error.message },
      ]);
      clearImage();
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-8 flex flex-col min-h-[calc(100vh-100px)]">
      {/* Header */}
      <div className="flex items-center gap-4 mb-6">
        <Link
          to="/farmer/dashboard"
          className="p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-500"
        >
          <ArrowLeft className="w-6 h-6" />
        </Link>
        <div
          translate="no"
          className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${activeModule.color} flex items-center justify-center text-xl text-white shadow-lg notranslate`}
        >
          {activeModule.icon}
        </div>
        <div>
          <h1 className="text-2xl font-black text-gray-900 tracking-tight flex items-center gap-2">
            {activeModule.title}
            <span className="bg-agri-green/10 text-agri-green text-[10px] uppercase font-black px-2 py-0.5 rounded-full tracking-widest flex items-center gap-1">
              <Sparkles className="w-3 h-3" /> AgriConnect AI
            </span>
          </h1>
          <p className="text-gray-500 font-medium text-sm">
            {activeModule.desc}
          </p>
        </div>
      </div>

      {/* Chat Box */}
      <div className="flex-1 bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden flex flex-col mb-6">
        {/* Messages */}
        <div className="flex-1 p-6 overflow-y-auto bg-gray-50/50 flex flex-col gap-6">
          {messages.length === 0 && (
            <div className="h-full flex flex-col items-center justify-center text-center opacity-50">
              <Bot className="w-16 h-16 text-gray-400 mb-4" />
              <p className="font-bold text-gray-600 text-lg">
                {activeUi.empty}
              </p>
              <p className="text-sm font-medium mt-2 max-w-sm">
                Powered by proprietary AgriConnect models.
              </p>
            </div>
          )}

          {messages.map((msg, idx) => (
            <div
              key={idx}
              className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-[85%] rounded-2xl p-5 ${
                  msg.role === "user"
                    ? "bg-agri-green text-white rounded-br-sm shadow-md"
                    : msg.role === "error"
                      ? "bg-red-50 text-red-600 border border-red-100"
                      : "bg-white border border-gray-100 shadow-sm rounded-bl-sm text-gray-800"
                }`}
              >
                {msg.role === "ai" && (
                  <div className="flex items-center justify-between mb-3 border-b border-gray-100 pb-2">
                    <div className="flex items-center gap-2 text-xs font-bold text-purple-600 uppercase tracking-widest ">
                      <Sparkles className="w-4 h-4" /> {activeUi.aiTag}
                    </div>
                    <button
                      onClick={() => speakText(msg.text, idx, msg.fullText)}
                      className={`p-1.5 rounded-lg transition-all ${
                        isSpeaking === idx
                          ? "bg-red-50 text-red-500 animate-pulse"
                          : "bg-gray-50 text-gray-400 hover:bg-agri-green/10 hover:text-agri-green"
                      }`}
                      title={isSpeaking === idx ? "Stop Listening" : "Listen to Response"}
                    >
                      {isSpeaking === idx ? (
                        <VolumeX className="w-4 h-4" />
                      ) : (
                        <Volume2 className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                )}
                {msg.image && (
                  <img
                    src={msg.image}
                    alt="User Upload"
                    className="max-w-full h-auto rounded-xl mb-3 max-h-64 object-cover"
                  />
                )}
                <div className="text-sm font-medium leading-relaxed custom-markdown-renderer overflow-x-auto">
                  <ReactMarkdown
                    remarkPlugins={[remarkGfm]}
                    components={{
                      p: ({ node, ...props }) => (
                        <p className="mb-3 last:mb-0" {...props} />
                      ),
                      ul: ({ node, ...props }) => (
                        <ul
                          className="list-disc pl-5 mb-3 space-y-1"
                          {...props}
                        />
                      ),
                      ol: ({ node, ...props }) => (
                        <ol
                          className="list-decimal pl-5 mb-3 space-y-1"
                          {...props}
                        />
                      ),
                      li: ({ node, ...props }) => (
                        <li className="pl-1" {...props} />
                      ),
                      strong: ({ node, ...props }) => (
                        <strong
                          className="font-bold whitespace-pre-wrap"
                          {...props}
                        />
                      ),
                      h1: ({ node, ...props }) => (
                        <h1
                          className="text-xl font-bold mt-5 mb-3"
                          {...props}
                        />
                      ),
                      h2: ({ node, ...props }) => (
                        <h2
                          className="text-lg font-bold mt-4 mb-2"
                          {...props}
                        />
                      ),
                      h3: ({ node, ...props }) => (
                        <h3
                          className="text-base font-bold mt-3 mb-2"
                          {...props}
                        />
                      ),
                      code: ({ node, inline, ...props }) =>
                        inline ? (
                          <code
                            className="bg-black/10 rounded px-1 py-0.5"
                            {...props}
                          />
                        ) : (
                          <pre className="bg-gray-800 text-gray-100 p-3 rounded-lg overflow-x-auto my-3">
                            <code {...props} />
                          </pre>
                        ),
                    }}
                  >
                    {msg.text}
                  </ReactMarkdown>
                </div>
              </div>
            </div>
          ))}

          {loading && (
            <div className="flex justify-start">
              <div className="bg-white border border-gray-100 shadow-sm rounded-2xl rounded-bl-sm p-5 text-gray-500 flex items-center gap-3">
                <Loader2 className="w-5 h-5 animate-spin text-agri-green" />
                <span className="font-medium">
                  {activeUi.analyzing}
                </span>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <div className="p-4 bg-white border-t border-gray-50 flex flex-col gap-3">
          {selectedImage && (
            <div className="relative w-24 h-24 rounded-xl border-2 border-agri-green overflow-hidden shadow-md shrink-0">
              <img
                src={selectedImage}
                alt="Preview"
                className="w-full h-full object-cover"
              />
              <button
                onClick={clearImage}
                type="button"
                className="absolute top-1 right-1 bg-black/50 text-white rounded-full p-1 hover:bg-black/80 transition"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          )}
          <form
            onSubmit={handleSubmit}
            className="flex items-end gap-3 relative"
          >
            {module === "disease-detection" && (
              <div className="pb-1">
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  ref={fileInputRef}
                  onChange={handleImageChange}
                />
                 <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="w-12 h-12 rounded-xl bg-gray-50 text-gray-500 flex items-center justify-center hover:bg-agri-light hover:text-agri-green transition shadow-sm border border-gray-200"
                  title="Upload Photo"
                >
                  <Camera className="w-6 h-6" />
                </button>
              </div>
            )}

            <button
              type="button"
              onClick={toggleListening}
              className={`w-12 h-12 mb-1 rounded-xl flex items-center justify-center transition shadow-sm border ${
                isListening
                  ? "bg-red-500 text-white border-red-600 animate-pulse"
                  : "bg-gray-50 text-gray-500 border-gray-200 hover:bg-agri-light hover:text-agri-green"
              }`}
              title={isListening ? "Stop Listening" : "Voice Input"}
            >
              {isListening ? (
                <MicOff className="w-6 h-6" />
              ) : (
                <Mic className="w-6 h-6" />
              )}
            </button>
            <textarea
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={
                activeModule.placeholder || "Type your query here..."
              }
              className="flex-1 bg-gray-50 border border-gray-200 rounded-2xl py-4 pl-5 pr-12 resize-none focus:outline-none focus:ring-2 focus:ring-agri-green/20 focus:border-agri-green transition-all"
              rows={2}
              onKeyDown={async (e) => {
                if (e.key === " " && currentLang !== "en") {
                  const newText = await transliterateWord(query);
                  if (newText !== query) {
                    setQuery(newText + " ");
                    e.preventDefault();
                  }
                }
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  handleSubmit(e);
                }
              }}
            />
            <button
              type="submit"
              disabled={(!query.trim() && !imageBase64) || loading}
              className="absolute right-4 bottom-4 w-10 h-10 rounded-xl bg-agri-green text-white flex items-center justify-center hover:bg-agri-dark transition shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Send className="w-5 h-5 ml-1" />
            </button>
          </form>
          <p className="text-center text-[10px] text-gray-400 mt-1 font-medium uppercase tracking-widest">
            {activeUi.mistake}
          </p>
        </div>
      </div>
    </div>
  );
}
