import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import { Send, MessageSquare } from "lucide-react";
import Navbar from "@/components/Navbar";

const AccessManager = () => {
  const [chatHistory, setChatHistory] = useState([
    { id: 1, title: "Access Request - User123", timestamp: "2 hours ago" },
    { id: 2, title: "Permission Review", timestamp: "5 hours ago" },
    { id: 3, title: "Security Audit", timestamp: "1 day ago" },
  ]);
  
  const [messages, setMessages] = useState([
    { role: "assistant", content: "Welcome to Access Manager. I can help you manage user permissions, review access requests, and conduct security audits. How can I assist you today?" }
  ]);
  
  const [inputMessage, setInputMessage] = useState("");

  const handleSendMessage = () => {
    if (inputMessage.trim()) {
      setMessages([...messages, 
        { role: "user", content: inputMessage },
        { role: "assistant", content: "I've processed your request. Based on your query, I recommend reviewing the access levels for the specified users and implementing role-based access control for better security." }
      ]);
      setInputMessage("");
    }
  };

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Blurred background */}
      <div 
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: 'url("https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=1920&q=80")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          filter: 'blur(12px) brightness(0.3)',
        }}
      />
      
      {/* Holographic overlay */}
      <div className="absolute inset-0 z-0 holographic" />

      <Navbar />

      <div className="relative z-10 container mx-auto px-6 pt-24 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 h-[calc(100vh-8rem)]">
          {/* Left side - Chat History */}
          <div className="lg:col-span-1">
            <Card className="glass-panel p-6 neon-border h-full overflow-y-auto">
              <h2 className="text-2xl font-bold text-neon-blue mb-6 flex items-center gap-2">
                <MessageSquare className="w-6 h-6" />
                Chat History
              </h2>
              
              <div className="space-y-3">
                {chatHistory.map((chat) => (
                  <div
                    key={chat.id}
                    className="p-4 glass-panel rounded-lg border border-neon-blue/20 hover:border-neon-blue/50 cursor-pointer transition-all duration-300"
                  >
                    <div className="text-foreground font-medium mb-1">{chat.title}</div>
                    <div className="text-sm text-muted-foreground">{chat.timestamp}</div>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          {/* Right side - AI Chatbot */}
          <div className="lg:col-span-3">
            <Card className="glass-panel p-8 neon-border h-full flex flex-col">
              <h2 className="text-3xl font-bold text-electric-purple mb-6 neon-glow">
                AI Access Management Assistant
              </h2>
              
              {/* Messages Container */}
              <div className="flex-1 overflow-y-auto space-y-6 mb-6">
                {messages.map((msg, idx) => (
                  <div
                    key={idx}
                    className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-[80%] p-6 rounded-lg ${
                        msg.role === "assistant"
                          ? "glass-panel border-l-4 border-electric-purple neon-border"
                          : "glass-panel border-r-4 border-neon-blue neon-border"
                      }`}
                    >
                      <div className="text-sm font-semibold mb-2 text-glow">
                        {msg.role === "assistant" ? "AI Assistant" : "You"}
                      </div>
                      <div className="text-foreground leading-relaxed">{msg.content}</div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Input Section */}
              <div className="flex gap-4 items-end">
                <Textarea
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && !e.shiftKey && (e.preventDefault(), handleSendMessage())}
                  placeholder="Type your message here... Ask about access management, permissions, or security policies."
                  className="glass-panel border-2 border-neon-blue/40 text-foreground placeholder:text-muted-foreground focus:border-neon-blue neon-border min-h-[100px]"
                  rows={3}
                />
                <Button
                  onClick={handleSendMessage}
                  className="glass-panel border-2 border-electric-purple hover:bg-electric-purple/20 text-electric-purple neon-border px-8 py-6 h-[100px]"
                >
                  <Send className="w-6 h-6" />
                </Button>
              </div>

              {/* Quick Actions */}
              <div className="flex gap-3 mt-4">
                <Button
                  variant="outline"
                  size="sm"
                  className="glass-panel border border-neon-blue/30 text-neon-blue hover:border-neon-blue hover:bg-neon-blue/10"
                >
                  Review Pending Requests
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  className="glass-panel border border-electric-purple/30 text-electric-purple hover:border-electric-purple hover:bg-electric-purple/10"
                >
                  Audit User Permissions
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  className="glass-panel border border-cyber-pink/30 text-cyber-pink hover:border-cyber-pink hover:bg-cyber-pink/10"
                >
                  Generate Security Report
                </Button>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AccessManager;
