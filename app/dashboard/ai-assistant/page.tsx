"use client"

import { useState, useRef, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  Bot,
  Send,
  Mic,
  MicOff,
  Sparkles,
  Lightbulb,
  MessageSquare,
  Trash2,
  Copy,
  ThumbsUp,
  ThumbsDown,
  Volume2,
  VolumeX,
  Maximize2,
  Minimize2,
  RefreshCw,
  Settings,
  Zap,
} from "lucide-react"

interface Message {
  id: string
  role: "user" | "assistant"
  content: string
  timestamp: Date
}

const suggestedQuestions = [
  "What vaccines are due this week?",
  "Show me milk production trends",
  "Which animals need health checkups?",
  "Recommend feeding schedule for calves",
  "How to improve milk quality?",
  "Best practices for pregnant animals",
]

const aiCapabilities = [
  { icon: Lightbulb, title: "Health Predictions", desc: "AI-powered disease detection" },
  { icon: Zap, title: "Smart Analytics", desc: "Production insights & forecasts" },
  { icon: MessageSquare, title: "24/7 Support", desc: "Always available assistance" },
  { icon: Sparkles, title: "Recommendations", desc: "Personalized farm advice" },
]

export default function AIAssistantPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      role: "assistant",
      content: "Hello! I'm FarmAI, your intelligent farm management assistant. I can help you with animal health predictions, milk production analytics, feeding recommendations, and much more. How can I assist you today?",
      timestamp: new Date(),
    },
  ])
  const [inputValue, setInputValue] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const [isListening, setIsListening] = useState(false)
  const [isMuted, setIsMuted] = useState(false)
  const [isExpanded, setIsExpanded] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const generateAIResponse = (userMessage: string): string => {
    const lowerMessage = userMessage.toLowerCase()
    
    if (lowerMessage.includes("vaccine") || lowerMessage.includes("vaccination")) {
      return "Based on my analysis of your herd records, I found 5 animals due for vaccinations this week:\n\n1. **COW-001 (Bella)** - FMD booster due in 2 days\n2. **COW-003 (Daisy)** - Brucellosis vaccine due tomorrow\n3. **BUF-002 (Luna)** - Anthrax vaccine due in 3 days\n4. **GOAT-001 (Clover)** - PPR vaccine due today\n5. **SHEEP-002 (Woolly)** - Enterotoxemia booster due in 4 days\n\nWould you like me to schedule reminders or generate a vaccination report?"
    }
    
    if (lowerMessage.includes("milk") || lowerMessage.includes("production")) {
      return "Here's your milk production analysis:\n\n**Today's Production:** 892 liters (+8.2% vs yesterday)\n**Weekly Average:** 6,240 liters\n**Top Producer:** Bella (COW-001) with 28.5L/day\n\n**AI Insights:**\n- Production is trending upward by 12% this month\n- Morning collections yield 15% more than evening\n- Holstein cows are outperforming by 18%\n\n**Recommendations:**\n1. Optimize feeding schedule for evening milking\n2. Consider increasing protein in feed for top producers\n3. Schedule health check for underperforming animals\n\nWant me to generate a detailed PDF report?"
    }
    
    if (lowerMessage.includes("health") || lowerMessage.includes("sick") || lowerMessage.includes("checkup")) {
      return "I've analyzed your herd's health data:\n\n**Current Status:**\n- Healthy Animals: 142 (89%)\n- Under Observation: 12 (8%)\n- Requiring Treatment: 5 (3%)\n\n**AI Health Alerts:**\n1. **COW-012 (Rosie)** - Showing early signs of mastitis. Recommend immediate veterinary check.\n2. **BUF-005 (Storm)** - Weight loss detected (-5% in 2 weeks). Nutritional assessment needed.\n3. **GOAT-003 (Pepper)** - Irregular temperature patterns. Monitor closely.\n\n**Predictive Insights:**\n- 3 animals show 78% probability of respiratory issues within 7 days based on weather patterns\n- Recommend preventive measures for the entire herd\n\nShould I schedule vet appointments or alert the farm manager?"
    }
    
    if (lowerMessage.includes("feed") || lowerMessage.includes("feeding") || lowerMessage.includes("nutrition")) {
      return "Here's my feeding recommendation analysis:\n\n**Current Feed Efficiency:** 87% (Good)\n\n**Personalized Recommendations:**\n\n**For Lactating Cows:**\n- Morning: 15kg mixed ration + 2kg protein supplement\n- Evening: 12kg hay + mineral blocks\n- Water: Ensure 80-100L/day availability\n\n**For Calves (0-3 months):**\n- Milk: 4-5L twice daily\n- Starter feed: Introduce at week 2\n- Gradual weaning recommended at week 8\n\n**For Pregnant Animals:**\n- Increase calcium supplementation by 20%\n- Add vitamin E and selenium\n- Reduce energy-dense feeds in final month\n\n**Cost Optimization:** Switching to locally sourced hay could save $450/month without compromising nutrition.\n\nWant me to create a detailed feeding schedule?"
    }
    
    if (lowerMessage.includes("pregnant") || lowerMessage.includes("pregnancy") || lowerMessage.includes("breeding")) {
      return "Pregnancy Management Overview:\n\n**Currently Pregnant:** 18 animals\n\n**Upcoming Due Dates:**\n1. COW-007 (Luna) - Due in 12 days\n2. BUF-003 (Star) - Due in 18 days\n3. COW-015 (Maple) - Due in 25 days\n\n**AI Recommendations:**\n- Separate pregnant animals into maternity pen 2 weeks before due date\n- Increase monitoring frequency to twice daily\n- Prepare birthing supplies and emergency contacts\n- Ensure calcium supplements are readily available\n\n**Breeding Efficiency:**\n- Conception rate: 72% (Target: 75%)\n- Average days open: 95 days\n- Recommendation: Consider heat detection technology\n\nShould I generate a breeding calendar or maternity preparation checklist?"
    }
    
    return "I understand you're asking about farm management. Here are some ways I can help:\n\n**Health & Wellness:**\n- Disease prediction and early detection\n- Vaccination scheduling and reminders\n- Treatment recommendations\n\n**Production Analytics:**\n- Milk production forecasting\n- Quality analysis and improvement tips\n- Performance benchmarking\n\n**Operations:**\n- Feeding optimization\n- Worker scheduling suggestions\n- Cost reduction insights\n\n**What specific area would you like to explore?** I can provide detailed analysis, generate reports, or set up automated alerts for any of these areas."
  }

  const handleSend = () => {
    if (!inputValue.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: inputValue,
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInputValue("")
    setIsTyping(true)

    // Simulate AI response delay
    setTimeout(() => {
      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: generateAIResponse(inputValue),
        timestamp: new Date(),
      }
      setMessages((prev) => [...prev, aiResponse])
      setIsTyping(false)
    }, 1500)
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  const clearChat = () => {
    setMessages([
      {
        id: Date.now().toString(),
        role: "assistant",
        content: "Chat cleared! How can I help you with your farm management today?",
        timestamp: new Date(),
      },
    ])
  }

  return (
    <div className="flex h-[calc(100vh-6rem)] gap-6">
      {/* Main Chat Area */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className={`flex flex-1 flex-col rounded-2xl border border-border bg-card ${
          isExpanded ? "fixed inset-4 z-50" : ""
        }`}
      >
        {/* Chat Header */}
        <div className="flex items-center justify-between border-b border-border p-4">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-400 to-emerald-600 shadow-lg shadow-emerald-500/25">
                <Bot className="h-6 w-6 text-white" />
              </div>
              <span className="absolute -bottom-1 -right-1 h-3 w-3 rounded-full border-2 border-card bg-emerald-500" />
            </div>
            <div>
              <h2 className="font-semibold text-foreground">FarmAI Assistant</h2>
              <p className="text-sm text-emerald-500">Online - Ready to help</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsMuted(!isMuted)}
              className="rounded-lg p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              {isMuted ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
            </button>
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="rounded-lg p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              {isExpanded ? <Minimize2 className="h-5 w-5" /> : <Maximize2 className="h-5 w-5" />}
            </button>
            <button
              onClick={clearChat}
              className="rounded-lg p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              <Trash2 className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4">
          <AnimatePresence>
            {messages.map((message) => (
              <motion.div
                key={message.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className={`mb-4 flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[80%] rounded-2xl p-4 ${
                    message.role === "user"
                      ? "bg-gradient-to-r from-emerald-500 to-emerald-600 text-white"
                      : "bg-muted text-foreground"
                  }`}
                >
                  {message.role === "assistant" && (
                    <div className="mb-2 flex items-center gap-2">
                      <Sparkles className="h-4 w-4 text-emerald-500" />
                      <span className="text-sm font-medium text-emerald-500">FarmAI</span>
                    </div>
                  )}
                  <div className="whitespace-pre-wrap text-sm leading-relaxed">{message.content}</div>
                  <div className="mt-2 flex items-center justify-between">
                    <span className="text-xs opacity-70">
                      {message.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                    </span>
                    {message.role === "assistant" && (
                      <div className="flex gap-1">
                        <button className="rounded p-1 opacity-70 transition-opacity hover:opacity-100">
                          <Copy className="h-3 w-3" />
                        </button>
                        <button className="rounded p-1 opacity-70 transition-opacity hover:opacity-100">
                          <ThumbsUp className="h-3 w-3" />
                        </button>
                        <button className="rounded p-1 opacity-70 transition-opacity hover:opacity-100">
                          <ThumbsDown className="h-3 w-3" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {isTyping && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex justify-start"
            >
              <div className="rounded-2xl bg-muted p-4">
                <div className="flex items-center gap-2">
                  <Sparkles className="h-4 w-4 animate-pulse text-emerald-500" />
                  <span className="text-sm text-muted-foreground">FarmAI is thinking...</span>
                  <div className="flex gap-1">
                    <span className="h-2 w-2 animate-bounce rounded-full bg-emerald-500" style={{ animationDelay: "0ms" }} />
                    <span className="h-2 w-2 animate-bounce rounded-full bg-emerald-500" style={{ animationDelay: "150ms" }} />
                    <span className="h-2 w-2 animate-bounce rounded-full bg-emerald-500" style={{ animationDelay: "300ms" }} />
                  </div>
                </div>
              </div>
            </motion.div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Suggested Questions */}
        {messages.length <= 2 && (
          <div className="border-t border-border p-4">
            <p className="mb-3 text-sm text-muted-foreground">Suggested questions:</p>
            <div className="flex flex-wrap gap-2">
              {suggestedQuestions.map((question, index) => (
                <button
                  key={index}
                  onClick={() => setInputValue(question)}
                  className="rounded-full border border-border bg-background px-3 py-1.5 text-sm text-foreground transition-colors hover:bg-muted"
                >
                  {question}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Input Area */}
        <div className="border-t border-border p-4">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsListening(!isListening)}
              className={`rounded-xl p-3 transition-all ${
                isListening
                  ? "bg-red-500 text-white shadow-lg shadow-red-500/25"
                  : "bg-muted text-muted-foreground hover:bg-accent hover:text-foreground"
              }`}
            >
              {isListening ? <MicOff className="h-5 w-5" /> : <Mic className="h-5 w-5" />}
            </button>
            <div className="relative flex-1">
              <textarea
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={handleKeyPress}
                placeholder="Ask FarmAI anything about your farm..."
                rows={1}
                className="w-full resize-none rounded-xl border border-border bg-background px-4 py-3 pr-12 text-foreground outline-none transition-all focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
              />
            </div>
            <button
              onClick={handleSend}
              disabled={!inputValue.trim() || isTyping}
              className="rounded-xl bg-gradient-to-r from-emerald-500 to-emerald-600 p-3 text-white shadow-lg shadow-emerald-500/25 transition-all hover:shadow-emerald-500/40 disabled:opacity-50"
            >
              <Send className="h-5 w-5" />
            </button>
          </div>
        </div>
      </motion.div>

      {/* Sidebar - AI Capabilities */}
      {!isExpanded && (
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="hidden w-80 space-y-6 lg:block"
        >
          {/* Capabilities */}
          <div className="rounded-2xl border border-border bg-card p-6">
            <h3 className="mb-4 text-lg font-semibold text-foreground">AI Capabilities</h3>
            <div className="space-y-3">
              {aiCapabilities.map((cap, index) => (
                <div
                  key={index}
                  className="flex items-center gap-3 rounded-xl bg-muted/50 p-3 transition-colors hover:bg-muted"
                >
                  <div className="rounded-lg bg-emerald-500/10 p-2 text-emerald-500">
                    <cap.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-medium text-foreground">{cap.title}</p>
                    <p className="text-xs text-muted-foreground">{cap.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Stats */}
          <div className="rounded-2xl border border-border bg-card p-6">
            <h3 className="mb-4 text-lg font-semibold text-foreground">AI Insights Today</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Queries Answered</span>
                <span className="font-semibold text-foreground">127</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Alerts Generated</span>
                <span className="font-semibold text-foreground">8</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Predictions Made</span>
                <span className="font-semibold text-foreground">23</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Accuracy Rate</span>
                <span className="font-semibold text-emerald-500">94.2%</span>
              </div>
            </div>
          </div>

          {/* Recent Topics */}
          <div className="rounded-2xl border border-border bg-card p-6">
            <h3 className="mb-4 text-lg font-semibold text-foreground">Recent Topics</h3>
            <div className="space-y-2">
              {["Vaccination Schedule", "Milk Quality", "Feed Optimization", "Health Monitoring"].map(
                (topic, index) => (
                  <button
                    key={index}
                    className="w-full rounded-lg bg-muted/50 px-3 py-2 text-left text-sm text-foreground transition-colors hover:bg-muted"
                  >
                    {topic}
                  </button>
                )
              )}
            </div>
          </div>
        </motion.div>
      )}
    </div>
  )
}
