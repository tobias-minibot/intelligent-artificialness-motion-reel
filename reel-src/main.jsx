import React from 'react';
import { createRoot } from 'react-dom/client';

// Minimal timeline helpers (trimmed from the original animation starter).
const clamp = (v, min, max) => Math.max(min, Math.min(max, v));
const Easing = {
  easeOutCubic: (t) => (--t) * t * t + 1,
  easeOutBack: (t) => { const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2); },
};
const TimelineContext = React.createContext({ time: 0 });
const useTime = () => React.useContext(TimelineContext).time;

// ═════════════════════════════════════════════════════════════════════════════
//  intelligentartificialness.com — 5 motion directions. concept: AI, inverted.
//  5 movements × 5.5s = 27.5s loop.
// ═════════════════════════════════════════════════════════════════════════════

const SERIF = "'Fraunces', Georgia, serif";
const HEAVY = "'Archivo', system-ui, sans-serif";
const MONO  = "'JetBrains Mono', ui-monospace, monospace";

const INK   = '#0A0A0A';
const ACID  = '#E4FF3A';
const KLEIN = '#1E1BE0';
const RED   = '#FF2E2E';
const MAG   = '#FF2E9E';
const CYAN  = '#2EE6FF';
const BONE  = '#F4F1EA';
const TEAL  = '#5EEAD4';

const DOMAIN = 'intelligentartificialness.com';

const seg  = (t, a, b) => clamp((t - a) / (b - a), 0, 1);
const eOut = Easing.easeOutCubic;
const eBack = Easing.easeOutBack;
const rnd = (n) => { const x = Math.sin(n * 12.9898) * 43758.5453; return x - Math.floor(x); };
const jit = (t, amp, s = 0) => { const f = Math.floor(t * 13) + s; return { x: (rnd(f) - 0.5) * amp * 0.55, y: (rnd(f + 7) - 0.5) * amp * 0.55 }; };

const GRAIN = "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='140' height='140'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%25' height='100%25' filter='url(%23n)'/></svg>\")";

function SceneFrame({ start, end, bg, children }) {
  const t = useTime();
  if (t < start - 0.02 || t > end + 0.02) return null;
  return <div style={{ position: 'absolute', inset: 0, background: bg, overflow: 'hidden' }}>{children}</div>;
}

function MarqueeRow({ text, fs, family = HEAVY, weight = 900, color, speed, dir = 'left', tileW, shadow = 'none', ls = '-0.03em' }) {
  const t = useTime();
  const off = ((t * speed) % tileW + tileW) % tileW;
  const x = dir === 'left' ? -off : off - tileW;
  const K = Math.ceil(1920 / tileW) + 3;
  const tiles = [];
  for (let i = 0; i < K; i++) {
    tiles.push(<span key={i} style={{ display: 'inline-block', width: tileW, whiteSpace: 'nowrap',
      fontFamily: family, fontWeight: weight, fontSize: fs, color, letterSpacing: ls, textShadow: shadow }}>{text}</span>);
  }
  return <div style={{ position: 'absolute', left: 0, top: '50%', display: 'flex',
    transform: `translateY(-50%) translateX(${x}px)`, willChange: 'transform' }}>{tiles}</div>;
}

