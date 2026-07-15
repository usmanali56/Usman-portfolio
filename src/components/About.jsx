import { MapPin, Mail, Phone, BookOpen, Code2, User } from "lucide-react";

const INFO_ROWS = [
  { icon:<MapPin size={15}/>,   label:"Location", val:"Layyah, Punjab, Pakistan" },
  { icon:<Mail size={15}/>,     label:"Email",    val:"alimuhammadusman464@gmail.com" },
  { icon:<Phone size={15}/>,    label:"Phone",    val:"(+92) 325-634-9106" },
  { icon:<BookOpen size={15}/>, label:"Study",    val:"BS-CS · Thal University Bhakkar" },
  { icon:<Code2 size={15}/>,    label:"Cert",     val:"NAVTTC Full Stack Development" },
];

const SOFT_SKILLS = ["Problem Solving","Team Collaboration","Communication","Fast Learner","Time Management","Adaptability"];
const LANGUAGES = [["Urdu","C1","var(--cyan)"],["English","B1","var(--pu)"],["Punjabi / Saraiki","Native","var(--gr)"]];

export default function About() {
  return (
    <section id="about" style={{background:"linear-gradient(180deg,var(--bg) 0%,var(--surf) 100%)"}}>
      <div className="inner">
        <div className="reveal">
          <div className="stitle">About <em>Me</em></div>
          <div className="sline"/>
        </div>

        <div className="two">
          {/* left */}
          <div className="reveal from-l">
            {/* avatar */}
            <div style={{width:180,height:180,margin:"0 auto 2rem",position:"relative"}}>
              <div style={{width:"100%",height:"100%",borderRadius:"50%",background:"linear-gradient(135deg,rgba(0,212,255,.18),rgba(168,85,247,.18))",border:"2px solid var(--bdr)",display:"flex",alignItems:"center",justifyContent:"center",backdropFilter:"blur(10px)"}}>

                <User size={72} color="var(--cyan)" strokeWidth={1.5} />
              </div>
              {/* orbit ring */}
              <div style={{position:"absolute",inset:-22,borderRadius:"50%",border:"1px dashed rgba(0,212,255,.28)"}}>
                <div style={{position:"absolute",width:12,height:12,background:"var(--cyan)",borderRadius:"50%",top:"50%",left:-6,marginTop:-6,animation:"orbitDot 5s linear infinite",boxShadow:"0 0 10px var(--cyan)"}}/>
              </div>
              <div style={{position:"absolute",inset:-42,borderRadius:"50%",border:"1px dashed rgba(168,85,247,.18)"}}>
                <div style={{position:"absolute",width:8,height:8,background:"var(--pu)",borderRadius:"50%",top:"50%",left:-4,marginTop:-4,animation:"orbitDot 9s linear infinite reverse",boxShadow:"0 0 8px var(--pu)"}}/>
              </div>
            </div>

            {/* info rows */}
            {INFO_ROWS.map(it => (
              <div key={it.label} style={{display:"flex",alignItems:"flex-start",gap:"1rem",padding:".75rem 0",borderBottom:"1px solid rgba(255,255,255,.05)"}}>
                <div style={{color:"var(--cyan)",marginTop:2,flexShrink:0}}>{it.icon}</div>
                <div>
                  <div style={{color:"var(--mu)",fontSize:".7rem",textTransform:"uppercase",letterSpacing:".1em",marginBottom:".1rem"}}>{it.label}</div>
                  <div style={{color:"var(--txt)",fontSize:".88rem"}}>{it.val}</div>
                </div>
              </div>
            ))}
          </div>

          {/* right */}
          <div className="reveal from-r">
            <h3 style={{fontFamily:"var(--ff-h)",fontSize:"1.75rem",fontWeight:700,marginBottom:"1.4rem",lineHeight:1.3}}>
              Full Stack Developer &amp;<br/>
              <span style={{color:"var(--cyan)"}}>Problem Solver</span>
            </h3>
            <p style={{color:"var(--mu)",lineHeight:1.9,marginBottom:"1.4rem"}}>
              Motivated MERN Stack Developer with hands-on experience building full-stack web applications using MongoDB, Express.js, React.js, and Node.js. Proficient in developing responsive, user-friendly web interfaces with clean backend API architecture.
            </p>
            <p style={{color:"var(--mu)",lineHeight:1.9,marginBottom:"2rem"}}>
              Passionate about building scalable, real-world applications and continuously expanding technical skills through self-driven learning and collaborative projects.
            </p>

            {/* soft skills */}
            <div style={{marginBottom:"2rem"}}>
              <div style={{color:"var(--mu)",fontSize:".75rem",textTransform:"uppercase",letterSpacing:".1em",marginBottom:".75rem"}}>Soft Skills</div>
              <div style={{display:"flex",flexWrap:"wrap",gap:".5rem"}}>
                {SOFT_SKILLS.map(s => (
                  <span key={s} className="stag" style={{background:"rgba(255,255,255,.04)",border:"1px solid rgba(255,255,255,.09)",color:"var(--txt)"}}>{s}</span>
                ))}
              </div>
            </div>

            {/* languages */}
            <div>
              <div style={{color:"var(--mu)",fontSize:".75rem",textTransform:"uppercase",letterSpacing:".1em",marginBottom:".75rem"}}>Languages</div>
              <div style={{display:"flex",gap:".75rem",flexWrap:"wrap"}}>
                {LANGUAGES.map(([lang,lvl,c]) => (
                  <div key={lang} style={{background:"rgba(255,255,255,.04)",border:`1px solid rgba(255,255,255,.09)`,borderRadius:10,padding:".45rem .9rem",textAlign:"center"}}>
                    <div style={{fontSize:".85rem",fontWeight:600}}>{lang}</div>
                    <div style={{color:c,fontSize:".7rem",marginTop:2}}>{lvl}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
