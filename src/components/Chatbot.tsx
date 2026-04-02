import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, X, Send, Bot, User } from "lucide-react";

interface Message {
  role: "user" | "assistant";
  content: string;
}

const mockResponses: Record<string, string> = {
  admission: "Admissions for Fall 2025 are now open! You can apply online through our admission portal. Visit the **How to Apply** page for a step-by-step guide, or check the **Eligibility Criteria** page for requirements.",
  fee: "Our fee structure varies by program. Engineering programs start at PKR 85,000/semester, while Science programs start at PKR 45,000/semester. Visit the **Fee Structure** page for complete details.",
  scholarship: "We offer multiple scholarships including Merit-Based (50-100% waiver), Need-Based Financial Aid, HEC scholarships, and Ehsaas program. Visit our **Scholarships** page to learn more!",
  program: "UoG offers 20+ undergraduate programs, 15+ graduate programs, and 10 PhD programs across 7 faculties. Visit our **Programs** page to explore all departments.",
  hostel: "Yes! On-campus hostel facilities are available for both male and female students. Hostel fee ranges from PKR 20,000-35,000 per semester. Rooms are allocated on first-come, first-served basis.",
  transport: "UoG provides bus service covering major routes in Gujrat and surrounding areas. Transport fee ranges from PKR 8,000-15,000 per semester.",
  contact: "📍 **Address:** Jalalpur Jattan Road, Gujrat, Punjab\n📞 **Phone:** +92-53-3643112\n📧 **Email:** info@uog.edu.pk\n🌐 **Website:** www.uog.edu.pk",
  library: "The central library has 100,000+ books, access to HEC Digital Library, e-journals, and research databases. It's open from 8:00 AM to 8:00 PM on weekdays.",
  merit: "Merit is calculated based on academic marks (Matric + Intermediate) and UoG-GAT entry test score. Check our **Merit Lists** page for last year's closing merit percentages.",
};

function getResponse(input: string): string {
  const lower = input.toLowerCase();
  if (lower.includes("admission") || lower.includes("apply") || lower.includes("enroll")) return mockResponses.admission;
  if (lower.includes("fee") || lower.includes("cost") || lower.includes("tuition") || lower.includes("price")) return mockResponses.fee;
  if (lower.includes("scholarship") || lower.includes("financial aid") || lower.includes("ehsaas")) return mockResponses.scholarship;
  if (lower.includes("program") || lower.includes("department") || lower.includes("faculty") || lower.includes("course")) return mockResponses.program;
  if (lower.includes("hostel") || lower.includes("accommodation") || lower.includes("room")) return mockResponses.hostel;
  if (lower.includes("transport") || lower.includes("bus") || lower.includes("route")) return mockResponses.transport;
  if (lower.includes("contact") || lower.includes("phone") || lower.includes("email") || lower.includes("address")) return mockResponses.contact;
  if (lower.includes("library") || lower.includes("book")) return mockResponses.library;
  if (lower.includes("merit") || lower.includes("list") || lower.includes("result")) return mockResponses.merit;
  if (lower.includes("hello") || lower.includes("hi") || lower.includes("hey") || lower.includes("salam")) return "Assalam-o-Alaikum! 👋 Welcome to the University of Gujrat. How can I help you today? You can ask about admissions, programs, fees, scholarships, or campus facilities.";
  return "I can help you with information about **admissions**, **programs**, **fee structure**, **scholarships**, **hostel**, **transport**, **library**, and **contact details**. What would you like to know?";
}

