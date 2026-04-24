import { Plus, MessageSquare, Trash2, Menu, X } from "lucide-react";
import { useState } from "react";

const ChatSidebar = ({ conversations, activeId, onSelect, onNew, onDelete, isOpen, onToggle }) => {
  return (
    <>
      <button
        onClick={onToggle}
        className="fixed top-4 left-4 z-50 md:hidden p-2 rounded-lg glass"
      >
        {isOpen ? <X size={20} /> : <Menu size={20} />}
      </button>

      <div className={`
        fixed md:relative z-40 h-full w-72 flex-shrink-0
        glass-strong flex flex-col transition-transform duration-300
        ${isOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"}
      `}>
        <div className="p-4 border-b border-border/50">
          <h1 className="font-display text-lg font-semibold text-foreground tracking-tight">
            NUBUBU 🙂 AI
          </h1>
          <p className="text-xs text-muted-foreground mt-0.5">Your intelligent assistant</p>
        </div>

        <div className="p-3">
          <button
            onClick={onNew}
            className="w-full flex items-center gap-2 px-3 py-2.5 rounded-lg glass text-sm text-foreground hover:glow-accent transition-all duration-200"
          >
            <Plus size={16} className="text-primary" />
            New Chat
          </button>
        </div>

        <div className="flex-1 overflow-y-auto scrollbar-thin px-3 pb-3 space-y-1">
          {conversations.map((conv) => (
            <div
              key={conv.id}
              className={`group flex items-center gap-2 px-3 py-2.5 rounded-lg cursor-pointer transition-all duration-200 ${
                conv.id === activeId
                  ? "glass glow-accent text-foreground"
                  : "text-muted-foreground hover:text-foreground hover:bg-secondary/50"
              }`}
              onClick={() => onSelect(conv.id)}
            >
              <MessageSquare size={14} className={conv.id === activeId ? "text-primary" : ""} />
              <span className="flex-1 text-sm truncate">{conv.title}</span>
              {conversations.length > 1 && (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onDelete(conv.id);
                  }}
                  className="opacity-0 group-hover:opacity-100 p-1 rounded hover:bg-destructive/20 hover:text-destructive transition-all"
                >
                  <Trash2 size={12} />
                </button>
              )}
            </div>
          ))}
        </div>

        <div className="p-4 border-t border-border/50">
          <div className="flex items-center gap-3">
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="fixed inset-0 z-30 bg-background/60 md:hidden" onClick={onToggle} />
      )}
    </>
  );
};

export default ChatSidebar;
