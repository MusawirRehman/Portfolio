import React, { useState, useRef, useEffect } from 'react';
import { 
  Bot, 
  X, 
  Send, 
  RotateCcw, 
  ChevronRight, 
  BrainCircuit,
  ArrowRight,
  Copy,
  Check
} from './LucideIcons';
import { sendAgentChat } from '../services/api';

// Render inline markdown (bold, inline code, links) cleanly
const renderInlineMarkdown = (text) => {
  const parts = [];
  const tokenRegex = /(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\([^)]+\))/g;
  let lastIndex = 0;
  let match;

  while ((match = tokenRegex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(text.slice(lastIndex, match.index));
    }

    const token = match[0];
    if (token.startsWith('**') && token.endsWith('**')) {
      parts.push(
        <strong key={match.index} className="font-semibold text-white">
          {token.slice(2, -2)}
        </strong>
      );
    } else if (token.startsWith('`') && token.endsWith('`')) {
      parts.push(
        <code
          key={match.index}
          className="px-1.5 py-0.5 rounded bg-slate-800/90 text-cyan-300 font-mono text-[11px] border border-white/10"
        >
          {token.slice(1, -1)}
        </code>
      );
    } else if (token.startsWith('[')) {
      const linkMatch = token.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
      if (linkMatch) {
        parts.push(
          <a
            key={match.index}
            href={linkMatch[2]}
            target="_blank"
            rel="noreferrer"
            className="text-cyan-400 hover:text-cyan-300 underline underline-offset-2"
          >
            {linkMatch[1]}
          </a>
        );
      }
    }
    lastIndex = tokenRegex.lastIndex;
  }

  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex));
  }

  return parts;
};

