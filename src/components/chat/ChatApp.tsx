import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { experience, profile, projects } from "../../data/content";
import { respond, suggestions, type Answer } from "../../lib/brain";
import { countWords } from "../../lib/markup";
import { CommandPalette, type Command } from "./CommandPalette";
import { Composer, type Mode } from "./Composer";
import {
  AtSign,
  Briefcase,
  Close,
  Coffee,
  Download,
  Folder,
  GraduationCap,
  MapPin,
  Menu,
  Moon,
  NewChat,
  PanelLeft,
  Search,
  Sun,
  User,
  Wrench,
  socialIcons,
} from "./icons";
import { MessageView, type AssistantMessage, type Message } from "./Message";

type Chat = { id: string; title: string; messages: Message[] };

const explore = [
  { label: "About", icon: User, prompt: "Tell me about Amey" },
  { label: "Experience", icon: Briefcase, prompt: "Work history" },
  { label: "Projects", icon: Folder, prompt: "Shipped projects" },
  { label: "Education", icon: GraduationCap, prompt: "Where did he study?" },
  { label: "Skills", icon: Wrench, prompt: "Tech stack" },
  { label: "Off the clock", icon: Coffee, prompt: "Off the clock" },
  { label: "Places", icon: MapPin, prompt: "Where has he lived?" },
  { label: "Contact", icon: AtSign, prompt: "How do I reach him?" },
];

const recentWork = experience.slice(0, 4);

const commands: Command[] = [
  ...suggestions.map((s) => ({ group: "Suggested", label: s, prompt: s })),
  ...explore.map((e) => ({ group: "Topics", label: e.label, prompt: e.prompt })),
  ...experience.map((e) => ({ group: "Experience", label: e.org, prompt: `Tell me about ${e.org}`, hint: e.role })),
  ...projects.map((p) => ({ group: "Projects", label: p.name, prompt: `Tell me about ${p.name}`, hint: p.tags[0] })),
  { group: "Files", label: "Resume", prompt: "Can I see his resume?", hint: "PDF" },
];

const speeds: Record<Mode, { think: number; tool: number; msPerWord: number }> = {
  thorough: { think: 650, tool: 420, msPerWord: 32 },
  quick: { think: 180, tool: 120, msPerWord: 6 },
};

const isRunning = (m: Message) => m.role === "assistant" && ["thinking", "tools", "streaming"].includes(m.status);
const uid = () => Math.random().toString(36).slice(2, 10);

