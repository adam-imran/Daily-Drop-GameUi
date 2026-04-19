// All 8 screens for Daily Drop prototype
const { useState, useEffect, useRef } = React;

// ───────────────────────── Primitives ─────────────────────────

const TOK = {
  bg: '#0A0A0B',
  surface: '#141418',
  surfaceHi: '#1E1E24',
  border: '#27272A',
  text: '#FAFAFA',
  text2: '#A1A1AA',
  text3: '#52525B',
  success: '#10B981',
  warning: '#F59E0B',
  danger: '#EF4444',
};

function getTokens(tweaks) {
  return {
    ...TOK,
    primary: tweaks.primary || '#6366F1',
    primaryHi: tweaks.primaryHi || '#818CF8',
  };
}

// Fake haptic marker — flashes a subtle pulse on the device frame
function haptic(label = 'light') {
  window.dispatchEvent(new CustomEvent('dd-haptic', { detail: { label, t: Date.now() } }));
}

function Button({ children, onClick, variant = 'primary', icon, tokens, disabled }) {
  const [pressed, setPressed] = useState(false);
  const style = {
    height: 56, width: '100%', borderRadius: 14,
    display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
    fontSize: 16, fontWeight: 600, letterSpacing: -0.2,
    border: 'none', cursor: disabled ? 'not-allowed' : 'pointer',
    transition: 'transform 150ms ease-out, background 200ms, box-shadow 200ms',
    transform: pressed ? 'scale(0.97)' : 'scale(1)',
    opacity: disabled ? 0.5 : 1,
    fontFamily: 'Inter, system-ui',
  };
  if (variant === 'primary') Object.assign(style, {
    background: tokens.primary, color: '#fff',
    boxShadow: pressed ? 'none' : `0 8px 24px -8px ${tokens.primary}99, inset 0 1px 0 rgba(255,255,255,0.15)`,
  });
  else if (variant === 'secondary') Object.assign(style, {
    background: tokens.surfaceHi, color: tokens.text,
    border: `1px solid ${tokens.border}`,
  });
  else if (variant === 'ghost') Object.assign(style, {
    background: 'transparent', color: tokens.text2,
  });
  return (
    <button
      style={style}
      onMouseDown={() => setPressed(true)}
      onMouseUp={() => setPressed(false)}
      onMouseLeave={() => setPressed(false)}
      onTouchStart={() => setPressed(true)}
      onTouchEnd={() => setPressed(false)}
      onClick={() => { if (!disabled) { haptic('primary'); onClick?.(); } }}
      disabled={disabled}
    >
      {icon}
      {children}
    </button>
  );
}

function Avatar({ seed = 1, size = 36, border }) {
  // Deterministic gradient avatar (geometric, no stock)
  const palettes = [
    ['#6366F1', '#EC4899'], ['#10B981', '#06B6D4'], ['#F59E0B', '#EF4444'],
    ['#8B5CF6', '#F472B6'], ['#14B8A6', '#84CC16'], ['#F97316', '#A855F7'],
    ['#3B82F6', '#22D3EE'], ['#EAB308', '#EC4899'],
  ];
  const p = palettes[seed % palettes.length];
  const angle = (seed * 47) % 360;
  return (
    <div style={{
      width: size, height: size, borderRadius: '50%',
      background: `conic-gradient(from ${angle}deg, ${p[0]}, ${p[1]}, ${p[0]})`,
      border: border || 'none',
      flexShrink: 0,
      position: 'relative',
      boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.1)',
    }}>
      <div style={{
        position: 'absolute', inset: 4, borderRadius: '50%',
        background: `radial-gradient(circle at 30% 30%, ${p[0]}, ${p[1]})`,
      }} />
    </div>
  );
}

function FlameBadge({ count, tokens, size = 'md', pulsing = false }) {
  const isLg = size === 'lg';
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: isLg ? 10 : 6,
      animation: pulsing ? 'flameBounce 600ms ease-out' : 'none',
    }}>
      <div style={{
        width: isLg ? 56 : 28, height: isLg ? 56 : 28, borderRadius: '50%',
        background: `linear-gradient(135deg, ${tokens.warning}, ${tokens.danger})`,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        boxShadow: pulsing ? `0 0 32px ${tokens.success}` : `0 0 16px ${tokens.warning}55`,
        flexShrink: 0,
      }}>
        <span style={{ fontSize: isLg ? 26 : 14 }}>🔥</span>
      </div>
      <span style={{
        fontFamily: 'Inter, system-ui', fontWeight: 800,
        fontSize: isLg ? 36 : 18, color: tokens.text,
        fontVariantNumeric: 'tabular-nums',
        letterSpacing: '-0.02em',
      }}>{count}</span>
    </div>
  );
}

