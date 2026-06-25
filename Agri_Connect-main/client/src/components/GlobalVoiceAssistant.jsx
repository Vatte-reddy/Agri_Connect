import React, { useState, useEffect, useRef } from "react";
import { Mic, MicOff, X, Bot, Sparkles, Volume2, VolumeX, Loader2 } from "lucide-react";
import ReactMarkdown from "react-markdown";

export default function GlobalVoiceAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [response, setResponse] = useState("");
  const [currentLang, setCurrentLang] = useState("en");

  const recognitionRef = useRef(null);
  const synthesisRef = useRef(window.speechSynthesis);

  useEffect(() => {
    // Check for google translate cookie
    const match = document.cookie.match(/googtrans=\/en\/([^;]+)/);
    if (match && match[1]) {
      setCurrentLang(match[1]);
    }

    // Initialize Speech Recognition
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = false;
      recognitionRef.current.interimResults = false;
      
      // Set language based on translator
      const langMap = {
        en: "en-IN",
        hi: "hi-IN",
        te: "te-IN",
        ta: "ta-IN",
        ml: "ml-IN",
        kn: "kn-IN",
      };
      recognitionRef.current.lang = langMap[currentLang] || "en-IN";

      recognitionRef.current.onresult = (event) => {
        const text = event.results[0][0].transcript;
        setTranscript(text);
        processVoiceCommand(text);
      };

      recognitionRef.current.onend = () => {
        setIsListening(false);
      };

      recognitionRef.current.onerror = (event) => {
        console.error("Speech recognition error", event.error);
        setIsListening(false);
      };
    }
  }, [currentLang]);

  const toggleListening = () => {
    if (isListening) {
      recognitionRef.current?.stop();
    } else {
      setTranscript("");
      setResponse("");
      stopSpeaking();
      recognitionRef.current?.start();
      setIsListening(true);
      setIsOpen(true);
    }
  };

  const stopSpeaking = () => {
    synthesisRef.current?.cancel();
    setIsSpeaking(false);
  };

  const speakResponse = (text) => {
    if (!text) return;
    stopSpeaking();
    
    // Clean markdown for better TTS
    const cleanText = text.replace(/[*_#]/g, "").replace(/\[.*?\]\(.*?\)/g, "");
    
    const utterance = new SpeechSynthesisUtterance(cleanText);
    
    const langMap = {
      en: "en-IN",
      hi: "hi-IN",
      te: "te-IN",
      ta: "ta-IN",
    };
    utterance.lang = langMap[currentLang] || "en-IN";
    
    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);
    
    synthesisRef.current.speak(utterance);
  };

  const processVoiceCommand = async (text) => {
    setIsProcessing(true);
    try {
      const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
      if (!apiKey) throw new Error("API Key missing");

      const langNames = {
        en: "English",
        hi: "Hindi",
        te: "Telugu",
        ta: "Tamil",
      };
      const targetLang = langNames[currentLang] || "English";

      const prompt = `You are "AgriVoice", a smart voice assistant for Indian farmers. 
      The user just spoke to you. Answer their query concisely in ${targetLang}. 
      Keep the response short so it's easy to listen to. Use helpful emojis.
      
      User Query: ${text}
      
      Response (in ${targetLang}):`;

      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
            generationConfig: { maxOutputTokens: 500, temperature: 0.7 },
          }),
        }
      );

      const data = await res.json();
      if (data.error) throw new Error(data.error.message);

      const reply = data.candidates[0].content.parts[0].text;
      setResponse(reply);
      speakResponse(reply);
    } catch (error) {
      console.error("AI Error", error);
      setResponse("I'm sorry, I couldn't process that. Please try again.");
    } finally {
      setIsProcessing(false);
    }
  };

  if (!recognitionRef.current && !isOpen) return null;

  return (
    <div className="fixed bottom-6 right-6 z-[999]">
      {/* Floating Button */}
      <button
        onClick={toggleListening}
        className={`w-16 h-16 rounded-full flex items-center justify-center shadow-2xl transition-all duration-300 transform hover:scale-110 active:scale-95 ${
          isListening 
            ? "bg-red-500 scale-110 animate-pulse" 
            : "bg-agri-green text-white"
        } border-4 border-white`}
      >
        {isListening ? (
          <Mic className="w-8 h-8 text-white" />
        ) : (
          <Mic className="w-8 h-8 text-white" />
        )}
        
        {/* Radar concentric rings when listening */}
        {isListening && (
          <div className="absolute inset-0 rounded-full bg-red-500 animate-ping opacity-25"></div>
        )}
      </button>

      {/* Assistant Overlay */}
      {isOpen && (
        <div className="absolute bottom-20 right-0 w-[320px] sm:w-[380px] bg-white rounded-3xl shadow-2xl border border-gray-100 overflow-hidden animate-in slide-in-from-bottom-10 duration-300">
          <div className="bg-gradient-to-r from-agri-green to-agri-dark p-4 flex justify-between items-center text-white">
            <div className="flex items-center gap-2">
              <div className="bg-white/20 p-1.5 rounded-lg">
                <Bot className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-sm tracking-tight">AgriVoice AI</h3>
                <p className="text-[10px] opacity-80 uppercase font-black">Online Assistant</p>
              </div>
            </div>
            <button 
              onClick={() => {
                setIsOpen(false);
                stopSpeaking();
              }}
              className="p-1.5 hover:bg-white/10 rounded-full transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="p-5 max-h-[400px] overflow-y-auto">
            {/* User Transcript */}
            {transcript && (
              <div className="bg-gray-50 rounded-2xl p-4 mb-4 border border-gray-100 flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-agri-green/10 flex items-center justify-center text-agri-green shrink-0 mt-0.5">
                  <Mic className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">You said</p>
                  <p className="text-gray-700 font-medium text-sm leading-relaxed italic">"{transcript}"</p>
                </div>
              </div>
            )}

            {/* AI Response */}
            {isProcessing ? (
              <div className="flex items-center gap-3 text-agri-green p-4">
                <Loader2 className="w-5 h-5 animate-spin" />
                <span className="font-bold text-sm">AgriVoice is thinking...</span>
              </div>
            ) : response ? (
              <div className="bg-white rounded-2xl p-4 border-2 border-agri-green/10 shadow-sm">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2 text-[10px] font-black text-purple-600 uppercase tracking-widest">
                    <Sparkles className="w-3.5 h-3.5" /> Response
                  </div>
                  <button 
                    onClick={() => isSpeaking ? stopSpeaking() : speakResponse(response)}
                    className={`p-2 rounded-xl transition ${isSpeaking ? "bg-red-50 text-red-500" : "bg-agri-green/10 text-agri-green hover:bg-agri-green hover:text-white"}`}
                  >
                    {isSpeaking ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                  </button>
                </div>
                <div className="text-sm text-gray-800 leading-relaxed custom-markdown-v2">
                  <ReactMarkdown>{response}</ReactMarkdown>
                </div>
              </div>
            ) : (
              <div className="text-center py-8">
                <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4 border border-dashed border-gray-200">
                   <Mic className="w-8 h-8 text-gray-300" />
                </div>
                <h4 className="font-bold text-gray-900 mb-1">Tap the mic to ask</h4>
                <p className="text-xs text-gray-500 px-8 leading-relaxed">
                  "How is the weather today?" or "Tell me about current paddy prices."
                </p>
              </div>
            )}
          </div>

          <div className="p-3 bg-gray-50 border-t border-gray-100">
             <div className="text-[9px] text-center text-gray-400 font-bold uppercase tracking-tighter">
                Voice Assistant available in English, Hindi, & Telugu
             </div>
          </div>
        </div>
      )}
    </div>
  );
}
