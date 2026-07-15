import { SKILLS } from "../data/portfolioData";

export default function Skills() {
  return (
    <section id="skills" style={{background:"var(--bg)"}}>
      <div className="inner">
        <div className="reveal">
          <div className="stitle">Technical <em>Skills</em></div>
          <div className="sline"/>
        </div>
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(290px,1fr))",gap:"1.4rem"}}>
          {SKILLS.map((s,i) => (
            <div key={s.cat} className="gc reveal" style={{padding:"1.75rem",transitionDelay:`${i*.08}s`}}>
              <div style={{display:"flex",alignItems:"center",gap:".8rem",marginBottom:"1.4rem"}}>
                <div style={{width:46,height:46,borderRadius:13,background:`${s.color}18`,border:`1px solid ${s.color}40`,display:"flex",alignItems:"center",justifyContent:"center"}}>
                  <s.Icon size={22} color={s.color} strokeWidth={2} />
                </div>
                <div>
                  <div style={{fontFamily:"var(--ff-h)",fontWeight:700,fontSize:"1.1rem",letterSpacing:".04em"}}>{s.cat}</div>
                  <div style={{width:28,height:2,background:s.color,borderRadius:1,marginTop:4}}/>
                </div>
              </div>
              <div style={{display:"flex",flexWrap:"wrap",gap:".45rem"}}>
                {s.items.map(item => (
                  <span key={item} className="stag" style={{background:`${s.color}0f`,border:`1px solid ${s.color}38`,color:s.color}}>{item}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