// ───────────────────────── 1. Home ─────────────────────────
function HomeScreen({ state, setState, tokens, fontSize }) {
  const [tick, setTick] = useState(Date.now());
  useEffect(() => {
    const i = setInterval(() => setTick(Date.now()), 1000);
    return () => clearInterval(i);
  }, []);
  // simulate reset at midnight — just show static 2h 14m for demo
  const h = 2, m = 14 - Math.floor((tick / 1000) % 60 / 10), s = 60 - Math.floor((tick / 1000) % 60);
  const countdown = `${h}h ${String(Math.max(0,m)).padStart(2,'0')}m ${String(s).padStart(2,'0')}s`;

  return (
    <ScreenShell>
      {/* Top bar */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 20px 0' }}>
        <FlameBadge count={state.streak} tokens={tokens} />
        <div onClick={() => setState({ ...state, screen: 'profile' })} style={{ cursor: 'pointer' }}>
          <Avatar seed={7} size={40} />
        </div>
      </div>

      {/* Hero */}
      <div style={{ padding: '32px 20px 0', flex: 1 }}>
        <div style={{ fontSize: 13, fontWeight: 500, color: tokens.text3, letterSpacing: 1.2, textTransform: 'uppercase', marginBottom: 12 }}>
          Monday · Prediction Drop
        </div>
        <div style={{
          fontSize: 32, fontWeight: 700, color: tokens.text,
          lineHeight: 1.1, letterSpacing: '-0.02em', marginBottom: 14,
          fontFamily: 'Inter, system-ui',
        }}>
          Which will trend<br/>this week?
        </div>
        <div style={{ color: tokens.text2, fontSize: 15, marginBottom: 28 }}>
          Challenge #147 · <span style={{ color: tokens.warning, fontVariantNumeric: 'tabular-nums' }}>{countdown}</span> until reset
        </div>

        {/* Big visual card — the drop */}
        <div style={{
          height: 240, borderRadius: 20, position: 'relative', overflow: 'hidden',
          background: `
            radial-gradient(circle at 20% 20%, ${tokens.primary}55 0%, transparent 50%),
            radial-gradient(circle at 80% 80%, ${tokens.success}40 0%, transparent 50%),
            linear-gradient(135deg, ${tokens.surface}, ${tokens.surfaceHi})
          `,
          marginBottom: 20,
          border: `1px solid ${tokens.border}`,
        }}>
          {/* grain */}
          <svg width="100%" height="100%" style={{ position: 'absolute', inset: 0, opacity: 0.4, mixBlendMode: 'overlay' }}>
            <filter id="n"><feTurbulence baseFrequency="0.9" numOctaves="2"/></filter>
            <rect width="100%" height="100%" filter="url(#n)"/>
          </svg>
          {/* floating glyphs */}
          <div style={{
            position: 'absolute', inset: 0, display: 'flex',
            alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 4,
          }}>
            <div style={{ fontSize: 64, fontWeight: 800, color: tokens.text, letterSpacing: '-0.04em', lineHeight: 1 }}>
              60<span style={{ fontSize: 28, color: tokens.text3, fontWeight: 600 }}>s</span>
            </div>
            <div style={{ fontSize: 13, fontWeight: 600, color: tokens.text2, letterSpacing: 2, textTransform: 'uppercase' }}>
              to win the drop
            </div>
          </div>
          {/* diagonal ticker */}
          <div style={{
            position: 'absolute', bottom: 14, left: 14, right: 14,
            display: 'flex', justifyContent: 'space-between', alignItems: 'center',
            fontSize: 11, fontWeight: 600, color: tokens.text3, letterSpacing: 1.5, textTransform: 'uppercase',
          }}>
            <span>◉ LIVE</span>
            <span>21,408 PLAYING NOW</span>
          </div>
        </div>

        <Button tokens={tokens} onClick={() => setState({ ...state, screen: 'challenge', selected: null, timer: 60, started: Date.now() })}>
          Play Today's Drop
        </Button>

        {/* Tournament strip */}
        <div onClick={() => setState({ ...state, screen: 'tournament' })} style={{
          marginTop: 14, padding: '14px 16px',
          background: tokens.surface, border: `1px solid ${tokens.border}`,
          borderRadius: 14, display: 'flex', alignItems: 'center', gap: 12,
          cursor: 'pointer',
        }}>
          <div style={{
            width: 36, height: 36, borderRadius: 10,
            background: `linear-gradient(135deg, ${tokens.success}, #059669)`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 16, fontWeight: 700, color: '#0A0A0B',
          }}>$5</div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 14, fontWeight: 600, color: tokens.text, marginBottom: 2 }}>
              Tonight's Tournament
            </div>
            <div style={{ fontSize: 12, color: tokens.text2, fontVariantNumeric: 'tabular-nums' }}>
              2,341 entered · pool $11,705
            </div>
          </div>
          <Icon.ChevronRight color={tokens.text3} />
        </div>
      </div>

      <BottomNav active="home" state={state} setState={setState} tokens={tokens} />
    </ScreenShell>
  );
}

// ───────────────────────── 2. Challenge ─────────────────────────
function ChallengeScreen({ state, setState, tokens }) {
  const [timer, setTimer] = useState(state.timer ?? 60);
  useEffect(() => {
    if (timer <= 0) return;
    const i = setInterval(() => setTimer(t => Math.max(0, t - 1)), 1000);
    return () => clearInterval(i);
  }, [timer]);

  const timerColor = timer < 5 ? tokens.danger : timer < 15 ? tokens.warning : tokens.text;
  const shake = timer < 3 && timer > 0;

  const options = [
    { id: 'a', label: 'AI agents', sub: 'Autonomous workflows', tone: [tokens.primary, '#A855F7'] },
    { id: 'b', label: 'Vibe coding', sub: 'Spoken-word dev', tone: [tokens.success, '#06B6D4'] },
    { id: 'c', label: 'Onchain games', sub: 'Stake-to-play', tone: [tokens.warning, '#F472B6'] },
    { id: 'd', label: 'Vertical AI', sub: 'Industry-specific', tone: ['#8B5CF6', '#EC4899'] },
  ];

  const pick = (id) => {
    haptic('select');
    setState({ ...state, screen: 'locked', selected: id, score: Math.floor(620 + Math.random() * 260) });
  };

  return (
    <ScreenShell>
      {/* Top bar — no back button (commitment device) */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 20px 0' }}>
        <div style={{
          height: 56, width: 104, borderRadius: 14,
          background: tokens.surface, border: `1px solid ${timer < 15 ? timerColor + '60' : tokens.border}`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontFamily: 'Inter, system-ui', fontSize: 28, fontWeight: 800,
          color: timerColor, letterSpacing: '-0.02em',
          fontVariantNumeric: 'tabular-nums',
          animation: shake ? 'shake 150ms ease-in-out infinite' : 'none',
          boxShadow: timer < 15 ? `0 0 32px ${timerColor}55` : 'none',
          transition: 'box-shadow 300ms, border 300ms',
        }}>
          0:{String(timer).padStart(2, '0')}
        </div>
        <div style={{ fontSize: 13, fontWeight: 600, color: tokens.text3, letterSpacing: 1, textTransform: 'uppercase' }}>
          Challenge #147
        </div>
      </div>

      <div style={{ padding: '32px 20px 24px', flex: 1, display: 'flex', flexDirection: 'column' }}>
        <div style={{ fontSize: 13, color: tokens.text3, fontWeight: 500, letterSpacing: 1, textTransform: 'uppercase', marginBottom: 8 }}>
          Question 1 of 1
        </div>
        <div style={{
          fontSize: 24, fontWeight: 600, color: tokens.text, lineHeight: 1.25,
          letterSpacing: '-0.01em', marginBottom: 32,
        }}>
          Which topic will dominate Tech Twitter by Friday?
        </div>

        {/* 2x2 option grid */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, flex: 1 }}>
          {options.map((o, i) => (
            <OptionCard key={o.id} option={o} onClick={() => pick(o.id)} tokens={tokens} index={i} />
          ))}
        </div>
      </div>
    </ScreenShell>
  );
}

