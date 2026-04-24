import { useState, useRef, useEffect, useCallback } from "react"
import { Sparkles } from "lucide-react"
import ChatSidebar from "@/components/ChatSidebar"
import ChatMessage from "@/components/ChatMessage"
import ChatInput from "@/components/ChatInput"
import TypingIndicator from "@/components/TypingIndicator"

const createConversation = (id, title) => ({
  id,
  title,
  messages: []
})

const Index = () => {
  const [conversations, setConversations] = useState([
    createConversation("1", "Welcome Chat")
  ])
  const [activeId, setActiveId] = useState("1")
  const [isTyping, setIsTyping] = useState(false)
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const messagesEndRef = useRef(null)

  const activeConv = conversations.find(c => c.id === activeId)
  const messages = activeConv?.messages || []

  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [])

  useEffect(() => {
    scrollToBottom()
  }, [messages, isTyping, scrollToBottom])

  const handleSend = async (content) => {
    const userMsg = { id: Date.now().toString(), role: "user", content }

    setConversations(prev =>
      prev.map(c => {
        if (c.id !== activeId) return c
        const updated = { ...c, messages: [...c.messages, userMsg] }
        if (c.messages.length === 0) {
          updated.title =
            content.slice(0, 30) + (content.length > 30 ? "..." : "")
        }
        return updated
      })
    )

    setIsTyping(true)

    try {
      const response = await fetch("http://localhost:8000/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: content })
      })

      const data = await response.json()

      const aiMsg = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: data.summary || "No response"
      }

      setConversations(prev =>
        prev.map(c =>
          c.id === activeId
            ? {
                ...c,
                messages: [...c.messages, aiMsg]
              }
            : c
        )
      )
    } catch (error) {
      console.error(error)

      const errorMsg = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: "Something went wrong connecting to AI."
      }

      setConversations(prev =>
        prev.map(c =>
          c.id === activeId
            ? {
                ...c,
                messages: [...c.messages, errorMsg]
              }
            : c
        )
      )
    }

    setIsTyping(false)
  }

  const handleNew = () => {
    const id = Date.now().toString()
    setConversations(prev => [createConversation(id, "New Chat"), ...prev])
    setActiveId(id)
    setSidebarOpen(false)
  }

  const handleDelete = id => {
    setConversations(prev => {
      const filtered = prev.filter(c => c.id !== id)
      if (filtered.length === 0) {
        const newConv = createConversation(Date.now().toString(), "New Chat")
        setActiveId(newConv.id)
        return [newConv]
      }
      if (activeId === id) setActiveId(filtered[0].id)
      return filtered
    })
  }

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      <ChatSidebar
        conversations={conversations}
        activeId={activeId}
        onSelect={id => {
          setActiveId(id)
          setSidebarOpen(false)
        }}
        onNew={handleNew}
        onDelete={handleDelete}
        isOpen={sidebarOpen}
        onToggle={() => setSidebarOpen(!sidebarOpen)}
      />

      <div className="flex-1 flex flex-col min-w-0">
        {messages.length === 0 && !isTyping ? (
          <div className="flex-1 flex items-center justify-center p-6">
            <div className="text-center max-w-md animate-fade-in">
              <div className="w-16 h-16 rounded-2xl glass glow-accent flex items-center justify-center mx-auto mb-6">
                <Sparkles size={28} className="text-primary" />
              </div>

              <h2 className="font-display text-2xl font-semibold text-foreground mb-2">
                How can I help you?
              </h2>

              <p className="text-muted-foreground text-sm leading-relaxed">
                Ask me anything — code, ideas, analysis, writing. I'm here to
                assist.
              </p>

              <div className="mt-8 grid grid-cols-2 gap-3">
                {[
                  "Explain quantum computing",
                  "Write a Python script",
                  "Debug my code",
                  "Brainstorm ideas"
                ].map(suggestion => (
                  <button
                    key={suggestion}
                    onClick={() => handleSend(suggestion)}
                    className="glass-subtle rounded-xl px-4 py-3 text-xs text-muted-foreground hover:text-foreground hover:glow-accent transition-all duration-200 text-left"
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="flex-1 overflow-y-auto scrollbar-thin p-4 md:p-6">
            <div className="max-w-3xl mx-auto space-y-6">
              {messages.map(msg => (
                <ChatMessage key={msg.id} message={msg} />
              ))}
              {isTyping && <TypingIndicator />}
              <div ref={messagesEndRef} />
            </div>
          </div>
        )}

        <ChatInput onSend={handleSend} disabled={isTyping} />
      </div>
    </div>
  )
}

export default Index