// ── 01 · OVERLOAD ────────────────────────────────────────────────────────────
function S1() {
  const S = 0, E = 11.72; const t = useTime(); const L = t - S;
  const ROWS = 7, RH = 158, FS = 120;
  const colors = [ACID, KLEIN, ACID, RED, ACID, KLEIN, ACID];
  const gAmt = 1.5 + 32 * Math.pow(seg(L, 2.2, 3.4), 1.6);
  const strobe = clamp(seg(L, 3.36, 3.44) - seg(L, 3.5, 3.74), 0, 1);
  const reveal = L >= 3.4;
  const aiS = 0.985 + 0.015 * eOut(seg(L, 3.4, 4.1));
  const sAmp = 2 + 13 * seg(L, 2.2, 3.4) + (reveal ? 6 : 0);
  const sh = jit(t, sAmp);
  const zoom = 1;
  const aiBreathe = reveal ? 1 + 0.01 * Math.sin((L - 3.4) * 1.6) : 1;
  const rows = [];
  for (let i = 0; i < ROWS; i++) {
    const inn = clamp(seg(L, i * 0.08, i * 0.08 + 0.5), 0, 1);
    const dir = i % 2 ? 'right' : 'left';
    const a = gAmt * (0.35 + 0.65 * rnd(i + 3));
    rows.push(
      <div key={i} style={{ position: 'absolute', left: 0, right: 0, top: i * RH - 10, height: RH, overflow: 'hidden', opacity: inn }}>
        <MarqueeRow text="intelligentartificialness ✲ " fs={FS} color={colors[i]} speed={48 + (i % 3) * 38} dir={dir} tileW={1700} shadow={`${-a}px 0 ${RED}, ${a}px 0 ${CYAN}`} />
      </div>
    );
  }
  return (
    <SceneFrame start={S} end={E} bg={INK}>
      <div style={{ position: 'absolute', inset: 0, transform: `translate(${sh.x}px,${sh.y}px) scale(${zoom})`, transformOrigin: '50% 50%' }}>
        {rows}
        {reveal && <div style={{ position: 'absolute', inset: 0, background: INK, opacity: 0.84 }} />}
        {reveal && (
          <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontFamily: HEAVY, fontWeight: 900, fontSize: 560, lineHeight: 1, letterSpacing: '-0.05em',
            transform: `scale(${aiS * aiBreathe})`, textShadow: `${-gAmt * 0.5}px 0 ${MAG}, ${gAmt * 0.5}px 0 ${CYAN}` }}>
            <span style={{ color: BONE }}>A</span><span style={{ color: ACID }}>I</span>
          </div>
        )}
      </div>
      <div style={{ position: 'absolute', inset: 0, background: ACID, opacity: strobe * 0.55, pointerEvents: 'none' }} />
    </SceneFrame>
  );
}

// ── 02 · TICKER ──────────────────────────────────────────────────────────────
function S2() {
  const S = 11.7, E = 23.42; const t = useTime(); const L = t - S;
  const R = [
    { t: 'intelligentartificialness ✲ ', fs: 120, fam: HEAVY, w: 900, col: ACID,  sp: 100, tw: 1720, dir: 'left',  ls: '-0.03em' },
    { t: 'ARTIFICIAL INTELLIGENCE · REARRANGED · ', fs: 44, fam: MONO, w: 500, col: BONE, sp: 80, tw: 1340, dir: 'right', ls: '0.14em' },
    { t: 'intelligentartificialness ✲ ', fs: 120, fam: HEAVY, w: 900, col: KLEIN, sp: 135, tw: 1720, dir: 'right', ls: '-0.03em' },
    { t: 'INTELLIGENTARTIFICIALNESS.COM · ', fs: 44, fam: MONO, w: 500, col: ACID, sp: 100, tw: 1140, dir: 'left', ls: '0.14em' },
    { t: 'intelligentartificialness ✲ ', fs: 120, fam: HEAVY, w: 900, col: RED,   sp: 75,  tw: 1720, dir: 'left',  ls: '-0.03em' },
    { t: 'ARTIFICIAL · INTELLIGENCE · REARRANGED · ', fs: 44, fam: MONO, w: 500, col: KLEIN, sp: 95, tw: 1340, dir: 'right', ls: '0.14em' },
  ];
  const inn = seg(L, 0, 0.6);
  const inv = Math.floor(L * 1.1) % R.length;
  const aa = 2 + 3 * Math.abs(Math.sin(t * 8));
  const sh = jit(t, 2.4);
  const RH = 180;
  return (
    <SceneFrame start={S} end={E} bg={INK}>
      <div style={{ position: 'absolute', inset: 0, transform: `translate(${sh.x}px,${sh.y}px)`, opacity: inn }}>
        {R.map((r, i) => {
          const isInv = i === inv;
          return (
            <div key={i} style={{ position: 'absolute', left: 0, right: 0, top: i * RH - 8, height: RH, overflow: 'hidden', background: isInv ? r.col : 'transparent' }}>
              <MarqueeRow text={r.t} fs={r.fs} family={r.fam} weight={r.w} color={isInv ? INK : r.col} speed={r.sp} dir={r.dir} tileW={r.tw} ls={r.ls}
                shadow={isInv ? 'none' : `${-aa}px 0 ${RED}, ${aa}px 0 ${CYAN}`} />
            </div>
          );
        })}
      </div>
    </SceneFrame>
  );
}

