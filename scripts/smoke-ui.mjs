// Mounts the real app in jsdom and uses the chat like a visitor. Usage: node scripts/smoke-ui.mjs
import { JSDOM } from "jsdom";
import { createServer } from "vite";

const dom = new JSDOM('<!doctype html><div id="root"></div>', { url: "http://localhost/#contact", pretendToBeVisual: true });
const g = globalThis;
g.window = dom.window; g.document = dom.window.document; g.localStorage = dom.window.localStorage;
Object.defineProperty(g, "navigator", { value: dom.window.navigator, configurable: true });
g.HTMLElement = dom.window.HTMLElement; g.HashChangeEvent = dom.window.HashChangeEvent; g.Node = dom.window.Node; g.Event = dom.window.Event; g.MouseEvent = dom.window.MouseEvent;
g.requestAnimationFrame = (f) => setTimeout(f, 0); g.IS_REACT_ACT_ENVIRONMENT = true;
dom.window.scrollTo = () => {}; dom.window.HTMLElement.prototype.scrollTo = () => {};
dom.window.matchMedia = dom.window.matchMedia || (() => ({ matches: false, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {} }));
g.matchMedia = dom.window.matchMedia;
g.ResizeObserver = class { observe() {} unobserve() {} disconnect() {} };
g.IntersectionObserver = class { observe() {} unobserve() {} disconnect() {} };

const vite = await createServer({ server: { middlewareMode: true }, appType: "custom", logLevel: "error" });
const React = (await import("react")).default;
const { act } = await import("react");
const { createRoot } = await import("react-dom/client");
const Portfolio = (await vite.ssrLoadModule("/src/components/Portfolio.jsx")).default;

const errors = [];
const origError = console.error; console.error = (...a) => { errors.push(a.join(" ")); };
const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];
const wait = (ms) => act(async () => { await new Promise((r) => setTimeout(r, ms)); });
const click = (el) => act(async () => { el.dispatchEvent(new dom.window.MouseEvent("click", { bubbles: true })); });
const type = async (el, value) => act(async () => {
  Object.getOwnPropertyDescriptor(dom.window.HTMLInputElement.prototype, "value").set.call(el, value);
  el.dispatchEvent(new dom.window.Event("input", { bubbles: true }));
});
const submit = (form) => act(async () => { form.dispatchEvent(new dom.window.Event("submit", { bubbles: true, cancelable: true })); });
let fails = 0;
const check = (name, ok, info = "") => { if (!ok) fails++; console.log((ok ? "PASS " : "FAIL ") + name + (ok ? "" : "  " + info)); };

const root = createRoot($("#root"));
await act(async () => { root.render(React.createElement(Portfolio)); });
await wait(50);

check("navbar capsule + dock render", !!$(".nav") && !!$(".dock") && $$(".tabs a").length === 6 && $$(".dock a").length === 6);
check("contact page shows chat with welcome + starters", !!$(".chatbox") && $$(".starters button").length === 5);

// Scenario from the request: contact, then resume, then follow-ups
const ask = async (q) => { await type($(".composer input"), q); await submit($(".composer")); await wait(1400); };
await click($$(".starters button")[1]); await wait(1400);
check("starter chip: contact answer with email + actions", $$(".bubble").some((b) => b.textContent.includes("fastest way")) && $$(".act").some((a) => /Write an email/.test(a.textContent)));
await ask("Tell me about your resume");
check("resume: short description + facts + download", $$(".bubble").some((b) => /AI engineer who builds/.test(b.textContent)) && $$(".facts").length >= 1 && $$(".act").some((a) => /Download resume/.test(a.textContent)));
await ask("and your education?");
check("follow-up: education answer", $$(".bubble").some((b) => /KIET Deemed/.test(b.textContent)));
const chipBefore = $$(".convo > .chips button").length;
check("suggested follow-up chips shown", chipBefore > 0, "chips=" + chipBefore);
await click($$(".convo > .chips button")[0]); await wait(1400);
check("tapping a chip sends it", $$(".row[data-me=true]").length === 4, "me rows=" + $$(".row[data-me=true]").length);

// Multiple threads
await click($(".new-inline")); await wait(50);
check("new chat starts empty, old chat kept", $$(".welcome").length === 1 && $$(".threads li").length === 2, "threads=" + $$(".threads li").length);
await ask("Tell me about RAGOps");
await ask("what were the results?");
check("thread 2 remembers project context", $$(".bubble").some((b) => /34% lower|Cost per query/.test(b.textContent) || $$(".facts dd").some((d) => /34% lower/.test(d.textContent))));
await click($$(".threads .pick")[1]); await wait(50);
check("switching back shows first thread's messages", $$(".bubble").some((b) => /fastest way/.test(b.textContent)));
check("threads persisted to localStorage", JSON.parse(localStorage.getItem("portfolio-chats-v2")).threads.length === 2);

// Project comment button and profile ask bar
await act(async () => { window.location.hash = "projects"; window.dispatchEvent(new dom.window.HashChangeEvent("hashchange")); }); await wait(50);
check("projects page renders 3 cards", $$(".project").length === 3);
await click($$(".project footer .round[aria-label^='Ask about']")[1]); await wait(1800);
check("project comment button opens a new chat about it", window.location.hash === "#contact" && $$(".bubble").some((b) => /DataPilot is a text-to-SQL/.test(b.textContent)), window.location.hash);
await act(async () => { window.location.hash = "profile"; window.dispatchEvent(new dom.window.HashChangeEvent("hashchange")); }); await wait(50);
check("profile has ask bar", !!$(".askbar"));
await type($(".askbar input"), "Are you open to roles?"); await submit($(".askbar form")); await wait(1800);
check("ask bar starts a chat and jumps to contact", window.location.hash === "#contact" && $$(".bubble").some((b) => /open to AI engineering roles/.test(b.textContent)));

const real = errors.filter((e) => !/act\(|not wrapped|ReactDOMTestUtils|fetch|GitHub|CSS is not defined|ActivityCalendar/i.test(e));
check("no React errors", real.length === 0, real.slice(0, 3).join(" | "));
console.log(fails ? "\n" + fails + " FAILED" : "\nUI smoke test passed");
await vite.close(); process.exit(fails ? 1 : 0);