function OptionCard({ option, onClick, tokens, index }) {
  const [pressed, setPressed] = useState(false);
  return (
    <div
      onMouseDown={() => setPressed(true)}
      onMouseUp={() => setPressed(false)}
      onMouseLeave={() => setPressed(false)}
      onClick={onClick}
      style={{
        borderRadius: 20, padding: 18, cursor: 'pointer',
        background: `linear-gradient(135deg, ${option.tone[0]}22, ${option.tone[1]}18)`,
        border: `1px solid ${option.tone[0]}40`,
        display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
        transform: pressed ? 'scale(1.03)' : 'scale(1)',
        transition: 'transform 150ms ease-out, box-shadow 200ms',
        boxShadow: pressed ? `0 12px 32px -8px ${option.tone[0]}66` : 'none',
        position: 'relative', overflow: 'hidden',
        animation: `fadeUp 400ms ease-out ${index * 60}ms backwards`,
        minHeight: 160,
      }}>
      <div style={{
        width: 32, height: 32, borderRadius: 10,
        background: `linear-gradient(135deg, ${option.tone[0]}, ${option.tone[1]})`,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontWeight: 800, color: '#fff', fontSize: 14,
      }}>
        {option.id.toUpperCase()}
      </div>
      <div>
        <div style={{ fontSize: 18, fontWeight: 700, color: tokens.text, lineHeight: 1.2, marginBottom: 4, letterSpacing: '-0.01em' }}>
          {option.label}
        </div>
        <div style={{ fontSize: 13, color: tokens.text2 }}>{option.sub}</div>
      </div>
    </div>
  );
}

// ───────────────────────── 3. Answer Locked ─────────────────────────
function LockedScreen({ state, setState, tokens }) {
  const [countdown, setCountdown] = useState(3); // shortened for demo (prompt says 30s, we use 3s)
  useEffect(() => {
    if (countdown <= 0) {
      const t = setTimeout(() => setState({ ...state, screen: 'result', streakBounce: true }), 400);
      return () => clearTimeout(t);
    }
    const i = setInterval(() => setCountdown(c => c - 1), 1000);
    return () => clearInterval(i);
  }, [countdown]);

  return (
    <ScreenShell>
      {/* particle background */}
      <Particles tokens={tokens} />
      <div style={{
        flex: 1, display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center', padding: 40,
        position: 'relative', zIndex: 1,
      }}>
        <div style={{
          width: 84, height: 84, borderRadius: '50%',
          border: `2px solid ${tokens.border}`,
          borderTopColor: tokens.primary,
          animation: 'spin 1s linear infinite', marginBottom: 32,
          position: 'relative',
        }}>
          <div style={{
            position: 'absolute', inset: 0, display: 'flex',
            alignItems: 'center', justifyContent: 'center',
          }}>
            <Icon.Lock color={tokens.primary} size={28} />
          </div>
        </div>
        <div style={{
          fontSize: 22, fontWeight: 700, color: tokens.text,
          marginBottom: 10, letterSpacing: '-0.01em',
        }}>
          Answer locked in
        </div>
        <div style={{ color: tokens.text2, fontSize: 15, marginBottom: 6 }}>
          Reveal in <span style={{ color: tokens.primary, fontWeight: 600, fontVariantNumeric: 'tabular-nums' }}>0:{String(Math.max(0, countdown)).padStart(2, '0')}</span>
        </div>
        <div style={{ color: tokens.text3, fontSize: 13, marginTop: 24, textAlign: 'center', maxWidth: 260 }}>
          Other players are locking in. Suspense builds the drop.
        </div>
      </div>
    </ScreenShell>
  );
}

function Particles({ tokens }) {
  const particles = Array.from({ length: 24 }, (_, i) => ({
    left: (i * 37) % 100, delay: (i * 200) % 3000, dur: 4000 + (i * 170) % 3000, size: 2 + (i % 3),
  }));
  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none' }}>
      {particles.map((p, i) => (
        <div key={i} style={{
          position: 'absolute', left: `${p.left}%`, bottom: -10,
          width: p.size, height: p.size, borderRadius: '50%',
          background: tokens.primary, opacity: 0.4,
          animation: `particle ${p.dur}ms linear ${p.delay}ms infinite`,
        }} />
      ))}
    </div>
  );
}

