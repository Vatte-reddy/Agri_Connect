import React, { useState, useEffect } from "react";
import {
  Users,
  MessageSquare,
  ThumbsUp,
  MapPin,
  Search,
  Award,
  Filter,
  Share2,
  ChevronRight,
  TrendingUp,
  Clock,
  Send,
  Sparkles,
  Loader2,
  Bot,
  Lightbulb,
  Map,
  Mic,
  Volume2,
  VolumeX,
} from "lucide-react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

const initialDiscussions = [
  {
    id: 1,
    author: "Ramesh Kumar",
    avatar: "RK",
    role: "Cotton Farmer",
    location: "Warangal",
    time: "2 hours ago",
    title: "Best practices for applying urea in black soil during monsoon?",
    preview:
      "I've noticed excessive leaching this year due to heavy rainfall. Should I split the application into three smaller doses instead of two?",
    tags: ["Fertilizers", "Cotton", "Monsoon"],
    likes: 24,
    comments: 15,
    trending: true,
  },
  {
    id: 2,
    author: "Srinivas Reddy",
    avatar: "SR",
    role: "Paddy Expert",
    location: "Nizamabad",
    time: "5 hours ago",
    title:
      "New high-yield paddy variety (MTU-1010) seeds available at subsidised rates",
    preview:
      "The local agriculture department is distributing MTU-1010 seeds starting this Friday. Make sure to carry your passbook and Aadhaar.",
    tags: ["Seeds", "Subsidies", "Paddy"],
    likes: 89,
    comments: 32,
    trending: true,
  },
  {
    id: 3,
    author: "Lakshmi N.",
    avatar: "LN",
    role: "Organic Farmer",
    location: "Khammam",
    time: "1 day ago",
    title:
      "Looking for recommendations for natural pest control for Chilli crops",
    preview:
      "Thrips are starting to affect my chilli crop. Has anyone had success with Neem oil mixed with Agniastra this season?",
    tags: ["Organic", "Pest Control", "Chilli"],
    likes: 45,
    comments: 21,
    trending: false,
  },
];

const featuredExperts = [
  {
    name: "Dr. K. Venkatesh",
    title: "Senior Agronomist",
    institute: "PJTSAU",
    specialty: "Soil Health & Crop Nutrition",
    rating: "4.9",
    answered: 1240,
  },
  {
    name: "Swapna Rao",
    title: "Plant Pathologist",
    institute: "Agriculture Dept.",
    specialty: "Pest Management",
    rating: "4.8",
    answered: 850,
  },
];

// Helper to compute relative time from a date
function timeAgo(dateStr) {
  if (!dateStr) return "";
  const now = new Date();
  const then = new Date(dateStr);
  const diffMs = now - then;
  const diffSec = Math.floor(diffMs / 1000);
  const diffMin = Math.floor(diffSec / 60);
  const diffHr = Math.floor(diffMin / 60);
  const diffDay = Math.floor(diffHr / 24);
  if (diffDay > 0) return `${diffDay} day${diffDay > 1 ? "s" : ""} ago`;
  if (diffHr > 0) return `${diffHr} hour${diffHr > 1 ? "s" : ""} ago`;
  if (diffMin > 0) return `${diffMin} minute${diffMin > 1 ? "s" : ""} ago`;
  return "Just now";
}

// Helper to get initials from a name
function getInitials(name) {
  if (!name) return "?";
  const parts = name.trim().split(" ");
  if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
  return name.substring(0, 2).toUpperCase();
}

