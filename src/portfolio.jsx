import { useState, useEffect, useRef } from "react";
import { ROLES } from "./data/portfolioData";
import GlobalStyles from "./components/GlobalStyles";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Education from "./components/Education";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

/* ───────── COMPONENT ───────── */
export default function Portfolio() {
  const [active, setActive]     = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [roleIdx, setRoleIdx]   = useState(0);
  const [charIdx, setCharIdx]   = useState(0);
  const [deleting, setDeleting] = useState(false);
  const canvasRef = useRef(null);
  const rafRef    = useRef(null);

  /* fonts */
  useEffect(() => {
    const l = document.createElement("link");
    l.rel  = "stylesheet";
    l.href = "https://fonts.googleapis.com/css2?family=Orbitron:wght@700;900&family=Rajdhani:wght@400;600;700&family=Barlow:ital,wght@0,300;0,400;0,500;0,600;1,400&display=swap";
    document.head.appendChild(l);
    return () => { try { document.head.removeChild(l); } catch(_){} };
  }, []);

  /* scroll */
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  /* typing effect */
  useEffect(() => {
    const cur = ROLES[roleIdx];
    let t;
    if (!deleting) {
      if (charIdx < cur.length) t = setTimeout(() => setCharIdx(c => c + 1), 95);
      else                       t = setTimeout(() => setDeleting(true), 2400);
    } else {
      if (charIdx > 0) t = setTimeout(() => setCharIdx(c => c - 1), 45);
      else { setDeleting(false); setRoleIdx(r => (r + 1) % ROLES.length); }
    }
    return () => clearTimeout(t);
  }, [charIdx, deleting, roleIdx]);

  const typedText = ROLES[roleIdx].slice(0, charIdx);

  /* canvas particles */
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const resize = () => { canvas.width = canvas.offsetWidth; canvas.height = canvas.offsetHeight; };
    resize();
    window.addEventListener("resize", resize);

    const N = window.innerWidth < 600 ? 35 : 65;
    const pts = Array.from({ length: N }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - .5) * .35,
      vy: (Math.random() - .5) * .35,
      r: Math.random() * 1.5 + .4,
      a: Math.random() * .45 + .1,
    }));

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      pts.forEach(p => {
        p.x = (p.x + p.vx + canvas.width)  % canvas.width;
        p.y = (p.y + p.vy + canvas.height) % canvas.height;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(0,212,255,${p.a})`; ctx.fill();
      });
      for (let i = 0; i < pts.length; i++)
        for (let j = i + 1; j < pts.length; j++) {
          const d = Math.hypot(pts[i].x - pts[j].x, pts[i].y - pts[j].y);
          if (d < 115) {
            ctx.beginPath(); ctx.moveTo(pts[i].x, pts[i].y); ctx.lineTo(pts[j].x, pts[j].y);
            ctx.strokeStyle = `rgba(0,212,255,${.09*(1-d/115)})`; ctx.lineWidth = .5; ctx.stroke();
          }
        }
      rafRef.current = requestAnimationFrame(draw);
    };
    draw();
    return () => { cancelAnimationFrame(rafRef.current); window.removeEventListener("resize", resize); };
  }, []);

  /* scroll reveal observer */
  useEffect(() => {
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add("visible");
          const sec = e.target.closest("section");
          if (sec?.id) setActive(sec.id);
        }
      }),
      { threshold: 0.12 }
    );
    document.querySelectorAll(".reveal").forEach(el => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  const goto = (id) => { document.getElementById(id)?.scrollIntoView({ behavior:"smooth" }); setMenuOpen(false); };

  /* ───────── RENDER ───────── */
  return (
    <>
      <GlobalStyles />
      <Navbar active={active} scrolled={scrolled} menuOpen={menuOpen} setMenuOpen={setMenuOpen} goto={goto} />
      <Hero canvasRef={canvasRef} typedText={typedText} goto={goto} />
      <About />
      <Skills />
      <Projects />
      <Education />
      <Contact />
      <Footer />
    </>
  );
}