// ───────────────────────── 4. Result ─────────────────────────
function ResultScreen({ state, setState, tokens, streakNumSize }) {
  const [displayScore, setDisplayScore] = useState(0);
  const [showStreak, setShowStreak] = useState(false);
  const [streakVal, setStreakVal] = useState(state.streak);
  const [percentile, setPercentile] = useState(0);
  const finalScore = state.score || 847;

  useEffect(() => {
    // count-up
    const start = Date.now();
    const dur = 800;
    let raf;
    const loop = () => {
      const t = Math.min(1, (Date.now() - start) / dur);
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplayScore(Math.floor(finalScore * eased));
      if (t < 1) raf = requestAnimationFrame(loop);
      else {
        haptic('score');
        setTimeout(() => setPercentile(96), 200);
        setTimeout(() => {
          setShowStreak(true);
          setStreakVal(state.streak + 1);
          haptic('streak');
          // persist
          setState(s => ({ ...s, streak: s.streak + 1, streakBounce: false }));
        }, 600);
      }
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <ScreenShell>
      <div style={{ padding: '24px 20px 20px', flex: 1, display: 'flex', flexDirection: 'column' }}>
        <div style={{ fontSize: 12, fontWeight: 600, color: tokens.text3, letterSpacing: 1.5, textTransform: 'uppercase', marginBottom: 8 }}>
          Drop #147 · Result
        </div>

        {/* Score */}
        <div style={{
          marginTop: 12, textAlign: 'center',
          padding: '32px 0',
        }}>
          <div style={{
            fontSize: streakNumSize, fontWeight: 800, color: tokens.text,
            letterSpacing: '-0.04em', lineHeight: 1,
            fontVariantNumeric: 'tabular-nums',
            fontFamily: 'Inter, system-ui',
            background: `linear-gradient(180deg, ${tokens.text} 40%, ${tokens.primary})`,
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
          }}>
            {displayScore}
          </div>
          <div style={{ fontSize: 14, color: tokens.text2, marginTop: 10, fontWeight: 500 }}>
            Top <span style={{ color: tokens.success, fontWeight: 700 }}>4%</span> today
          </div>
          {/* percentile bar */}
          <div style={{
            margin: '14px auto 0', width: '70%', height: 4,
            background: tokens.surfaceHi, borderRadius: 2, overflow: 'hidden',
          }}>
            <div style={{
              height: '100%', width: `${percentile}%`,
              background: `linear-gradient(90deg, ${tokens.primary}, ${tokens.success})`,
              transition: 'width 900ms cubic-bezier(0.22,1,0.36,1)',
            }} />
          </div>
        </div>

        {/* Streak row */}
        <div style={{
          marginTop: 8, padding: '18px 20px',
          background: tokens.surface, borderRadius: 20,
          border: `1px solid ${showStreak ? tokens.success + '50' : tokens.border}`,
          display: 'flex', alignItems: 'center', gap: 14,
          transition: 'border 400ms, box-shadow 400ms',
          boxShadow: showStreak ? `0 0 40px -10px ${tokens.success}80` : 'none',
        }}>
          <div style={{
            width: 48, height: 48, borderRadius: 14,
            background: `linear-gradient(135deg, ${tokens.warning}, ${tokens.danger})`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 24,
            transform: showStreak ? 'scale(1)' : 'scale(1)',
            animation: showStreak ? 'streakPop 600ms ease-out' : 'none',
          }}>🔥</div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 13, color: tokens.text3, marginBottom: 2, fontWeight: 500 }}>Current streak</div>
            <div style={{ fontSize: 20, fontWeight: 700, color: tokens.text, letterSpacing: '-0.01em' }}>
              <span style={{ color: tokens.text3 }}>{state.streak} →</span>{' '}
              <span style={{
                color: showStreak ? tokens.success : tokens.text,
                transition: 'color 300ms',
                fontVariantNumeric: 'tabular-nums',
              }}>{streakVal}</span>
              <span style={{ marginLeft: 6 }}>🔥</span>
            </div>
          </div>
        </div>

        {/* Friends comparison */}
        <div style={{
          marginTop: 12, padding: '14px 20px',
          background: tokens.surface, borderRadius: 20, border: `1px solid ${tokens.border}`,
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ display: 'flex' }}>
              {[1, 4, 7].map((s, i) => (
                <div key={i} style={{ marginLeft: i ? -10 : 0 }}>
                  <Avatar seed={s} size={28} border={`2px solid ${tokens.surface}`} />
                </div>
              ))}
            </div>
            <span style={{ fontSize: 14, color: tokens.text, fontWeight: 500 }}>
              You beat <span style={{ color: tokens.success, fontWeight: 700 }}>14 of 20</span> friends
            </span>
          </div>
        </div>

        <div style={{ flex: 1 }} />

        {/* CTAs */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <Button tokens={tokens} icon={<Icon.Share color="#fff" size={18}/>} onClick={() => setState({ ...state, screen: 'share' })}>
            Share result
          </Button>
          <Button tokens={tokens} variant="secondary" onClick={() => setState({ ...state, screen: 'tournament' })}>
            <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span style={{
                width: 20, height: 20, borderRadius: '50%',
                background: `linear-gradient(135deg, ${tokens.success}, #059669)`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 11, fontWeight: 800, color: '#000',
              }}>$</span>
              Enter tonight's tournament — $5 USDC
            </span>
          </Button>
        </div>
      </div>
    </ScreenShell>
  );
}

// ───────────────────────── 5. Share Card ─────────────────────────
function ShareScreen({ state, setState, tokens }) {
  const [copied, setCopied] = useState(false);
  const cells = ['🟢','🟢','🟡','🟢','🔴'];
  const shareTargets = [
    { name: 'X', color: '#000', letter: '𝕏' },
    { name: 'iMessage', color: '#32D74B', letter: 'i' },
    { name: 'WhatsApp', color: '#25D366', letter: '✓' },
    { name: 'Instagram', color: 'linear-gradient(135deg, #F58529, #DD2A7B, #8134AF)', letter: '◉' },
    { name: 'Copy', color: tokens.surfaceHi, icon: true },
    { name: 'Save', color: tokens.surfaceHi, icon: 'dl' },
  ];

  return (
    <ScreenShell>
      <ScreenHeader title="Share" onBack={() => setState({ ...state, screen: 'result' })} tokens={tokens} />

      <div style={{ padding: '8px 20px 0', flex: 1, display: 'flex', flexDirection: 'column' }}>
        {/* The card */}
        <div style={{
          borderRadius: 24, padding: 28, position: 'relative', overflow: 'hidden',
          background: `
            radial-gradient(circle at 10% 10%, ${tokens.primary}40, transparent 55%),
            radial-gradient(circle at 90% 90%, ${tokens.success}30, transparent 55%),
            linear-gradient(155deg, ${tokens.surfaceHi}, ${tokens.surface})
          `,
          border: `1px solid ${tokens.border}`,
          boxShadow: `0 20px 60px -20px ${tokens.primary}60`,
          animation: 'fadeUp 500ms ease-out',
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
            <div style={{ fontSize: 13, fontWeight: 600, color: tokens.text2, letterSpacing: 2, textTransform: 'uppercase' }}>
              Daily Drop
            </div>
            <div style={{
              width: 28, height: 28, borderRadius: '50%',
              background: tokens.primary,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontWeight: 800, color: '#fff', fontSize: 12,
            }}>🟣</div>
          </div>
          <div style={{ fontSize: 44, fontWeight: 800, color: tokens.text, letterSpacing: '-0.03em', lineHeight: 1, marginBottom: 18 }}>
            #147
          </div>

          {/* emoji grid */}
          <div style={{ display: 'flex', gap: 8, marginBottom: 22 }}>
            {cells.map((c, i) => (
              <div key={i} style={{
                fontSize: 32,
                animation: `popIn 400ms ease-out ${150 + i * 80}ms backwards`,
              }}>{c}</div>
            ))}
          </div>

          <div style={{
            display: 'flex', justifyContent: 'space-between', alignItems: 'end',
            paddingTop: 20, borderTop: `1px solid ${tokens.border}`,
          }}>
            <div>
              <div style={{ fontSize: 12, color: tokens.text3, fontWeight: 500, marginBottom: 3 }}>Streak</div>
              <div style={{ fontSize: 22, fontWeight: 700, color: tokens.text, fontVariantNumeric: 'tabular-nums' }}>
                {state.streak} 🔥
              </div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: 12, color: tokens.text3, fontWeight: 500, marginBottom: 3 }}>Percentile</div>
              <div style={{ fontSize: 22, fontWeight: 700, color: tokens.success }}>Top 4%</div>
            </div>
          </div>
          <div style={{
            marginTop: 16, fontSize: 12, color: tokens.text3, letterSpacing: 1, textTransform: 'uppercase', fontWeight: 600,
          }}>
            dailydrop.app
          </div>
        </div>

        {/* Share targets */}
        <div style={{ marginTop: 28, marginBottom: 16, fontSize: 13, color: tokens.text3, fontWeight: 500, letterSpacing: 1, textTransform: 'uppercase' }}>
          Share to
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: 8 }}>
          {shareTargets.map((t, i) => (
            <div key={i}
              onClick={() => { if (t.name === 'Copy') { setCopied(true); setTimeout(()=>setCopied(false), 1500); } haptic('tap'); }}
              style={{
                display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, cursor: 'pointer',
              }}>
              <div style={{
                width: 48, height: 48, borderRadius: 14,
                background: t.color, display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: '#fff', fontWeight: 700, fontSize: 20,
                border: `1px solid ${tokens.border}`,
              }}>
                {t.icon === true ? (copied ? <Icon.Check color={tokens.success}/> : <Icon.Copy color={tokens.text2}/>)
                  : t.icon === 'dl' ? <Icon.Download color={tokens.text2}/>
                  : t.letter}
              </div>
              <div style={{ fontSize: 11, color: tokens.text3, fontWeight: 500 }}>{t.name}</div>
            </div>
          ))}
        </div>

        <div style={{ flex: 1 }} />
        <Button tokens={tokens} variant="secondary" onClick={() => setState({ ...state, screen: 'home' })}>
          Done
        </Button>
      </div>
    </ScreenShell>
  );
}

