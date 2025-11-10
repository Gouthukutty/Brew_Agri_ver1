"use client"

import { useState, useRef, useEffect } from "react"
import { MessageCircle, Send, Mic, X, Volume2, VolumeX } from "lucide-react"

export function Chatbot() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<Array<{ id: string; text: string; sender: "user" | "bot" }>>([])
  const [input, setInput] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [isVoiceEnabled, setIsVoiceEnabled] = useState(false)
  const [isRecording, setIsRecording] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const lastSpokenMessageRef = useRef<string>("")
  const recognitionRef = useRef<any>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  useEffect(() => {
    if (!isVoiceEnabled || isLoading) return

    const lastMessage = messages[messages.length - 1]
    if (lastMessage && lastMessage.sender === "bot" && lastMessage.text) {
      if (lastMessage.id !== lastSpokenMessageRef.current) {
        lastSpokenMessageRef.current = lastMessage.id

        window.speechSynthesis.cancel()

        const utterance = new SpeechSynthesisUtterance(lastMessage.text)
        utterance.rate = 1.0
        utterance.pitch = 1.0
        utterance.volume = 1.0

        console.log("[v0] Speaking bot response:", lastMessage.text.substring(0, 50) + "...")
        window.speechSynthesis.speak(utterance)
      }
    }
  }, [messages, isVoiceEnabled, isLoading])

  useEffect(() => {
    return () => {
      window.speechSynthesis.cancel()
    }
  }, [])

  useEffect(() => {
    if (!isVoiceEnabled) {
      window.speechSynthesis.cancel()
    }
  }, [isVoiceEnabled])

  useEffect(() => {
    if (typeof window !== "undefined") {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition
      if (SpeechRecognition) {
        recognitionRef.current = new SpeechRecognition()
        recognitionRef.current.continuous = false
        recognitionRef.current.interimResults = false
        recognitionRef.current.lang = "en-US"

        recognitionRef.current.onresult = (event: any) => {
          const transcript = event.results[0][0].transcript
          console.log("[v0] Voice input recognized:", transcript)
          setInput(transcript)
          setIsRecording(false)
        }

        recognitionRef.current.onerror = (event: any) => {
          console.error("[v0] Speech recognition error:", event.error)
          setIsRecording(false)
        }

        recognitionRef.current.onend = () => {
          console.log("[v0] Speech recognition ended")
          setIsRecording(false)
        }
      }
    }

    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.stop()
      }
    }
  }, [])

  const toggleRecording = () => {
    if (!recognitionRef.current) {
      alert("Speech recognition is not supported in your browser. Please use Chrome or Safari.")
      return
    }

    if (isRecording) {
      console.log("[v0] Stopping voice recording")
      recognitionRef.current.stop()
      setIsRecording(false)
    } else {
      console.log("[v0] Starting voice recording")
      setInput("")
      recognitionRef.current.start()
      setIsRecording(true)
    }
  }

  const handleSendMessage = async () => {
    if (!input.trim()) return

    const userMessage = {
      id: Date.now().toString(),
      text: input,
      sender: "user" as const,
    }
    setMessages((prev) => [...prev, userMessage])
    setInput("")
    setIsLoading(true)

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: input }),
      })

      if (!response.body) {
        throw new Error("No response body")
      }

      const botMessageId = (Date.now() + 1).toString()
      let botText = ""
      setMessages((prev) => [
        ...prev,
        {
          id: botMessageId,
          text: "",
          sender: "bot",
        },
      ])

      const reader = response.body.getReader()
      const decoder = new TextDecoder()

      while (true) {
        const { done, value } = await reader.read()
        if (done) break

        const chunk = decoder.decode(value, { stream: true })
        const lines = chunk.split("\n").filter((line) => line.trim())

        for (const line of lines) {
          try {
            const json = JSON.parse(line)
            if (json.reply) {
              botText += json.reply
              setMessages((prev) => prev.map((msg) => (msg.id === botMessageId ? { ...msg, text: botText } : msg)))
            }
          } catch {
            // Skip invalid JSON
          }
        }
      }

      setIsLoading(false)
    } catch (error) {
      console.error("[v0] Chat error:", error)
      const errorMessage = {
        id: (Date.now() + 1).toString(),
        text: `Error: ${error instanceof Error ? error.message : "Failed to get response"}`,
        sender: "bot" as const,
      }
      setMessages((prev) => [...prev, errorMessage])
      setIsLoading(false)
    }
  }

  return (
    <>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full bg-neutral-900 hover:bg-neutral-800 text-white shadow-lg flex items-center justify-center transition-all duration-200 hover:scale-110"
        aria-label="Open chatbot"
      >
        <MessageCircle className="w-6 h-6" />
      </button>

      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/30">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md h-[600px] flex flex-col">
            <div className="flex items-center justify-between p-6 border-b border-neutral-200">
              <div>
                <h2 className="text-lg font-semibold text-neutral-900">Chatbot</h2>
                <p className="text-sm text-neutral-600">Ask me anything about the application.</p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setIsVoiceEnabled(!isVoiceEnabled)}
                  className={`p-2 rounded-lg transition-colors ${
                    isVoiceEnabled
                      ? "bg-neutral-900 text-white hover:bg-neutral-800"
                      : "text-neutral-400 hover:text-neutral-600 hover:bg-neutral-100"
                  }`}
                  aria-label={isVoiceEnabled ? "Disable voice output" : "Enable voice output"}
                  title={isVoiceEnabled ? "Voice output enabled" : "Voice output disabled"}
                >
                  {isVoiceEnabled ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5" />}
                </button>
                <button
                  onClick={() => setIsOpen(false)}
                  className="text-neutral-400 hover:text-neutral-600 transition-colors"
                  aria-label="Close chatbot"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {messages.length === 0 ? (
                <div className="flex items-center justify-center h-full text-neutral-400">
                  <p className="text-sm">Start a conversation...</p>
                </div>
              ) : (
                <>
                  {messages.map((message) => (
                    <div
                      key={message.id}
                      className={`flex ${message.sender === "user" ? "justify-end" : "justify-start"}`}
                    >
                      <div
                        className={`max-w-xs px-4 py-2 rounded-lg ${
                          message.sender === "user"
                            ? "bg-neutral-900 text-white rounded-br-none"
                            : "bg-neutral-100 text-neutral-900 rounded-bl-none"
                        }`}
                      >
                        <p className="text-sm">{message.text}</p>
                      </div>
                    </div>
                  ))}
                  {isLoading && messages[messages.length - 1]?.sender === "user" && (
                    <div className="flex justify-start">
                      <div className="bg-neutral-100 text-neutral-900 px-4 py-2 rounded-lg rounded-bl-none">
                        <div className="flex gap-1">
                          <div className="w-2 h-2 bg-neutral-400 rounded-full animate-bounce" />
                          <div
                            className="w-2 h-2 bg-neutral-400 rounded-full animate-bounce"
                            style={{ animationDelay: "0.1s" }}
                          />
                          <div
                            className="w-2 h-2 bg-neutral-400 rounded-full animate-bounce"
                            style={{ animationDelay: "0.2s" }}
                          />
                        </div>
                      </div>
                    </div>
                  )}
                  <div ref={messagesEndRef} />
                </>
              )}
            </div>

            <div className="border-t border-neutral-200 p-4">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                  placeholder={isRecording ? "Listening..." : "Type your message..."}
                  className="flex-1 px-4 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-neutral-900 focus:border-transparent"
                  disabled={isRecording}
                />
                <button
                  onClick={handleSendMessage}
                  disabled={!input.trim() || isLoading}
                  className="px-4 py-2 bg-neutral-900 text-white rounded-lg hover:bg-neutral-800 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  <Send className="w-4 h-4" />
                </button>
                <button
                  onClick={toggleRecording}
                  className={`px-4 py-2 rounded-lg transition-all ${
                    isRecording
                      ? "bg-red-600 text-white hover:bg-red-700 animate-pulse"
                      : "bg-neutral-900 text-white hover:bg-neutral-800"
                  }`}
                  aria-label={isRecording ? "Stop recording" : "Start voice input"}
                  title={isRecording ? "Stop recording" : "Start voice input"}
                >
                  <Mic className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
