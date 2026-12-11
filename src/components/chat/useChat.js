import { useCallback, useEffect, useRef, useState } from "react";
import { reply } from "./engine";

/*
  Chat state: several conversations ("threads"), each with its own memory of what
  was being discussed. Saved in this browser only, so a visitor can come back to it.
*/
const KEY = "portfolio-chats-v2";
const MAX_THREADS = 12;
const MAX_MESSAGES = 80;

const uid = () => Math.random().toString(36).slice(2, 9);
const blank = () => ({ id: uid(), title: "New chat", messages: [], ctx: { topic: null, level: 0 }, updated: Date.now() });

const load = () => {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY));
    if (saved?.threads?.length && saved.threads.some((t) => t.id === saved.activeId)) return saved;
  } catch { /* storage unavailable or corrupted: start fresh */ }
  const first = blank();
  return { threads: [first], activeId: first.id };
};

const save = (state) => {
  try {
    const threads = state.threads.map((t) => ({ ...t, messages: t.messages.slice(-MAX_MESSAGES) }));
    localStorage.setItem(KEY, JSON.stringify({ threads, activeId: state.activeId }));
  } catch { /* storage unavailable */ }
};

export default function useChat() {
  const [state, setState] = useState(load);
  const [typing, setTyping] = useState({});
  const ref = useRef(state);
  const busy = useRef({});

  const commit = useCallback((next) => { ref.current = next; setState(next); }, []);
  useEffect(() => { save(state); }, [state]);

  const send = useCallback((text, { fresh = false } = {}) => {
    const t = text.trim();
    if (!t) return;

    let { threads, activeId } = ref.current;
    let thread = threads.find((x) => x.id === activeId);
    if (fresh && thread.messages.length) {
      thread = blank();
      threads = [thread, ...threads].slice(0, MAX_THREADS);
      activeId = thread.id;
    }
    if (busy.current[thread.id]) return; // the previous answer is still being written

    const r = reply(t, thread.ctx);
    const mine = { id: uid(), role: "me", text: t };
    const named = thread.messages.length ? thread.title : t.length > 34 ? t.slice(0, 33) + "…" : t;
    const id = thread.id;
    commit({
      activeId,
      threads: threads.map((x) => (x.id === id ? { ...x, title: named, messages: [...x.messages, mine], updated: Date.now() } : x)),
    });

    busy.current[id] = true;
    setTyping((p) => ({ ...p, [id]: true }));
    setTimeout(() => {
      const bot = { id: uid(), role: "bot", text: r.text, facts: r.facts, actions: r.actions, chips: r.chips };
      const cur = ref.current;
      commit({
        ...cur,
        threads: cur.threads.map((x) => (x.id === id ? { ...x, messages: [...x.messages, bot], ctx: r.ctx, updated: Date.now() } : x)),
      });
      busy.current[id] = false;
      setTyping((p) => ({ ...p, [id]: false }));
    }, 420 + Math.min(r.text.length * 5, 640));
  }, [commit]);

  const newThread = useCallback(() => {
    const { threads, activeId } = ref.current;
    const current = threads.find((x) => x.id === activeId);
    if (current && !current.messages.length) return; // already on an empty chat
    const t = blank();
    commit({ threads: [t, ...threads].slice(0, MAX_THREADS), activeId: t.id });
  }, [commit]);

  const select = useCallback((id) => commit({ ...ref.current, activeId: id }), [commit]);

  const remove = useCallback((id) => {
    const { threads, activeId } = ref.current;
    let rest = threads.filter((x) => x.id !== id);
    if (!rest.length) rest = [blank()];
    commit({ threads: rest, activeId: activeId === id ? rest[0].id : activeId });
  }, [commit]);

  const active = state.threads.find((x) => x.id === state.activeId) || state.threads[0];
  return { threads: state.threads, active, typing: !!typing[active.id], send, newThread, select, remove };
}