export default function Community() {
  const currentUser = JSON.parse(localStorage.getItem("user") || "{}");
  const currentUserName = currentUser.name || "";

  const [activeTab, setActiveTab] = useState("discussions");
  const [discussions, setDiscussions] = useState(initialDiscussions);
  const [newPostText, setNewPostText] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [showInputBox, setShowInputBox] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  const [commentTexts, setCommentTexts] = useState({});
  const [showComments, setShowComments] = useState({});

  const [recordingField, setRecordingField] = useState(null);
  const [speakingId, setSpeakingId] = useState(null);
  const [currentLang, setCurrentLang] = useState("en");

  useEffect(() => {
    // Check for google translate cookie
    const match = document.cookie.match(/googtrans=\/en\/([^;]+)/);
    if (match && match[1]) {
      setCurrentLang(match[1]);
    }

    // Pre-load voices for TTS
    const loadVoices = () => {
      if (window.speechSynthesis) {
        window.speechSynthesis.getVoices();
      }
    };
    loadVoices();
    if (window.speechSynthesis.onvoiceschanged !== undefined) {
      window.speechSynthesis.onvoiceschanged = loadVoices;
    }
  }, []);

  const startListening = (fieldId, setFn) => {
    if (recordingField) return;
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert("Speech recognition is not supported in this browser.");
      return;
    }
    const recognition = new SpeechRecognition();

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
    recognition.lang = langMap[currentLang] || "en-IN";
    recognition.interimResults = true;

    recognition.onstart = () => setRecordingField(fieldId);
    recognition.onerror = (event) => {
      if (event.error !== "no-speech") console.error(event.error);
      setRecordingField(null);
    };
    recognition.onend = () => setRecordingField(null);
    recognition.onresult = (event) => {
      const transcript = Array.from(event.results)
        .map((result) => result[0].transcript)
        .join("");
      setFn(transcript);
    };
    recognition.start();
  };

  const handleTextToSpeech = (text, id) => {
    if (!("speechSynthesis" in window)) {
      alert("Your browser does not support text to speech.");
      return;
    }
    if (speakingId === id) {
      window.speechSynthesis.cancel();
      setSpeakingId(null);
      return;
    }
    window.speechSynthesis.cancel();

    // Clean markdown for better TTS
    const cleanText = text
      .replace(/[*_#]/g, "")
      .replace(/\[.*?\]\(.*?\)/g, "")
      .replace(/`{1,3}[\s\S]*?`{1,3}/g, "")
      .replace(/[^\w\s\u0900-\u0D7F.?!,]/gu, " ")
      .trim();

    if (!cleanText) return;

    const utterance = new SpeechSynthesisUtterance(cleanText);

    // Pick a voice that matches the language
    const voices = window.speechSynthesis.getVoices();
    const voiceLangMap = {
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

    const targetLangs = voiceLangMap[currentLang] || ["en-IN"];
    const matchedVoice = voices.find((v) =>
      targetLangs.some((lang) =>
        v.lang.toLowerCase().startsWith(lang.toLowerCase())
      )
    );

    if (matchedVoice) {
      utterance.voice = matchedVoice;
    }
    utterance.lang = targetLangs[0];
    utterance.rate = 0.9;

    utterance.onend = () => setSpeakingId(null);
    utterance.onerror = () => setSpeakingId(null);
    setSpeakingId(id);
    window.speechSynthesis.speak(utterance);
  };

  useEffect(() => {
    fetchDiscussions();
  }, []);

  const fetchDiscussions = async () => {
    try {
      const res = await fetch(`${import.meta.env.VITE_BACK_END}/discussions`);
      if (res.ok) {
        const data = await res.json();
        if (data.length > 0) {
          setDiscussions(
            data.map((d) => ({
              ...d,
              id: d._id || d.id,
              time: d.createdAt ? timeAgo(d.createdAt) : (d.time || ""),
            }))
          );
        }
      }
    } catch (error) {
      console.error("Failed to fetch discussions", error);
    }
  };

  const handleLike = async (postId) => {
    try {
      const res = await fetch(
        `${import.meta.env.VITE_BACK_END}/discussions/${postId}/like`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            hasLiked: discussions.find((d) => d.id === postId)?.hasLiked,
          }),
        },
      );
      if (res.ok) {
        const data = await res.json();
        setDiscussions((prev) =>
          prev.map((post) => {
            if (post.id === postId) {
              return {
                ...post,
                likes: data.likes,
                hasLiked: data.hasLiked,
              };
            }
            return post;
          }),
        );
      }
    } catch (error) {
      console.error("Failed to like post", error);
    }
  };

  const handleToggleComments = (postId) => {
    setShowComments((prev) => ({ ...prev, [postId]: !prev[postId] }));
  };

  const handleAddComment = async (postId) => {
    const text = commentTexts[postId];
    if (!text || !text.trim()) return;

    try {
        const user = JSON.parse(localStorage.getItem("user") || "{}");
        const userName = user.name || "Farmer";

        const res = await fetch(
          `${import.meta.env.VITE_BACK_END}/discussions/${postId}/comment`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              text,
              author: userName,
            }),
          },
        );

      if (res.ok) {
        const data = await res.json();
        setDiscussions((prev) =>
          prev.map((post) => {
            if (post.id === postId) {
              return {
                ...post,
                commentsList: data.commentsList,
                comments: data.comments,
              };
            }
            return post;
          }),
        );
        setCommentTexts((prev) => ({ ...prev, [postId]: "" }));
      }
    } catch (error) {
      console.error("Failed to add comment", error);
    }
  };

  // AI Tab State
  const [localGroups, setLocalGroups] = useState("");
  const [isFetchingTab, setIsFetchingTab] = useState(false);

  const [expertChatMessages, setExpertChatMessages] = useState([
    {
      role: "ai",
      text: "Hello, hardworking farmers! As your agricultural advisor, how can I assist you with your crop management today?",
    },
  ]);
  const [expertChatInput, setExpertChatInput] = useState("");
  const [isExpertSending, setIsExpertSending] = useState(false);

  const fetchAiContentForTab = async (tabName) => {
    setActiveTab(tabName);

    // Check if we already fetched it
    if (tabName === "local" && localGroups) return;

    if (tabName === "local") {
      setIsFetchingTab(true);
      try {
        const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
        if (!apiKey) throw new Error("API Key missing");

        const prompt =
          "Suggest 3 types of local farming cooperatives, FPOs (Farmer Producer Organizations), or WhatsApp grouped communities a farmer should look for to improve their local network. Be comprehensive and helpful. Always respond in English only.";

        const response = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              contents: [{ parts: [{ text: prompt }] }],
              generationConfig: { maxOutputTokens: 1500, temperature: 0.7 },
            }),
          },
        );

        const data = await response.json();
        if (data.error) throw new Error(data.error.message);

        const reply = data.candidates[0].content.parts[0].text;
        setLocalGroups(reply);
      } catch (error) {
        console.error("Failed to fetch AI content:", error);
        setLocalGroups(
          "Failed to load content via AI at this moment. Please try again later.",
        );
      } finally {
        setIsFetchingTab(false);
      }
    }
  };

  const handlePost = async () => {
    if (!newPostText.trim() || isGenerating) return;

    const user = JSON.parse(localStorage.getItem("user") || "{}");
    const userName = user.name || "Farmer";
    const userLocation = user.location || user.village || user.city || "India";

    const userPost = {
      author: userName,
      avatar: userName,
      role: user.role || "Farmer",
      location: userLocation,
      title: "Community Inquiry",
      preview: newPostText,
      tags: ["General"],
      trending: false,
    };

    const queryText = newPostText;
    setNewPostText("");
    setIsGenerating(true);
    setShowInputBox(false);

    let savedPost = { ...userPost, id: Date.now(), isAiLoading: true, time: "Just now" };

    try {
      // Create local DB entry first
      const dbRes = await fetch(
        `${import.meta.env.VITE_BACK_END}/discussions`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(userPost),
        },
      );
      if (dbRes.ok) {
        const dbData = await dbRes.json();
        savedPost = { ...dbData, id: dbData._id, isAiLoading: true, time: "Just now" };
      }
      setDiscussions([savedPost, ...discussions]);
    } catch (e) {
      console.error("Failed to save post to db", e);
      setDiscussions([savedPost, ...discussions]);
    }

    try {
      const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
      if (!apiKey) throw new Error("API Key missing");

      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: [
              {
                parts: [
                  {
                    text:
                      "You are an expert agricultural scientist AI helping farmers on a Community forum. Please provide a detailed and helpful answer to this query in English only: " +
                      queryText,
                  },
                ],
              },
            ],
            generationConfig: { maxOutputTokens: 1500, temperature: 0.7 },
          }),
        },
      );
      const data = await response.json();
      if (data.error) throw new Error(data.error.message);

      const reply = data.candidates[0].content.parts[0].text;

      // Update in DB
      if (savedPost._id) {
        await fetch(
          `${import.meta.env.VITE_BACK_END}/discussions/${savedPost._id}`,
          {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ aiResponse: reply }),
          },
        );
      }

      setDiscussions((prev) =>
        prev.map((p) =>
          p.id === savedPost.id
            ? { ...p, aiResponse: reply, isAiLoading: false }
            : p,
        ),
      );
    } catch (error) {
      setDiscussions((prev) =>
        prev.map((p) =>
          p.id === savedPost.id
            ? {
                ...p,
                aiResponse:
                  "AI prediction failed. Waiting for community members to respond.",
                isAiLoading: false,
              }
            : p,
        ),
      );
    } finally {
      setIsGenerating(false);
    }
  };

  const handleExpertChatSubmit = async (e) => {
    e.preventDefault();
    if (!expertChatInput.trim() || isExpertSending) return;

    const userText = expertChatInput.trim();
    // Add user message to UI immediately
    setExpertChatMessages((prev) => [
      ...prev,
      { role: "user", text: userText },
    ]);
    setExpertChatInput("");
    setIsExpertSending(true);

    try {
      const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
      if (!apiKey) throw new Error("API Key missing");

      const systemInstruction =
        "Context: You are an expert agricultural advisor helping a farmer. Please reply to this query in English only. Provide a helpful, dynamic response tailored to the user's specific question. Write in a highly structured, visually appealing way. Where appropriate, use:\n" +
        "- Short paragraphs.\n" +
        "- Emojis natively in the text (like 🌱, ✅, 💡, 💧).\n" +
        "- Bulleted or numbered lists for easy reading.\n" +
        "- Bold text to highlight key points.\n\n" +
        "User Query: " +
        userText;

      const payload = {
        contents: [{ role: "user", parts: [{ text: systemInstruction }] }],
        generationConfig: { maxOutputTokens: 3000, temperature: 0.7 },
      };

      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        },
      );

      const data = await response.json();
      if (data.error) throw new Error(data.error.message);

      const reply = data.candidates[0].content.parts[0].text;
      setExpertChatMessages((prev) => [...prev, { role: "ai", text: reply }]);
    } catch (error) {
      console.error("Chat API Error:", error);

      let errorMessage =
        "I'm sorry, I am having trouble connecting to my knowledge base right now. Please try again.";

      const lowerMessage = error?.message?.toLowerCase() || "";
      if (lowerMessage.includes("quota") || error?.message?.includes("429")) {
        errorMessage =
          "⏳ **High Traffic Alert**: The AI is currently experiencing high demand. Please wait about 30 seconds and try your question again!";
      } else if (lowerMessage.includes("leaked") || lowerMessage.includes("invalid api key") || lowerMessage.includes("permission denied")) {
        errorMessage =
          "🔑 **API Key Error**: Your Gemini API key is either missing, invalid, or has been disabled (reported as leaked). Please update your `VITE_GEMINI_API_KEY` in the `.env` file.";
      }

      setExpertChatMessages((prev) => [
        ...prev,
        {
          role: "ai",
          text: errorMessage,
        },
      ]);
    } finally {
      setIsExpertSending(false);
    }
  };

  const formatText = (text) => {
    // Process text line by line
    return text.split("\n").map((line, index) => {
      if (!line.trim()) return <br key={index} />;

      // Handle simple bolding **text**
      const processBolds = (str) => {
        return str.split("**").map((part, i) =>
          i % 2 === 1 ? (
            <strong key={i} className="text-gray-900 font-bold">
              {part}
            </strong>
          ) : (
            part
          ),
        );
      };

      // Handle numbered lists (e.g., "1. " or "2. ")
      if (/^\d+\.\s/.test(line.trim())) {
        return (
          <div
            key={index}
            className="pl-2 mt-4 mb-2 text-base font-bold text-gray-900"
          >
            {processBolds(line)}
          </div>
        );
      }

      // Handle bullet points or sub-items (often start with -, *, or an emoji)
      if (
        /^[-*]\s/.test(line.trim()) ||
        line.trim().startsWith("🌱") ||
        line.trim().startsWith("✅") ||
        line.trim().startsWith("💡")
      ) {
        return (
          <div
            key={index}
            className="pl-6 py-1 text-sm text-gray-600 flex items-start gap-2"
          >
            {!line.trim().startsWith("🌱") &&
              !line.trim().startsWith("✅") &&
              !line.trim().startsWith("💡") && (
                <span className="text-agri-green font-bold mt-0.5">•</span>
              )}
            <span>{processBolds(line.replace(/^[-*]\s/, ""))}</span>
          </div>
        );
      }

      // Default paragraph
      return (
        <div key={index} className="py-1">
          {processBolds(line)}
        </div>
      );
    });
  };

  const filteredDiscussions = discussions.filter(
    (post) =>
      post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.preview.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 w-full py-8 text-gray-900 bg-gray-50/50 min-h-screen">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-black text-gray-900 tracking-tight flex items-center gap-3">
            Farmer Community
            <span className="bg-green-100 text-green-700 text-sm font-bold px-3 py-1 rounded-full border border-green-200">
              Active Now
            </span>
          </h1>
          <p className="text-gray-500 font-medium mt-1 flex items-center gap-2">
            Ask questions, get AI-powered insights, and discover local groups.
          </p>
        </div>
        <button
          onClick={() => setShowInputBox(!showInputBox)}
          className="bg-agri-green text-white px-6 py-3 rounded-2xl font-bold shadow-[0_8px_16px_rgb(0,177,79,0.25)] hover:shadow-[0_4px_10px_rgb(0,177,79,0.2)] transition-all transform hover:-translate-y-0.5 flex items-center gap-2"
        >
          <MessageSquare className="w-5 h-5" />
          {showInputBox ? "Close Form" : "Start a Discussion"}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content Area */}
        <div className="lg:col-span-2 space-y-6">
          {/* Post Form */}
          {showInputBox && (
            <div className="bg-white rounded-3xl p-6 shadow-sm border border-agri-green/30 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none">
                <Bot className="w-24 h-24 text-agri-green" />
              </div>
              <h3 className="font-bold text-gray-900 mb-2 flex items-center gap-2 relative z-10">
                Ask the Community{" "}
                <span className="text-gray-400 font-normal">
                  and get an instant
                </span>{" "}
                AI Expert Response
              </h3>
              <div className="relative mt-2 z-10">
                <textarea
                  value={newPostText}
                  onChange={(e) => setNewPostText(e.target.value)}
                  placeholder="Describe your farming issue, post a question about crops, weather, or pricing..."
                  className="w-full bg-gray-50 border border-gray-200 rounded-2xl py-4 px-5 pr-24 outline-none focus:ring-2 focus:ring-agri-green/30 focus:border-agri-green transition-all resize-none font-medium"
                  rows={3}
                  disabled={isGenerating}
                />
                <button
                  type="button"
                  onClick={() => startListening("post", setNewPostText)}
                  className={`absolute bottom-3 right-14 w-10 h-10 rounded-xl flex items-center justify-center transition shadow-sm border ${recordingField === "post" ? "bg-red-50 text-red-500 border-red-200 animate-pulse" : "bg-white text-gray-500 border-gray-200 hover:text-agri-green hover:border-agri-green"}`}
                  title="Speech to Text"
                >
                  <Mic className="w-5 h-5" />
                </button>
                <button
                  onClick={handlePost}
                  disabled={!newPostText.trim() || isGenerating}
                  className="absolute bottom-3 right-3 w-10 h-10 rounded-xl bg-agri-green text-white flex items-center justify-center hover:bg-agri-dark transition shadow-sm disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isGenerating ? (
                    <Loader2 className="w-5 h-5 animate-spin" />
                  ) : (
                    <Send className="w-5 h-5 ml-0.5" />
                  )}
                </button>
              </div>
            </div>
          )}

          {/* Tabs & Search */}
          <div className="bg-white rounded-3xl p-4 shadow-sm border border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex gap-2 w-full sm:w-auto overflow-x-auto pb-2 sm:pb-0">
              <button
                onClick={() => setActiveTab("discussions")}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-sm whitespace-nowrap transition-colors ${activeTab === "discussions" ? "bg-green-50 text-agri-green" : "text-gray-500 hover:bg-gray-50"}`}
              >
                <Users className="w-4 h-4" /> Discussions
              </button>
              <button
                onClick={() => fetchAiContentForTab("experts")}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-sm whitespace-nowrap transition-colors ${activeTab === "experts" ? "bg-blue-50 text-blue-600" : "text-gray-500 hover:bg-gray-50"}`}
              >
                <Lightbulb className="w-4 h-4" /> Expert Advice
              </button>
              <button
                onClick={() => fetchAiContentForTab("local")}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-sm whitespace-nowrap transition-colors ${activeTab === "local" ? "bg-purple-50 text-purple-600" : "text-gray-500 hover:bg-gray-50"}`}
              >
                <Map className="w-4 h-4" /> Local Groups
              </button>
            </div>

            <div className="flex gap-2 w-full sm:w-auto">
              <div className="relative flex-1 sm:w-64">
                <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl py-2.5 pl-9 pr-4 text-sm font-medium text-gray-700 outline-none focus:border-agri-green focus:ring-2 focus:ring-agri-green/20 transition-all"
                />
              </div>
              <button className="p-2.5 border border-gray-200 rounded-xl hover:bg-gray-50 text-gray-500 transition-colors">
                <Filter className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Dynamic Content Rendering Based on Tab */}
          <div className="space-y-4">
            {isFetchingTab ? (
              <div className="bg-white rounded-3xl p-12 shadow-sm border border-gray-100 flex flex-col items-center justify-center text-center">
                <Loader2 className="w-10 h-10 text-agri-green animate-spin mb-4" />
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  Analyzing Data with Gemini AI...
                </h3>
                <p className="text-gray-500">
                  Generating the best recommendations tailored for Indian
                  farmers.
                </p>
              </div>
            ) : activeTab === "discussions" ? (
              <>
                {filteredDiscussions.map((post) => (
                  <div
                    key={post.id}
                    className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow group flex flex-col"
                  >
                    {/* Post Header */}
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-green-100 to-green-200 flex items-center justify-center font-black text-green-700 border-2 border-white shadow-sm">
                          {getInitials(post.author)}
                        </div>
                        <div>
                          <h4 className="font-bold text-gray-900 group-hover:text-agri-green transition-colors flex items-center gap-2">
                            {post.author}
                            {currentUserName && post.author === currentUserName && (
                              <span className="text-xs font-bold text-white bg-agri-green px-2 py-0.5 rounded-full">
                                You
                              </span>
                            )}
                            {post.id === 2 && (
                              <Award className="w-4 h-4 text-blue-500 fill-blue-500/20" />
                            )}
                          </h4>
                          <div className="flex items-center gap-2 text-xs font-semibold text-gray-500">
                            <span>{post.role}</span>
                            <span className="w-1 h-1 rounded-full bg-gray-300"></span>
                            <span className="flex items-center gap-0.5">
                              <MapPin className="w-3 h-3" /> {post.location}
                            </span>
                            {post.time && (
                              <>
                                <span className="w-1 h-1 rounded-full bg-gray-300"></span>
                                <span className="flex items-center gap-0.5">
                                  <Clock className="w-3 h-3" /> {post.time}
                                </span>
                              </>
                            )}
                          </div>
                        </div>
                      </div>
                      {post.trending && (
                        <span className="hidden sm:flex items-center gap-1 text-[10px] uppercase tracking-widest font-bold text-orange-500 bg-orange-50 px-2.5 py-1 rounded-lg">
                          <TrendingUp className="w-3 h-3" /> Trending
                        </span>
                      )}
                    </div>

                    {/* Post Content */}
                    <div className="mb-4">
                      <h3 className="font-bold text-lg text-gray-900 mb-2 leading-snug">
                        {post.title}
                      </h3>
                      <p className="text-gray-600 text-sm leading-relaxed">
                        {post.preview}
                      </p>
                    </div>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2 mb-5">
                      {post.tags.map((tag, i) => (
                        <span
                          key={i}
                          className="text-xs font-bold text-gray-500 bg-gray-100 px-3 py-1 rounded-full"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>

                    {/* AI Response Section */}
                    {(post.aiResponse || post.isAiLoading) && (
                      <div className="mt-2 mb-5 ml-4 sm:ml-10 bg-purple-50/50 rounded-2xl p-4 border border-purple-100/50 relative">
                        <div className="absolute -left-3 top-4 w-6 h-6 rounded-full bg-gradient-to-br from-purple-500 to-purple-600 flex items-center justify-center text-white border-2 border-white shadow-sm z-10">
                          <Bot className="w-3 h-3" />
                        </div>
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center gap-2 text-xs font-bold text-purple-700 uppercase tracking-widest">
                            <Sparkles className="w-3.5 h-3.5" /> Auto-Expert Reply
                          </div>
                          {!post.isAiLoading && post.aiResponse && (
                            <button
                              onClick={() => handleTextToSpeech(post.aiResponse, `post-${post.id}`)}
                              className="bg-white p-1.5 rounded-lg border border-purple-100 text-purple-600 hover:bg-purple-100 transition shadow-sm"
                              title="Listen to AI Response"
                            >
                              {speakingId === `post-${post.id}` ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                            </button>
                          )}
                        </div>
                        {post.isAiLoading ? (
                          <div className="flex items-center gap-2 text-sm font-medium text-gray-500">
                            <Loader2 className="w-4 h-4 animate-spin text-purple-500" />{" "}
                            Gathering expert insights via Gemini AI...
                          </div>
                        ) : (
                          <div className="text-sm text-gray-700 leading-relaxed font-medium mt-2">
                            <ReactMarkdown
                              remarkPlugins={[remarkGfm]}
                              components={{
                                p: ({ node, ...props }) => (
                                  <p className="mb-2 last:mb-0" {...props} />
                                ),
                                ul: ({ node, ...props }) => (
                                  <ul
                                    className="list-disc pl-5 mb-2 space-y-1"
                                    {...props}
                                  />
                                ),
                                ol: ({ node, ...props }) => (
                                  <ol
                                    className="list-decimal pl-5 mb-2 space-y-1"
                                    {...props}
                                  />
                                ),
                                li: ({ node, ...props }) => (
                                  <li className="pl-1" {...props} />
                                ),
                                strong: ({ node, ...props }) => (
                                  <strong
                                    className="font-bold text-gray-900"
                                    {...props}
                                  />
                                ),
                                h1: ({ node, ...props }) => (
                                  <h1
                                    className="text-xl font-bold mt-4 mb-2"
                                    {...props}
                                  />
                                ),
                                h2: ({ node, ...props }) => (
                                  <h2
                                    className="text-lg font-bold mt-3 mb-2"
                                    {...props}
                                  />
                                ),
                                h3: ({ node, ...props }) => (
                                  <h3
                                    className="text-base font-bold mt-2 mb-1"
                                    {...props}
                                  />
                                ),
                              }}
                            >
                              {post.aiResponse}
                            </ReactMarkdown>
                          </div>
                        )}
                      </div>
                    )}

                    {/* Post Footer/Actions */}
                    <div className="flex items-center justify-between pt-4 border-t border-gray-100 mt-auto">
                      <div className="flex gap-4 sm:gap-6">
                        <button
                          onClick={() => handleLike(post.id)}
                          className={`flex items-center gap-2 font-bold text-sm transition-colors ${post.hasLiked ? "text-agri-green" : "text-gray-500 hover:text-agri-green"}`}
                        >
                          <div
                            className={`p-1.5 rounded-full transition-colors ${post.hasLiked ? "bg-green-100" : "hover:bg-green-50"}`}
                          >
                            <ThumbsUp
                              className={`w-4 h-4 ${post.hasLiked ? "fill-current" : ""}`}
                            />
                          </div>
                          {post.likes}
                        </button>
                        <button
                          onClick={() => handleToggleComments(post.id)}
                          className={`flex items-center gap-2 font-bold text-sm transition-colors cursor-pointer ${showComments[post.id] ? "text-blue-500" : "text-gray-500 hover:text-blue-500"}`}
                        >
                          <div
                            className={`p-1.5 rounded-full transition-colors ${showComments[post.id] ? "bg-blue-100" : "hover:bg-blue-50"}`}
                          >
                            <MessageSquare
                              className={`w-4 h-4 ${showComments[post.id] ? "fill-current" : ""}`}
                            />
                          </div>
                          {post.comments}
                        </button>
                        <button className="flex items-center gap-2 text-gray-500 hover:text-purple-500 font-bold text-sm transition-colors">
                          <div className="p-1.5 rounded-full hover:bg-purple-50 transition-colors">
                            <Share2 className="w-4 h-4" />
                          </div>
                          <span className="hidden sm:inline">Share</span>
                        </button>
                        <button
                          onClick={() => handleTextToSpeech(post.preview, `post-tts-${post.id}`)}
                          className={`flex items-center gap-2 font-bold text-sm transition-all ${speakingId === `post-tts-${post.id}` ? "text-purple-600 animate-pulse" : "text-gray-500 hover:text-purple-600"}`}
                          title="Listen to Post"
                        >
                          <div className={`p-1.5 rounded-full transition-colors ${speakingId === `post-tts-${post.id}` ? "bg-purple-100" : "hover:bg-purple-50"}`}>
                            {speakingId === `post-tts-${post.id}` ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                          </div>
                          <span className="hidden sm:inline">Listen</span>
                        </button>
                      </div>
                      <button className="text-agri-green font-bold text-sm flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        View Thread <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>

                    {/* Comments Section */}
                    {showComments[post.id] && (
                      <div className="mt-4 pt-4 border-t border-gray-100">
                        <div className="flex flex-col gap-3 mb-4 max-h-60 overflow-y-auto pr-2">
                          {(post.commentsList || []).map((comment) => (
                            <div
                              key={comment.id || comment._id}
                              className="bg-gray-50 rounded-xl p-3 text-sm border border-gray-100"
                            >
                              <div className="flex justify-between items-center mb-1">
                                <span className="font-bold text-gray-900">
                                  {comment.author}
                                </span>
                                {comment.createdAt && (
                                  <span className="text-xs text-gray-400">
                                    {new Date(
                                      comment.createdAt,
                                    ).toLocaleDateString()}
                                  </span>
                                )}
                              </div>
                              <span className="text-gray-600 font-medium">
                                {comment.text}
                              </span>
                            </div>
                          ))}
                          {(!post.commentsList ||
                            post.commentsList.length === 0) && (
                            <div className="text-gray-400 text-sm text-center py-2 font-medium">
                              No comments yet. Be the first to start the
                              discussion!
                            </div>
                          )}
                        </div>
                        <div className="flex items-center gap-2">
                          <input
                            type="text"
                            placeholder="Write a comment..."
                            value={commentTexts[post.id] || ""}
                            onChange={(e) =>
                              setCommentTexts((prev) => ({
                                ...prev,
                                [post.id]: e.target.value,
                              }))
                            }
                            onKeyDown={(e) => {
                              if (e.key === "Enter") {
                                handleAddComment(post.id);
                              }
                            }}
                            className="flex-1 bg-gray-50 border border-gray-200 rounded-xl py-2 px-4 text-sm outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all font-medium"
                          />
                          <button
                            onClick={() => handleAddComment(post.id)}
                            disabled={!commentTexts[post.id]?.trim()}
                            className="bg-blue-600 text-white p-2.5 rounded-xl hover:bg-blue-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
                          >
                            <Send className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                ))}

                {filteredDiscussions.length === 0 && (
                  <div className="text-center py-10 bg-white rounded-3xl border border-gray-100 text-gray-500">
                    No discussions found matching '{searchTerm}'.
                  </div>
                )}
              </>
            ) : activeTab === "experts" ? (
              <div className="bg-white rounded-3xl shadow-sm border border-blue-100 flex flex-col overflow-hidden h-[600px]">
                {/* Header */}
                <div className="bg-blue-50/50 p-6 border-b border-blue-100 flex items-center gap-4 relative">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center text-white shadow-md z-10">
                    <Lightbulb className="w-6 h-6" />
                  </div>
                  <div className="z-10">
                    <h2 className="text-lg font-black text-gray-900 flex items-center gap-2">
                      Expert AI Advisor
                      <span className="bg-blue-100 text-blue-700 text-[10px] uppercase font-black px-2 py-0.5 rounded-full tracking-widest flex items-center gap-1">
                        <Sparkles className="w-3 h-3" /> Online
                      </span>
                    </h2>
                    <p className="text-gray-500 font-medium text-sm">
                      Ask any farming or crop management questions
                    </p>
                  </div>
                  <div className="absolute top-0 right-0 p-4 opacity-10 pointer-events-none">
                    <Bot className="w-24 h-24 text-blue-500" />
                  </div>
                </div>

                {/* Chat Messages */}
                <div className="flex-1 p-6 overflow-y-auto bg-gray-50/30 flex flex-col gap-5">
                  {expertChatMessages.map((msg, idx) => (
                    <div
                      key={idx}
                      className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                    >
                      <div
                        className={`max-w-[85%] rounded-2xl p-4 ${
                          msg.role === "user"
                            ? "bg-blue-600 text-white rounded-br-sm shadow-md"
                            : "bg-white border border-blue-100 shadow-sm rounded-bl-sm text-gray-800"
                        }`}
                      >
                        {msg.role === "ai" && (
                          <div className="flex items-center justify-between text-xs font-bold text-blue-600 uppercase tracking-widest mb-2 border-b border-gray-50 pb-2">
                            <div className="flex items-center gap-2">
                              <Bot className="w-3.5 h-3.5" /> AI Expert
                            </div>
                            <button
                              onClick={() => handleTextToSpeech(msg.text, `msg-${idx}`)}
                              className="text-blue-500 hover:text-blue-700 bg-blue-50 p-1 rounded-md hover:bg-blue-100 transition"
                              title="Listen"
                            >
                              {speakingId === `msg-${idx}` ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
                            </button>
                          </div>
                        )}
                        <div className="text-sm font-medium leading-relaxed mt-1 overflow-x-auto">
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
                  {isExpertSending && (
                    <div className="flex justify-start">
                      <div className="bg-white border border-blue-100 shadow-sm rounded-2xl rounded-bl-sm p-4 text-gray-500 flex items-center gap-3">
                        <Loader2 className="w-4 h-4 animate-spin text-blue-600" />
                        <span className="text-sm font-medium">
                          Generating expert advice...
                        </span>
                      </div>
                    </div>
                  )}
                </div>

                {/* Chat Input */}
                <div className="p-4 bg-white border-t border-gray-100">
                  <form
                    onSubmit={handleExpertChatSubmit}
                    className="relative flex items-center"
                  >
                    <input
                      type="text"
                      value={expertChatInput}
                      onChange={(e) => setExpertChatInput(e.target.value)}
                      placeholder="Type your question here..."
                      className="w-full bg-gray-50 border border-gray-200 rounded-2xl py-3.5 pl-5 pr-24 text-sm font-medium text-gray-700 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all"
                      disabled={isExpertSending}
                    />
                    <button
                      type="button"
                      onClick={() => startListening("expertchat", setExpertChatInput)}
                      className={`absolute right-14 w-10 h-10 rounded-xl flex items-center justify-center transition shadow-sm border ${recordingField === "expertchat" ? "bg-red-50 text-red-500 border-red-200 animate-pulse" : "bg-white text-gray-500 border-gray-200 hover:text-blue-600 hover:border-blue-300"}`}
                      title="Speech to Text"
                    >
                      <Mic className="w-4 h-4" />
                    </button>
                    <button
                      type="submit"
                      disabled={!expertChatInput.trim() || isExpertSending}
                      className="absolute right-2 w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center hover:bg-blue-700 transition shadow-sm disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <Send className="w-4 h-4 ml-0.5" />
                    </button>
                  </form>
                </div>
              </div>
            ) : activeTab === "local" ? (
              <div className="bg-white rounded-3xl p-8 shadow-sm border border-purple-100 flex flex-col relative overflow-hidden">
                <div className="absolute top-0 right-0 p-8 opacity-5 pointer-events-none">
                  <Map className="w-64 h-64 text-purple-500" />
                </div>
                <div className="flex items-center gap-2 text-xs font-bold text-purple-600 uppercase tracking-widest mb-4 z-10">
                  <Sparkles className="w-4 h-4" /> AI Generated Co-op
                  Recommendations
                </div>
                <h2 className="text-2xl font-black text-gray-900 mb-6 z-10">
                  Discover Local Groups & FPOs
                </h2>
                <div className="text-gray-700 leading-relaxed font-medium z-10">
                  {localGroups ? (
                    <ReactMarkdown
                      remarkPlugins={[remarkGfm]}
                      components={{
                        p: ({ node, ...props }) => (
                          <p className="mb-4 last:mb-0" {...props} />
                        ),
                        ul: ({ node, ...props }) => (
                          <ul
                            className="list-disc pl-5 mb-4 space-y-2"
                            {...props}
                          />
                        ),
                        ol: ({ node, ...props }) => (
                          <ol
                            className="list-decimal pl-5 mb-4 space-y-2"
                            {...props}
                          />
                        ),
                        li: ({ node, ...props }) => (
                          <li className="pl-1" {...props} />
                        ),
                        strong: ({ node, ...props }) => (
                          <strong
                            className="font-bold text-gray-900"
                            {...props}
                          />
                        ),
                        h1: ({ node, ...props }) => (
                          <h1
                            className="text-2xl font-black mt-6 mb-4"
                            {...props}
                          />
                        ),
                        h2: ({ node, ...props }) => (
                          <h2
                            className="text-xl font-bold mt-5 mb-3"
                            {...props}
                          />
                        ),
                        h3: ({ node, ...props }) => (
                          <h3
                            className="text-lg font-bold mt-4 mb-2"
                            {...props}
                          />
                        ),
                      }}
                    >
                      {localGroups}
                    </ReactMarkdown>
                  ) : (
                    "No local groups data available."
                  )}
                </div>
              </div>
            ) : null}
          </div>

          {activeTab === "discussions" && (
            <div className="text-center pt-4">
              <button className="text-gray-500 font-bold hover:text-gray-900 bg-white border border-gray-200 px-6 py-2.5 rounded-full shadow-sm hover:shadow transition-all">
                Load More Discussions
              </button>
            </div>
          )}
        </div>

        {/* Right Sidebar */}
        <div className="lg:col-span-1 space-y-6">
          {/* Top Experts Widget */}
          <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-black text-gray-900 text-lg flex items-center gap-2">
                <Award className="w-5 h-5 text-yellow-500" />
                Featured Experts
              </h3>
            </div>

            <div className="space-y-5">
              {featuredExperts.map((expert, idx) => (
                <div
                  key={idx}
                  className="flex gap-4 items-start pb-5 border-b border-gray-50 last:border-0 last:pb-0"
                >
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-blue-100 to-indigo-50 flex items-center justify-center font-black text-blue-700 overflow-hidden relative shadow-inner shrink-0">
                    <img
                      src={`https://api.dicebear.com/7.x/initials/svg?seed=${expert.name}&backgroundColor=0ea5e9`}
                      alt={expert.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-bold text-sm text-gray-900 flex items-center justify-between">
                      {expert.name}
                      <span className="text-xs font-bold text-amber-500 bg-amber-50 px-1.5 py-0.5 rounded flex items-center gap-0.5">
                        ★ {expert.rating}
                      </span>
                    </h4>
                    <p className="text-xs font-semibold text-gray-500 mt-0.5">
                      {expert.title}
                    </p>
                    <p className="text-[10px] uppercase tracking-wider font-bold text-gray-400 mt-1">
                      {expert.specialty}
                    </p>
                    <div className="flex items-center justify-between mt-3">
                      <span className="text-xs font-medium text-gray-500">
                        <strong className="text-gray-900">
                          {expert.answered}
                        </strong>{" "}
                        answers
                      </span>
                      <button className="text-xs font-bold text-blue-600 bg-blue-50 px-3 py-1 rounded-lg hover:bg-blue-100 transition-colors">
                        Ask
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Trending Topics Widget */}
          <div className="bg-gradient-to-br from-agri-green to-emerald-600 rounded-3xl shadow-[0_8px_20px_rgb(0,177,79,0.2)] p-6 text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
              <TrendingUp className="w-32 h-32" />
            </div>

            <h3 className="font-black text-lg mb-4 flex items-center gap-2 relative z-10">
              <TrendingUp className="w-5 h-5 text-white/80" />
              Trending Topics
            </h3>

            <div className="space-y-3 relative z-10">
              {[
                "PM-Kisan 14th Installment",
                "Drip Irrigation Setup",
                "Tomato Blight Disease",
                "Rabi Season Prep",
                "Solar Pump Subsidies",
              ].map((topic, i) => (
                <div
                  key={i}
                  className="bg-white/10 hover:bg-white/20 border border-white/10 backdrop-blur-sm px-4 py-2.5 rounded-xl font-bold text-sm cursor-pointer transition-colors flex justify-between items-center group"
                >
                  <span>{topic}</span>
                  <ChevronRight className="w-4 h-4 opacity-50 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                </div>
              ))}
            </div>
          </div>

          {/* Guidelines */}
          <div className="bg-gray-50 rounded-3xl shadow-sm border border-gray-100 p-6">
            <h3 className="font-bold text-gray-900 text-sm mb-3">
              Community Guidelines
            </h3>
            <ul className="text-xs text-gray-500 font-medium space-y-2">
              <li className="flex items-start gap-2">
                <span className="text-agri-green font-bold mt-0.5">•</span>
                Be respectful and helpful to fellow farmers.
              </li>
              <li className="flex items-start gap-2">
                <span className="text-agri-green font-bold mt-0.5">•</span>
                Don't spam or post promotional content without permission.
              </li>
              <li className="flex items-start gap-2">
                <span className="text-agri-green font-bold mt-0.5">•</span>
                Verify information before implementing major changes on your
                farm.
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
