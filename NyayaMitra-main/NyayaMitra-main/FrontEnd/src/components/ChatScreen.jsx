import React, { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import api from "../utils/api";

const LANGUAGES = [
  { code: "en", label: "English" },
  { code: "hi", label: "Hindi" },
  { code: "mr", label: "Marathi" },
];

export default function ChatScreen() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [file, setFile] = useState(null);
  const [language, setLanguage] = useState("en");
  const [chatId, setChatId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const fileInputRef = useRef();
  const recognitionRef = useRef(null);
  const [voiceSupported, setVoiceSupported] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [voiceInputEnabled, setVoiceInputEnabled] = useState(false);
  const [speakRepliesEnabled, setSpeakRepliesEnabled] = useState(false);

  useEffect(() => {
    const startChat = async () => {
      setError("");
      try {
        const res = await api.post("/chat/start", {});
        setChatId(res.data._id);
        setMessages(res.data.messages || []);
      } catch (err) {
        setError(err.response?.data?.message || "Could not start chat");
      }
    };
    startChat();
  }, []);

  useEffect(() => {
    if (!chatId) return;
    const fetchChat = async () => {
      setError("");
      try {
        const res = await api.get(`/chat/${chatId}`);
        setMessages(res.data.messages || []);
      } catch (err) {
        setError(err.response?.data?.message || "Could not fetch chat");
      }
    };
    fetchChat();
  }, [chatId]);

  const ensureChat = async () => {
    if (chatId) return chatId;
    const res = await api.post("/chat/start", {});
    setChatId(res.data._id);
    return res.data._id;
  };

  function mapUiLanguageToBcp47(ui) {
    const normalized = String(ui || 'en').toLowerCase();
    if (normalized === 'hi') return 'hi-IN';
    if (normalized === 'mr') return 'mr-IN';
    return 'en-IN';
  }

  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const synthesisSupported = typeof window !== 'undefined' && 'speechSynthesis' in window;
    setVoiceSupported(Boolean(SpeechRecognition) || synthesisSupported);

    if (!SpeechRecognition) {
      recognitionRef.current = null;
      setIsListening(false);
      return;
    }
    const rec = new SpeechRecognition();
    rec.continuous = true;
    rec.interimResults = true;
    rec.lang = mapUiLanguageToBcp47(language);
    rec.onresult = (event) => {
      let transcript = '';
      for (let i = event.resultIndex; i < event.results.length; i++) {
        const piece = event.results[i][0].transcript;
        transcript += piece;
      }
      setInput(prev => transcript.trim());
    };
    rec.onend = () => {
      setIsListening(false);
    };
    rec.onerror = () => {
      setIsListening(false);
    };
    recognitionRef.current = rec;
    // stop active listening when language changes
    if (isListening) {
      try { rec.stop(); } catch (_) {}
      setIsListening(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [language]);

  const startListening = () => {
    const rec = recognitionRef.current;
    if (!rec) return;
    try {
      rec.lang = mapUiLanguageToBcp47(language);
      rec.start();
      setIsListening(true);
    } catch (_) {
      // ignore repeated starts
    }
  };

  const stopListening = () => {
    const rec = recognitionRef.current;
    if (!rec) return;
    try { rec.stop(); } catch (_) {}
    setIsListening(false);
  };

  const speakText = (text, langCode) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    if (!text) return;
    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = mapUiLanguageToBcp47(langCode || language);
      utterance.rate = 1.0;
      utterance.pitch = 1.0;
      window.speechSynthesis.speak(utterance);
    } catch (_) {
      // no-op
    }
  };

  useEffect(() => {
    if (!speakRepliesEnabled) return;
    const lastBot = [...messages].reverse().find(m => m.sender === 'bot');
    if (lastBot && lastBot.text) {
      speakText(lastBot.text, language);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [messages, speakRepliesEnabled]);

  useEffect(() => {
    const onKeyDown = (e) => {
      // Toggle voice input with Alt+C (avoids typing conflicts)
      if ((e.altKey && (e.key === 'c' || e.key === 'C'))) {
        e.preventDefault();
        setVoiceInputEnabled(v => !v);
        if (!voiceInputEnabled) startListening(); else stopListening();
      }
      // Quick push-to-talk: hold Shift+C to start, release to stop
      if (e.shiftKey && (e.key === 'c' || e.key === 'C')) {
        e.preventDefault();
        startListening();
      }
    };
    const onKeyUp = (e) => {
      if (e.shiftKey && (e.key === 'c' || e.key === 'C')) {
        e.preventDefault();
        stopListening();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [voiceInputEnabled, language]);

  const sendMessage = async () => {
    if (!input && !file) return;
    setLoading(true);
    setError("");
    try {
      const id = await ensureChat();
      if (file) {
        const form = new FormData();
        form.append("file", file);
        form.append("language", language);
        const res = await api.post(`/chat/${id}/upload`, form, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        setMessages(res.data.messages || []);
      } else {
        const res = await api.post(`/chat/${id}/message`, { text: input, sender: "user", language });
        setMessages(res.data.messages || []);
      }
      setInput("");
      setFile(null);
      if (fileInputRef.current) fileInputRef.current.value = "";
    } catch (err) {
      setError(err.response?.data?.message || "Could not send message");
    } finally {
      setLoading(false);
    }
  };

  const onKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-black text-white p-4">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold">NyayaMitra</h2>
        <select
          value={language}
          onChange={e => setLanguage(e.target.value)}
          className="bg-gray-800 border border-gray-700 p-2 rounded-lg text-white"
        >
          {LANGUAGES.map(l => (
            <option key={l.code} value={l.code}>{l.label}</option>
          ))}
        </select>
        <div className="flex items-center gap-2 ml-2">
          <button
            type="button"
            onClick={() => {
              const next = !voiceInputEnabled;
              setVoiceInputEnabled(next);
              if (next) startListening(); else stopListening();
            }}
            className={`px-3 py-2 rounded-lg ${voiceInputEnabled ? 'bg-red-600' : 'bg-gray-700'} disabled:opacity-50`}
            disabled={!voiceSupported}
            title={voiceSupported ? 'Alt+C to toggle, Shift+C push-to-talk' : 'Voice not supported in this browser'}
          >
            {isListening ? '🎙️ Listening…' : '🎙️ Voice'}
          </button>
          <button
            type="button"
            onClick={() => setSpeakRepliesEnabled(v => !v)}
            className={`px-3 py-2 rounded-lg ${speakRepliesEnabled ? 'bg-indigo-600' : 'bg-gray-700'}`}
            title="Speak AI replies"
          >
            🔊 Speak
          </button>
        </div>
      </div>
      {error && <div className="mb-2 text-red-400">{error}</div>}
      <div className="flex-1 overflow-y-auto space-y-4 mb-4">
        {loading && <div className="text-gray-400">Loading...</div>}
        {messages.map((msg, idx) => (
          <motion.div
            key={idx}
            initial={{ x: msg.sender === "user" ? 50 : -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            className={`p-3 rounded-lg max-w-md ${msg.sender === "user" ? "bg-indigo-600 self-end ml-auto" : msg.sender === "bot" ? "bg-gray-800" : "bg-green-700"}`}
          >
            {msg.fileUrl && (
              <div className="mb-2 text-xs text-gray-300">
                📎 Attachment:{" "}
                <a
                  href={`${api.defaults.baseURL}${msg.fileUrl}`}
                  target="_blank"
                  rel="noreferrer"
                  className="underline hover:text-gray-200"
                >
                  {msg.fileUrl.split('/').pop()}
                </a>
              </div>
            )}
            <p>{msg.text}</p>
            {msg.sender === 'bot' && msg.text && (
              <div className="mt-2 text-xs">
                <button
                  onClick={() => speakText(msg.text, language)}
                  className="underline text-gray-300 hover:text-gray-100"
                  title="Play this reply"
                >
                  🔊 Play
                </button>
              </div>
            )}
            {Array.isArray(msg.citations) && msg.citations.length > 0 && (
              <div className="mt-2 space-y-1 text-xs text-gray-300">
                {msg.citations.map((c, i) => (
                  <div key={i} className="border-t border-gray-700 pt-1">
                    <div className="font-semibold">[{i + 1}] {c.act}{c.section ? `, Sec ${c.section}` : ''}{c.title ? ` — ${c.title}` : ''}</div>
                    {c.snippet && <div className="italic">“{c.snippet}”</div>}
                    {c.sourceUrl && (
                      <a href={c.sourceUrl} target="_blank" rel="noreferrer" className="underline">
                        Source
                      </a>
                    )}
                  </div>
                ))}
              </div>
            )}
          </motion.div>
        ))}
      </div>
      <div className="flex gap-2 items-center">
        <textarea
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={onKeyDown}
          placeholder="Write a message... (Shift+Enter for newline)"
          className="flex-1 p-3 rounded-lg bg-gray-800 border border-gray-700 h-16 resize-none"
        />
        <input
          type="file"
          ref={fileInputRef}
          onChange={e => setFile(e.target.files[0])}
          className="hidden"
          id="file-upload"
          accept=".png,.jpg,.jpeg,.webp,.bmp,.tif,.tiff,.pdf,.docx,.txt"
        />
        <label htmlFor="file-upload" className="bg-gray-700 p-3 rounded-lg cursor-pointer hover:bg-gray-600">
          📎
        </label>
        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={sendMessage}
          className="bg-indigo-600 hover:bg-indigo-700 p-3 rounded-lg font-semibold"
          disabled={loading}
        >
          Send
        </motion.button>
      </div>
    </div>
  );
}
