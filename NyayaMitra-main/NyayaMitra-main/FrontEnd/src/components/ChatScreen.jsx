import React, { useState, useRef, useEffect, useCallback } from "react";
import api from "../utils/api";
import { useLanguage } from "../context/LanguageContext";
import { usePresence } from "../context/PresenceContext";
import { io } from "socket.io-client";

const LANGUAGES = [
  { code: "en", label: "English" },
  { code: "hi", label: "हिंदी" },
  { code: "mr", label: "मराठी" },
];

export default function ChatScreen() {
  const { language } = useLanguage();
  const { setOnline } = usePresence();
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [file, setFile] = useState(null);
  const [chatLanguage, setChatLanguage] = useState(language);
  const [chatId, setChatId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const fileInputRef = useRef();
  const recognitionRef = useRef(null);
  const [voiceSupported, setVoiceSupported] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [voiceInputEnabled, setVoiceInputEnabled] = useState(false);
  const [speakRepliesEnabled, setSpeakRepliesEnabled] = useState(false);
  const messagesEndRef = useRef(null);
  const socketRef = useRef(null);
  const presenceIntervalRef = useRef(null);
  const user = typeof window !== "undefined" ? JSON.parse(localStorage.getItem("user") || "null") : null;

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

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

  useEffect(() => {
    if (!user) return;

    if (!socketRef.current) {
      socketRef.current = io(
        import.meta.env.VITE_API_URL || "http://localhost:3000",
        { withCredentials: true }
      );

      socketRef.current.on("connect", () => {
        setOnline(user.id, { name: user.name, role: user.role });
      });

      socketRef.current.on("disconnect", () => {
        if (presenceIntervalRef.current) {
          clearInterval(presenceIntervalRef.current);
        }
      });
    }

    if (presenceIntervalRef.current) {
      clearInterval(presenceIntervalRef.current);
    }

    setOnline(user.id, { name: user.name, role: user.role });

    presenceIntervalRef.current = setInterval(() => {
      if (socketRef.current && socketRef.current.connected) {
        socketRef.current.emit("user-presence", {
          userId: user.id,
          status: "online",
          lastSeen: new Date(),
        });
        setOnline(user.id, { name: user.name, role: user.role });
      }
    }, 5000);

    return () => {
      if (presenceIntervalRef.current) {
        clearInterval(presenceIntervalRef.current);
      }
    };
  }, [user, setOnline]);

  const ensureChat = async () => {
    if (chatId) return chatId;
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

  useEffect(() => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;
    const synthesisSupported =
      typeof window !== "undefined" && "speechSynthesis" in window;
    setVoiceSupported(Boolean(SpeechRecognition) || synthesisSupported);

    if (!SpeechRecognition) {
      recognitionRef.current = null;
      setIsListening(false);
      return;
    }
    const rec = new SpeechRecognition();
    rec.continuous = true;
    rec.interimResults = true;
    rec.lang = mapUiLanguageToBcp47(chatLanguage);
    rec.onresult = (event) => {
      let transcript = "";
      for (let i = event.resultIndex; i < event.results.length; i++) {
        const piece = event.results[i][0].transcript;
        transcript += piece;
      }
      setInput(transcript.trim());
    };
    rec.onend = () => {
      setIsListening(false);
    };
    rec.onerror = () => {
      setIsListening(false);
    };
    recognitionRef.current = rec;
    if (isListening) {
      try {
        rec.stop();
      } catch {
        // ignore errors when stopping
      }
      setIsListening(false);
    }
  }, [chatLanguage, isListening]);

  const startListening = useCallback(() => {
    const rec = recognitionRef.current;
    if (!rec) return;
    try {
      rec.lang = mapUiLanguageToBcp47(chatLanguage);
      rec.start();
      setIsListening(true);
    } catch {
      // ignore repeated starts
    }
  }, [chatLanguage]);

  const stopListening = useCallback(() => {
    const rec = recognitionRef.current;
    if (!rec) return;
    try {
      rec.stop();
    } catch {
      // ignore errors when stopping
    }
    setIsListening(false);
  }, []);

  const speakText = useCallback((text, langCode) => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    if (!text) return;
    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = mapUiLanguageToBcp47(langCode || chatLanguage);
      utterance.rate = 0.9;
      utterance.pitch = 1.0;
      window.speechSynthesis.speak(utterance);
    } catch {
      // no-op
    }
  }, [chatLanguage]);

  useEffect(() => {
    if (!speakRepliesEnabled) return;
    const lastBot = [...messages].reverse().find((m) => m.sender === "bot");
    if (lastBot && lastBot.text) {
      speakText(lastBot.text, chatLanguage);
    }
  }, [messages, speakRepliesEnabled, speakText, chatLanguage]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.altKey && (e.key === "c" || e.key === "C")) {
        e.preventDefault();
        setVoiceInputEnabled((v) => !v);
        if (!voiceInputEnabled) startListening();
        else stopListening();
      }
      if (e.shiftKey && (e.key === "c" || e.key === "C")) {
        e.preventDefault();
        startListening();
      }
    };
    const onKeyUp = (e) => {
      if (e.shiftKey && (e.key === "c" || e.key === "C")) {
        e.preventDefault();
        stopListening();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
    };
  }, [voiceInputEnabled, chatLanguage, startListening, stopListening]);

  const sendMessage = async () => {
    if (!input && !file) return;
    setLoading(true);
    setError("");
    try {
      const id = await ensureChat();
      if (file) {
        const form = new FormData();
        form.append("file", file);
        form.append("language", chatLanguage);
        const res = await api.post(`/chat/${id}/upload`, form, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        setMessages(res.data.messages || []);
      } else {
        const res = await api.post(`/chat/${id}/message`, {
          text: input,
          sender: "user",
          language: chatLanguage,
        });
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

  const renderInlineFormatting = (text) => {
    const parts = [];
    let lastIndex = 0;
    
    const patterns = [
      { regex: /\*\*(.*?)\*\*/g, tag: 'bold' },
      { regex: /__(.*?)__/g, tag: 'bold' },
      { regex: /\*(.*?)\*/g, tag: 'italic' },
      { regex: /_(.*?)_/g, tag: 'italic' },
      { regex: /`(.*?)`/g, tag: 'code' },
      { regex: /\[(.*?)\]\((.*?)\)/g, tag: 'link' }
    ];

    let matches = [];
    patterns.forEach(({ regex, tag }) => {
      let match;
      while ((match = regex.exec(text)) !== null) {
        matches.push({ index: match.index, length: match[0].length, tag, text: match[1], url: match[2] });
      }
    });

    matches = matches.sort((a, b) => a.index - b.index);

    matches.forEach(({ index, length, tag, text: content, url }) => {
      if (index > lastIndex) {
        parts.push(text.substring(lastIndex, index));
      }
      if (tag === 'bold') {
        parts.push(<strong key={`${tag}-${index}`} className="font-bold text-orange-300">{content}</strong>);
      } else if (tag === 'italic') {
        parts.push(<em key={`${tag}-${index}`} className="italic text-gray-200">{content}</em>);
      } else if (tag === 'code') {
        parts.push(<code key={`${tag}-${index}`} className="bg-gray-900/80 px-2 py-1 rounded text-orange-200 text-xs font-mono">{content}</code>);
      } else if (tag === 'link') {
        parts.push(<a key={`${tag}-${index}`} href={url} target="_blank" rel="noreferrer" className="text-blue-400 hover:text-blue-300 underline">{content}</a>);
      }
      lastIndex = index + length;
    });

    if (lastIndex < text.length) {
      parts.push(text.substring(lastIndex));
    }

    return parts;
  };

  const formatBotResponse = (text) => {
    const lines = text.split("\n");
    const result = [];
    let i = 0;

    while (i < lines.length) {
      const line = lines[i];

      if (line.match(/^```[\w-]*$/)) {
        const lang = line.replace(/^```/, "").trim() || "plaintext";
        let codeContent = [];
        i++;
        while (i < lines.length && !lines[i].match(/^```$/)) {
          codeContent.push(lines[i]);
          i++;
        }
        i++;
        result.push(
          <div key={`code-${result.length}`} className="my-3 rounded-lg overflow-hidden border border-gray-700/50">
            <div className="bg-gray-900/90 px-3 py-2 text-xs font-semibold text-gray-400">
              {lang}
            </div>
            <pre className="bg-gray-950 p-4 text-xs font-mono text-gray-200 overflow-x-auto max-h-64">
              <code>{codeContent.join("\n")}</code>
            </pre>
          </div>
        );
        continue;
      }

      if (line.match(/^#+\s/)) {
        const level = line.match(/^#+/)[0].length;
        const content = line.replace(/^#+\s/, "");
        result.push(
          <div
            key={`h-${result.length}`}
            className={`font-bold mt-4 mb-2 ${
              level === 1
                ? "text-lg text-orange-300"
                : level === 2
                ? "text-base text-orange-200"
                : "text-sm text-orange-100"
            }`}
          >
            {renderInlineFormatting(content)}
          </div>
        );
      } else if (line.match(/^\d+\.\s/)) {
        result.push(
          <div key={`li-${result.length}`} className="ml-4 my-1.5 text-sm text-gray-200">
            {renderInlineFormatting(line)}
          </div>
        );
      } else if (line.match(/^[-*]\s/)) {
        result.push(
          <div key={`ul-${result.length}`} className="ml-4 my-1.5 text-sm text-gray-200">
            • {renderInlineFormatting(line.replace(/^[-*]\s/, ""))}
          </div>
        );
      } else if (line.match(/^\|.*\|/)) {
        const rows = [];
        while (i < lines.length && lines[i].match(/^\|.*\|/)) {
          rows.push(lines[i].split("|").filter(c => c.trim()));
          i++;
        }
        i--;
        result.push(
          <div key={`table-${result.length}`} className="my-3 overflow-x-auto">
            <table className="w-full text-xs border-collapse border border-gray-600/50">
              <tbody>
                {rows.map((row, ridx) => (
                  <tr key={ridx} className={ridx === 0 ? "bg-gray-800/50" : ""}>
                    {row.map((cell, cidx) => (
                      <td key={cidx} className="border border-gray-600/50 px-3 py-2 text-gray-200">
                        {renderInlineFormatting(cell.trim())}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
      } else if (line.trim() === "") {
        result.push(<div key={`space-${result.length}`} className="h-3" />);
      } else if (line.trim()) {
        result.push(
          <div key={`p-${result.length}`} className="text-sm text-gray-100 leading-relaxed mb-1.5">
            {renderInlineFormatting(line)}
          </div>
        );
      }

      i++;
    }

    return result;
  };

  const downloadResponse = (text, filename = "response.txt") => {
    const element = document.createElement("a");
    const file = new Blob([text], { type: "text/plain" });
    element.href = URL.createObjectURL(file);
    element.download = filename;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-gray-950 via-blue-950 to-gray-950 text-white p-4 mt-16">
      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-6 pb-6 border-b border-gray-700/50">
        <div>
          <h2 className="text-3xl font-bold text-gradient-saffron">
            NyayaMitra - Legal Assistant
          </h2>
          <p className="text-sm text-gray-400 mt-1">Ask any legal question</p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
          <select
            value={chatLanguage}
            onChange={(e) => setChatLanguage(e.target.value)}
            className="bg-gray-800/50 border border-gray-600 p-3 rounded-lg text-white font-semibold hover:border-orange-400 transition min-w-max"
          >
            {LANGUAGES.map((l) => (
              <option key={l.code} value={l.code}>
                {l.label}
              </option>
            ))}
          </select>

          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => {
                const next = !voiceInputEnabled;
                setVoiceInputEnabled(next);
                if (next) startListening();
                else stopListening();
              }}
              className={`px-4 py-2 rounded-lg font-semibold transition flex items-center gap-2 ${
                voiceInputEnabled
                  ? "bg-red-600 text-white shadow-lg shadow-red-600/50"
                  : "bg-gray-800 hover:bg-gray-700 text-gray-300"
              } disabled:opacity-50`}
              disabled={!voiceSupported}
              title="Alt+C: Toggle voice input | Shift+C: Push-to-talk"
            >
              <span className="text-lg"></span>
              <span className="hidden sm:inline">
                {isListening ? "Listening..." : "Voice"}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setSpeakRepliesEnabled((v) => !v)}
              className={`px-4 py-2 rounded-lg font-semibold transition flex items-center gap-2 ${
                speakRepliesEnabled
                  ? "bg-indigo-600 text-white shadow-lg shadow-indigo-600/50"
                  : "bg-gray-800 hover:bg-gray-700 text-gray-300"
              }`}
              title="Enable voice output for AI responses"
            >
              <span className="text-lg"></span>
              <span className="hidden sm:inline">Speak</span>
            </button>
          </div>
        </div>
      </div>

      {/* Error Message */}
      {error && (
        <div className="mb-4 p-4 bg-red-900/30 border border-red-700/50 rounded-lg text-red-200 text-sm">
          <div className="flex items-start gap-3">
            <span className="text-xl"></span>
            <div>{error}</div>
          </div>
        </div>
      )}

      {/* Messages Container */}
      <div className="flex-1 overflow-y-auto space-y-4 mb-6 px-2 py-4">
        {messages.length === 0 && !loading && (
          <div className="h-full flex items-center justify-center">
            <div className="text-center max-w-md">
              <h3 className="text-2xl font-bold mb-2">Welcome to NyayaMitra</h3>
              <p className="text-gray-400">
                Ask any legal question and get instant professional assistance
              </p>
              <p className="text-xs text-gray-500 mt-4">
                Available in English, हिंदी, and मराठी
              </p>
            </div>
          </div>
        )}

        {loading && (
          <div className="flex items-center justify-center gap-3 py-8">
            <div className="w-2 h-2 bg-orange-400 rounded-full animate-bounce"></div>
            <div className="w-2 h-2 bg-orange-400 rounded-full animate-bounce delay-100"></div>
            <div className="w-2 h-2 bg-orange-400 rounded-full animate-bounce delay-200"></div>
            <span className="text-gray-400 ml-2">Processing...</span>
          </div>
        )}

        {messages.map((msg, idx) => (
          <div
            key={idx}
            className={`flex ${
              msg.sender === "user" ? "justify-end" : "justify-start"
            }`}
          >
            <div
              className={`max-w-2xl rounded-2xl p-5 shadow-lg backdrop-blur-sm ${
                msg.sender === "user"
                  ? "bg-gradient-to-r from-indigo-600 to-blue-600 text-white rounded-br-none"
                  : msg.sender === "bot"
                  ? "bg-gray-800/80 border border-gray-700/50 text-gray-100 rounded-bl-none"
                  : "bg-green-900/40 border border-green-700/50 text-green-100 rounded-br-none"
              }`}
            >
              {msg.fileUrl && (
                <div className="mb-4 pb-4 border-b border-gray-600/50">
                  <p className="text-xs font-semibold text-gray-400 mb-2">
                    📎 Document Attached
                  </p>
                  <a
                    href={`${api.defaults.baseURL}${msg.fileUrl}`}
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs underline hover:opacity-80 break-all text-blue-300"
                  >
                    {msg.fileUrl.split("/").pop()}
                  </a>
                </div>
              )}

              <div className="text-sm leading-relaxed whitespace-pre-wrap break-words">
                {msg.sender === "bot"
                  ? formatBotResponse(msg.text)
                  : msg.text}
              </div>

              {msg.sender === "bot" && msg.text && (
                <div className="mt-4 pt-3 border-t border-gray-600/50 flex flex-wrap gap-2">
                  <button
                    onClick={() => speakText(msg.text, chatLanguage)}
                    className="text-xs px-3 py-1.5 bg-gray-700/50 hover:bg-gray-600/50 rounded-lg transition font-semibold flex items-center gap-1"
                    title="Play audio response"
                  >
                    <span className="hidden sm:inline">Play</span>
                  </button>
                  <button
                    onClick={() => {
                      navigator.clipboard.writeText(msg.text);
                    }}
                    className="text-xs px-3 py-1.5 bg-gray-700/50 hover:bg-gray-600/50 rounded-lg transition font-semibold flex items-center gap-1"
                    title="Copy to clipboard"
                  >
                    <span className="hidden sm:inline">Copy</span>
                  </button>
                  <button
                    onClick={() => downloadResponse(msg.text, `response-${new Date().getTime()}.txt`)}
                    className="text-xs px-3 py-1.5 bg-gray-700/50 hover:bg-gray-600/50 rounded-lg transition font-semibold flex items-center gap-1"
                    title="Download as text file"
                  >
                    <span className="hidden sm:inline">Download</span>
                  </button>
                </div>
              )}

              {Array.isArray(msg.citations) && msg.citations.length > 0 && (
                <div className="mt-4 pt-4 border-t border-gray-600/50 space-y-2">
                  <p className="text-xs font-semibold text-gray-400 mb-3">
                     Legal References
                  </p>
                  {msg.citations.map((c, i) => (
                    <div
                      key={i}
                      className="bg-black/40 p-3 rounded-lg text-xs space-y-1 border border-gray-700/30"
                    >
                      <div className="font-semibold text-orange-400">
                        [{i + 1}] {c.act}
                        {c.section ? `, Section ${c.section}` : ""}
                      </div>
                      {c.title && (
                        <div className="text-gray-300 text-xs">{c.title}</div>
                      )}
                      {c.snippet && (
                        <div className="italic text-gray-400 text-xs">
                          "{c.snippet}"
                        </div>
                      )}
                      {c.sourceUrl && (
                        <a
                          href={c.sourceUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="text-blue-400 hover:text-blue-300 inline-block underline text-xs"
                        >
                          View Source →
                        </a>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="flex gap-2 items-end bg-gray-900/30 p-4 rounded-2xl border border-gray-700/50 backdrop-blur-sm">
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={onKeyDown}
          placeholder="Ask a legal question... (Shift+Enter for new line)"
          className="flex-1 p-3 rounded-lg bg-gray-800/50 border border-gray-600 text-white placeholder-gray-500 h-20 resize-none focus:border-orange-400 focus:outline-none transition"
        />

        <input
          type="file"
          ref={fileInputRef}
          onChange={(e) => setFile(e.target.files[0])}
          className="hidden"
          id="file-upload"
          accept=".png,.jpg,.jpeg,.webp,.bmp,.tif,.tiff,.pdf,.docx,.txt"
        />
        <label
          htmlFor="file-upload"
          className="bg-gray-700/50 hover:bg-gray-600/50 p-3 rounded-lg cursor-pointer transition flex items-center justify-center h-12 w-12 border border-gray-600/50 text-white font-bold"
          title="Upload document"
        >
          +
        </label>
        <button
          onClick={sendMessage}
          className="bg-gradient-saffron hover:bg-orange-600 text-black p-3 rounded-lg font-bold h-12 w-12 flex items-center justify-center transition disabled:opacity-50 shadow-lg"
          disabled={loading || (!input && !file)}
          title="Send message"
        >
          →
        </button>
      </div>
    </div>
  );
}