const Chatbot = () => {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: "assistant", content: "Assalam-o-Alaikum! 👋 I'm UoG Assistant. Ask me about admissions, programs, fees, scholarships, or campus life!" },
  ]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, typing]);

  const send = () => {
    if (!input.trim()) return;
    const userMsg: Message = { role: "user", content: input.trim() };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setTyping(true);

    setTimeout(() => {
      const response = getResponse(userMsg.content);
      setMessages((prev) => [...prev, { role: "assistant", content: response }]);
      setTyping(false);
    }, 800 + Math.random() * 600);
  };

  return (
    <>
      {/* Floating Button */}
      <AnimatePresence>
        {!open && (
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setOpen(true)}
            className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-orange text-primary-foreground shadow-[0_4px_20px_hsl(var(--orange)/0.4)] flex items-center justify-center hover:bg-orange-dark transition-colors"
          >
            <MessageCircle className="w-6 h-6" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Chat Window */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.25 }}
            className="fixed bottom-6 right-6 z-50 w-[360px] max-w-[calc(100vw-48px)] h-[500px] max-h-[calc(100vh-100px)] rounded-2xl border border-border bg-card shadow-2xl flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-navy to-navy-light px-5 py-4 flex items-center justify-between flex-shrink-0">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-orange/20 flex items-center justify-center">
                  <Bot className="w-5 h-5 text-orange-light" />
                </div>
                <div>
                  <h3 className="text-sm font-display font-bold text-primary-foreground">UoG Assistant</h3>
                  <p className="text-[10px] text-primary-foreground/60 font-body">Ask me anything about UoG</p>
                </div>
              </div>
              <button onClick={() => setOpen(false)} className="w-8 h-8 rounded-full hover:bg-primary-foreground/10 flex items-center justify-center transition-colors">
                <X className="w-4 h-4 text-primary-foreground/70" />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
              {messages.map((msg, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex gap-2 ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  {msg.role === "assistant" && (
                    <div className="w-7 h-7 rounded-full bg-orange/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Bot className="w-3.5 h-3.5 text-orange" />
                    </div>
                  )}
                  <div className={`max-w-[80%] px-3.5 py-2.5 rounded-2xl text-[13px] font-body leading-relaxed ${
                    msg.role === "user"
                      ? "bg-orange text-primary-foreground rounded-br-md"
                      : "bg-muted text-foreground rounded-bl-md"
                  }`}>
                    {msg.content.split("\n").map((line, li) => (
                      <span key={li}>
                        {line.split(/(\*\*[^*]+\*\*)/).map((part, pi) =>
                          part.startsWith("**") && part.endsWith("**")
                            ? <strong key={pi} className="font-bold">{part.slice(2, -2)}</strong>
                            : part
                        )}
                        {li < msg.content.split("\n").length - 1 && <br />}
                      </span>
                    ))}
                  </div>
                  {msg.role === "user" && (
                    <div className="w-7 h-7 rounded-full bg-navy/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <User className="w-3.5 h-3.5 text-navy" />
                    </div>
                  )}
                </motion.div>
              ))}
              {typing && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex gap-2">
                  <div className="w-7 h-7 rounded-full bg-orange/10 flex items-center justify-center flex-shrink-0">
                    <Bot className="w-3.5 h-3.5 text-orange" />
                  </div>
                  <div className="bg-muted px-4 py-3 rounded-2xl rounded-bl-md">
                    <div className="flex gap-1">
                      <span className="w-2 h-2 rounded-full bg-muted-foreground/40 animate-bounce" style={{ animationDelay: "0ms" }} />
                      <span className="w-2 h-2 rounded-full bg-muted-foreground/40 animate-bounce" style={{ animationDelay: "150ms" }} />
                      <span className="w-2 h-2 rounded-full bg-muted-foreground/40 animate-bounce" style={{ animationDelay: "300ms" }} />
                    </div>
                  </div>
                </motion.div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick Actions */}
            {messages.length <= 1 && (
              <div className="px-4 pb-2 flex flex-wrap gap-1.5">
                {["Admissions", "Programs", "Fee Structure", "Scholarships", "Contact"].map((q) => (
                  <button
                    key={q}
                    onClick={() => { setInput(q); }}
                    className="text-[11px] font-body font-semibold bg-orange/10 text-orange border border-orange/20 px-3 py-1.5 rounded-full hover:bg-orange/20 transition-colors"
                  >
                    {q}
                  </button>
                ))}
              </div>
            )}

            {/* Input */}
            <div className="px-3 py-3 border-t border-border flex-shrink-0">
              <form
                onSubmit={(e) => { e.preventDefault(); send(); }}
                className="flex items-center gap-2"
              >
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Type your question..."
                  className="flex-1 px-4 py-2.5 rounded-xl border border-border bg-background text-sm font-body text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-orange/30 focus:border-orange/50 transition-all"
                  disabled={typing}
                />
                <button
                  type="submit"
                  disabled={!input.trim() || typing}
                  className="w-10 h-10 rounded-xl bg-orange text-primary-foreground flex items-center justify-center hover:bg-orange-dark disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Chatbot;
