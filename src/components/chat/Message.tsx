import { useState, type ReactNode } from "react";
import type { Answer } from "../../lib/brain";
import { parse, plainText, words } from "../../lib/markup";
import { BlockView } from "./Blocks";
import { Check, ChevronDown, Copy, FileCode, Regenerate, Search, ThumbsDown, ThumbsUp } from "./icons";

export type Status = "thinking" | "tools" | "streaming" | "done" | "stopped";

export type UserMessage = { id: string; role: "user"; text: string };
export type AssistantMessage = {
  id: string;
  role: "assistant";
  answer: Answer;
  status: Status;
  toolsShown: number;
  words: number;
};
export type Message = UserMessage | AssistantMessage;

function StreamedText({ paragraphs, limit, streaming }: { paragraphs: string[]; limit: number; streaming: boolean }) {
  let remaining = limit;
  const out: ReactNode[] = [];
  for (const [pi, paragraph] of paragraphs.entries()) {
    if (remaining <= 0) break;
    const nodes: ReactNode[] = [];
    for (const [si, seg] of parse(paragraph).entries()) {
      if (remaining <= 0) break;
      const all = words(seg.text);
      const shown = all.slice(0, remaining).join("");
      remaining -= Math.min(all.length, remaining);
      const key = `${pi}-${si}`;
      if (seg.kind === "bold") nodes.push(<strong key={key}>{shown}</strong>);
      else if (seg.kind === "link")
        nodes.push(
          <a key={key} href={seg.href} {...(seg.href?.startsWith("http") ? { target: "_blank", rel: "noopener" } : {})}>
            {shown}
          </a>,
        );
      else nodes.push(shown);
    }
    const last = remaining <= 0 || pi === paragraphs.length - 1;
    out.push(
      <p key={pi}>
        {nodes}
        {streaming && last && <span className="caret" aria-hidden="true" />}
      </p>,
    );
  }
  return <>{out}</>;
}

function Tools({ message }: { message: AssistantMessage }) {
  const [open, setOpen] = useState(false);
  const { tools } = message.answer;
  const running = message.status === "tools" || message.status === "thinking";
  const shown = tools.slice(0, message.toolsShown);
  if (message.status === "thinking" && message.toolsShown === 0)
    return <p className="shimmer">Thinking</p>;
  if (tools.length === 0) return null;

  return (
    <div className="tools">
      <button type="button" className="tools-toggle" onClick={() => setOpen(!open)} aria-expanded={open || running}>
        <span className={running ? "shimmer" : undefined}>
          {running ? `Running tools` : `Ran ${tools.length} tool${tools.length > 1 ? "s" : ""}`}
        </span>
        <ChevronDown width={14} height={14} className={open || running ? "flip" : undefined} />
      </button>
      {(open || running) && (
        <ul className="tool-list">
          {shown.map((t, i) => (
            <li key={i} className={running && i === shown.length - 1 ? "shimmer" : undefined}>
              {t.action === "Read" ? <FileCode width={14} height={14} /> : <Search width={14} height={14} />}
              <span>{t.action}</span>
              <code>{t.target}</code>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function Actions({ message, onRegenerate }: { message: AssistantMessage; onRegenerate: () => void }) {
  const [copied, setCopied] = useState(false);
  const [vote, setVote] = useState<"up" | "down" | null>(null);

  const copy = async () => {
    await navigator.clipboard.writeText(plainText(message.answer.text));
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="actions">
      <button type="button" onClick={copy} aria-label="Copy" data-tip={copied ? "Copied!" : "Copy"}>
        {copied ? <Check /> : <Copy />}
      </button>
      <button
        type="button"
        onClick={() => setVote(vote === "up" ? null : "up")}
        aria-label="Good response"
        aria-pressed={vote === "up"}
        data-tip={vote === "up" ? "Thanks!" : "Good response"}
      >
        <ThumbsUp />
      </button>
      <button
        type="button"
        onClick={() => setVote(vote === "down" ? null : "down")}
        aria-label="Bad response"
        aria-pressed={vote === "down"}
        data-tip={vote === "down" ? "Noted, I'll tell Amey" : "Bad response"}
      >
        <ThumbsDown />
      </button>
      <button type="button" onClick={onRegenerate} aria-label="Regenerate" data-tip="Regenerate">
        <Regenerate />
      </button>
    </div>
  );
}

export function MessageView({
  message,
  isLast,
  ask,
  onRegenerate,
}: {
  message: Message;
  isLast: boolean;
  ask: (prompt: string) => void;
  onRegenerate: () => void;
}) {
  if (message.role === "user")
    return (
      <div className="msg user">
        <div className="bubble">{message.text}</div>
      </div>
    );

  const { answer, status } = message;
  const done = status === "done";
  const showText = status === "streaming" || done || status === "stopped";

  return (
    <div className="msg assistant">
      <Tools message={message} />
      {showText && (
        <div className="prose">
          <StreamedText paragraphs={answer.text} limit={message.words} streaming={status === "streaming"} />
          {status === "stopped" && <p className="stopped">Stopped generating.</p>}
        </div>
      )}
      {done && answer.blocks.length > 0 && (
        <div className="blocks">
          {answer.blocks.map((b, i) => (
            <BlockView key={i} block={b} ask={ask} />
          ))}
        </div>
      )}
      {(done || status === "stopped") && <Actions message={message} onRegenerate={onRegenerate} />}
      {done && isLast && answer.followUps.length > 0 && (
        <div className="followups">
          {answer.followUps.map((f) => (
            <button key={f} type="button" onClick={() => ask(f)}>
              {f}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
