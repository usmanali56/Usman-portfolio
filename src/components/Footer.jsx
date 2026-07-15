import { Mail } from "lucide-react";
import { Github, Linkedin } from "./icons/SocialIcons";

export default function Footer() {
  return (
    <footer style={{background:"var(--bg)",borderTop:"1px solid var(--bdr)",padding:"2rem 1.5rem",textAlign:"center"}}>
      <div style={{fontFamily:"var(--ff-d)",fontWeight:700,fontSize:"1.15rem",color:"var(--cyan)",marginBottom:".45rem",letterSpacing:".12em"}}>MU.dev</div>
      <div style={{color:"var(--mu)",fontSize:".78rem",letterSpacing:".06em"}}>
        © 2026 Muhammad Usman · MERN Stack Developer · Layyah, Pakistan
      </div>
      <div style={{marginTop:".8rem",display:"flex",justifyContent:"center",gap:"1.2rem"}}>
        <a href="https://github.com/usmanali56" target="_blank" rel="noopener noreferrer" style={{color:"var(--mu)",transition:"color .2s"}} onMouseEnter={e=>e.currentTarget.style.color="var(--cyan)"} onMouseLeave={e=>e.currentTarget.style.color="var(--mu)"}><Github size={16}/></a>
        <a href="https://linkedin.com/in/muhammad-usman-1ba316374" target="_blank" rel="noopener noreferrer" style={{color:"var(--mu)",transition:"color .2s"}} onMouseEnter={e=>e.currentTarget.style.color="var(--cyan)"} onMouseLeave={e=>e.currentTarget.style.color="var(--mu)"}><Linkedin size={16}/></a>
        <a href="mailto:alimuhammadusman464@gmail.com" style={{color:"var(--mu)",transition:"color .2s"}} onMouseEnter={e=>e.currentTarget.style.color="var(--cyan)"} onMouseLeave={e=>e.currentTarget.style.color="var(--mu)"}><Mail size={16}/></a>
      </div>
    </footer>
  );
}
