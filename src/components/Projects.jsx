import { ExternalLink } from "lucide-react";
import { Github } from "./icons/SocialIcons";
import { PROJECTS } from "../data/portfolioData";

export default function Projects() {
  return (
    <section id="projects" style={{background:"linear-gradient(180deg,var(--bg) 0%,var(--surf) 100%)"}}>
      <div className="inner">
        <div className="reveal">
          <div className="stitle">Featured <em>Projects</em></div>
          <div className="sline"/>
        </div>
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(310px,1fr))",gap:"1.4rem"}}>
          {PROJECTS.map((p,i) => (
            <div key={p.title} className="pc reveal" style={{"--ac":p.color,transitionDelay:`${i*.07}s`}}>
              {/* header */}
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:"1rem"}}>
                <div style={{display:"flex",alignItems:"center",gap:".75rem"}}>
                  <div style={{width:50,height:50,borderRadius:13,background:`${p.color}18`,border:`1px solid ${p.color}30`,display:"flex",alignItems:"center",justifyContent:"center"}}>
                    <p.Icon size={24} color={p.color} strokeWidth={2} />
                  </div>
                  <h3 style={{fontFamily:"var(--ff-h)",fontWeight:700,fontSize:"1.05rem",letterSpacing:".02em"}}>{p.title}</h3>
                </div>
                <a href="https://github.com/usmanali56" target="_blank" rel="noopener noreferrer"
                  style={{color:"var(--mu)",transition:"color .2s",marginTop:4}}
                  onMouseEnter={e=>e.currentTarget.style.color=p.color}
                  onMouseLeave={e=>e.currentTarget.style.color="var(--mu)"}>
                  <ExternalLink size={15}/>
                </a>
              </div>
              {/* desc */}
              <p style={{color:"var(--mu)",fontSize:".86rem",lineHeight:1.75,marginBottom:"1.4rem"}}>{p.desc}</p>
              {/* tags */}
              <div style={{display:"flex",flexWrap:"wrap",gap:".38rem",marginBottom:"1.4rem"}}>
                {p.stack.map(s => (
                  <span key={s} style={{background:`${p.color}10`,border:`1px solid ${p.color}30`,color:p.color,padding:".18rem .6rem",borderRadius:20,fontSize:".73rem",fontWeight:500}}>{s}</span>
                ))}
              </div>
              {/* github */}
              <div style={{paddingTop:".9rem",borderTop:"1px solid rgba(255,255,255,.05)"}}>
                <a href="https://github.com/usmanali56" target="_blank" rel="noopener noreferrer"
                  style={{display:"flex",alignItems:"center",gap:".45rem",color:"var(--mu)",fontSize:".78rem",textDecoration:"none",transition:"color .2s"}}
                  onMouseEnter={e=>e.currentTarget.style.color=p.color}
                  onMouseLeave={e=>e.currentTarget.style.color="var(--mu)"}>
                  <Github size={13}/> github.com/usmanali56
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
