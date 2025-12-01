import { useState, useRef, useEffect } from "react";
import { Send, Bot, User, Sparkles, AlertCircle, MessageCircle, X, ChevronRight } from "lucide-react";
import axios from "axios";

const faq = [
  {
    question: "where is your company located",
    answer: "Our company is located in Bhopal, Madhya Pradesh, India."
  },
  {
    question: "what services do you provide",
    answer: "We provide Web Development, App Development, AI Chatbots, UI/UX Design, Digital Marketing."
  },
  {
    question: "how can i contact you",
    answer: "You can contact us at: support@yourcompany.com or +91-XXXXXXXXXX"
  },
  {
    question: "what are your working hours",
    answer: "We work Monday to Saturday, 9:00 AM to 7:00 PM."
  }
];

export default function App() {
  const [messages, setMessages] = useState([
    { sender: "bot", text: "Hello! I'm your AI assistant. How can I help you today?" }
  ]);
  const [question, setQuestion] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [showFAQ, setShowFAQ] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const sendMessage = async (customQuestion = null) => {
    const messageToSend = customQuestion || question;
    if (!messageToSend.trim()) return;

    const userMsg = { sender: "user", text: messageToSend };
    setMessages((prev) => [...prev, userMsg]);
    
    setQuestion("");
    setIsTyping(true);
    setShowFAQ(false);

    try {
      const res = await axios.post("http://localhost:5000/chat", {
        message: messageToSend
      });

      const botMsg = { sender: "bot", text: res.data.answer };
      setMessages((prev) => [...prev, botMsg]);
    } catch (error) {
      console.error("Error:", error);
      const errorMsg = { 
        sender: "bot", 
        text: "Sorry, I couldn't process that request. Please make sure the server is running and try again.",
        isError: true
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleFAQClick = (faqQuestion) => {
    sendMessage(faqQuestion);
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-800 flex items-center justify-center p-4">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse delay-1000"></div>
      </div>

      {/* Main container with chat and FAQ */}
      <div className="relative w-full max-w-6xl h-[85vh] flex gap-4">
        
        {/* Chat Section */}
        <div className="flex-1 backdrop-blur-xl bg-white/10 rounded-3xl shadow-2xl border border-white/20 overflow-hidden flex flex-col">
          
          {/* Header */}
          <div className="relative bg-gradient-to-r from-purple-600/30 to-pink-600/30 backdrop-blur-lg border-b border-white/10 p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="relative">
                  <div className="w-14 h-14 bg-gradient-to-br from-purple-400 to-pink-400 rounded-2xl flex items-center justify-center shadow-lg">
                    <Bot className="w-8 h-8 text-white" />
                  </div>
                  <div className="absolute -top-1 -right-1 w-4 h-4 bg-green-400 rounded-full border-2 border-white animate-pulse"></div>
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-white flex items-center gap-2">
                    AI Assistant
                    <Sparkles className="w-5 h-5 text-yellow-300" />
                  </h1>
                  <p className="text-purple-200 text-sm">Always here to help</p>
                </div>
              </div>
              
              {/* FAQ Toggle Button */}
              <button
                onClick={() => setShowFAQ(!showFAQ)}
                className="lg:hidden bg-white/20 hover:bg-white/30 backdrop-blur-sm border border-white/30 rounded-xl px-4 py-2 text-white text-sm font-medium transition-all duration-300 flex items-center gap-2"
              >
                <MessageCircle className="w-4 h-4" />
                FAQs
              </button>
            </div>
          </div>

          {/* Messages area */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4 scrollbar-thin scrollbar-thumb-purple-400/50 scrollbar-track-transparent">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`flex gap-3 animate-fade-in ${
                  msg.sender === "user" ? "flex-row-reverse" : "flex-row"
                }`}
              >
                {/* Avatar */}
                <div className={`flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center ${
                  msg.sender === "user"
                    ? "bg-gradient-to-br from-blue-400 to-cyan-400"
                    : msg.isError
                    ? "bg-gradient-to-br from-red-400 to-orange-400"
                    : "bg-gradient-to-br from-purple-400 to-pink-400"
                } shadow-lg`}>
                  {msg.sender === "user" ? (
                    <User className="w-5 h-5 text-white" />
                  ) : msg.isError ? (
                    <AlertCircle className="w-5 h-5 text-white" />
                  ) : (
                    <Bot className="w-5 h-5 text-white" />
                  )}
                </div>

                {/* Message bubble */}
                <div
                  className={`max-w-[70%] rounded-2xl px-5 py-3 shadow-xl ${
                    msg.sender === "user"
                      ? "bg-gradient-to-br from-blue-500 to-cyan-500 text-white rounded-tr-sm"
                      : msg.isError
                      ? "bg-gradient-to-br from-red-500/90 to-orange-500/90 text-white rounded-tl-sm border border-red-300/20"
                      : "bg-white/90 backdrop-blur-sm text-gray-800 rounded-tl-sm border border-white/20"
                  }`}
                >
                  <p className="text-sm leading-relaxed whitespace-pre-wrap">{msg.text}</p>
                </div>
              </div>
            ))}

            {/* Typing indicator */}
            {isTyping && (
              <div className="flex gap-3 animate-fade-in">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-gradient-to-br from-purple-400 to-pink-400 shadow-lg">
                  <Bot className="w-5 h-5 text-white" />
                </div>
                <div className="bg-white/90 backdrop-blur-sm rounded-2xl rounded-tl-sm px-5 py-3 shadow-xl border border-white/20">
                  <div className="flex gap-1">
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-100"></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-200"></div>
                  </div>
                </div>
              </div>
            )}
            
            <div ref={messagesEndRef} />
          </div>

          {/* Input area */}
          <div className="p-6 bg-gradient-to-r from-purple-600/20 to-pink-600/20 backdrop-blur-lg border-t border-white/10">
            <div className="flex gap-3 items-end">
              <div className="flex-1 relative">
                <textarea
                  className="w-full bg-white/90 backdrop-blur-sm text-gray-800 rounded-2xl px-5 py-3 pr-12 resize-none focus:outline-none focus:ring-2 focus:ring-purple-400 shadow-lg border border-white/20 placeholder-gray-400"
                  placeholder="Type your message..."
                  value={question}
                  onChange={(e) => setQuestion(e.target.value)}
                  onKeyPress={handleKeyPress}
                  rows="1"
                  disabled={isTyping}
                  style={{ maxHeight: "120px" }}
                />
              </div>
              <button
                className={`w-12 h-12 bg-black rounded-2xl md: mb-2 flex items-center justify-center shadow-xl transition-all duration-300 ${
                  question.trim() && !isTyping
                    ? "bg-gradient-to-br from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 scale-100 hover:scale-105"
                    : "bg-gray-400 cursor-not-allowed"
                }`}
                onClick={() => sendMessage()}
                disabled={!question.trim() || isTyping}
              >
                <Send className="w-12 h-12 text-black" />
              </button>
            </div>
            <p className="text-xs text-purple-200 mt-3 text-center">
              Press Enter to send • Shift + Enter for new line
            </p>
          </div>
        </div>

        {/* FAQ Sidebar - Desktop */}
        <div className="hidden lg:block w-80 backdrop-blur-xl bg-white/10 rounded-3xl shadow-2xl border border-white/20 overflow-hidden">
          <div className="h-full flex flex-col">
            {/* FAQ Header */}
            <div className="bg-gradient-to-r from-purple-600/30 to-pink-600/30 backdrop-blur-lg border-b border-white/10 p-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-yellow-400 to-orange-400 rounded-xl flex items-center justify-center shadow-lg">
                  <MessageCircle className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-white">Quick Questions</h2>
                  <p className="text-purple-200 text-xs">Click to ask</p>
                </div>
              </div>
            </div>

            {/* FAQ List */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3 scrollbar-thin scrollbar-thumb-purple-400/50 scrollbar-track-transparent">
              {faq.map((item, idx) => (
                <button
                  key={idx}
                  onClick={() => handleFAQClick(item.question)}
                  className="w-full group hover:bg-white/20 backdrop-blur-sm border border-white/20 rounded-2xl p-4 text-left transition-all duration-300 hover:scale-105 hover:shadow-xl"
                >
                  <div className="flex items-start gap-3">
                    <div className="flex-shrink-0 w-8 h-8 bg-black from-purple-400 to-pink-400 rounded-lg flex items-center justify-center mt-0.5">
                      <span className="text-white font-bold text-sm">{idx + 1}</span>
                    </div>
                    <div className="flex-1">
                      <p className="text-black font-medium text-sm capitalize leading-relaxed group-hover:text-purple-100 transition-colors">
                        {item.question}
                      </p>
                    </div>
                    <ChevronRight className="w-5 h-5 text-white/50 group-hover:text-white group-hover:translate-x-1 transition-all flex-shrink-0" />
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* FAQ Sidebar - Mobile (Overlay) */}
        {showFAQ && (
          <div className="lg:hidden absolute inset-0 z-50 flex items-end sm:items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fade-in">
            <div className="w-full max-w-md max-h-[70vh] backdrop-blur-xl bg-white/10 rounded-3xl shadow-2xl border border-white/20 overflow-hidden flex flex-col">
              {/* FAQ Header */}
              <div className="bg-gradient-to-r from-purple-600/30 to-pink-600/30 backdrop-blur-lg border-b border-white/10 p-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-yellow-400 to-orange-400 rounded-xl flex items-center justify-center shadow-lg">
                    <MessageCircle className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-white">Quick Questions</h2>
                    <p className="text-purple-200 text-xs">Click to ask</p>
                  </div>
                </div>
                <button
                  onClick={() => setShowFAQ(false)}
                  className="w-8 h-8 bg-white/20 hover:bg-white/30 rounded-lg flex items-center justify-center transition-colors"
                >
                  <X className="w-5 h-5 text-white" />
                </button>
              </div>

              {/* FAQ List */}
              <div className="flex-1 overflow-y-auto p-4 space-y-3">
                {faq.map((item, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleFAQClick(item.question)}
                    className="w-full group bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/20 rounded-2xl p-4 text-left transition-all duration-300"
                  >
                    <div className="flex items-start gap-3">
                      <div className="flex-shrink-0 w-8 h-8 bg-gradient-to-br from-purple-400 to-pink-400 rounded-lg flex items-center justify-center">
                        <span className="text-white font-bold text-sm">{idx + 1}</span>
                      </div>
                      <div className="flex-1">
                        <p className="text-white font-medium text-sm capitalize leading-relaxed">
                          {item.question}
                        </p>
                      </div>
                      <ChevronRight className="w-5 h-5 text-white/50 flex-shrink-0" />
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      <style jsx>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(400px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in {
          animation: fade-in 0.3s ease-out;
        }
        .delay-100 {
          animation-delay: 0.1s;
        }
        .delay-200 {
          animation-delay: 0.2s;
        }
        .delay-1000 {
          animation-delay: 1s;
        }
        .scrollbar-thin::-webkit-scrollbar {
          width: 6px;
        }
        .scrollbar-thumb-purple-400\/50::-webkit-scrollbar-thumb {
          background-color: rgba(192, 132, 252, 0.5);
          border-radius: 3px;
        }
        .scrollbar-track-transparent::-webkit-scrollbar-track {
          background-color: transparent;
        }
      `}</style>
    </div>
  );
}