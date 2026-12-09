
import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ReactMarkdown from "react-markdown";

import {
  MessageCircle,
  X,
  Send,
  Bot,
  User,
  LoaderCircle,
} from "lucide-react";

import "./Chatbot.css";

const API_URL =
     "https://ai-portfolio-backend-907952266789.asia-south1.run.app/chat";

function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const [messages, setMessages] = useState([
    {
      role: "assistant",
      text: "Hi! I'm Nikhil's AI assistant. How can I help you?",
    },
  ]);

  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages, isLoading]);

  const handleSend = async (event) => {
    event.preventDefault();

    const userMessage = message.trim();

    if (!userMessage || isLoading) return;

    setMessages((previous) => [
      ...previous,
      {
        role: "user",
        text: userMessage,
      },
      {
        role: "assistant",
        text: "",
      },
    ]);

    setMessage("");
    setIsLoading(true);

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: userMessage,
        }),
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(
          errorText || `Server error: ${response.status}`
        );
      }

      if (!response.body) {
        throw new Error("Streaming response is not supported.");
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();

      let assistantAnswer = "";

      while (true) {
        const { value, done } = await reader.read();

        if (done) break;

        const chunk = decoder.decode(value, {
          stream: true,
        });

        assistantAnswer += chunk;

        setMessages((previous) => {
          const updated = [...previous];
          const lastMessage = updated[updated.length - 1];

          if (lastMessage?.role === "assistant") {
            updated[updated.length - 1] = {
              ...lastMessage,
              text: assistantAnswer,
            };
          }

          return updated;
        });
      }

      const remainingText = decoder.decode();

      if (remainingText) {
        assistantAnswer += remainingText;

        setMessages((previous) => {
          const updated = [...previous];
          const lastMessage = updated[updated.length - 1];

          if (lastMessage?.role === "assistant") {
            updated[updated.length - 1] = {
              ...lastMessage,
              text: assistantAnswer,
            };
          }

          return updated;
        });
      }

      if (!assistantAnswer.trim()) {
        throw new Error("The AI returned an empty response.");
      }

    } catch (error) {
      console.error("Chatbot error:", error);

      setMessages((previous) => {
        const updated = [...previous];

        updated[updated.length - 1] = {
          role: "assistant",
          text:
            "Sorry, I'm unable to connect to the AI server right now. Please try again in a moment.",
        };

        return updated;
      });

    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <button
        className="chatbot-toggle"
        onClick={() => setIsOpen(!isOpen)}
        aria-label={isOpen ? "Close chatbot" : "Open chatbot"}
      >
        {isOpen ? <X size={24} /> : <MessageCircle size={24} />}
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="chatbot-window"
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.25 }}
          >
            <div className="chatbot-header">
              <div className="chatbot-heading">
                <div className="chatbot-avatar">
                  <Bot size={22} />
                </div>

                <div>
                  <h3>Portfolio Assistant</h3>
                  <span>Ask me anything about Nikhil</span>
                </div>
              </div>

              <button
                className="chatbot-close"
                onClick={() => setIsOpen(false)}
                aria-label="Close chatbot"
              >
                <X size={20} />
              </button>
            </div>

            <div className="chatbot-messages">
              {messages.map((item, index) => (
                <div
                  className={`chat-message ${item.role}`}
                  key={index}
                >
                  <div className="chat-message-icon">
                    {item.role === "assistant" ? (
                      <Bot size={17} />
                    ) : (
                      <User size={17} />
                    )}
                  </div>

                  <div className="chat-message-content">
                    <ReactMarkdown>
                      {item.text}
                    </ReactMarkdown>
                  </div>
                </div>
              ))}

              {isLoading && messages[messages.length - 1]?.text === "" && (
                <div className="chat-message assistant">
                  <div className="chat-message-icon">
                    <Bot size={17} />
                  </div>

                  <p className="typing-indicator">
                    <LoaderCircle
                      size={17}
                      className="spin-icon"
                    />
                    Thinking...
                  </p>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            <form
              className="chatbot-input-area"
              onSubmit={handleSend}
            >
              <input
                type="text"
                placeholder="Type a message..."
                value={message}
                onChange={(event) =>
                  setMessage(event.target.value)
                }
                disabled={isLoading}
              />

              <button
                type="submit"
                aria-label="Send message"
                disabled={isLoading || !message.trim()}
              >
                <Send size={18} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default Chatbot;
