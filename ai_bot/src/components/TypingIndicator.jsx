const TypingIndicator = () => (
  <div className="flex gap-3 animate-fade-in">
    <div className="flex-shrink-0 w-8 h-8 rounded-full glass flex items-center justify-center">
      <div className="flex gap-1">
        <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse-glow" style={{ animationDelay: "0ms" }} />
        <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse-glow" style={{ animationDelay: "300ms" }} />
        <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse-glow" style={{ animationDelay: "600ms" }} />
      </div>
    </div>
    <div className="glass-subtle rounded-2xl rounded-tl-sm px-4 py-3">
      <div className="flex gap-1.5">
        <span className="w-2 h-2 rounded-full bg-muted-foreground/50 animate-pulse-glow" style={{ animationDelay: "0ms" }} />
        <span className="w-2 h-2 rounded-full bg-muted-foreground/50 animate-pulse-glow" style={{ animationDelay: "200ms" }} />
        <span className="w-2 h-2 rounded-full bg-muted-foreground/50 animate-pulse-glow" style={{ animationDelay: "400ms" }} />
      </div>
    </div>
  </div>
);

export default TypingIndicator;
