import React, { useState, useRef, useEffect, useCallback } from "react";
import api from "../utils/api";
import { useLanguage } from "../context/LanguageContext";
import { usePresenceActions } from "../context/PresenceContext";
import { useAuth } from "../context/AuthContext";
import { io } from "socket.io-client";

const LANGUAGES = [
  { code: "en", label: "English" },
  { code: "hi", label: "हिंदी" },
  { code: "mr", label: "मराठी" },
];

export default function ChatScreen() {
  const { language } = useLanguage();
  const { setOnline } = usePresenceActions();
  const { user } = useAuth();
  const [messages, setMessages] = useState([]);
  const [history, setHistory] = useState([]);
  const [input, setInput] = useState("");
  const [file, setFile] = useState(null);
  const [chatLanguage, setChatLanguage] = useState(language);
  
  useEffect(() => {
    setChatLanguage(language);
  }, [language]);

  const [chatId, setChatId] = useState(null);
  const [currentOtherPerson, setCurrentOtherPerson] = useState(null);
  const [loading, setLoading] = useState(false);
  const [lastSent, setLastSent] = useState(0);
  const [error, setError] = useState("");
  const fileInputRef = useRef();
  const recognitionRef = useRef(null);
  const [voiceSupported, setVoiceSupported] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [voiceInputEnabled, setVoiceInputEnabled] = useState(false);
  const [speakRepliesEnabled, setSpeakRepliesEnabled] = useState(false);
  const messagesEndRef = useRef(null);
  const socketRef = useRef(null);
  const presenceIntervalRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    const handleSpeechState = () => {
      setIsSpeaking(window.speechSynthesis.speaking);
    };
    const interval = setInterval(handleSpeechState, 500);
    return () => clearInterval(interval);
  }, []);

  const fetchHistory = useCallback(async () => {
    try {
      const res = await api.get("/chat/history");
      setHistory(res.data || []);
    } catch (err) {
      console.error("History fetch error:", err);
    }
  }, []);

  const loadChat = async (id) => {
    if (id === chatId) return;
    setLoading(true);
    setError("");
    try {
      const res = await api.get(`/chat/${id}`);
      setChatId(res.data._id);
      setMessages(res.data.messages || []);
      
      const otherPerson = user.role === 'lawyer' ? res.data.user : res.data.lawyer;
      setCurrentOtherPerson(otherPerson);
    } catch (err) {
      setError("Could not load chat");
    } finally {
      setLoading(false);
    }
  };

  const startNewChat = async () => {
    if (user.role === 'lawyer') {
      setError("Lawyers must respond to requests to start a chat.");
      return;
    }
    setLoading(true);
    setError("");
    try {
      const res = await api.post("/chat/start", {});
      setChatId(res.data._id);
      setMessages([]);
      setCurrentOtherPerson(null);
      fetchHistory();
    } catch (err) {
      setError("Could not start new chat");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const initializeChat = async () => {
      setError("");
      try {
        const res = await api.get("/chat/history");
        const historyData = res.data || [];
        setHistory(historyData);
        if (historyData.length > 0) {
          await loadChat(historyData[0]._id);
        } else if (user?.role !== 'lawyer') {
          await startNewChat();
        }
      } catch (err) {
        setError("Could not initialize chat");
      }
    };
    initializeChat();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user?.role]);

  useEffect(() => {
    if (!user?.id) return;
    if (!socketRef.current) {
      socketRef.current = io(import.meta.env.VITE_API_URL || "http://localhost:3000", { withCredentials: true });
      socketRef.current.on("connect", () => setOnline(user.id, { name: user.name, role: user.role }));
    }
    setOnline(user.id, { name: user.name, role: user.role });
    if (presenceIntervalRef.current) clearInterval(presenceIntervalRef.current);
    presenceIntervalRef.current = setInterval(() => {
      if (socketRef.current?.connected) {
        socketRef.current.emit("user-presence", { userId: user.id, status: "online", lastSeen: new Date() });
        setOnline(user.id, { name: user.name, role: user.role });
      }
    }, 10000);
    return () => { if (presenceIntervalRef.current) clearInterval(presenceIntervalRef.current); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user?.id]);

  const ensureChat = async () => {
    if (chatId) return chatId;
    if (user.role === 'lawyer') throw new Error("Lawyers cannot start new chats directly.");
    const res = await api.post("/chat/start", {});
    setChatId(res.data._id);
    return res.data._id;
  };

  function mapUiLanguageToBcp47(ui) {
    const normalized = String(ui || "en").toLowerCase();
    if (normalized === "hi") return "hi-IN";
    if (normalized === "mr") return "mr-IN";
    return "en-IN";
  }

  const speakText = useCallback((text, langCode) => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    if (!text) return;
    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = mapUiLanguageToBcp47(langCode || chatLanguage);
      utterance.rate = 0.9;
      utterance.pitch = 1.0;
      utterance.onstart = () => setIsSpeaking(true);
      utterance.onend = () => setIsSpeaking(false);
      utterance.onerror = () => setIsSpeaking(false);
      window.speechSynthesis.speak(utterance);
    } catch { setIsSpeaking(false); }
  }, [chatLanguage]);

  const stopSpeaking = useCallback(() => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    }
  }, []);

  const sendMessage = async () => {
    if (!input && !file) return;
    const now = Date.now();
    if (now - lastSent < 2000) {
      setError("Please wait a moment...");
      return;
    }
    setLoading(true);
    setError("");
    setLastSent(now);
    try {
      const id = await ensureChat();
      const senderType = user.role === "lawyer" ? "lawyer" : "user";
      
      if (file) {
        const form = new FormData();
        form.append("file", file);
        form.append("language", chatLanguage);
        form.append("sender", senderType);
        const res = await api.post(`/chat/${id}/upload`, form, { headers: { "Content-Type": "multipart/form-data" } });
        setMessages(res.data.messages || []);
      } else {
        const res = await api.post(`/chat/${id}/message`, { text: input, sender: senderType, language: chatLanguage });
        setMessages(res.data.messages || []);
      }
      setInput("");
      setFile(null);
      if (fileInputRef.current) fileInputRef.current.value = "";
      fetchHistory();
    } catch (err) {
      setError(err.response?.data?.message || "Could not send message");
    } finally { setLoading(false); }
  };

  const onKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const formatBotResponse = (text) => {
    if (!text) return "";
    return text.split("\n").map((line, i) => {
      const citationMatch = line.match(/\[(\d+)\]/g);
      if (citationMatch) {
        let parts = [line];
        citationMatch.forEach((match) => {
          const num = match.replace(/[\[\]]/g, "");
          parts = parts.flatMap((p) => typeof p === "string" ? p.split(match).reduce((acc, curr, idx, arr) => 
            idx === arr.length - 1 ? [...acc, curr] : [...acc, curr, <span key={idx} className="bg-orange-500/20 text-orange-400 px-1 rounded mx-0.5 font-bold cursor-help" title={`Reference ${num}`}>[{num}]</span>], []) : [p]);
        });
        return <div key={i} className="mb-2">{parts}</div>;
      }
      return <div key={i} className="mb-2">{line}</div>;
    });
  };

  return (
    <div className="h-screen flex bg-black text-white pt-20">
      {/* Sidebar */}
      <div className="hidden md:flex flex-col w-72 bg-gray-950 border-r border-gray-800 h-full overflow-y-auto">
        <div className="p-4 border-b border-gray-800">
          <button
            onClick={startNewChat}
            className={`w-full py-3 ${user.role === 'lawyer' ? 'bg-gray-800 text-gray-500 cursor-not-allowed' : 'bg-gradient-saffron text-black'} font-black rounded-xl transition shadow-lg flex items-center justify-center gap-2`}
            disabled={user.role === 'lawyer'}
          >
            <span>+</span> {user.role === 'lawyer' ? 'Inbox' : 'New Chat'}
          </button>
        </div>
        <div className="flex-1 overflow-y-auto p-3 space-y-2">
          <h3 className="text-[10px] font-black text-gray-400 uppercase tracking-widest px-2 mb-2">History</h3>
          {history.map((item) => (
            <button
              key={item._id}
              onClick={() => loadChat(item._id)}
              className={`w-full text-left p-3 rounded-xl transition border ${
                chatId === item._id ? "bg-orange-500/10 border-orange-500/30 text-orange-400" : "bg-transparent border-transparent hover:bg-gray-900 text-gray-400"
              }`}
            >
              <p className="text-xs font-bold truncate">{item.otherPerson?.name || "NyayaMitra AI"}</p>
              <p className="text-[10px] opacity-70 truncate">{item.snippet}</p>
              <p className="text-[9px] opacity-40 mt-1">{new Date(item.date).toLocaleDateString()}</p>
            </button>
          ))}
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 flex flex-col relative h-full">
        <div className="flex items-center justify-between p-4 border-b border-gray-800 bg-black/40 backdrop-blur-md">
          <div>
            <h2 className="text-xl font-black text-gradient-saffron">
              {currentOtherPerson ? currentOtherPerson.name : "NyayaMitra AI"}
            </h2>
            <p className="text-[9px] text-gray-400 uppercase tracking-widest">
              {currentOtherPerson ? currentOtherPerson.role : "Legal Intelligence"}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <select
              value={chatLanguage}
              onChange={(e) => setChatLanguage(e.target.value)}
              className="bg-gray-900 border border-gray-700 text-[10px] font-bold px-2 py-1 rounded-lg outline-none"
            >
              {LANGUAGES.map((l) => <option key={l.code} value={l.code}>{l.label}</option>)}
            </select>
            <button
              onClick={() => setSpeakRepliesEnabled(!speakRepliesEnabled)}
              className={`p-2 rounded-lg transition ${speakRepliesEnabled ? "bg-orange-500 text-black" : "bg-gray-900 text-gray-400"}`}
            >
              🔊
            </button>
          </div>
        </div>

        {error && (
          <div className="mx-4 mt-4 p-3 bg-red-500/10 border border-red-500/30 rounded-xl text-red-400 text-[11px] font-bold flex justify-between items-center animate-pulse">
            <span>{error}</span>
            <button onClick={() => setError("")}>✕</button>
          </div>
        )}

        <div className="flex-1 overflow-y-auto p-4 space-y-6">
          {messages.length === 0 && !loading && (
            <div className="h-full flex items-center justify-center opacity-30">
              <div className="text-center">
                <div className="text-5xl mb-4">⚖️</div>
                <p className="text-xs font-bold uppercase tracking-widest">Awaiting Inquiry</p>
              </div>
            </div>
          )}

          {messages.map((msg, idx) => {
            const isMe = (msg.sender === "user" && user.role === "user") || (msg.sender === "lawyer" && user.role === "lawyer");
            return (
              <div key={idx} className={`flex ${isMe ? "justify-end" : "justify-start"}`}>
                <div className={`max-w-[85%] md:max-w-2xl rounded-2xl p-4 shadow-xl ${
                  isMe ? "bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-700 text-white rounded-br-none" : "bg-gray-900/50 border border-gray-800 text-gray-200 rounded-bl-none"
                }`}>
                  <div className="text-sm leading-relaxed whitespace-pre-wrap">{msg.sender === "bot" ? formatBotResponse(msg.text) : msg.text}</div>
                  {msg.sender === "bot" && (
                    <div className="mt-3 pt-3 border-t border-gray-800 flex gap-2">
                      <button
                        onClick={() => isSpeaking ? stopSpeaking() : speakText(msg.text, chatLanguage)}
                        className={`text-[9px] px-2 py-1 rounded font-black uppercase border ${isSpeaking ? "bg-red-500/10 border-red-500 text-red-400" : "bg-gray-800 border-gray-700 text-gray-400"}`}
                      >
                        {isSpeaking ? "Stop" : "Play"}
                      </button>
                      <button onClick={() => navigator.clipboard.writeText(msg.text)} className="text-[9px] px-2 py-1 bg-gray-800 border border-gray-700 text-gray-400 rounded font-black uppercase">Copy</button>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
          {loading && (
            <div className="flex justify-start">
              <div className="bg-gray-900/50 p-4 rounded-2xl rounded-bl-none border border-gray-800">
                <div className="flex gap-1">
                  <div className="w-1.5 h-1.5 bg-orange-500 rounded-full animate-bounce"></div>
                  <div className="w-1.5 h-1.5 bg-orange-500 rounded-full animate-bounce delay-100"></div>
                  <div className="w-1.5 h-1.5 bg-orange-500 rounded-full animate-bounce delay-200"></div>
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        <div className="p-4 bg-black/40 backdrop-blur-md">
          <div className="max-w-4xl mx-auto flex gap-2 items-end bg-gray-900/80 p-2 rounded-2xl border border-gray-800">
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={onKeyDown}
              placeholder="Inquire..."
              className="flex-1 p-3 bg-transparent border-none text-white text-sm placeholder-gray-600 h-12 max-h-32 resize-none focus:ring-0 outline-none"
            />
            <button
              onClick={sendMessage}
              className="p-3 bg-gradient-saffron text-black rounded-xl font-black transition disabled:opacity-30 hover:scale-105"
              disabled={loading || !input}
            >
              ➤
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