// ───────────────────────── 6. Leaderboard ─────────────────────────
function LeaderboardScreen({ state, setState, tokens }) {
  const [tab, setTab] = useState('friends');
  const data = {
    friends: [
      { rank: 1, name: 'maya.k', score: 982, streak: 108 },
      { rank: 2, name: 'denver_c', score: 934, streak: 71 },
      { rank: 3, name: 'you', score: 847, streak: 43, me: true },
      { rank: 4, name: 'lila.ex', score: 821, streak: 28 },
      { rank: 5, name: 'samriel', score: 803, streak: 19 },
      { rank: 6, name: 'octomind', score: 790, streak: 14 },
      { rank: 7, name: 'kbyte', score: 766, streak: 12 },
      { rank: 8, name: 'wren_m', score: 751, streak: 8 },
      { rank: 9, name: 'jay.f', score: 744, streak: 5 },
    ],
    global: [
      { rank: 1, name: 'ghost_in_shell', score: 999, streak: 312 },
      { rank: 2, name: 'kuro.dev', score: 996, streak: 287 },
      { rank: 3, name: 'noctal', score: 994, streak: 244 },
      { rank: 4, name: 'sage.m', score: 989, streak: 198 },
      { rank: 5, name: 'elio_h', score: 984, streak: 156 },
      { rank: 6, name: 'rex.ko', score: 978, streak: 122 },
      { rank: 2412, name: 'you', score: 847, streak: 43, me: true },
    ],
    week: [
      { rank: 1, name: 'maya.k', score: 6211, streak: 108 },
      { rank: 2, name: 'you', score: 5884, streak: 43, me: true },
      { rank: 3, name: 'denver_c', score: 5720, streak: 71 },
      { rank: 4, name: 'lila.ex', score: 5412, streak: 28 },
      { rank: 5, name: 'samriel', score: 5201, streak: 19 },
    ],
  };

  return (
    <ScreenShell>
      <ScreenHeader title="Leaderboard" tokens={tokens} />

      {/* Tabs */}
      <div style={{ padding: '0 20px 16px' }}>
        <div style={{
          background: tokens.surface, borderRadius: 12, padding: 4,
          display: 'flex', gap: 4, border: `1px solid ${tokens.border}`,
        }}>
          {[['friends','Friends'],['global','Global'],['week','This week']].map(([k, lbl]) => (
            <div key={k}
              onClick={() => { setTab(k); haptic('tap'); }}
              style={{
                flex: 1, padding: '10px 0', textAlign: 'center', borderRadius: 9,
                fontSize: 13, fontWeight: 600, cursor: 'pointer',
                color: tab === k ? tokens.text : tokens.text2,
                background: tab === k ? tokens.surfaceHi : 'transparent',
                transition: 'all 200ms',
              }}>
              {lbl}
            </div>
          ))}
        </div>
      </div>

      <div style={{ flex: 1, overflowY: 'auto', padding: '0 20px 20px' }}>
        {data[tab].map((row) => (
          <LeaderRow key={row.rank + row.name} row={row} tokens={tokens} />
        ))}
      </div>

      <BottomNav active="leaderboard" state={state} setState={setState} tokens={tokens} />
    </ScreenShell>
  );
}