// ── 03 · MONOGRAM (ai ⇄ ia) ──────────────────────────────────────────────────
function S3() {
  const S = 23.4, E = 35.12; const t = useTime(); const L = t - S;
  const p = eBack(seg(L, 0.25, 1.1));
  const breathe = 1 + 0.012 * Math.sin(L * 1.5);
  const stut = clamp(seg(L, 2.0, 2.3) - seg(L, 2.7, 3.0), 0, 1) + clamp(seg(L, 3.5, 3.8) - seg(L, 4.2, 4.5), 0, 1);
  const flashM = clamp(Math.max(seg(L, 1.0, 1.08) - seg(L, 1.14, 1.34), seg(L, 2.1, 2.16) - seg(L, 2.22, 2.4)), 0, 1);
  const a = 3 + 4 * Math.abs(Math.sin(t * 9));
  const cap = seg(L, 1.3, 2.1);
  return (
    <SceneFrame start={S} end={E} bg={KLEIN}>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 150, textAlign: 'center', fontFamily: SERIF,
        fontWeight: 800, fontSize: 420, lineHeight: 1, transform: `scale(${breathe})`, textShadow: `${-a}px 0 ${MAG}, ${a}px 0 ${CYAN}` }}>
        <span style={{ display: 'inline-block', color: BONE, opacity: clamp(p,0,1), transform: `translateX(${(1-p)*-120 + stut*215}px)` }}>a</span>
        <span style={{ display: 'inline-block', color: ACID, opacity: clamp(p,0,1), transform: `translateX(${(1-p)*120 - stut*215}px)` }}>i</span>
      </div>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 726, textAlign: 'center', fontFamily: MONO, fontSize: 24, letterSpacing: '0.28em', color: BONE, opacity: cap }}>INTELLIGENTARTIFICIALNESS.COM</div>
      <div style={{ position: 'absolute', inset: 0, background: ACID, opacity: flashM * 0.4, pointerEvents: 'none' }} />
    </SceneFrame>
  );
}

// ── 04 · TERMINAL ────────────────────────────────────────────────────────────
function S4() {
  const S = 35.1, E = 46.82; const t = useTime(); const L = t - S;
  const BG = '#0B0C0F', FG = '#E8E6DF', DIM = '#5A6066';
  const typed = DOMAIN.slice(0, Math.floor(seg(L, 0.5, 3.6) * DOMAIN.length));
  const inG = L > 3.7 && L < 4.2;
  const blink = Math.floor(t * 2.2) % 2 === 0;
  const status = seg(L, 4.3, 5.0);
  const gdx = inG ? (rnd(Math.floor(t * 22)) - 0.5) * 6 : 0;
  const shadow = inG ? `2px 0 ${RED}, -2px 0 ${CYAN}` : 'none';
  return (
    <SceneFrame start={S} end={E} bg={BG}>
      <div style={{ position: 'absolute', left: 240, top: 420, fontFamily: MONO }}>
        <div style={{ fontSize: 22, color: DIM, letterSpacing: '0.04em', opacity: seg(L, 0.15, 0.7) }}>{'// resolving identity —'}</div>
        <div style={{ fontSize: 66, color: FG, marginTop: 24, transform: `translateX(${gdx}px)`, textShadow: shadow, whiteSpace: 'pre' }}>
          <span style={{ color: TEAL }}>~ </span>{typed}
          <span style={{ display: 'inline-block', width: 30, height: 62, marginBottom: -8, marginLeft: 6, background: TEAL, opacity: blink ? 1 : 0 }} />
        </div>
        <div style={{ fontSize: 24, color: TEAL, marginTop: 34, opacity: status }}>✓ artificial · intelligence · interoperable</div>
      </div>
    </SceneFrame>
  );
}

