import { Menu, X } from "lucide-react";
import { NAV } from "../data/portfolioData";

export default function Navbar({ active, scrolled, menuOpen, setMenuOpen, goto }) {
  return (
    <nav className={`nav ${scrolled ? "solid" : ""}`}>
      <div className="nav-inner">
        <div className="logo" onClick={() => goto("home")}>MU<span>.</span>dev</div>
        <div className="dlinks">
          {NAV.map(n => (
            <span key={n} className={`nl ${active===n?"on":""}`} onClick={() => goto(n)}>{n}</span>
          ))}
        </div>
        <button className="mbtnn" onClick={() => setMenuOpen(o => !o)} aria-label="menu">
          {menuOpen ? <X size={23}/> : <Menu size={23}/>}
        </button>
      </div>
      {menuOpen && (
        <div className="mobiMenu">
          {NAV.map(n => (
            <span key={n} className={`nl ${active===n?"on":""}`} onClick={() => goto(n)} style={{fontSize:"1rem",padding:".45rem 0"}}>{n}</span>
          ))}
        </div>
      )}
    </nav>
  );
}