function LeaderRow({ row, tokens }) {
  const tint = row.rank === 1 ? '#FDE68A' : row.rank === 2 ? '#D1D5DB' : row.rank === 3 ? '#D69E75' : tokens.text2;
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: 12,
      padding: '12px 14px', marginBottom: 8, borderRadius: 14,
      background: row.me ? tokens.surface : 'transparent',
      border: row.me ? `1.5px solid ${tokens.primary}` : `1px solid transparent`,
      boxShadow: row.me ? `0 0 20px -5px ${tokens.primary}60` : 'none',
    }}>
      <div style={{
        width: 32, textAlign: 'center', fontSize: 14, fontWeight: 700,
        color: tint, fontVariantNumeric: 'tabular-nums',
      }}>
        {row.rank <= 999 ? row.rank : `${(row.rank / 1000).toFixed(1)}k`}
      </div>
      <Avatar seed={row.rank + row.name.length} size={36} />
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 15, fontWeight: 600, color: tokens.text }}>
          {row.me ? 'You' : row.name}
        </div>
        <div style={{ fontSize: 12, color: tokens.text2, display: 'flex', alignItems: 'center', gap: 4 }}>
          🔥 <span style={{ fontVariantNumeric: 'tabular-nums' }}>{row.streak}</span>
        </div>
      </div>
      <div style={{
        fontSize: 16, fontWeight: 700, color: tokens.text,
        fontVariantNumeric: 'tabular-nums', letterSpacing: '-0.01em',
      }}>
        {row.score.toLocaleString()}
      </div>
    </div>
  );
}

// ───────────────────────── 7. Tournament ─────────────────────────
function TournamentScreen({ state, setState, tokens }) {
  const [sheet, setSheet] = useState(false);
  const [entered, setEntered] = useState(false);
  const [wallet, setWallet] = useState(true); // true = connected

  return (
    <ScreenShell>
      <ScreenHeader title="Tournament" onBack={() => setState({ ...state, screen: 'home' })} tokens={tokens} />

      <div style={{ padding: '8px 20px 0', flex: 1, display: 'flex', flexDirection: 'column' }}>
        {/* Tournament hero card */}
        <div style={{
          borderRadius: 22, padding: 24, position: 'relative', overflow: 'hidden',
          background: `
            radial-gradient(circle at 80% 10%, ${tokens.success}40, transparent 55%),
            radial-gradient(circle at 10% 90%, ${tokens.primary}40, transparent 55%),
            linear-gradient(160deg, ${tokens.surfaceHi}, ${tokens.surface})
          `,
          border: `1px solid ${tokens.border}`,
        }}>
          <div style={{ fontSize: 12, fontWeight: 600, color: tokens.text3, letterSpacing: 2, textTransform: 'uppercase', marginBottom: 10 }}>
            Tonight · 8:00 PM
          </div>
          <div style={{ fontSize: 28, fontWeight: 700, color: tokens.text, letterSpacing: '-0.02em', marginBottom: 16 }}>
            $5 Prediction Drop
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
            <Stat label="Prize pool" value="$11,705" tokens={tokens} hi />
            <Stat label="Players" value="2,341" tokens={tokens} />
            <Stat label="Entry" value="$5 USDC" tokens={tokens} />
            <Stat label="Your odds" value="Top 10%" tokens={tokens} />
          </div>
        </div>

        {/* Prize breakdown */}
        <div style={{
          marginTop: 14, padding: '14px 18px',
          background: tokens.surface, borderRadius: 16, border: `1px solid ${tokens.border}`,
        }}>
          <div style={{ fontSize: 13, color: tokens.text3, marginBottom: 8, fontWeight: 500 }}>Prize breakdown</div>
          <div style={{ fontSize: 14, color: tokens.text, lineHeight: 1.6 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span>Winner</span><span style={{ fontWeight: 700, color: tokens.success, fontVariantNumeric: 'tabular-nums' }}>$847</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span>Top 10%</span><span style={{ color: tokens.text2, fontVariantNumeric: 'tabular-nums' }}>split pool</span>
            </div>
          </div>
        </div>

        {/* Wallet strip */}
        <div style={{
          marginTop: 12, padding: '14px 16px',
          background: tokens.surface, borderRadius: 16, border: `1px solid ${tokens.border}`,
          display: 'flex', alignItems: 'center', gap: 12,
        }}>
          <div style={{
            width: 36, height: 36, borderRadius: 10,
            background: `linear-gradient(135deg, #0052FF, #00D4FF)`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 11, fontWeight: 800, color: '#fff',
          }}>B</div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 13, color: tokens.text3, fontWeight: 500 }}>Balance · Base</div>
            <div style={{ fontSize: 17, fontWeight: 700, color: tokens.text, fontVariantNumeric: 'tabular-nums' }}>
              23.50 USDC
            </div>
          </div>
          <div style={{
            padding: '4px 8px', borderRadius: 6, background: tokens.success + '20',
            fontSize: 11, fontWeight: 600, color: tokens.success,
          }}>CONNECTED</div>
        </div>

        <div style={{ flex: 1 }} />

        <Button tokens={tokens} disabled={entered} onClick={() => setSheet(true)}>
          {entered ? 'Entered — see you at 8:00 PM' : 'Enter tournament — $5'}
        </Button>
        <div style={{ fontSize: 11, color: tokens.text3, textAlign: 'center', marginTop: 10, marginBottom: 4, lineHeight: 1.5 }}>
          House fee 10% · Ages 18+ · <span style={{ textDecoration: 'underline' }}>Not available in your region</span>
        </div>
      </div>

      {/* Confirm sheet */}
      {sheet && (
        <BottomSheet tokens={tokens} onClose={() => setSheet(false)}>
          {!wallet ? (
            <>
              <div style={{ fontSize: 20, fontWeight: 700, color: tokens.text, marginBottom: 6 }}>Sign in to play</div>
              <div style={{ color: tokens.text2, fontSize: 14, marginBottom: 20 }}>No wallet? We'll create one for you.</div>
              <input placeholder="your@email.com" style={{
                width: '100%', padding: '16px 18px', borderRadius: 14,
                background: tokens.surfaceHi, border: `1px solid ${tokens.border}`,
                color: tokens.text, fontSize: 16, marginBottom: 12, outline: 'none',
              }} />
              <Button tokens={tokens} onClick={() => { setWallet(true); }}>Continue</Button>
            </>
          ) : (
            <>
              <div style={{ fontSize: 20, fontWeight: 700, color: tokens.text, marginBottom: 6 }}>Confirm entry</div>
              <div style={{ color: tokens.text2, fontSize: 14, marginBottom: 20 }}>
                $5 USDC will be deducted. You'll be notified 5 min before the tournament.
              </div>
              <div style={{
                padding: '14px 16px', background: tokens.surfaceHi, borderRadius: 12,
                display: 'flex', justifyContent: 'space-between', marginBottom: 20,
              }}>
                <span style={{ color: tokens.text2, fontSize: 14 }}>You pay</span>
                <span style={{ fontWeight: 700, color: tokens.text, fontVariantNumeric: 'tabular-nums' }}>$5.00 USDC</span>
              </div>
              <Button tokens={tokens} onClick={() => { setEntered(true); setSheet(false); haptic('tournamentWin'); }}>
                Confirm · $5 USDC
              </Button>
            </>
          )}
        </BottomSheet>
      )}

      <BottomNav active="tournament" state={state} setState={setState} tokens={tokens} />
    </ScreenShell>
  );
}