// ── 05 · SLAM ────────────────────────────────────────────────────────────────
function S5() {
  const S = 46.8, E = 58.5; const t = useTime(); const L = t - S;
  const combos = [[INK, ACID], [ACID, INK], [KLEIN, ACID], [RED, BONE], [ACID, KLEIN]];
  const slam = L >= 1.3;
  const sh = jit(t, slam ? 2.2 : 5);
  if (!slam) {
    const k = ((Math.floor(L / 0.34) % combos.length) + combos.length) % combos.length;
    const bg = combos[k][0], fg = combos[k][1];
    const a = 3 + 5 * rnd(Math.floor(t * 16));
    return (
      <SceneFrame start={S} end={E} bg={bg}>
        <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center',
          transform: `translate(${sh.x}px,${sh.y}px)`, padding: '0 70px', textAlign: 'center',
          fontFamily: HEAVY, fontWeight: 900, fontSize: 96, color: fg, letterSpacing: '-0.04em',
          textShadow: `${-a}px 0 ${MAG}, ${a}px 0 ${CYAN}` }}>
          intelligentartificialness<span style={{ color: fg === ACID ? KLEIN : ACID }}>.com</span>
        </div>
      </SceneFrame>
    );
  }
  // poster — with an inversion-beat kicker + live mini-ticker so it never sits still
  const inv = L > 3.0 && L < 3.35;             // brief color flip
  const bg = inv ? INK : ACID;
  const fg = inv ? ACID : INK;
  const com = inv ? ACID : KLEIN;
  const settle = eOut(seg(L, 1.3, 1.95));
  const burst = clamp(seg(L, 1.3, 1.4) - seg(L, 1.5, 1.8), 0, 1);
  const a = 2 + 24 * burst;
  const punch = 1.28 + (1 - 1.28) * eBack(seg(L, 1.3, 2.0));
  const barW = eOut(seg(L, 1.5, 2.2));
  const lab = seg(L, 2.0, 2.6);
  const push = 1 + 0.015 * Math.sin((L - 1.3) * 1.1);
  return (
    <SceneFrame start={S} end={E} bg={bg}>
      <div style={{ position: 'absolute', inset: 0, transform: `translate(${sh.x}px,${sh.y}px) scale(${push})`, transformOrigin: '50% 50%' }}>
        <div style={{ position: 'absolute', left: 0, right: 0, top: 452, textAlign: 'center', padding: '0 70px',
          fontFamily: HEAVY, fontWeight: 900, fontSize: 100, letterSpacing: '-0.04em',
          WebkitTextStroke: '2px ' + fg, color: 'transparent', opacity: 0.16, transform: 'translate(8px,8px)' }}>
          intelligentartificialness.com
        </div>
        <div style={{ position: 'absolute', left: 0, right: 0, top: 452, textAlign: 'center', padding: '0 70px',
          fontFamily: HEAVY, fontWeight: 900, fontSize: 100, color: fg, letterSpacing: '-0.04em',
          transform: `scale(${punch})`, transformOrigin: '50% 50%', textShadow: `${-a}px 0 ${MAG}, ${a}px 0 ${KLEIN}` }}>
          intelligentartificialness<span style={{ color: com }}>.com</span>
        </div>
        <div style={{ position: 'absolute', left: '50%', top: 622, width: `${1560 * barW}px`, marginLeft: `${-780 * barW}px`, height: 22, background: fg }} />
        <div style={{ position: 'absolute', left: 0, right: 0, top: 656, height: 44, overflow: 'hidden', opacity: lab }}>
          <MarqueeRow text="ARTIFICIAL INTELLIGENCE, REARRANGED · " fs={22} family={MONO} weight={500} color={fg} speed={70} dir="left" tileW={900} ls="0.2em" />
        </div>
      </div>
    </SceneFrame>
  );
}

