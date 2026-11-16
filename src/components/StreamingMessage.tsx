"use client";

import { useState, useEffect, useMemo, useCallback } from "react";

export interface StreamingMessageProps {
  content: string;
  isStreaming?: boolean;
  onFinish?: () => void;
  onUpdate?: () => void;
  onTick?: (currentText: string) => void;
  className?: string;
  textClassName?: string;
  cursorClassName?: string;
  hintText?: string;
}

export default function StreamingMessage({
  content,
  isStreaming = false,
  onFinish,
  onUpdate,
  onTick,
  className = "",
  textClassName = "text-sm sm:text-base leading-relaxed whitespace-pre-wrap",
  cursorClassName = "inline-block w-1.5 h-4 ml-1 bg-primary align-middle animate-pulse rounded-xs",
  hintText = "คลิกที่นี่เพื่อแสดงข้อความทั้งหมด",
}: StreamingMessageProps) {
  // Segment into natural tokens/words (supports Thai, English, etc.)
  const segments = useMemo(() => {
    if (!content) return [];
    if (typeof Intl !== "undefined" && Intl.Segmenter) {
      try {
        const segmenter = new Intl.Segmenter("th", { granularity: "word" });
        return Array.from(segmenter.segment(content)).map((s) => s.segment);
      } catch {
        // Fallback below
      }
    }
    // Fallback word segmentation
    return content.split(/(\s+)/);
  }, [content]);

  // Index of segments revealed so far
  const [index, setIndex] = useState(isStreaming ? 1 : segments.length);

  // If content or isStreaming changes, update index accordingly
  useEffect(() => {
    if (isStreaming) {
      setIndex(1);
    } else {
      setIndex(segments.length);
    }
  }, [content, isStreaming, segments.length]);

  // Instant skip to 100%
  const handleSkip = useCallback(() => {
    if (index < segments.length) {
      setIndex(segments.length);
      onTick?.(content);
      onFinish?.();
      onUpdate?.();
    }
  }, [index, segments.length, onTick, content, onFinish, onUpdate]);

  useEffect(() => {
    if (!isStreaming) {
      setIndex(segments.length);
      return;
    }

    if (index >= segments.length) {
      onFinish?.();
      return;
    }

    const timer = setTimeout(() => {
      setIndex((prev) => {
        const next = prev + 1;
        return next;
      });
      onUpdate?.();
    }, 28); // 28ms per word segment = ideal reading rhythm

    return () => clearTimeout(timer);
  }, [index, isStreaming, segments.length, onFinish, onUpdate]);

  // Notify onTick whenever displayedText changes during streaming
  useEffect(() => {
    if (isStreaming && onTick) {
      const current = segments.slice(0, index).join("");
      onTick(current);
    }
  }, [index, isStreaming, segments, onTick]);

  // Listen for keydown or global click to skip if actively streaming
  useEffect(() => {
    if (!isStreaming || index >= segments.length) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      // Escape or Enter or Space to skip
      if (e.key === "Escape" || e.key === "Enter" || e.key === " ") {
        handleSkip();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isStreaming, index, segments.length, handleSkip]);

  const displayedText = useMemo(() => {
    if (!isStreaming || index >= segments.length) return content;
    return segments.slice(0, index).join("");
  }, [segments, index, isStreaming, content]);

  const isComplete = !isStreaming || index >= segments.length;

  return (
    <div
      onClick={handleSkip}
      title={!isComplete ? hintText : undefined}
      className={`cursor-pointer select-none ${className}`}
    >
      <p className={`select-none ${textClassName}`}>
        {displayedText}
        {!isComplete && (
          <span className={cursorClassName} />
        )}
      </p>
      {!isComplete && hintText && (
        <span className="text-[10px] text-muted/60 mt-1.5 block select-none">
          {hintText}
        </span>
      )}
    </div>
  );
}