function Stat({ label, value, tokens, hi }) {
  return (
    <div style={{
      padding: '12px 14px', borderRadius: 12,
      background: 'rgba(255,255,255,0.03)', border: `1px solid ${tokens.border}`,
    }}>
      <div style={{ fontSize: 11, color: tokens.text3, fontWeight: 500, textTransform: 'uppercase', letterSpacing: 1, marginBottom: 4 }}>{label}</div>
      <div style={{
        fontSize: 18, fontWeight: 700, letterSpacing: '-0.01em',
        color: hi ? tokens.success : tokens.text, fontVariantNumeric: 'tabular-nums',
      }}>{value}</div>
    </div>
  );
}

function BottomSheet({ children, tokens, onClose }) {
  return (
    <div style={{
      position: 'absolute', inset: 0, zIndex: 80,
      background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(6px)',
      display: 'flex', alignItems: 'flex-end',
      animation: 'fadeIn 200ms ease-out',
    }} onClick={onClose}>
      <div onClick={e => e.stopPropagation()} style={{
        width: '100%', background: tokens.surface, borderTopLeftRadius: 28, borderTopRightRadius: 28,
        padding: '16px 20px 40px', borderTop: `1px solid ${tokens.border}`,
        animation: 'slideUp 350ms cubic-bezier(0.22,1,0.36,1)',
      }}>
        <div style={{
          width: 40, height: 4, background: tokens.text3, borderRadius: 2,
          margin: '0 auto 20px', opacity: 0.5,
        }} />
        {children}
      </div>
    </div>
  );
}

