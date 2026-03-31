"use client";

import { motion, AnimatePresence } from "framer-motion";
import { MessageSquare, X, Send, Sparkles, Phone } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { useLanguage } from "@/i18n/LanguageContext";

export default function AIChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const { t, language } = useLanguage();

  const [messages, setMessages] = useState([
    { role: "ai", text: t.chat.welcome }
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (messages.length === 1 && messages[0].role === "ai") {
      setMessages([{ role: "ai", text: t.chat.welcome }]);
    }
  }, [language, t.chat.welcome]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen]);

  const handleSend = () => {
    if (!input.trim()) return;

    setMessages(prev => [...prev, { role: "user", text: input }]);
    const currentInput = input;
    setInput("");

    setIsTyping(true);
    setTimeout(() => {
      let reply = t.chat.reply_default;
      const loweredInput = currentInput.toLowerCase();

      if (loweredInput.includes("cost") || loweredInput.includes("price") || loweredInput.includes("preis") || loweredInput.includes("cena") || loweredInput.includes("цена") || loweredInput.includes("ціна")) {
        reply = t.chat.reply_cost;
      } else if (loweredInput.includes("veneer") || loweredInput.includes("licówk") || loweredInput.includes("винир") || loweredInput.includes("вінір")) {
        reply = t.chat.reply_veneers;
      }

      setIsTyping(false);
      setMessages(prev => [...prev, { role: "ai", text: reply }]);
    }, 1200);
  };

  return (
    <>
      <div className="fixed bottom-4 right-4 sm:bottom-8 sm:right-8 z-50 flex flex-col gap-3 items-end text-brand-900">
        <AnimatePresence>
          {!isOpen && (
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              className="flex flex-col gap-3"
            >
              <button className="w-12 h-12 sm:w-13 sm:h-13 rounded-2xl bg-white shadow-[0_8px_24px_rgba(0,0,0,0.08)] flex items-center justify-center text-accent-gold border border-brand-100/60 hover:scale-105 hover:shadow-[0_12px_32px_rgba(0,0,0,0.12)] transition-all group relative overflow-hidden">
                <Phone className="w-4 h-4 sm:w-5 sm:h-5 z-10" />
                <span className="absolute w-full h-full rounded-2xl border border-accent-gold/30 animate-ping opacity-[0.15]" />
              </button>

              <button
                onClick={() => setIsOpen(true)}
                className="w-14 h-14 sm:w-15 sm:h-15 rounded-2xl bg-brand-900 shadow-[0_12px_36px_rgba(12,18,34,0.3)] flex items-center justify-center text-white hover:bg-accent-gold transition-all duration-300 group relative border border-transparent hover:shadow-[0_12px_36px_rgba(37,99,235,0.3)]"
              >
                <MessageSquare className="w-5 h-5 sm:w-6 sm:h-6 z-10" />
                <div className="absolute -top-0.5 -right-0.5 w-3.5 h-3.5 bg-accent-gold rounded-full border-2 border-brand-900 group-hover:border-accent-gold" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.95 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 sm:inset-auto sm:bottom-4 sm:right-4 md:bottom-8 md:right-8 w-full sm:w-[380px] md:w-[400px] h-full sm:h-[600px] sm:max-h-[85vh] bg-white shadow-[0_24px_64px_rgba(0,0,0,0.12)] z-50 flex flex-col overflow-hidden border-0 sm:border sm:border-brand-100/60 rounded-none sm:rounded-2xl"
          >
            {/* Header */}
            <div className="bg-gradient-to-b from-brand-50 to-white text-brand-900 p-6 flex flex-col items-center justify-center relative border-b border-brand-100/60">
              <button
                onClick={() => setIsOpen(false)}
                className="absolute top-4 right-4 w-8 h-8 rounded-lg flex items-center justify-center text-brand-400 hover:text-brand-900 hover:bg-brand-100 transition-all"
              >
                <X className="w-4 h-4" />
              </button>
              <div className="w-12 h-12 bg-gradient-to-br from-accent-light to-accent-muted border border-accent-gold/10 flex items-center justify-center mb-3 rounded-xl shadow-[0_4px_12px_rgba(37,99,235,0.08)]">
                <span className="font-serif text-xl text-accent-gold font-semibold">L</span>
              </div>
              <h3 className="font-serif text-lg tracking-[0.15em] text-brand-900 uppercase">Lumina Concierge</h3>
              <p className="text-[10px] tracking-[0.2em] font-semibold text-accent-gold/70 uppercase mt-1">Digital Assistant</p>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-5 space-y-5 bg-brand-50/30">
              {messages.map((msg, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"} items-start gap-2.5`}
                >
                  {msg.role === "ai" && (
                    <div className="w-7 h-7 rounded-lg bg-accent-light border border-accent-gold/10 flex items-center justify-center flex-shrink-0 mt-1">
                      <Sparkles className="w-3 h-3 text-accent-gold" />
                    </div>
                  )}
                  <div className={`max-w-[78%] p-3.5 text-[13px] leading-relaxed ${
                    msg.role === "user"
                      ? "bg-brand-900 text-white font-medium rounded-2xl rounded-br-md shadow-[0_4px_12px_rgba(0,0,0,0.08)]"
                      : "bg-white text-brand-700 border border-brand-100/60 rounded-2xl rounded-bl-md shadow-[0_2px_8px_rgba(0,0,0,0.03)]"
                  }`}>
                    {msg.text}
                  </div>
                </motion.div>
              ))}
              {isTyping && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex justify-start items-start gap-2.5"
                >
                  <div className="w-7 h-7 rounded-lg bg-accent-light border border-accent-gold/10 flex items-center justify-center flex-shrink-0 mt-1">
                    <Sparkles className="w-3 h-3 text-accent-gold" />
                  </div>
                  <div className="bg-white border border-brand-100/60 p-3.5 flex gap-1.5 items-center rounded-2xl rounded-bl-md shadow-[0_2px_8px_rgba(0,0,0,0.03)]">
                    <span className="w-1.5 h-1.5 bg-accent-gold/60 rounded-full animate-bounce [animation-delay:0ms]" />
                    <span className="w-1.5 h-1.5 bg-accent-gold/60 rounded-full animate-bounce [animation-delay:150ms]" />
                    <span className="w-1.5 h-1.5 bg-accent-gold/60 rounded-full animate-bounce [animation-delay:300ms]" />
                  </div>
                </motion.div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="p-4 bg-white border-t border-brand-100/60">
              <div className="flex gap-2.5">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleSend()}
                  placeholder={t.chat.placeholder}
                  className="flex-1 bg-brand-50 border border-brand-200/60 focus:border-accent-gold/40 focus:ring-2 focus:ring-accent-gold/10 focus:outline-none px-4 py-3 text-sm text-brand-900 placeholder:text-brand-400 transition-all rounded-xl"
                />
                <button
                  onClick={handleSend}
                  disabled={!input.trim()}
                  className="w-11 h-11 bg-brand-900 text-white flex items-center justify-center hover:bg-accent-gold disabled:opacity-40 transition-all duration-300 rounded-xl shadow-[0_2px_8px_rgba(0,0,0,0.08)]"
                >
                  <Send className="w-4 h-4 ml-0.5" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
