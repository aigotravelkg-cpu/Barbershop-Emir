import { useEffect, useRef, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  MessageSquare,
  RotateCcw,
  Send,
  X,
} from 'lucide-react';
import { TRANSLATIONS, type Language } from '../data/i18n';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
}

interface ConciergeChatProps {
  language: Language;
  onOpenBooking: () => void;
}

export function ConciergeChat({ language, onOpenBooking }: ConciergeChatProps) {
  const t = TRANSLATIONS[language].chat;

  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isStreaming, setIsStreaming] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const listEndRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (isOpen) {
      listEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [isOpen, messages, isStreaming]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  const sendMessage = async (rawText: string) => {
    const trimmed = rawText.trim();
    if (!trimmed || isStreaming) return;

    setErrorMessage(null);
    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: trimmed,
    };
    const assistantId = `a-${Date.now() + 1}`;
    const assistantPlaceholder: ChatMessage = {
      id: assistantId,
      role: 'assistant',
      text: '',
    };

    const nextHistory = [...messages, userMsg];
    setMessages([...nextHistory, assistantPlaceholder]);
    setInputValue('');
    setIsStreaming(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          language,
          messages: nextHistory.map((m) => ({ role: m.role, text: m.text })),
        }),
      });

      if (!response.ok) {
        let serverError = t.errorFallback;
        try {
          const errJson = (await response.json()) as { error?: string };
          if (errJson?.error) serverError = errJson.error;
        } catch {
          // Use fallback text
        }
        throw new Error(serverError);
      }

      if (!response.body) {
        throw new Error(t.errorFallback);
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let buffer = '';

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split('\n');
        buffer = lines.pop() ?? '';

        for (const line of lines) {
          const cleaned = line.trim();
          if (!cleaned.startsWith('data:')) continue;
          const payloadStr = cleaned.slice(5).trim();
          if (!payloadStr) continue;

          const parsed = JSON.parse(payloadStr) as {
            text?: string;
            done?: boolean;
            error?: string;
          };

          if (parsed.error) {
            throw new Error(parsed.error);
          }

          if (parsed.text) {
            setMessages((prev) =>
              prev.map((m) =>
                m.id === assistantId ? { ...m, text: m.text + parsed.text } : m
              )
            );
          }
        }
      }
    } catch (err) {
      const errText = err instanceof Error && err.message ? err.message : t.errorFallback;
      setErrorMessage(errText);
      setMessages((prev) => prev.filter((m) => m.id !== assistantId || m.text.length > 0));
    } finally {
      setIsStreaming(false);
    }
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    void sendMessage(inputValue);
  };

  const handleReset = () => {
    if (isStreaming) return;
    setMessages([]);
    setErrorMessage(null);
    inputRef.current?.focus();
  };

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40">
      {!isOpen ? (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          aria-label={t.title}
          className="inline-flex items-center gap-2.5 h-11 px-4 bg-[#151514] border border-[#C89B54]/70 text-[#F4F1EA] hover:border-[#C89B54] hover:bg-[#1C1B19] shadow-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C89B54]"
        >
          <MessageSquare className="w-4 h-4 text-[#C89B54]" aria-hidden="true" />
          <span className="text-xs sm:text-sm font-semibold">{t.triggerLabel}</span>
        </button>
      ) : (
        <section
          role="dialog"
          aria-label={t.title}
          className="w-[calc(100vw-2rem)] sm:w-[390px] h-[min(540px,calc(100vh-5.5rem))] bg-[#151514] border border-white/15 shadow-2xl flex flex-col"
        >
          {/* Chat Header */}
          <div className="px-4 py-3.5 border-b border-white/10 flex items-center justify-between gap-3 bg-[#0D0D0D]">
            <div className="min-w-0">
              <h3 className="font-display text-lg font-semibold text-[#F4F1EA] truncate">
                {t.title}
              </h3>
              <p className="text-xs text-[#9E988E] truncate">{t.subtitle}</p>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={onOpenBooking}
                className="px-3 py-1.5 text-xs font-semibold bg-[#C89B54] text-[#0D0D0D] hover:bg-[#DBB270] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {t.bookCta}
              </button>

              <button
                type="button"
                onClick={handleReset}
                disabled={isStreaming || messages.length === 0}
                aria-label={t.resetAria}
                className="inline-flex items-center justify-center w-8 h-8 border border-white/10 text-[#9E988E] hover:text-[#F4F1EA] hover:border-[#C89B54] disabled:opacity-40 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>

              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label={t.closeAria}
                className="inline-flex items-center justify-center w-8 h-8 border border-white/10 text-[#9E988E] hover:text-[#F4F1EA] hover:border-[#C89B54] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Messages Stream */}
          <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3.5">
            {/* Initial Greeting */}
            <div className="bg-[#0D0D0D] border border-white/10 p-3.5 text-xs sm:text-sm leading-[1.6] text-[#D8D3C9]">
              {t.welcomeMessage}
            </div>

            {/* Quick Suggested Prompts when conversation has not started */}
            {messages.length === 0 && (
              <div className="flex flex-wrap gap-2 pt-1">
                {t.suggestions.map((suggestion) => (
                  <button
                    key={suggestion}
                    type="button"
                    onClick={() => void sendMessage(suggestion)}
                    className="text-left px-3 py-2 text-xs bg-[#1C1B19] border border-white/10 text-[#F4F1EA] hover:border-[#C89B54] hover:text-[#C89B54] transition-colors cursor-pointer"
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            )}

            {/* Conversation History */}
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[85%] px-3.5 py-2.5 text-xs sm:text-sm leading-[1.6] whitespace-pre-wrap ${
                    msg.role === 'user'
                      ? 'bg-[#C89B54] text-[#0D0D0D] font-medium'
                      : 'bg-[#0D0D0D] border border-white/10 text-[#F4F1EA]'
                  }`}
                >
                  {msg.text || (isStreaming ? t.thinkingLabel : '')}
                </div>
              </div>
            ))}

            {errorMessage && (
              <div
                role="alert"
                className="flex items-start gap-2 p-3 bg-[#2A1414] border border-red-400/40 text-xs text-red-200"
              >
                <AlertCircle className="w-4 h-4 shrink-0 text-red-300 mt-0.5" aria-hidden="true" />
                <span>{errorMessage}</span>
              </div>
            )}

            <div ref={listEndRef} />
          </div>

          {/* Input Bar */}
          <form
            onSubmit={handleSubmit}
            className="p-3 border-t border-white/10 bg-[#0D0D0D] flex items-center gap-2"
          >
            <input
              ref={inputRef}
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder={t.inputPlaceholder}
              disabled={isStreaming}
              className="flex-1 min-w-0 px-3.5 py-2.5 text-xs sm:text-sm bg-[#151514] border border-white/15 text-[#F4F1EA] placeholder:text-[#6B665F] focus:border-[#C89B54] focus:outline-none disabled:opacity-60"
            />

            <button
              type="submit"
              disabled={isStreaming || !inputValue.trim()}
              aria-label={t.sendAria}
              className="inline-flex items-center justify-center w-10 h-10 bg-[#C89B54] text-[#0D0D0D] hover:bg-[#DBB270] disabled:opacity-45 transition-colors shrink-0 cursor-pointer"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </section>
      )}
    </div>
  );
}