// ───────────────────────── 8. Profile ─────────────────────────
function ProfileScreen({ state, setState, tokens }) {
  const badges = [
    { emoji: '🔥', label: 'Hot Streak', got: true },
    { emoji: '🏆', label: 'Top 1%', got: true },
    { emoji: '💎', label: 'Diamond', got: true },
    { emoji: '⚡', label: 'Speedster', got: true },
    { emoji: '🎯', label: 'Perfect', got: false },
    { emoji: '🌟', label: 'Legend', got: false },
    { emoji: '🗝️', label: 'Early', got: true },
    { emoji: '🧠', label: 'Brain', got: false },
  ];

  return (
    <ScreenShell>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 20px 0' }}>
        <div style={{ width: 40 }} />
        <div style={{ fontSize: 15, fontWeight: 600, color: tokens.text }}>Profile</div>
        <div style={{ cursor: 'pointer', width: 40, display: 'flex', justifyContent: 'flex-end' }}>
          <Icon.Settings color={tokens.text2} />
        </div>
      </div>

      <div style={{ padding: '20px 20px 0', flex: 1, overflowY: 'auto' }}>
        {/* Header */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '12px 0 24px' }}>
          <Avatar seed={7} size={88} border={`3px solid ${tokens.primary}`} />
          <div style={{ fontSize: 22, fontWeight: 700, color: tokens.text, marginTop: 14, letterSpacing: '-0.01em' }}>
            @nori.dropper
          </div>
          <div style={{ fontSize: 13, color: tokens.text3, marginTop: 4 }}>Member since Mar 2026</div>
        </div>

        {/* 2x2 stats */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 14 }}>
          <StatBig label="Current streak" value={state.streak} suffix="🔥" tokens={tokens} accent={tokens.warning} />
          <StatBig label="Longest streak" value="127" suffix="" tokens={tokens} />
          <StatBig label="Total plays" value="284" tokens={tokens} />
          <StatBig label="Lifetime rank" value="#12,481" tokens={tokens} small />
        </div>

        {/* Tournament strip */}
        <div style={{
          padding: '16px 18px', borderRadius: 16,
          background: tokens.surface, border: `1px solid ${tokens.border}`,
          marginBottom: 20,
        }}>
          <div style={{ fontSize: 12, color: tokens.text3, fontWeight: 500, textTransform: 'uppercase', letterSpacing: 1, marginBottom: 10 }}>
            Tournaments
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <span style={{ fontSize: 13, color: tokens.text2 }}>Entered </span>
              <span style={{ fontSize: 15, fontWeight: 700, color: tokens.text, fontVariantNumeric: 'tabular-nums' }}>24</span>
              <span style={{ margin: '0 10px', color: tokens.text3 }}>·</span>
              <span style={{ fontSize: 13, color: tokens.text2 }}>Won </span>
              <span style={{ fontSize: 15, fontWeight: 700, color: tokens.text, fontVariantNumeric: 'tabular-nums' }}>3</span>
            </div>
            <div style={{
              fontSize: 15, fontWeight: 700, color: tokens.success,
              fontVariantNumeric: 'tabular-nums',
              padding: '4px 10px', background: tokens.success + '15', borderRadius: 8,
            }}>+$47</div>
          </div>
        </div>

        {/* Badges */}
        <div style={{ fontSize: 12, color: tokens.text3, fontWeight: 500, textTransform: 'uppercase', letterSpacing: 1, marginBottom: 12, paddingLeft: 4 }}>
          Achievements
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10, marginBottom: 20 }}>
          {badges.map((b, i) => (
            <div key={i} style={{
              aspectRatio: '1', borderRadius: 14,
              background: b.got ? tokens.surface : 'transparent',
              border: `1px solid ${b.got ? tokens.border : tokens.text3 + '30'}`,
              display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
              gap: 4, opacity: b.got ? 1 : 0.35, filter: b.got ? 'none' : 'grayscale(1)',
            }}>
              <div style={{ fontSize: 24 }}>{b.emoji}</div>
              <div style={{ fontSize: 10, color: tokens.text2, fontWeight: 500 }}>{b.label}</div>
            </div>
          ))}
        </div>
      </div>

      <BottomNav active="profile" state={state} setState={setState} tokens={tokens} />
    </ScreenShell>
  );
}

function StatBig({ label, value, suffix, tokens, accent, small }) {
  return (
    <div style={{
      padding: '14px 16px', borderRadius: 16,
      background: tokens.surface, border: `1px solid ${tokens.border}`,
    }}>
      <div style={{ fontSize: 11, color: tokens.text3, fontWeight: 500, textTransform: 'uppercase', letterSpacing: 1, marginBottom: 6 }}>{label}</div>
      <div style={{
        fontSize: small ? 20 : 28, fontWeight: 800, letterSpacing: '-0.02em',
        color: accent || tokens.text, fontVariantNumeric: 'tabular-nums',
      }}>
        {value} {suffix && <span style={{ fontSize: 18 }}>{suffix}</span>}
      </div>
    </div>
  );
}

// ───────────────────────── Shared pieces ─────────────────────────
function ScreenShell({ children }) {
  return (
    <div style={{
      width: '100%', height: '100%', display: 'flex', flexDirection: 'column',
      paddingTop: 54, paddingBottom: 0,
      animation: 'slideInRight 300ms cubic-bezier(0.22,1,0.36,1)',
    }}>
      {children}
    </div>
  );
}

function ScreenHeader({ title, onBack, tokens }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', padding: '12px 20px 16px' }}>
      <div onClick={onBack} style={{
        width: 40, height: 40, borderRadius: 12,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        background: onBack ? tokens.surface : 'transparent',
        border: onBack ? `1px solid ${tokens.border}` : 'none',
        cursor: onBack ? 'pointer' : 'default',
      }}>
        {onBack && <Icon.ArrowLeft color={tokens.text} />}
      </div>
      <div style={{ flex: 1, textAlign: 'center', fontSize: 16, fontWeight: 600, color: tokens.text }}>{title}</div>
      <div style={{ width: 40 }} />
    </div>
  );
}

function BottomNav({ active, state, setState, tokens }) {
  const items = [
    { key: 'home', label: 'Play', Icon: Icon.Home },
    { key: 'leaderboard', label: 'Rank', Icon: Icon.Trophy },
    { key: 'tournament', label: 'Pools', Icon: Icon.Coin },
    { key: 'profile', label: 'You', Icon: Icon.User },
  ];
  return (
    <div style={{
      padding: '10px 12px 32px', borderTop: `1px solid ${tokens.border}`,
      background: `${tokens.bg}dd`, backdropFilter: 'blur(12px)',
      display: 'flex', justifyContent: 'space-around',
    }}>
      {items.map(({ key, label, Icon: I }) => (
        <div key={key} onClick={() => { setState({ ...state, screen: key }); haptic('tap'); }}
          style={{
            display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3,
            padding: '6px 18px', cursor: 'pointer',
            color: active === key ? tokens.primary : tokens.text3,
            transition: 'color 200ms',
          }}>
          <I filled={active === key} color={active === key ? tokens.primary : tokens.text3} />
          <span style={{ fontSize: 10, fontWeight: 600, letterSpacing: 0.4 }}>{label}</span>
        </div>
      ))}
    </div>
  );
}

Object.assign(window, {
  HomeScreen, ChallengeScreen, LockedScreen, ResultScreen, ShareScreen,
  LeaderboardScreen, TournamentScreen, ProfileScreen,
  getTokens, TOK, haptic,
});
