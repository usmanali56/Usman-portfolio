import { BookOpen, Award } from "lucide-react";
import { CERTS } from "../data/portfolioData";

const COURSEWORK = ["DSA","OOP","Web Technologies","Database Systems","Software Eng.","Networks","OS"];

export default function Education() {
  return (
    <section id="education" style={{background:"var(--bg)"}}>
      <div className="inner">
        <div className="reveal">
          <div className="stitle">Education & <em>Certifications</em></div>
          <div className="sline"/>
        </div>

        <div className="two">
          {/* education */}
          <div className="reveal from-l">
            <h4 style={{fontFamily:"var(--ff-h)",fontWeight:700,fontSize:"1.15rem",color:"var(--mu)",textTransform:"uppercase",letterSpacing:".1em",marginBottom:"2rem",display:"flex",alignItems:"center",gap:".5rem"}}>
              <BookOpen size={17} color="var(--cyan)"/>Education
            </h4>
            <div className="tl">
              <div className="tl-line"/>
              <div className="tl-dot" style={{top:8}}/>
              <div className="gc" style={{padding:"1.55rem"}}>
                <div style={{fontFamily:"var(--ff-h)",fontWeight:700,fontSize:"1.05rem",marginBottom:".3rem"}}>Bachelor of Science in Computer Science</div>
                <div style={{color:"var(--cyan)",fontSize:".88rem",marginBottom:".4rem"}}>Thal University Bhakkar</div>
                <div style={{color:"var(--mu)",fontSize:".78rem",marginBottom:"1rem"}}>2022 – Present · HEC Recognised · Punjab, Pakistan</div>
                <div style={{color:"var(--mu)",fontSize:".7rem",letterSpacing:".08em",textTransform:"uppercase",marginBottom:".5rem"}}>Relevant Coursework</div>
                <div style={{display:"flex",flexWrap:"wrap",gap:".4rem"}}>
                  {COURSEWORK.map(c => (
                    <span key={c} style={{background:"rgba(255,255,255,.04)",border:"1px solid rgba(255,255,255,.08)",borderRadius:6,padding:".18rem .5rem",fontSize:".72rem",color:"var(--mu)"}}>{c}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* certs + activities */}
          <div className="reveal from-r">
            <h4 style={{fontFamily:"var(--ff-h)",fontWeight:700,fontSize:"1.15rem",color:"var(--mu)",textTransform:"uppercase",letterSpacing:".1em",marginBottom:"2rem",display:"flex",alignItems:"center",gap:".5rem"}}>
              <Award size={17} color="var(--cyan)"/>Certifications & Activities
            </h4>
            <div style={{display:"flex",flexDirection:"column",gap:"1.1rem"}}>
              {CERTS.map(it => (
                <div key={it.title} className="gc" style={{padding:"1.35rem"}}>
                  <div style={{display:"flex",gap:".9rem",alignItems:"flex-start"}}>
                    <div style={{width:46,height:46,borderRadius:12,background:`${it.color.replace("var(--","rgba(").replace(")",",.12)")}`,border:`1px solid ${it.cg}`,flexShrink:0,display:"flex",alignItems:"center",justifyContent:"center"}}>
                      <it.Icon size={22} color={it.color} strokeWidth={2} />
                    </div>
                    <div>
                      <div style={{fontFamily:"var(--ff-h)",fontWeight:700,fontSize:".98rem",marginBottom:".25rem"}}>{it.title}</div>
                      <div style={{color:it.color,fontSize:".82rem",marginBottom:".25rem"}}>{it.sub}</div>
                      <div style={{color:"var(--mu)",fontSize:".78rem",lineHeight:1.55}}>{it.desc}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
