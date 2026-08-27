import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { FiCpu, FiMessageCircle, FiRefreshCw, FiSend, FiX } from "react-icons/fi";
import {
  askGemini,
  type ChatMessage as GeminiMessage,
} from "../../services/geminiService";

type Message = GeminiMessage & { id: string; createdAt: string };
const STORAGE_KEY = "fafirus-chat-history-v1";
const greeting: Message = {
  id: "welcome",
  role: "model",
  text: "Halo! Saya Fafirus Assistant. Saya bisa membantu menjelaskan layanan arsitektur, interior, konstruksi, VR, estimasi harga, dan profil CV Fafirus Jaya Berkah. Ada yang ingin Anda tanyakan?",
  createdAt: new Date().toISOString(),
};
const suggestions = [
  "Apa saja layanan Fafirus?",
  "Berapa estimasi layanan VR?",
  "Bagaimana cara konsultasi?",
];

function loadHistory(): Message[] {
  try {
    const value = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]");
    return Array.isArray(value) && value.length ? value.slice(-40) : [greeting];
  } catch {
    return [greeting];
  }
}

export function ChatbotWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>(loadHistory);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(messages.slice(-40)));
  }, [messages]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading, open]);

  const reset = () => {
    setMessages([{ ...greeting, createdAt: new Date().toISOString() }]);
    setInput("");
  };

  const send = async (preset?: string) => {
    const text = (preset ?? input).trim();
    if (!text || loading) return;
    const userMessage: Message = {
      id: crypto.randomUUID(),
      role: "user",
      text,
      createdAt: new Date().toISOString(),
    };
    const history = messages.map(({ role, text }) => ({ role, text }));
    setMessages((current) => [...current, userMessage]);
    setInput("");
    setLoading(true);
    try {
      const answer = await askGemini(text, history);
      setMessages((current) => [
        ...current,
        {
          id: crypto.randomUUID(),
          role: "model",
          text: answer,
          createdAt: new Date().toISOString(),
        },
      ]);
    } catch (error) {
      const missingKey =
        error instanceof Error && error.message === "API_KEY_MISSING";
      setMessages((current) => [
        ...current,
        {
          id: crypto.randomUUID(),
          role: "model",
          text: missingKey
            ? "Kunci Gemini belum dikonfigurasi. Silakan hubungi pengelola situs."
            : "Maaf, layanan AI sedang tidak dapat dihubungi. Anda tetap dapat menghubungi tim melalui halaman Kontak atau email cv.fafirusjayaberkah@gmail.com.",
          createdAt: new Date().toISOString(),
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const onKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      void send();
    }
  };

  return (
    <>
      <motion.button
        type="button"
        onClick={() => setOpen((value) => !value)}
        className="fixed bottom-6 right-6 z-50 grid h-12 w-12 place-items-center rounded-full border border-white/20 bg-gradient-to-br from-[#377E36] to-[#146A87] text-lg text-white shadow-lg shadow-[#146A87]/25 transition-shadow hover:shadow-xl focus:outline-none focus:ring-4 focus:ring-[#146A87]/25 sm:bottom-8 sm:right-8"
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.94 }}
        aria-label={open ? "Tutup chatbot" : "Buka chatbot"}
      >
        {open ? <FiX /> : <FiMessageCircle />}
      </motion.button>
      <AnimatePresence>
        {open && (
          <motion.aside
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.96 }}
            className="fixed bottom-24 right-3 z-50 flex h-[min(620px,calc(100vh-7rem))] w-[calc(100vw-1.5rem)] max-w-[410px] flex-col overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] shadow-2xl sm:bottom-24 sm:right-8"
            aria-label="Fafirus Assistant"
          >
            <header className="flex items-center justify-between bg-gradient-to-r from-[#245d32] to-[#125f79] px-4 py-3.5 text-white">
              <div className="flex items-center gap-3">
                <span
                  className="grid size-10 place-items-center rounded-xl border border-white/20 bg-white/10 text-xl text-[#A7E6F4] shadow-inner"
                  aria-hidden="true"
                >
                  <FiCpu />
                </span>
                <div>
                  <strong className="block text-sm">Fafirus Assistant</strong>
                  <span className="flex items-center gap-1.5 text-[11px] text-white/70">
                    <i className="size-1.5 rounded-full bg-[#8DE08C]" />
                    Asisten informasi berbasis AI
                  </span>
                </div>
              </div>
              <div className="flex gap-1">
                <button
                  type="button"
                  onClick={reset}
                  className="grid size-9 place-items-center rounded-lg text-white/80 hover:bg-white/10"
                  title="Hapus riwayat"
                >
                  <FiRefreshCw />
                </button>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="grid size-9 place-items-center rounded-lg text-white/80 hover:bg-white/10"
                  aria-label="Tutup"
                >
                  <FiX />
                </button>
              </div>
            </header>
            <div
              className="flex-1 space-y-3 overflow-y-auto bg-[var(--bg-primary)] px-4 py-4"
              aria-live="polite"
            >
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[86%] whitespace-pre-wrap rounded-2xl px-3.5 py-2.5 text-sm leading-6 shadow-sm ${message.role === "user" ? "rounded-br-md bg-gradient-to-br from-[#377E36] to-[#146A87] text-white" : "rounded-bl-md border border-[var(--border)] bg-[var(--bg-card)] text-[var(--text-primary)]"}`}
                  >
                    {message.text}
                    <time
                      className={`mt-1 block text-right text-[9px] ${message.role === "user" ? "text-white/60" : "text-[var(--text-muted)]"}`}
                    >
                      {new Date(message.createdAt).toLocaleTimeString("id-ID", {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </time>
                  </div>
                </div>
              ))}
              {messages.length === 1 && (
                <div className="flex flex-wrap gap-2">
                  {suggestions.map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => void send(item)}
                      className="rounded-full border border-[var(--border)] bg-[var(--bg-card)] px-3 py-2 text-left text-xs font-semibold text-[var(--text-secondary)] transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
                    >
                      {item}
                    </button>
                  ))}
                </div>
              )}
              {loading && (
                <div className="flex gap-1">
                  <span className="size-2 animate-bounce rounded-full bg-[var(--accent)]" />
                  <span className="size-2 animate-bounce rounded-full bg-[var(--accent)] [animation-delay:120ms]" />
                  <span className="size-2 animate-bounce rounded-full bg-[var(--accent)] [animation-delay:240ms]" />
                </div>
              )}
              <div ref={bottomRef} />
            </div>
            <div className="border-t border-[var(--border)] bg-[var(--bg-card)] p-3">
              <div className="flex items-end gap-2 rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-2 focus-within:border-[var(--accent-2)] text-sm">
                <textarea
                  value={input}
                  onChange={(event) => setInput(event.target.value)}
                  onKeyDown={onKeyDown}
                  rows={1}
                  maxLength={1000}
                  placeholder="Tanyakan layanan atau estimasi proyek..."
                  className="max-h-24 min-h-9 flex-1 resize-none bg-transparent px-1 py-2 text-sm text-[var(--text-primary)] outline-none placeholder:text-[var(--text-muted)]"
                />
                <button
                  type="button"
                  onClick={() => void send()}
                  disabled={!input.trim() || loading}
                  className="grid size-9 shrink-0 place-items-center rounded-lg bg-gradient-to-br from-[#377E36] to-[#146A87] text-white disabled:cursor-not-allowed disabled:opacity-40"
                  aria-label="Kirim pesan"
                >
                  <FiSend />
                </button>
              </div>
              <p className="mb-0 mt-2 text-center text-[9px] text-[var(--text-muted)]">
                Riwayat tersimpan hanya di browser perangkat ini.
              </p>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  );
}