export default function ChatApp() {
  const [chats, setChats] = useState<Chat[]>([]);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [mode, setMode] = useState<Mode>("thorough");
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [collapsed, setCollapsed] = useState(false);
  const [drawer, setDrawer] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);

  const running = useRef<{ chatId: string; msgId: string; cancel: () => void } | null>(null);
  const scroller = useRef<HTMLDivElement>(null);
  const stickToBottom = useRef(true);
  const composer = useRef<HTMLTextAreaElement>(null);
  const modeRef = useRef(mode);
  modeRef.current = mode;

  const active = chats.find((c) => c.id === activeId) ?? null;
  const generating = active?.messages.some(isRunning) ?? false;

  const patch = useCallback((chatId: string, msgId: string, changes: Partial<AssistantMessage>) => {
    setChats((cs) =>
      cs.map((c) =>
        c.id !== chatId
          ? c
          : { ...c, messages: c.messages.map((m) => (m.id === msgId ? ({ ...m, ...changes } as Message) : m)) },
      ),
    );
  }, []);

  const play = useCallback(
    (chatId: string, msgId: string, answer: Answer) => {
      const speed = speeds[modeRef.current];
      const total = countWords(answer.text);
      const timers: number[] = [];
      let cancelled = false;
      let status: AssistantMessage["status"] = "thinking";
      let shownWords = 0;

      const sleep = (ms: number) => new Promise<void>((resolve) => timers.push(window.setTimeout(resolve, ms)));
      const set = (changes: Partial<AssistantMessage>) => {
        if (changes.status) status = changes.status;
        if (changes.words !== undefined) shownWords = changes.words;
        patch(chatId, msgId, changes);
      };
      const finish = () => {
        if (running.current?.msgId === msgId) running.current = null;
      };

      running.current = {
        chatId,
        msgId,
        cancel: () => {
          cancelled = true;
          timers.forEach(clearTimeout);
          if (status !== "done") patch(chatId, msgId, { status: "stopped", words: shownWords });
          finish();
        },
      };

      if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
        set({ status: "done", toolsShown: answer.tools.length, words: total });
        finish();
        return;
      }

      (async () => {
        await sleep(speed.think);
        for (let i = 1; i <= answer.tools.length; i++) {
          if (cancelled) return;
          set({ status: "tools", toolsShown: i });
          await sleep(speed.tool);
        }
        if (cancelled) return;
        set({ status: "streaming", words: 0 });
        const start = performance.now();
        for (let w = 0; w < total; ) {
          await sleep(16 + Math.random() * 24);
          if (cancelled) return;
          w = Math.min(total, Math.floor((performance.now() - start) / speed.msPerWord));
          set({ words: w });
        }
        if (cancelled) return;
        set({ status: "done", words: total });
        finish();
      })();
    },
    [patch],
  );

  const stop = useCallback(() => running.current?.cancel(), []);

  const ask = useCallback(
    (prompt: string) => {
      running.current?.cancel();
      const answer = respond(prompt);
      const user: Message = { id: uid(), role: "user", text: prompt };
      const reply: AssistantMessage = {
        id: uid(),
        role: "assistant",
        answer,
        status: "thinking",
        toolsShown: 0,
        words: 0,
      };

      let chatId = activeId;
      if (chatId && chats.some((c) => c.id === chatId)) {
        setChats((cs) => cs.map((c) => (c.id === chatId ? { ...c, messages: [...c.messages, user, reply] } : c)));
      } else {
        chatId = uid();
        const chat: Chat = { id: chatId, title: prompt, messages: [user, reply] };
        setChats((cs) => [chat, ...cs]);
        setActiveId(chatId);
      }
      stickToBottom.current = true;
      setDrawer(false);
      setPaletteOpen(false);
      play(chatId, reply.id, answer);
    },
    [activeId, chats, play],
  );

  const regenerate = (msg: AssistantMessage) => {
    if (!active || generating) return;
    patch(active.id, msg.id, { status: "thinking", toolsShown: 0, words: 0 });
    play(active.id, msg.id, msg.answer);
  };

  const newChat = () => {
    running.current?.cancel();
    setActiveId(null);
    setDrawer(false);
    requestAnimationFrame(() => composer.current?.focus());
  };

  const openChat = (id: string) => {
    setActiveId(id);
    setDrawer(false);
    stickToBottom.current = true;
  };

  const toggleSidebar = () => {
    if (matchMedia("(max-width: 768px)").matches) setDrawer((d) => !d);
    else setCollapsed((c) => !c);
  };

  useEffect(() => {
    setTheme(document.documentElement.dataset.theme === "light" ? "light" : "dark");
    const q = new URLSearchParams(location.search).get("q");
    if (q) ask(q);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.dataset.theme = next;
    localStorage.setItem("theme", next);
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", next === "dark" ? "#212121" : "#ffffff");
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((o) => !o);
      } else if (e.key === "/" && !(e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement)) {
        e.preventDefault();
        composer.current?.focus();
      } else if (e.key === "Escape") {
        setDrawer(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useLayoutEffect(() => {
    const el = scroller.current;
    if (el && stickToBottom.current) el.scrollTop = el.scrollHeight;
  }, [chats, activeId]);

  const socials = useMemo(() => profile.socials, []);

  const composerEl = (
    <Composer
      ref={composer}
      onSend={ask}
      onStop={stop}
      generating={generating}
      mode={mode}
      onModeChange={setMode}
      placeholder={active ? "Ask a follow-up" : "Ask about Amey's work, projects or life"}
    />
  );

  return (
    <div className={`app${collapsed ? " collapsed" : ""}${drawer ? " drawer-open" : ""}`}>
      <aside className="sidebar" aria-label="Sidebar">
        <div className="sidebar-top">
          <button type="button" className="brand" onClick={newChat}>
            AmeyGPT
          </button>
          <button type="button" className="icon-button" onClick={toggleSidebar} aria-label="Close sidebar">
            <PanelLeft className="desktop-only" />
            <Close className="mobile-only" />
          </button>
        </div>

        <nav className="sidebar-scroll">
          <ul className="nav-list">
            <li>
              <button type="button" onClick={newChat} className={!active ? "current" : undefined}>
                <NewChat /> New chat
              </button>
            </li>
            <li>
              <button type="button" onClick={() => setPaletteOpen(true)}>
                <Search /> Search <kbd>⌘K</kbd>
              </button>
            </li>
          </ul>

          {chats.length > 0 && (
            <>
              <p className="nav-heading">Chats</p>
              <ul className="nav-list">
                {chats.map((c) => (
                  <li key={c.id}>
                    <button
                      type="button"
                      className={c.id === activeId ? "current" : undefined}
                      onClick={() => openChat(c.id)}
                      title={c.title}
                    >
                      <span className="truncate">{c.title}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </>
          )}

          <p className="nav-heading">Explore</p>
          <ul className="nav-list">
            {explore.map(({ label, icon: Icon, prompt }) => (
              <li key={label}>
                <button type="button" onClick={() => ask(prompt)}>
                  <Icon /> {label}
                </button>
              </li>
            ))}
          </ul>

          <p className="nav-heading">Work</p>
          <ul className="nav-list">
            {recentWork.map((e) => (
              <li key={e.org}>
                <button type="button" onClick={() => ask(`Tell me about ${e.org}`)}>
                  <span className="org-mark" aria-hidden="true">
                    {e.org[0]}
                  </span>
                  <span className="truncate">{e.org}</span>
                  <span className={e.period?.includes("Present") ? "dot live" : "dot"} aria-hidden="true" />
                </button>
              </li>
            ))}
          </ul>

          <p className="nav-heading">Projects</p>
          <ul className="nav-list">
            {projects.map((p) => (
              <li key={p.name}>
                <button type="button" onClick={() => ask(`Tell me about ${p.name}`)}>
                  <span className="truncate">{p.name}</span>
                </button>
              </li>
            ))}
          </ul>
        </nav>

        <div className="sidebar-profile">
          <img src="/images/amey.jpeg" alt="" width="32" height="32" />
          <span>
            <strong>{profile.name}</strong>
            <span>Software Engineer</span>
          </span>
        </div>
      </aside>

      <button type="button" className="scrim" aria-label="Close sidebar" tabIndex={-1} onClick={() => setDrawer(false)} />

      <main className="main">
        <header className="topbar">
          <div className="topbar-left">
            <button type="button" className="icon-button sidebar-open" onClick={toggleSidebar} aria-label="Open sidebar">
              <PanelLeft className="desktop-only" />
              <Menu className="mobile-only" />
            </button>
            <button type="button" className="icon-button sidebar-open" onClick={newChat} aria-label="New chat">
              <NewChat />
            </button>
            <span className="topbar-title truncate">{active ? active.title : "AmeyGPT"}</span>
          </div>
          <div className="topbar-right">
            <a className="pill" href={profile.resume} download>
              <Download width={15} height={15} /> Resume
            </a>
            <button
              type="button"
              className="icon-button"
              onClick={toggleTheme}
              aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            >
              {theme === "dark" ? <Sun /> : <Moon />}
            </button>
          </div>
        </header>

        {active ? (
          <>
            <div
              className="conversation"
              ref={scroller}
              onScroll={(e) => {
                const el = e.currentTarget;
                stickToBottom.current = el.scrollHeight - el.scrollTop - el.clientHeight < 80;
              }}
            >
              <div className="thread" aria-live="polite">
                {active.messages.map((m, i) => (
                  <MessageView
                    key={m.id}
                    message={m}
                    isLast={i === active.messages.length - 1}
                    ask={ask}
                    onRegenerate={() => m.role === "assistant" && regenerate(m)}
                  />
                ))}
              </div>
            </div>
            <div className="dock">
              {composerEl}
              <p className="footnote">AmeyGPT is scripted from Amey's real work, so it won't make things up.</p>
            </div>
          </>
        ) : (
          <div className="home">
            <div className="home-inner">
              <img className="home-avatar" src="/scene/amey-character.webp" alt="" width="88" height="88" />
              <h1>What do you want to know about Amey?</h1>
              <ul className="home-socials">
                {socials.map((s) => {
                  const Icon = socialIcons[s.label];
                  return (
                    <li key={s.label}>
                      <a
                        href={s.href}
                        aria-label={s.label}
                        {...(s.href.startsWith("http") ? { target: "_blank", rel: "noopener" } : {})}
                      >
                        {Icon && <Icon />}
                      </a>
                    </li>
                  );
                })}
              </ul>
              {composerEl}
              <div className="suggestions">
                {suggestions.map((s) => (
                  <button key={s} type="button" onClick={() => ask(s)}>
                    {s}
                  </button>
                ))}
              </div>
              <p className="footnote">
                <span className="keyboard-hint">
                  <kbd>⌘K</kbd> to search · <kbd>/</kbd> to type ·{" "}
                </span>
                Answers come from Amey's real work
              </p>
            </div>
          </div>
        )}
      </main>

      {paletteOpen && <CommandPalette commands={commands} onSelect={ask} onClose={() => setPaletteOpen(false)} />}
    </div>
  );
}
