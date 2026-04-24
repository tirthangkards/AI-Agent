import ReactMarkdown from "react-markdown";
import { Bot, User, Copy, Check } from "lucide-react";
import { useState } from "react";

const ChatMessage = ({ message }) => {
  const [copied, setCopied] = useState(false);
  const isUser = message.role === "user";

  const handleCopy = () => {
    navigator.clipboard.writeText(message.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className={`group flex gap-3 animate-fade-in ${isUser ? "flex-row-reverse" : ""}`}>
      <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
        isUser ? "bg-primary/20" : "glass"
      }`}>
        {isUser ? (
          <User size={14} className="text-primary" />
        ) : (
          <Bot size={14} className="text-primary" />
        )}
      </div>

      <div className={`max-w-[75%] ${isUser ? "items-end" : "items-start"}`}>
        <div className={`relative rounded-2xl px-4 py-3 text-sm leading-relaxed ${
          isUser
            ? "bg-primary/15 text-foreground rounded-tr-sm"
            : "glass-subtle text-foreground rounded-tl-sm"
        }`}>
          {isUser ? (
            <p>{message.content}</p>
          ) : (
            <div className="prose prose-sm prose-invert max-w-none [&_p]:mb-2 [&_p:last-child]:mb-0 [&_code]:bg-secondary [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:rounded [&_code]:text-primary [&_pre]:bg-secondary [&_pre]:rounded-lg [&_pre]:p-3 [&_ul]:list-disc [&_ul]:pl-4 [&_ol]:list-decimal [&_ol]:pl-4">
              <ReactMarkdown>{message.content}</ReactMarkdown>
            </div>
          )}
        </div>

        {!isUser && (
          <button
            onClick={handleCopy}
            className="mt-1 p-1.5 rounded-md opacity-0 group-hover:opacity-100 text-muted-foreground hover:text-foreground transition-all"
          >
            {copied ? <Check size={12} className="text-primary" /> : <Copy size={12} />}
          </button>
        )}
      </div>
    </div>
  );
};

export default ChatMessage;