function Grit() {
  const t = useTime();
  const gx = (rnd(Math.floor(t * 16)) * 60) | 0;
  const gy = (rnd(Math.floor(t * 16) + 3) * 60) | 0;
  return (
    <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
      <div style={{ position: 'absolute', inset: 0, backgroundImage: GRAIN, backgroundSize: '140px 140px', backgroundPosition: `${gx}px ${gy}px`, opacity: 0.08, mixBlendMode: 'overlay' }} />
      <div style={{ position: 'absolute', inset: 0, backgroundImage: 'repeating-linear-gradient(0deg, rgba(0,0,0,0) 0px, rgba(0,0,0,0) 2px, rgba(0,0,0,0.18) 3px, rgba(0,0,0,0) 4px)', opacity: 0.45, mixBlendMode: 'multiply' }} />
    </div>
  );
}


// ── Stage: cover-fit canvas, ~30fps, no storage writes, no key handlers ─────
const W = 1920, H = 1080, DURATION = 58.5, SPEED = 0.78, FRAME_MS = 1000 / 30;

function Stage({ controller, children }) {
  const hostRef = React.useRef(null);
  const [time, setTime] = React.useState(controller.startTime);
  const [scale, setScale] = React.useState(1);
  const [playing, setPlaying] = React.useState(controller.playing);
  const [visible, setVisible] = React.useState(true);
  const [tabVisible, setTabVisible] = React.useState(!document.hidden);

  React.useEffect(() => controller.subscribe(setPlaying), [controller]);

  React.useEffect(() => {
    const el = hostRef.current;
    const measure = () => {
      const cw = el.clientWidth, ch = el.clientHeight;
      if (cw > 1 && ch > 1) setScale(Math.max(cw / W, ch / H));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    const io = new IntersectionObserver((es) => setVisible(es[0].isIntersecting));
    io.observe(el);
    const onVis = () => setTabVisible(!document.hidden);
    document.addEventListener('visibilitychange', onVis);
    return () => { ro.disconnect(); io.disconnect(); document.removeEventListener('visibilitychange', onVis); };
  }, []);

  React.useEffect(() => {
    if (!playing || !visible || !tabVisible) return;
    let raf, last = null, acc = 0;
    const step = (ts) => {
      if (last == null) last = ts;
      acc += ts - last; last = ts;
      if (acc >= FRAME_MS) {
        const dt = (acc / 1000) * SPEED; acc = 0;
        setTime((t) => (t + dt) % DURATION);
      }
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [playing, visible, tabVisible]);

  const ctx = React.useMemo(() => ({ time }), [time]);
  return (
    <div ref={hostRef} style={{ position: 'absolute', inset: 0, overflow: 'hidden', background: INK }}>
      <div style={{ position: 'absolute', left: '50%', top: '50%', width: W, height: H, marginLeft: -W / 2, marginTop: -H / 2,
        transform: 'scale(' + scale + ')', transformOrigin: 'center', overflow: 'hidden', background: INK }}>
        <TimelineContext.Provider value={ctx}>{children}</TimelineContext.Provider>
      </div>
    </div>
  );
}

function Reel({ controller }) {
  return <Stage controller={controller}><S1 /><S2 /><S3 /><S4 /><S5 /><Grit /></Stage>;
}

// ── Mount + play/pause control ──────────────────────────────────────────────
function makeController(reduced) {
  const subs = new Set();
  const c = {
    playing: !reduced,
    startTime: reduced ? 5 : 0, // static frame (scene 1 reveal) for reduced motion
    subscribe(fn) { subs.add(fn); return () => subs.delete(fn); },
    set(v) { c.playing = v; subs.forEach((f) => f(v)); },
  };
  return c;
}

const host = document.getElementById('reel');
if (host) {
  const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
  const controller = makeController(mq.matches);
  createRoot(host).render(<Reel controller={controller} />);
  const btn = document.getElementById('reel-toggle');
  if (btn) {
    const sync = (p) => {
      btn.setAttribute('aria-pressed', String(!p));
      btn.textContent = p ? 'Pause motion' : 'Play motion';
    };
    controller.subscribe(sync); sync(controller.playing);
    btn.hidden = false;
    btn.addEventListener('click', () => controller.set(!controller.playing));
  }
  mq.addEventListener && mq.addEventListener('change', (e) => controller.set(!e.matches));
}
