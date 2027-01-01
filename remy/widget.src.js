// Remy, DreamShift's website chat. Built into public-remy/remy/widget.js by "npm run build:remy".
// Add to a page:  <script src="…/widget.js" data-api="https://your-worker.workers.dev" defer></script>
(() => {
  if (window.Remy) return;
  const script = document.currentScript;
  const API = (script?.dataset.api ?? "").replace(/\/+$/, "");
  const DRAWING = "__REMY_SVG__";
  const WHATSAPP = "https://wa.me/61489981622", PRIVACY = "https://dreamshift.net/terms-and-policies/";
  const FORM = "https://dreamshift.net/free-consultation/";
  const STARTERS = ["I apply but get no interviews", "I don't have local experience", "I don't have time to apply", "Show me prices"];
  const GREET_AFTER = 1_500, GREET_FOR = 10_000;
  // Tappable next questions, so nobody has to type on a phone. Chosen by what Remy just showed.
  const NEXT = {
    package: ["What's included in Advanced?", "Can I pay in parts?", "Is there a guarantee?"],
    form: ["What happens on the call?", "Show me prices"],
    none: ["Show me prices", "Is there a guarantee?"],
  };

  const memory = {};
  const store = {
    get(k) { try { return sessionStorage.getItem(k); } catch { return memory[k] ?? null; } },
    set(k, v) { try { sessionStorage.setItem(k, v); } catch { memory[k] = v; } },
  };
  const id = () => crypto.randomUUID?.() ?? "10000000-1000-4000-8000-100000000000".replace(/[018]/g, (c) => (+c ^ (crypto.getRandomValues(new Uint8Array(1))[0] & (15 >> (+c / 4)))).toString(16));
  let session = store.get("remy-session");
  if (!session) store.set("remy-session", (session = id()));
  let log = [];
  try { log = JSON.parse(store.get("remy-log") || "[]"); } catch {}
  const params = new URLSearchParams(location.search);
  const meta = { page: location.href.split(/[?#]/)[0], source: params.get("utm_source"), medium: params.get("utm_medium"), campaign: params.get("utm_campaign") };

  const post = (path, data, extra = {}) =>
    fetch(API + path, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ session, ...meta, ...data }), ...extra });
  const track = (name) => post("/remy/event", { name }, { keepalive: true }).catch(() => {});

  // The form keeps its own tracking; these tags only say the visitor came from Remy and which chat it was.
  const formLink = (url) => {
    const u = new URL(url);
    for (const [k, v] of Object.entries({ utm_source: meta.source || "website", utm_medium: "chatbot", utm_campaign: "remy", utm_content: session })) u.searchParams.set(k, v);
    return u.href;
  };

  const el = (tag, props = {}, ...kids) => {
    const n = document.createElement(tag);
    for (const [k, v] of Object.entries(props)) k in n && k !== "list" ? (n[k] = v) : n.setAttribute(k, v);
    n.append(...kids.flat().filter((k) => k !== null && k !== undefined));
    return n;
  };
  const link = (text, url, cls, event) =>
    el("a", { className: cls, href: event === "form_opened" ? formLink(url) : url, target: "_blank", rel: "noopener",
      onclick: (e) => { if (!event) return; if (event === "form_opened") e.currentTarget.href = formLink(url); track(event); } }, text);

  // Bold and bullets only, built as elements so a reply can never inject HTML.
  const rich = (text) => {
    const inline = (s) => s.split(/(\*\*[^*]+\*\*)/).map((p) => (/^\*\*.+\*\*$/.test(p) ? el("strong", {}, p.slice(2, -2)) : p));
    const out = [];
    let list = null;
    for (const line of text.split("\n")) {
      const b = line.match(/^\s*(?:[-*•]|\d+[.)])\s+(.*)/);
      if (b) { if (!list) out.push((list = el("ul"))); list.append(el("li", {}, inline(b[1]))); }
      else { list = null; if (line.trim()) out.push(el("p", {}, inline(line))); }
    }
    return out;
  };

  const row = (p) => el("div", { className: "row" }, el("div", {}, el("h3", {}, p.name, p.tag ? " " : null, p.tag ? el("span", { className: "tag" }, p.tag) : null), el("p", {}, p.fit)), el("b", {}, p.price));
  const plans = (p) => {
    if (!p.plans) return null;
    const price = el("b", {}), detail = el("p", { className: "small", "aria-live": "polite" });
    const buttons = p.plans.map((x, i) => el("button", { type: "button", onclick: () => pick(i) }, x.label));
    const pick = (i) => { price.textContent = p.plans[i].price; detail.textContent = p.plans[i].detail; buttons.forEach((b, n) => b.setAttribute("aria-pressed", n === i)); };
    pick(0);
    return { price, node: el("div", {}, el("div", { className: "seg" }, buttons), detail) };
  };
  const packageCard = (p) => {
    const plan = plans(p), r = row(p);
    if (plan) r.lastChild.replaceWith(plan.price);
    return el("section", { className: plan ? "card light" : "card" }, r, plan?.node);
  };
  const CARDS = {
    prices: (c) => [...c.packages.map(packageCard), el("button", { type: "button", className: "outline", onclick: () => send("Help me choose a package") }, "Help me choose")],
    package: (c) => [packageCard(c.package)],
    resources: (c) => c.items.map((i) => link([el("strong", {}, i.title, el("span", { className: "go", "aria-hidden": "true" }, "↗")), el("span", {}, i.text)], i.url, "card res", "resource_opened")),
    form: (c) => [el("section", { className: "card book" }, el("h3", {}, "Book your free call"), el("p", { className: "sub" }, "Answer a few questions, watch two short videos, then pick a time if we're a good fit. The first step takes about 1 minute."),
      link("Start the form", c.url, "gold", "form_opened"))],
    person: (c) => [link("Talk to our team on WhatsApp", c.url, "outline", "person_opened")],
  };
  const card = (c) => (CARDS[c?.type] ? CARDS[c.type](c) : []);

  // Remy himself: moods are classes, his eyes and lean are CSS variables.
  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  const remys = [];
  const makeRemy = (head) => {
    const holder = document.createElement("div");
    holder.innerHTML = DRAWING; // our own fixed drawing, never visitor text
    const svg = holder.firstChild;
    if (head) svg.setAttribute("viewBox", "14 12 172 140");
    let timer;
    const r = { svg, mood(m, ms) { clearTimeout(timer); svg.setAttribute("class", `remy remy-${m}`); if (ms) timer = setTimeout(() => r.mood("idle"), ms); } };
    r.mood("idle"); remys.push(r);
    return r;
  };
  const look = (svg, x, y) => { svg.style.setProperty("--ex", `${x}px`); svg.style.setProperty("--ey", `${y}px`); };
  let frame = 0, still;
  const follow = (e) => {
    if (calm.matches || e.pointerType === "touch") return;
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => remys.forEach(({ svg }) => {
      const b = svg.getBoundingClientRect();
      if (!b.width) return;
      const dx = e.clientX - (b.left + b.width / 2), dy = e.clientY - (b.top + b.height * 0.33), d = Math.hypot(dx, dy) || 1, k = Math.min(1, d / 400);
      look(svg, (dx / d) * 3.2 * k, (dy / d) * 3 * k);
    }));
  };
  const places = new WeakMap();
  const scrolled = (e) => {
    const box = e.target === document ? document.scrollingElement : e.target;
    if (calm.matches || !box || (box !== logNode && box.clientHeight < innerHeight * 0.6)) return; // ignore small carousels
    const top = box.scrollTop, step = top - (places.get(box) ?? top);
    places.set(box, top);
    if (!step) return;
    const pull = Math.max(-1, Math.min(1, step / 40));
    for (const { svg } of remys) {
      look(svg, 0, pull * 3.4);
      svg.style.setProperty("--lean", `${pull * -7}deg`); svg.style.setProperty("--squash", 1 - Math.abs(pull) * 0.05);
    }
    clearTimeout(still);
    still = setTimeout(() => remys.forEach(({ svg }) => { look(svg, 0, 0); svg.style.setProperty("--lean", "0deg"); svg.style.setProperty("--squash", 1); }), 160);
  };

  const CSS = `
:host{all:initial}*{box-sizing:border-box;margin:0}
.root{position:fixed;right:20px;bottom:16px;z-index:2147483000;font:400 15px/1.55 Inter,system-ui,sans-serif;color:#24101a}
button,input,textarea{font:inherit;color:inherit}button,a{cursor:pointer;-webkit-tap-highlight-color:transparent}a{color:inherit;text-decoration:none}
h2,h3,.name{font-family:Poppins,Inter,system-ui,sans-serif;font-weight:600}
:focus-visible{outline:3px solid #f6b900;outline-offset:2px}.panel :focus-visible{outline-color:#411c30}.hero :focus-visible,.bar :focus-visible{outline-color:#f6b900}
/* The website's "scroll to top" arrow sits 35 to 85px from the right, 110px up. He stands to its left; on phones he is smaller and fits below it. */
.launch{display:flex;align-items:flex-end;margin-right:76px}.launch>button{border:0;background:none;padding:0;width:84px;height:101px}.launch .remy{width:84px;height:101px;filter:drop-shadow(0 8px 14px rgba(0,0,0,.35))}
/* His speech bubble: dots, then a greeting, then a short "Ask me anything" that stays. The tail points at his mouth. */
.say{position:relative;flex:none;margin:0 6px 46px 0;background:#fff;color:#24101a;border-radius:18px;filter:drop-shadow(0 6px 14px rgba(0,0,0,.35));transform-origin:100% 75%;animation:say .32s cubic-bezier(.2,.9,.3,1.25)}
.say:after{content:"";position:absolute;right:-8px;bottom:11px;width:16px;height:14px;background:#fff;clip-path:path("M0 0C4 5 9 9 16 11C10 14 4 14 0 13Z")}
@keyframes say{from{opacity:0;transform:scale(.6)}}
.say .open{display:block;border:0;background:none;text-align:left;border-radius:18px}.say .x{display:none;position:absolute;right:0;top:0;width:44px;height:44px;border:0;background:none;color:#6b5560;place-items:center}
.say.typing .open{padding:6px 16px}.say.full{width:232px}.say.full .open{width:100%;padding:13px 16px}.say.full .x{display:grid}.say.full b{display:block;padding-right:28px;font-weight:600;color:#411c30}
.say.mini .open{padding:0 15px;min-height:38px;font-size:14px;font-weight:600;color:#411c30;white-space:nowrap}.say.mini .open:hover{background:#f4eaef}
.panel{width:400px;height:min(720px,calc(100dvh - 32px));background:#f6eff3;border-radius:24px;overflow:hidden;display:flex;flex-direction:column;box-shadow:0 0 0 1px rgba(255,255,255,.16),0 24px 64px rgba(0,0,0,.55)}
[hidden]{display:none!important}
.hero{color:#fff;background:#411c30;position:relative;min-height:196px;padding:24px 170px 20px 24px;flex:none}.hero .remy{position:absolute;right:16px;bottom:-4px;width:146px;height:175px}
.hero h2{font-size:28px;line-height:34px}.hero em{font-style:normal;color:#f6b900}.hero p{margin-top:8px;color:#eadfe5}
.bar{color:#fff;background:#411c30;display:flex;align-items:center;gap:10px;padding:8px 4px 8px 14px;flex:none}.bar .remy{width:46px;height:38px;overflow:hidden}.bar .name{line-height:20px;font-size:16px}.bar .ai{white-space:nowrap;font-size:12px;line-height:16px;color:#eadfe5}
.again{white-space:nowrap;margin-left:auto;min-height:44px;padding:0 6px;border:0;background:none;font-size:13px;font-weight:500}.again span{display:block;padding:5px 12px;border-radius:15px;background:rgba(255,255,255,.14)}.again:hover span{background:rgba(255,255,255,.24)}.again+.close{margin-left:0}.close{width:44px;height:44px;border:0;background:none;display:grid;place-items:center;flex:none;margin-left:auto}.hero .close{position:absolute;right:6px;top:6px;z-index:1}
.log:focus-visible{outline-offset:-3px}.log{scrollbar-width:thin;scrollbar-color:#c9b3be transparent;flex:1;min-height:0;overflow-y:auto;overscroll-behavior:contain;padding:18px 16px;display:flex;flex-direction:column;gap:12px}
.me{align-self:flex-end;max-width:85%;background:#411c30;color:#fff;border-radius:20px 20px 6px 20px;padding:10px 16px;animation:msg .28s ease-out;overflow-wrap:anywhere;white-space:pre-wrap}
.says{align-self:flex-start;max-width:92%;display:flex;flex-direction:column;gap:8px;background:#fff;border-radius:6px 20px 20px 20px;padding:12px 16px;box-shadow:0 1px 3px rgba(65,28,48,.12);animation:msg .28s ease-out}@keyframes msg{from{opacity:0;transform:translateY(8px)}}
.bot{display:flex;flex-direction:column;gap:10px;overflow-wrap:anywhere}.bot ul{padding-left:20px}.bot li+li{margin-top:4px}.cards{display:flex;flex-direction:column;gap:10px;animation:msg .34s ease-out .08s backwards}
.next{display:flex;flex-wrap:wrap;gap:8px;margin-top:4px}.next button{min-height:44px;padding:0 14px;border:1px solid #a88998;border-radius:22px;background:none;color:#411c30;font-size:14px;font-weight:500}.next button:hover{background:#fff;border-color:#411c30}
.starters{display:flex;flex-direction:column;gap:10px}.starters h3{max-width:100%;font-size:16px;font-weight:500;margin-bottom:4px}.starters button{display:flex;align-items:center;justify-content:space-between;gap:12px}.starters button:after{content:"";width:8px;height:8px;border:solid #8b6c7b;border-width:2px 2px 0 0;transform:rotate(45deg);flex:none}
.starters button,.outline{min-height:52px;padding:10px 16px;border:1px solid #e3d5dc;border-radius:16px;background:#fff;text-align:left;font-weight:500;color:#24101a}.starters button:hover,.outline:hover,.res:hover{background:#fdfafb;border-color:#411c30}.outline{display:flex;align-items:center;justify-content:center}
.card{background:#fff;border:1px solid transparent;border-radius:20px;box-shadow:0 1px 3px rgba(65,28,48,.12);padding:16px;display:flex;flex-direction:column;gap:12px;font-size:14px;line-height:20px}.card h3{font-size:16px;line-height:24px}
.card.light{border-color:transparent;box-shadow:0 0 0 2px #f6b900,0 6px 18px rgba(65,28,48,.14)}.card.book{background:#411c30;color:#fff;box-shadow:0 6px 18px rgba(65,28,48,.24)}.book h3{font-size:18px}.book .sub{color:#eadfe5}.panel .book :focus-visible{outline-color:#fff}.row{display:flex;justify-content:space-between;gap:12px}.row b{font:600 20px/24px Poppins,Inter,sans-serif;white-space:nowrap;text-align:right}.row b:after{content:"AUD";display:block;font:500 11px/16px Inter,system-ui,sans-serif;color:#6b5560}.go{float:right;font-family:Inter,sans-serif}
.res{gap:4px}.res strong{font:600 16px/24px Poppins,Inter,sans-serif;color:#411c30}.sub{margin-top:-6px;color:#6b5560}.small{margin-top:8px;font-size:13px;color:#6b5560}
.seg{display:grid;grid-template-columns:repeat(3,1fr);gap:4px;background:#f1eaee;border-radius:12px;padding:4px}.seg button{padding:0 2px;white-space:nowrap;min-height:44px;border:0;border-radius:9px;background:none;font-size:13px;font-weight:500}.seg button[aria-pressed=true]{background:#fff;box-shadow:0 1px 3px rgba(36,16,26,.2);font-weight:600}
.gold{min-height:50px;border:0;border-radius:25px;background:#f6b900;color:#24101a;font-weight:600;font-size:15px;display:flex;align-items:center;justify-content:center;text-align:center}.gold:hover{background:#ffc91f}
.dots{display:flex;flex-direction:row;gap:5px;padding:8px 0}.says.dots{padding:16px}.dots i{width:8px;height:8px;border-radius:50%;background:#8b6c7b;animation:b 1s infinite alternate}.dots i:nth-child(2){animation-delay:.2s}.dots i:nth-child(3){animation-delay:.4s}@keyframes b{to{opacity:.25}}
.dock{flex:none;background:#fff;box-shadow:0 -4px 16px rgba(65,28,48,.07);padding-bottom:env(safe-area-inset-bottom)}.cta{display:grid;grid-template-columns:1.25fr 1fr;gap:8px;padding:12px 16px 0}.cta a{white-space:nowrap;min-height:44px;font-size:14px;font-weight:600;padding:0 8px}.cta .outline{min-height:44px;border-radius:25px;border-color:#a88998;color:#411c30}.cta.quiet .gold{background:#fff;color:#411c30;border:2px solid #f6b900}
form{position:relative;padding:10px 16px 4px;background:#fff}textarea{display:block;width:100%;height:50px;max-height:112px;resize:none;border:1px solid #8b6c7b;border-radius:25px;padding:13px 56px 13px 18px;font-size:16px;line-height:22px;background:#fff}textarea:focus-visible{outline:2px solid #411c30;outline-offset:-1px}textarea::placeholder{color:#6b5560;opacity:1}
.send{position:absolute;right:19px;bottom:7px;width:44px;height:44px;padding:0;border:4px solid #fff;border-radius:50%;background:#411c30;color:#fff;display:grid;place-items:center}.send:hover{background:#5d2a45}.send:disabled{background:#a88998}.foot{background:#fff;font-size:12px;line-height:17px;color:#6b5560;text-align:center;padding:0 16px 6px}.foot a{display:inline-block;padding:4px;text-decoration:underline}
@media(max-width:520px){.root.on{inset:0}.panel{width:100%;height:100dvh;border-radius:0}.launch>button,.launch .remy{width:66px;height:79px}.launch{margin-right:7px}.say{margin-bottom:32px}.say.full{width:214px}.say.mini .open{padding:0 13px}.more{display:none}}
@media(max-width:360px){.bar{gap:6px;padding-left:8px}.bar .remy{width:38px;height:31px}.again{padding:0 2px}.hero{min-height:0;padding:18px 124px 16px 18px}.hero h2{font-size:24px;line-height:30px}.hero p{font-size:14px;line-height:20px}.hero .remy{right:10px;width:108px;height:130px}.seg button{font-size:12px}}
@media(max-height:500px){.root.on{inset:0}.panel{width:100%;height:100dvh;border-radius:0}.hero{min-height:0;padding:12px 130px 12px 24px}.hero .remy{width:66px;height:79px;right:58px;bottom:-4px}.hero h2{font-size:22px;line-height:28px}.hero p{margin-top:2px;font-size:14px;line-height:20px}.log{padding:10px 16px}
.starters{display:grid;grid-template-columns:1fr 1fr}.starters h3{grid-column:1/-1;margin:0}.dock{display:grid;grid-template-columns:minmax(270px,2fr) 3fr;align-items:center}.cta{padding:6px 0 0 16px}.cta a{min-height:44px}form{padding:6px 16px 1px 8px}.dock textarea{height:44px;padding:10px 54px 10px 16px}form .send{right:17px;bottom:1px;height:42px;width:42px}.foot{grid-column:1/-1;padding-bottom:0}}
.tag{display:inline-block;margin-left:3px;padding:0 8px;border-radius:9px;background:#f6b900;color:#24101a;font:600 11px/18px Inter,system-ui,sans-serif;vertical-align:2px}
__REMY_CSS__
@media(prefers-reduced-motion:reduce){.dots i,.says,.me,.cards,.say{animation:none}}`;
  const X = () => { const d = el("span"); d.innerHTML = '<svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 4l10 10M14 4 4 14"/></svg>'; return d.firstChild; };
  const UP = () => { const d = el("span"); d.innerHTML = '<svg width="20" height="20" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 15V3M4 8l5-5 5 5"/></svg>'; return d.firstChild; };

  let busy = false;
  const closeButton = () => el("button", { type: "button", className: "close", "aria-label": "Close chat", onclick: () => close() }, X());
  const big = makeRemy(), face = makeRemy(true), buddy = makeRemy();
  const hero = el("header", { className: "hero" }, closeButton(), el("h2", {}, "Hi, I'm ", el("em", {}, "Remy")),
    el("p", {}, "DreamShift's AI guide. I can find what's blocking your interviews and explain our packages."), big.svg);
  const bar = el("header", { className: "bar" }, face.svg, el("div", {}, el("div", { className: "name" }, "Remy"), el("div", { className: "ai" }, "AI guide at DreamShift")),
    el("button", { type: "button", className: "again", onclick: () => restart() }, el("span", {}, "New chat")), closeButton());
  const cta = el("div", { className: "cta" }, link("Book a free call", FORM, "gold", "form_opened"), link("WhatsApp us", WHATSAPP, "outline", "person_opened"));
  const logNode = el("div", { className: "log", role: "log", "aria-live": "polite", tabIndex: 0, "aria-label": "Chat with Remy" });
  const input = el("textarea", { rows: 1, maxLength: 600, placeholder: "Ask me anything", "aria-label": "Message Remy" });
  const sendButton = el("button", { type: "submit", className: "send", "aria-label": "Send" }, UP());
  const form = el("form", {}, input, sendButton);
  const panel = el("section", { className: "panel", role: "dialog", "aria-label": "Chat with Remy, DreamShift's AI guide", hidden: true }, hero, bar, logNode, el("div", { className: "dock" }, cta, form,
    el("p", { className: "foot" }, "AI can make mistakes. Chats are saved. ", link("Privacy", PRIVACY, ""))));
  const sayOpen = el("button", { type: "button", className: "open", onclick: () => open() });
  const say = el("div", { className: "say", hidden: true }, sayOpen, el("button", { type: "button", className: "x", "aria-label": "Dismiss message", onclick: () => settle() }, X()));
  const show = (state, ...text) => {
    say.className = `say ${state}`; sayOpen.replaceChildren(...text); say.hidden = false;
    // The small bubble opens the same chat as Remy does, so keyboard and screen reader users meet it once.
    sayOpen.tabIndex = state === "full" ? 0 : -1; state === "full" ? sayOpen.removeAttribute("aria-hidden") : sayOpen.setAttribute("aria-hidden", "true");
    say.style.animation = "none"; say.offsetWidth; say.style.animation = "";
  };
  const launchButton = el("button", { type: "button", "aria-label": "Ask Remy, DreamShift's AI guide", onclick: () => open() }, buddy.svg);
  const launch = el("div", { className: "launch" }, say, launchButton);
  const root = el("div", { className: "root" }, panel, launch);

  const end = () => { logNode.scrollTop = logNode.scrollHeight; };
  const addMine = (t) => logNode.append(el("div", { className: "me" }, t));
  // One gold button at a time: when the booking card is showing, the button below steps back.
  const quiet = () => cta.classList.toggle("quiet", !!log.at(-1)?.cards?.some((c) => c.type === "form"));
  const clearNext = () => logNode.querySelectorAll(".next").forEach((n) => n.remove());
  const nextFor = (m) => {
    if (m.failed) return el("div", { className: "next" }, el("button", { type: "button", onclick: () => retry() }, "Try again"));
    const types = (m.cards || []).map((c) => c.type);
    if (types.some((t) => ["prices", "person", "resources"].includes(t))) return null;
    const asked = new Set(log.filter((x) => x.role === "user").map((x) => x.content));
    const picks = (types.includes("package") ? NEXT.package : types.includes("form") ? NEXT.form : NEXT.none).filter((q) => !asked.has(q));
    return picks.length ? el("div", { className: "next", role: "group", "aria-label": "Suggested questions" }, picks.map((q) => el("button", { type: "button", onclick: () => send(q) }, q))) : null;
  };
  const addBot = (m, last) => {
    const kids = (m.cards || []).flatMap(card);
    const node = el("div", { className: "bot" }, el("div", { className: "says" }, rich(m.content)), kids.length ? el("div", { className: "cards" }, kids) : null, last ? nextFor(m) : null);
    logNode.append(node);
    return node;
  };
  const starters = () => el("div", { className: "starters" }, el("h3", { className: "says" }, "What's going on with your job search?"),
    STARTERS.map((s) => el("button", { type: "button", onclick: () => send(s) }, s)));
  const draw = () => {
    hero.hidden = log.length > 0; bar.hidden = !log.length;
    logNode.replaceChildren();
    if (!log.length) return logNode.append(starters());
    log.forEach((m, i) => (m.role === "user" ? addMine(m.content) : addBot(m, i === log.length - 1)));
    quiet(); end();
  };
  const save = () => store.set("remy-log", JSON.stringify((log = log.slice(-30))));
  let greeting;
  const settle = () => { clearTimeout(greeting); store.set("remy-greeted", "1"); show("mini", "Ask me", el("span", { className: "more" }, "\u00a0anything")); };
  const greet = () => {
    if (store.get("remy-greeted")) return settle();
    const talk = () => { show("full", el("b", {}, "Hi, I'm Remy!"), "Applying but not getting interviews? Ask me why."); buddy.mood("talk", 2400); greeting = setTimeout(settle, GREET_FOR); };
    greeting = setTimeout(() => {
      if (calm.matches) return talk();
      show("typing", el("span", { className: "dots" }, el("i"), el("i"), el("i"))); greeting = setTimeout(talk, 1100);
    }, GREET_AFTER);
  };

  async function send(value) {
    const t = String(value ?? "").trim().slice(0, 600);
    if (!t || busy) return;
    busy = true; sendButton.disabled = true;
    const first = !log.length;
    log = log.filter((m) => !m.failed);
    log.push({ role: "user", content: t }); save();
    // Only add what is new: redrawing made screen readers read the whole chat again.
    if (first) draw(); else { clearNext(); addMine(t); }
    const wait = el("div", { className: "says dots", role: "status", "aria-label": "Remy is typing" }, el("i"), el("i"), el("i"));
    logNode.append(wait); end(); face.mood("think");
    let data;
    try {
      const res = await post("/remy/chat", { messages: log.slice(-16).map(({ role, content }) => ({ role, content })) }, { signal: AbortSignal.timeout(45_000) });
      data = await res.json();
      if (!data.reply) throw new Error("No reply");
    } catch {
      data = { failed: true, reply: "Sorry, I couldn't connect just now. Please try again, or message our team.", cards: [{ type: "person", url: WHATSAPP }] };
    }
    const types = (data.cards || []).map((c) => c.type);
    if (/trouble answering|couldn't connect/.test(data.reply)) face.mood("sorry", 4000);
    else if (types.includes("package") || types.includes("form")) face.mood("happy", 2600);
    else face.mood("talk", 1800);
    wait.remove();
    const message = { role: "assistant", content: data.reply, cards: data.cards || [], ...(data.failed ? { failed: true } : {}) };
    log.push(message); save();
    const node = addBot(message, true);
    quiet();
    logNode.scrollTop = Math.max(0, node.previousElementSibling.offsetTop - logNode.offsetTop - 12); // start from their question
    busy = false; sendButton.disabled = false;
    if (!matchMedia("(pointer: coarse)").matches) input.focus();
  }
  function retry() {
    const at = log.findLastIndex((m) => m.role === "user");
    if (busy || at < 0) return;
    const question = log[at].content;
    log = log.slice(0, at); draw(); send(question);
  }
  function restart() {
    if (busy) return;
    log = []; save(); store.set("remy-session", (session = id()));
    draw(); big.mood("wave", 4800); logNode.focus({ preventScroll: true });
  }
  // Keeps the message box above the on-screen keyboard.
  const full = matchMedia("(max-width:520px),(max-height:500px)"), view = window.visualViewport;
  const fit = () => {
    const on = view && !panel.hidden && full.matches && view.scale < 1.01;
    panel.style.height = on ? `${view.height}px` : ""; panel.style.marginTop = on ? `${view.offsetTop}px` : "";
  };
  view?.addEventListener("resize", fit); view?.addEventListener("scroll", fit);
  let drawn = false;
  function open() {
    if (!drawn) { drawn = true; draw(); }
    settle(); panel.hidden = false; launch.hidden = true; root.classList.add("on"); fit(); end(); if (!log.length) logNode.scrollTop = 0; big.mood("wave", 4800);
    if (!store.get("remy-opened")) { store.set("remy-opened", "1"); track("opened"); }
    // On touch screens, don't open the keyboard before they ask for it.
    (log.length && !matchMedia("(pointer: coarse)").matches ? input : logNode).focus({ preventScroll: true });
  }
  function close() { panel.hidden = true; launch.hidden = false; root.classList.remove("on"); buddy.mood("happy", 1800); launchButton.focus(); }

  form.onsubmit = (e) => { e.preventDefault(); const v = input.value; if (!busy && v.trim()) { input.value = ""; input.style.height = ""; send(v); } };
  input.oninput = () => { input.style.height = "50px"; input.style.height = Math.min(112, input.scrollHeight + 2) + "px"; };
  input.onkeydown = (e) => { if (e.key === "Enter" && !e.shiftKey && !e.isComposing) { e.preventDefault(); form.requestSubmit(); } };
  root.addEventListener("keydown", (e) => { if (e.key === "Escape" && !panel.hidden) close(); });

  const mount = () => {
    const host = el("div", { id: "remy-chat" });
    host.attachShadow({ mode: "open" }).append(el("style", {}, CSS), root);
    document.body.append(host);
    launch.classList.add("in"); buddy.mood("wave", 4800);
    addEventListener("pointermove", follow, { passive: true });
    document.addEventListener("scroll", scrolled, { capture: true, passive: true });
    logNode.addEventListener("scroll", scrolled, { passive: true });
    greet();
  };
  document.body ? mount() : document.addEventListener("DOMContentLoaded", mount, { once: true });
  window.Remy = { open, close, send: (t) => { open(); send(t); } };
})();
