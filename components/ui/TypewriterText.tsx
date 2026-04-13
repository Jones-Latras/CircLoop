"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

interface TypewriterTextProps {
  text: string;
  speed?: number;
  delay?: number;
  className?: string;
  onComplete?: () => void;
  trigger?: boolean;
}

export default function TypewriterText({
  text,
  speed = 20,
  delay = 0,
  className,
  onComplete,
  trigger = true,
}: TypewriterTextProps) {
  const [displayText, setDisplayText] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    if (!trigger || started) return;

    const startTimeout = setTimeout(() => {
      setStarted(true);
      setIsTyping(true);
      let index = 0;

      const interval = setInterval(() => {
        if (index < text.length) {
          setDisplayText(text.slice(0, index + 1));
          index++;
        } else {
          clearInterval(interval);
          setIsTyping(false);
          onComplete?.();
        }
      }, speed);

      return () => clearInterval(interval);
    }, delay);

    return () => clearTimeout(startTimeout);
  }, [trigger, text, speed, delay, onComplete, started]);

  return (
    <span className={cn("font-body", className)}>
      {displayText}
      {isTyping && (
        <span className="inline-block w-[2px] h-[1em] bg-teal ml-0.5 animate-pulse align-text-bottom" />
      )}
    </span>
  );
}
