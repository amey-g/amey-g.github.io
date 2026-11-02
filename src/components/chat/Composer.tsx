import { forwardRef, useEffect, useRef, useState } from "react";
import { ArrowUp, Check, ChevronDown, Sparkles, Stop } from "./icons";

export type Mode = "thorough" | "quick";

export const modes: Record<Mode, { label: string; description: string }> = {
  thorough: { label: "AmeyGPT Thorough", description: "Thinks it over, streams at reading speed" },
  quick: { label: "AmeyGPT Quick", description: "Skips the theatrics, answers fast" },
};

type Props = {
  onSend: (text: string) => void;
  onStop: () => void;
  generating: boolean;
  mode: Mode;
  onModeChange: (mode: Mode) => void;
  placeholder: string;
};

export const Composer = forwardRef<HTMLTextAreaElement, Props>(function Composer(
  { onSend, onStop, generating, mode, onModeChange, placeholder },
  ref,
) {
  const [value, setValue] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const localRef = useRef<HTMLTextAreaElement | null>(null);

  useEffect(() => {
    const el = localRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, 200)}px`;
  }, [value]);

  useEffect(() => {
    if (!menuOpen) return;
    const close = (e: MouseEvent) => {
      if (!menuRef.current?.contains(e.target as Node)) setMenuOpen(false);
    };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, [menuOpen]);

  const submit = () => {
    const text = value.trim();
    if (!text || generating) return;
    onSend(text);
    setValue("");
  };

  return (
    <form
      className="composer"
      onSubmit={(e) => {
        e.preventDefault();
        submit();
      }}
    >
      <textarea
        ref={(el) => {
          localRef.current = el;
          if (typeof ref === "function") ref(el);
          else if (ref) ref.current = el;
        }}
        rows={1}
        value={value}
        placeholder={placeholder}
        aria-label="Ask about Amey"
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
            e.preventDefault();
            submit();
          }
        }}
      />
      <div className="composer-bar">
        <div className="model-picker" ref={menuRef}>
          <button
            type="button"
            className="model-button"
            aria-haspopup="listbox"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <Sparkles width={15} height={15} />
            {modes[mode].label}
            <ChevronDown width={14} height={14} />
          </button>
          {menuOpen && (
            <ul className="menu" role="listbox" aria-label="Response style">
              {(Object.keys(modes) as Mode[]).map((m) => (
                <li key={m} role="option" aria-selected={m === mode}>
                  <button
                    type="button"
                    onClick={() => {
                      onModeChange(m);
                      setMenuOpen(false);
                    }}
                  >
                    <span>
                      <strong>{modes[m].label}</strong>
                      <span>{modes[m].description}</span>
                    </span>
                    {m === mode && <Check width={16} height={16} />}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
        {generating ? (
          <button type="button" className="send" onClick={onStop} aria-label="Stop generating">
            <Stop />
          </button>
        ) : (
          <button type="submit" className="send" disabled={!value.trim()} aria-label="Send">
            <ArrowUp />
          </button>
        )}
      </div>
    </form>
  );
});
