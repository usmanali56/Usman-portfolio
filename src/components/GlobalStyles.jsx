export default function GlobalStyles() {
  return (
    <style>{`
        *,*::before,*::after{margin:0;padding:0;box-sizing:border-box}
        :root{
          --bg:#04090f;--surf:#080f1e;--card:rgba(8,15,30,.82);
          --cyan:#00d4ff;--pu:#a855f7;--gr:#10b981;--am:#f59e0b;--or:#ff6b35;
          --txt:#e2e8f0;--mu:#64748b;--bdr:rgba(0,212,255,.14);
          --ff-h:'Rajdhani',sans-serif; --ff-d:'Orbitron',sans-serif; --ff-b:'Barlow',sans-serif;
        }
        html{scroll-behavior:smooth}
        body{background:var(--bg);color:var(--txt);font-family:var(--ff-b);overflow-x:hidden}
        ::-webkit-scrollbar{width:4px}::-webkit-scrollbar-track{background:var(--bg)}::-webkit-scrollbar-thumb{background:var(--cyan);border-radius:2px}

        /* ── keyframes ── */
        @keyframes blink{0%,100%{opacity:1}50%{opacity:0}}
        @keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-18px)}}
        @keyframes glow{0%,100%{box-shadow:0 0 18px rgba(0,212,255,.35)}50%{box-shadow:0 0 45px rgba(0,212,255,.7),0 0 90px rgba(0,212,255,.25)}}
        @keyframes glitch{
          0%,100%{text-shadow:none;clip-path:none}
          18%{text-shadow:-3px 0 #ff00e0,3px 0 var(--cyan);transform:skewX(-4deg)}
          36%{text-shadow:3px 0 #ff00e0,-3px 0 var(--cyan);transform:skewX(3deg)}
          54%{text-shadow:-2px 0 var(--cyan),2px 0 #ff00e0;transform:skewX(0)}
          72%{text-shadow:2px 0 var(--cyan);transform:skewX(-2deg)}
        }
        @keyframes fadeUp{from{opacity:0;transform:translateY(36px)}to{opacity:1;transform:none}}
        @keyframes orbitDot{0%{transform:rotate(0deg) translateX(92px) rotate(0deg)}100%{transform:rotate(360deg) translateX(92px) rotate(-360deg)}}
        @keyframes scanLine{0%{top:-4px}100%{top:100%}}
        @keyframes shimmerBg{0%{background-position:-200% center}100%{background-position:200% center}}
        @keyframes popIn{0%{opacity:0;transform:scale(.7)}100%{opacity:1;transform:scale(1)}}

        /* ── reveal ── */
        .reveal{opacity:0;transform:translateY(32px);transition:opacity .75s cubic-bezier(.16,1,.3,1),transform .75s cubic-bezier(.16,1,.3,1)}
        .reveal.from-l{transform:translateX(-36px)}
        .reveal.from-r{transform:translateX(36px)}
        .reveal.scale{transform:scale(.88)}
        .reveal.visible{opacity:1!important;transform:none!important}

        /* ── navbar ── */
        .nav{position:fixed;top:0;width:100%;z-index:900;transition:all .4s ease;padding:1.3rem 2rem}
        .nav.solid{background:rgba(4,9,15,.96);backdrop-filter:blur(24px);border-bottom:1px solid var(--bdr);padding:.85rem 2rem}
        .nav-inner{max-width:1240px;margin:0 auto;display:flex;justify-content:space-between;align-items:center}
        .logo{font-family:var(--ff-d);font-weight:900;font-size:1.1rem;color:var(--cyan);letter-spacing:.12em;cursor:pointer;user-select:none}
        .logo span{color:#fff}
        .dlinks{display:flex;gap:2.2rem}
        .nl{font-family:var(--ff-h);font-weight:700;font-size:.82rem;letter-spacing:.12em;text-transform:uppercase;color:var(--mu);cursor:pointer;position:relative;transition:color .3s;user-select:none}
        .nl::after{content:'';position:absolute;bottom:-3px;left:0;width:0;height:1px;background:var(--cyan);transition:width .3s}
        .nl:hover,.nl.on{color:var(--cyan)}.nl:hover::after,.nl.on::after{width:100%}
        .mbtnn{background:none;border:none;color:var(--cyan);cursor:pointer;display:none;padding:4px}
        .mobiMenu{position:absolute;top:100%;left:0;right:0;background:rgba(4,9,15,.97);backdrop-filter:blur(24px);border-bottom:1px solid var(--bdr);padding:1.2rem 1.5rem;display:flex;flex-direction:column;gap:1rem;animation:fadeUp .25s ease}

        /* ── sections ── */
        section{padding:6.5rem 2rem;min-height:100vh;display:flex;align-items:center}
        .inner{max-width:1200px;margin:0 auto;width:100%}

        /* ── section header ── */
        .stitle{font-family:var(--ff-h);font-weight:700;font-size:clamp(1.9rem,4vw,2.9rem);letter-spacing:.04em;color:var(--txt);margin-bottom:.45rem}
        .stitle em{font-style:normal;color:var(--cyan)}
        .sline{width:56px;height:3px;background:linear-gradient(90deg,var(--cyan),var(--pu));border-radius:2px;margin-bottom:3rem;position:relative}
        .sline::after{content:'';position:absolute;right:-18px;top:50%;transform:translateY(-50%);width:9px;height:9px;background:var(--cyan);border-radius:50%;box-shadow:0 0 12px var(--cyan)}

        /* ── glass card ── */
        .gc{background:var(--card);backdrop-filter:blur(22px);border:1px solid var(--bdr);border-radius:16px;transition:transform .35s cubic-bezier(.16,1,.3,1),border-color .35s,box-shadow .35s}
        .gc:hover{transform:translateY(-7px);border-color:rgba(0,212,255,.38);box-shadow:0 24px 64px rgba(0,0,0,.45),0 0 40px rgba(0,212,255,.09)}

        /* ── skill tag ── */
        .stag{display:inline-block;padding:.3rem .8rem;border-radius:20px;font-size:.78rem;font-weight:500;transition:all .28s ease;cursor:default}
        .stag:hover{transform:translateY(-2px);box-shadow:0 0 16px rgba(0,212,255,.32)}

        /* ── project card ── */
        .pc{background:var(--card);backdrop-filter:blur(22px);border:1px solid var(--bdr);border-radius:16px;padding:1.9rem;position:relative;overflow:hidden;transition:all .4s cubic-bezier(.16,1,.3,1)}
        .pc::before{content:'';position:absolute;top:0;left:0;right:0;height:2px;background:linear-gradient(90deg,var(--ac,var(--cyan)),transparent);opacity:0;transition:opacity .35s}
        .pc:hover::before{opacity:1}
        .pc:hover{transform:translateY(-9px);border-color:rgba(0,212,255,.28);box-shadow:0 32px 80px rgba(0,0,0,.5)}

        /* ── contact link ── */
        .ci-wrap{display:flex;flex-direction:column;align-items:center;gap:.7rem;text-decoration:none;transition:all .3s}
        .ci{width:62px;height:62px;border-radius:16px;display:flex;align-items:center;justify-content:center;border:1px solid var(--bdr);background:var(--card);transition:all .3s ease;color:var(--mu)}
        .ci-wrap:hover .ci{transform:translateY(-7px) scale(1.1);border-color:var(--hc);box-shadow:0 0 30px var(--hc-g,rgba(0,212,255,.4));color:var(--hc)}

        /* ── buttons ── */
        .btn-p{display:inline-flex;align-items:center;gap:.5rem;padding:.82rem 1.9rem;background:linear-gradient(135deg,var(--cyan),#0095bb);color:#04090f;border-radius:9px;font-family:var(--ff-h);font-weight:700;font-size:.9rem;letter-spacing:.06em;text-transform:uppercase;border:none;cursor:pointer;transition:all .3s;animation:glow 3s ease-in-out infinite;text-decoration:none}
        .btn-p:hover{transform:translateY(-3px);box-shadow:0 12px 40px rgba(0,212,255,.45)}
        .btn-o{display:inline-flex;align-items:center;gap:.5rem;padding:.82rem 1.9rem;background:transparent;color:var(--cyan);border:1px solid var(--cyan);border-radius:9px;font-family:var(--ff-h);font-weight:700;font-size:.9rem;letter-spacing:.06em;text-transform:uppercase;cursor:pointer;transition:all .3s;text-decoration:none}
        .btn-o:hover{background:rgba(0,212,255,.1);transform:translateY(-3px)}

        /* ── timeline ── */
        .tl{position:relative;padding-left:3rem}
        .tl-line{position:absolute;left:18px;top:8px;bottom:0;width:2px;background:linear-gradient(to bottom,var(--cyan),var(--pu))}
        .tl-dot{position:absolute;left:10px;width:18px;height:18px;background:var(--cyan);border-radius:50%;border:3px solid var(--bg);box-shadow:0 0 14px var(--cyan);z-index:1}

        /* ── responsive ── */
        .two{display:grid;grid-template-columns:1fr 1fr;gap:4rem;align-items:start}
        @media(max-width:900px){.two{grid-template-columns:1fr;gap:3rem}}
        @media(max-width:768px){
          section{padding:5.5rem 1.3rem}
          .nav{padding:1rem 1.3rem}.nav.solid{padding:.75rem 1.3rem}
          .dlinks{display:none!important}
          .mbtnn{display:flex!important}
          .hero-btns{flex-direction:column;width:fit-content}
          .stats-row{gap:2rem}
        }
        @media(max-width:500px){
          .stitle{font-size:1.75rem}
          .contact-icons{gap:1rem}
        }
      `}</style>
  );
}
