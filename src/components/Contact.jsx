import { Mail, Phone, MapPin } from "lucide-react";
import { Github, Linkedin } from "./icons/SocialIcons";

const CONTACT_LINKS = [
  { icon:<Mail size={23}/>,     label:"Email",    href:"mailto:alimuhammadusman464@gmail.com", val:"alimuhammadusman464@gmail.com", hc:"#00d4ff", hcg:"rgba(0,212,255,.4)" },
  { icon:<Phone size={23}/>,    label:"Phone",    href:"tel:+923256349106",                   val:"(+92) 325-634-9106",             hc:"#10b981", hcg:"rgba(16,185,129,.4)" },
  { icon:<Github size={23}/>,   label:"GitHub",   href:"https://github.com/usmanali56",       val:"github.com/usmanali56",          hc:"#a855f7", hcg:"rgba(168,85,247,.4)" },
  { icon:<Linkedin size={23}/>, label:"LinkedIn", href:"https://linkedin.com/in/muhammad-usman-1ba316374", val:"linkedin.com/in/m-usman", hc:"#0a66c2", hcg:"rgba(10,102,194,.4)" },
  { icon:<MapPin size={23}/>,   label:"Location", href:"#",                                  val:"Layyah, Punjab, PK",             hc:"#ff6b35", hcg:"rgba(255,107,53,.4)" },
];

export default function Contact() {
  return (
    <section id="contact" style={{background:"linear-gradient(180deg,var(--bg) 0%,var(--surf) 100%)"}}>
      <div className="inner" style={{textAlign:"center"}}>
        <div className="reveal">
          <div className="stitle" style={{textAlign:"center"}}>Get In <em>Touch</em></div>
          <div className="sline" style={{margin:"0 auto 3rem"}}/>
        </div>
        <div className="reveal">
          <p style={{maxWidth:500,margin:"0 auto 3rem",color:"var(--mu)",lineHeight:1.9,fontSize:".98rem"}}>
            I'm currently open to new opportunities. Whether you have a project in mind, want to collaborate, or just want to connect — feel free to reach out!
          </p>
        </div>

        {/* contact icons */}
        <div className="contact-icons reveal" style={{display:"flex",justifyContent:"center",flexWrap:"wrap",gap:"2rem",marginBottom:"3rem"}}>
          {CONTACT_LINKS.map(c => (
            <a key={c.label} href={c.href} target="_blank" rel="noopener noreferrer"
              className="ci-wrap"
              style={{"--hc":c.hc,"--hc-g":c.hcg}}>
              <div className="ci">{c.icon}</div>
              <div>
                <div style={{color:"var(--txt)",fontSize:".83rem",fontWeight:600}}>{c.label}</div>
                <div style={{color:"var(--mu)",fontSize:".72rem",maxWidth:140,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{c.val}</div>
              </div>
            </a>
          ))}
        </div>

        <div className="reveal">
          <a href="mailto:alimuhammadusman464@gmail.com" className="btn-p">
            <Mail size={15}/>Say Hello
          </a>
        </div>
      </div>
    </section>
  );
}
