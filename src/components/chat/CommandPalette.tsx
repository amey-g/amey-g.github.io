import { useEffect, useMemo, useRef, useState } from "react";
import { Search } from "./icons";

export type Command = { group: string; label: string; prompt: string; hint?: string };

export function CommandPalette({
  commands,
  onSelect,
  onClose,
}: {
  commands: Command[];
  onSelect: (prompt: string) => void;
  onClose: () => void;
}) {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter((c) => `${c.label} ${c.group} ${c.hint ?? ""}`.toLowerCase().includes(q));
  }, [commands, query]);

  useEffect(() => inputRef.current?.focus(), []);
  useEffect(() => setActive(0), [query]);
  useEffect(() => {
    listRef.current?.querySelector(`[data-index="${active}"]`)?.scrollIntoView({ block: "nearest" });
  }, [active]);

  const freeform = query.trim();
  const choose = (i: number) => {
    const picked = results[i];
    if (picked) onSelect(picked.prompt);
    else if (freeform) onSelect(freeform);
  };

  let lastGroup = "";

  return (
    <div className="palette-backdrop" onMouseDown={onClose}>
      <div className="palette" role="dialog" aria-label="Search" onMouseDown={(e) => e.stopPropagation()}>
        <div className="palette-input">
          <Search />
          <input
            ref={inputRef}
            value={query}
            placeholder="Search topics, companies, projects…"
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "ArrowDown") {
                e.preventDefault();
                setActive((a) => Math.min(a + 1, results.length - 1));
              } else if (e.key === "ArrowUp") {
                e.preventDefault();
                setActive((a) => Math.max(a - 1, 0));
              } else if (e.key === "Enter") {
                e.preventDefault();
                choose(active);
              } else if (e.key === "Escape") onClose();
            }}
          />
          <kbd>esc</kbd>
        </div>
        <ul className="palette-list" ref={listRef}>
          {results.length === 0 && (
            <li>
              <button type="button" className="active" onClick={() => choose(0)}>
                Ask “{freeform}”
              </button>
            </li>
          )}
          {results.map((c, i) => {
            const header = c.group !== lastGroup ? c.group : null;
            lastGroup = c.group;
            return (
              <li key={`${c.group}-${c.label}`}>
                {header && <p className="palette-group">{header}</p>}
                <button
                  type="button"
                  data-index={i}
                  className={i === active ? "active" : undefined}
                  onMouseMove={() => setActive(i)}
                  onClick={() => choose(i)}
                >
                  {c.label}
                  {c.hint && <span>{c.hint}</span>}
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