// Clean ChatGPT-style Markdown Renderer with Copyable Code Blocks
const FormattedMessage = ({ content }) => {
  const [copiedIdx, setCopiedIdx] = useState(null);

  const handleCopy = (code, idx) => {
    navigator.clipboard.writeText(code);
    setCopiedIdx(idx);
    setTimeout(() => setCopiedIdx(null), 1800);
  };

  const segments = content.split(/(```[\s\S]*?```)/g);

  return (
    <div className="space-y-2.5 text-xs sm:text-sm leading-relaxed">
      {segments.map((segment, segIdx) => {
        if (segment.startsWith('```') && segment.endsWith('```')) {
          const lines = segment.slice(3, -3).split('\n');
          const lang = lines[0]?.trim() || 'code';
          const codeBody = (lines.length > 1 && /^[a-zA-Z0-9_-]+$/.test(lang) ? lines.slice(1) : lines).join('\n').trim();

          return (
            <div key={segIdx} className="rounded-xl overflow-hidden border border-white/10 bg-[#050811] my-2">
              <div className="flex items-center justify-between px-3 py-1.5 bg-slate-900/90 border-b border-white/10 text-[10px] font-mono text-slate-400">
                <span className="uppercase">{/^[a-zA-Z0-9_-]+$/.test(lang) ? lang : 'code'}</span>
                <button
                  type="button"
                  onClick={() => handleCopy(codeBody, segIdx)}
                  className="flex items-center gap-1 hover:text-cyan-300 transition-colors"
                >
                  {copiedIdx === segIdx ? (
                    <>
                      <Check className="w-3 h-3 text-emerald-400" />
                      <span className="text-emerald-400">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
              <pre className="p-3 overflow-x-auto text-[11px] sm:text-xs font-mono text-cyan-100 leading-relaxed">
                <code>{codeBody}</code>
              </pre>
            </div>
          );
        }

        const lines = segment.split('\n');
        return (
          <div key={segIdx} className="space-y-1.5">
            {lines.map((line, lineIdx) => {
              const trimmed = line.trim();
              if (!trimmed) return <div key={lineIdx} className="h-1" />;

              if (trimmed.startsWith('### ')) {
                return (
                  <h4 key={lineIdx} className="text-sm sm:text-base font-bold text-white pt-1">
                    {renderInlineMarkdown(trimmed.slice(4))}
                  </h4>
                );
              }
              if (trimmed.startsWith('## ')) {
                return (
                  <h3 key={lineIdx} className="text-base font-bold text-white pt-1">
                    {renderInlineMarkdown(trimmed.slice(3))}
                  </h3>
                );
              }
              if (trimmed === '---') {
                return <hr key={lineIdx} className="border-white/10 my-2" />;
              }
              if (trimmed.startsWith('• ') || trimmed.startsWith('- ')) {
                return (
                  <div key={lineIdx} className="flex items-start gap-2 pl-1">
                    <span className="text-cyan-400 mt-0.5">•</span>
                    <span className="flex-1">{renderInlineMarkdown(trimmed.slice(2))}</span>
                  </div>
                );
              }

              return <p key={lineIdx}>{renderInlineMarkdown(line)}</p>;
            })}
          </div>
        );
      })}
    </div>
  );
};

const INITIAL_MESSAGE = () => ({
  sender: 'agent',
  text: `Hello! 👋 Ask me about Musawir's projects, technologies, skills, or programming concepts. Open-ended general questions require a live AI provider to be configured.

How can I help you today?`,
  suggestedActions: [
    'Explain React state with an example',
    'Difference between SQL and MongoDB',
    'Tell me about Musawir Rehman',
    'Go to Contact Form',
  ],
  timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
});

export const AgentChatDrawer = ({ isOpen, onOpen, onClose }) => {
  const [messages, setMessages] = useState([INITIAL_MESSAGE()]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleNavigate = (targetSelector) => {
    const el = document.querySelector(targetSelector);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
      setTimeout(() => {
        onClose();
      }, 300);
    }
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  const handleSend = async (messageText) => {
    const textToSend = (messageText || input).trim();
    if (!textToSend || loading) return;

    if (textToSend === 'Go to Contact Form') {
      handleNavigate('#contact');
      return;
    }

    const userMessage = {
      sender: 'user',
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    const historySnapshot = messages.slice(-10).map((m) => ({
      sender: m.sender,
      text: m.text,
    }));

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setLoading(true);

    try {
      const response = await sendAgentChat(textToSend, historySnapshot);
      if (response && response.reply) {
        setMessages((prev) => [
          ...prev,
          {
            sender: 'agent',
            text: response.reply,
            navigation: response.navigation || null,
            thoughtProcess: response.thoughtProcess,
            suggestedActions: response.suggestedActions || [],
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          },
        ]);
      } else {
        throw new Error('No reply from agent service');
      }
    } catch (error) {
      const errorMessage =
        error?.response?.data?.message ||
        'The assistant service is unavailable. Please check the backend connection and try again.';
      setMessages((prev) => [
        ...prev,
        {
          sender: 'agent',
          text: errorMessage,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleResetChat = () => {
    setMessages([INITIAL_MESSAGE()]);
  };

  return (
    <>
      {/* Floating Widget Button (When Drawer is Closed) */}
      {!isOpen && (
        <button
          onClick={onOpen || onClose}
          className="fixed bottom-6 right-6 z-40 p-3.5 sm:p-4 rounded-2xl bg-gradient-to-tr from-purple-600 via-indigo-600 to-cyan-500 text-white shadow-2xl shadow-purple-600/40 hover:scale-105 transition-all duration-300 group flex items-center gap-3 border border-white/20 animate-float"
          aria-label="Open AI Assistant"
        >
          <div className="relative">
            <Bot className="w-6 h-6" />
            <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-emerald-400 rounded-full border-2 border-[#090d16]"></span>
          </div>
          <div className="hidden sm:flex flex-col text-left">
            <span className="text-xs font-bold leading-tight">AI Assistant</span>
            <span className="text-[10px] text-purple-100/90">Ask anything &rarr;</span>
          </div>
        </button>
      )}

      {/* Slide-out Drawer */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-sm animate-fade-in">
          <div className="w-full max-w-lg h-full bg-[#090e1a] border-l border-purple-500/30 flex flex-col shadow-2xl relative animate-slide-in-right">
            
            {/* Drawer Header */}
            <div className="p-4 sm:p-5 border-b border-white/10 bg-slate-900/85 backdrop-blur-md flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-purple-600 to-indigo-600 flex items-center justify-center text-white border border-purple-400/40 shadow-md shadow-purple-600/30">
                  <Bot className="w-5 h-5" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-bold text-white text-sm sm:text-base">AI Assistant</h3>
                    <span className="inline-flex items-center gap-1 text-[10px] font-medium text-emerald-400 bg-emerald-950/60 px-2 py-0.5 rounded-full border border-emerald-500/30">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                      Online
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-400">Ask about projects, skills, or programming</p>
                </div>
              </div>

              <div className="flex items-center gap-1">
                <button
                  onClick={handleResetChat}
                  className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 transition-colors"
                  title="New Chat"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
                <button
                  onClick={onClose}
                  className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 transition-colors"
                  title="Close Assistant"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Chat Body */}
            <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4">
              {messages.map((msg, index) => {
                const isAgent = msg.sender === 'agent';
                return (
                  <div
                    key={index}
                    className={`flex flex-col ${isAgent ? 'items-start' : 'items-end'} animate-fade-in-up`}
                  >
                    <div className="flex items-start gap-2.5 max-w-[92%]">
                      {isAgent && (
                        <div className="w-7 h-7 rounded-lg bg-purple-900/60 border border-purple-500/30 flex items-center justify-center text-purple-300 shrink-0 mt-1">
                          <Bot className="w-4 h-4" />
                        </div>
                      )}

                      <div
                        className={`p-3.5 sm:p-4 rounded-2xl ${
                          isAgent
                            ? 'bg-slate-900/90 text-slate-200 border border-white/10 rounded-tl-sm'
                            : 'bg-cyan-500 text-slate-950 font-medium rounded-tr-sm shadow-md shadow-cyan-500/20 text-xs sm:text-sm'
                        }`}
                      >
                        {isAgent ? (
                          <FormattedMessage content={msg.text} />
                        ) : (
                          <div className="whitespace-pre-line">{msg.text}</div>
                        )}

                        {/* Interactive Navigation Button if present */}
                        {isAgent && msg.navigation && (
                          <div className="mt-3 pt-2.5 border-t border-white/10">
                            <button
                              onClick={() => handleNavigate(msg.navigation.target)}
                              className="w-full py-2 px-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-bold text-xs shadow-md shadow-cyan-500/25 transition-all flex items-center justify-center gap-2"
                            >
                              <span>{msg.navigation.label}</span>
                              <ArrowRight className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        )}
                      </div>
                    </div>

                    <span className="text-[10px] text-slate-500 mt-1 px-1 font-mono">
                      {msg.timestamp}
                    </span>

                    {/* Quick Suggestion Pills */}
                    {isAgent && msg.suggestedActions && msg.suggestedActions.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 mt-2 ml-9">
                        {msg.suggestedActions.map((action, aIdx) => (
                          <button
                            key={aIdx}
                            onClick={() => handleSend(action)}
                            className="text-[11px] px-2.5 py-1 rounded-lg bg-purple-950/50 hover:bg-purple-900/70 text-purple-300 border border-purple-500/30 transition-all flex items-center gap-1"
                          >
                            <span>{action}</span>
                            <ChevronRight className="w-3 h-3 text-purple-400" />
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}

              {/* Loading Indicator */}
              {loading && (
                <div className="flex items-center gap-2 text-purple-400 text-xs font-mono p-3 bg-purple-950/40 rounded-xl border border-purple-500/20 w-fit animate-fade-in">
                  <BrainCircuit className="w-4 h-4 animate-spin text-purple-400" />
                  <span>Thinking...</span>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Chat Input Bar */}
            <div className="p-4 border-t border-white/10 bg-slate-900/85 backdrop-blur-md">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSend();
                }}
                className="flex items-center gap-2"
              >
                <input
                  type="text"
                  placeholder="Ask me anything..."
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  disabled={loading}
                  className="flex-1 px-4 py-2.5 rounded-xl bg-slate-950/90 border border-white/10 text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:border-purple-400 transition-colors"
                />
                <button
                  type="submit"
                  disabled={loading || !input.trim()}
                  className="p-2.5 sm:px-4 sm:py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 disabled:opacity-40 text-white font-medium text-xs sm:text-sm transition-all flex items-center gap-1.5 shadow-md shadow-purple-600/30"
                >
                  <Send className="w-4 h-4" />
                  <span className="hidden sm:inline">Send</span>
                </button>
              </form>
              <div className="text-[10px] text-slate-500 text-center mt-2 font-mono">
                Replies in English by default &bull; Switches to Hinglish when you write in Hinglish
              </div>
            </div>

          </div>
        </div>
      )}
    </>
  );
};
