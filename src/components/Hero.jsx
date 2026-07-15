import React from "react";
import { Mail, ChevronDown, Layers } from "lucide-react";
import heroImg from "../assets/hero.png"; // <-- Apna image path check kar lein

export default function Hero({ canvasRef, typedText, goto }) {
  return (
    <section
      id="home"
      style={{
        position: "relative",
        overflow: "hidden",
        background: "var(--bg)",
        padding: 0,
      }}
    >
      {/* Dynamic CSS styles for responsiveness */}
      <style>{`
        /* Desktop Default Styles */
        .hero-inner-container {
          display: flex;
          flex-direction: row;
          align-items: center;
          justify-content: space-between;
          gap: 4rem;
          min-height: 100vh;
          padding-top: 5rem;
          padding-bottom: 4rem;
          padding-left: 1.2rem; /* Laptop par content ko mazeed left par shift kiya */
          padding-right: 1.5rem;
          box-sizing: border-box;
          max-width: 1400px; /* Layout ko extra wide screen par zyada phailne se rokne ke liye */
          margin: 0 auto;
        }
        .hero-text-side {
          flex: 1.1; /* Text content ko screen ke left edge ke kareeb rakhne ke liye thoda barhaya */
          min-width: 320px;
          text-align: left;
        }
        .hero-image-side {
          flex: 0.9;
          display: flex;
          justify-content: center;
          align-items: center;
          width: 100%;
        }
        .hero-img-wrapper {
          width: 380px;
          height: 380px;
          min-width: 380px;
          min-height: 380px;
          border-radius: 50%;
          overflow: hidden;
          border: 6px solid rgba(0,212,255,.3);
          box-shadow: 0 0 40px rgba(0,212,255,.35);
          animation: float 4s ease-in-out infinite;
        }

        /* Mobile Screen Styles (<= 768px) */
        @media (max-width: 768px) {
          .hero-inner-container {
            flex-direction: column-reverse; /* Profile pic top par, text niche */
            gap: 2.5rem;
            padding-top: 7rem;
            padding-left: 3rem !important; /* Mobile par content right push rahega */
            padding-right: 1.5rem;
          }
          .hero-text-side {
            min-width: 100%;
            text-align: left;
          }
          .hero-img-wrapper {
            width: 250px !important;
            height: 250px !important;
            min-width: 250px !important;
            min-height: 250px !important;
          }
          .hero-image-side {
            justify-content: flex-start; /* Mobile pic text alignment ke mutabiq pushed */
          }
        }
      `}</style>

      {/* Background Canvas */}
      <canvas
        ref={canvasRef}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          opacity: 0.65,
          pointerEvents: "none",
        }}
      />

      {/* Ambient Orbs */}
      <div
        className="orb-1"
        style={{
          position: "absolute",
          top: "18%",
          left: "8%",
          width: 460,
          height: 460,
          background:
            "radial-gradient(circle, rgba(0,212,255,.055) 0%, transparent 68%)",
          borderRadius: "50%",
          pointerEvents: "none",
        }}
      />

      <div
        className="orb-2"
        style={{
          position: "absolute",
          bottom: "15%",
          right: "6%",
          width: 540,
          height: 540,
          background:
            "radial-gradient(circle, rgba(168,85,247,.055) 0%, transparent 68%)",
          borderRadius: "50%",
          pointerEvents: "none",
        }}
      />

      {/* Main Content */}
      <div className="inner hero-inner-container" style={{ position: "relative", zIndex: 1 }}>
        
        {/* LEFT SIDE (TEXT CONTENT) */}
        <div className="hero-text-side">
          {/* Status Badge */}
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: ".5rem",
              background: "rgba(16,185,129,.1)",
              border: "1px solid rgba(16,185,129,.3)",
              borderRadius: "20px",
              padding: ".38rem .95rem",
              marginBottom: "1.6rem",
              width: "fit-content",
              animation: "fadeUp .8s ease both",
            }}
          >
            <div
              style={{
                width: 8,
                height: 8,
                background: "#10b981",
                borderRadius: "50%",
                boxShadow: "0 0 10px #10b981",
                animation: "blink 1.6s ease-in-out infinite",
              }}
            />
            <span
              style={{
                color: "#10b981",
                fontFamily: "var(--ff-h)",
                fontWeight: 600,
                fontSize: ".82rem",
                letterSpacing: ".12em",
              }}
            >
              OPEN TO NEW OPPORTUNITIES
            </span>
          </div>

          {/* Greeting */}
          <div
            style={{
              marginBottom: "1rem",
              animation: "fadeUp .8s ease .18s both",
            }}
          >
            <span
              style={{
                fontFamily: "var(--ff-b)",
                color: "var(--mu)",
                fontSize: "1rem",
                letterSpacing: ".22em",
                textTransform: "uppercase",
                display: "block",
                marginBottom: ".5rem",
              }}
            >
              Hello, I'm
            </span>

            <h1
              style={{
                fontFamily: "var(--ff-d)",
                fontWeight: 900,
                fontSize: "clamp(2.4rem, 6.5vw, 5.2rem)",
                color: "#fff",
                letterSpacing: ".04em",
                lineHeight: 1.05,
                cursor: "default",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.animation =
                  "glitch .6s steps(1) forwards";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.animation = "none";
              }}
            >
              MUHAMMAD
              <br />
              USMAN
            </h1>
          </div>

          {/* Typed Role */}
          <div
            style={{
              height: "2.6rem",
              marginBottom: "1.6rem",
              animation: "fadeUp .8s ease .36s both",
            }}
          >
            <span
              style={{
                fontFamily: "var(--ff-h)",
                fontSize: "clamp(1.1rem, 2.8vw, 1.55rem)",
                color: "var(--cyan)",
                fontWeight: 600,
                letterSpacing: ".03em",
              }}
            >
              {typedText}
              <span
                style={{
                  animation: "blink 1s step-end infinite",
                  color: "var(--cyan)",
                }}
              >
                ▌
              </span>
            </span>
          </div>

          {/* Bio */}
          <p
            style={{
              maxWidth: 560,
              lineHeight: 1.85,
              color: "var(--mu)",
              fontSize: "1rem",
              marginBottom: "2.6rem",
              animation: "fadeUp .8s ease .54s both",
              marginLeft: "0",
              marginRight: "auto",
            }}
          >
            MERN Stack Developer certified by NAVTTC with hands-on experience
            building scalable full-stack web applications. Currently pursuing
            BS-CS at Thal University Bhakkar.
          </p>

          {/* Buttons */}
          <div
            className="hero-btns"
            style={{
              display: "flex",
              gap: "1rem",
              flexWrap: "wrap",
              justifyContent: "flex-start",
              animation: "fadeUp .8s ease .72s both",
            }}
          >
            <button className="btn-p" onClick={() => goto("projects")}>
              <Layers size={15} />
              View Projects
            </button>

            <a
              href="mailto:alimuhammadusman464@gmail.com"
              className="btn-o"
            >
              <Mail size={15} />
              Contact Me
            </a>
          </div>

          {/* Stats */}
          <div
            className="stats-row"
            style={{
              display: "flex",
              gap: "3rem",
              marginTop: "4rem",
              flexWrap: "wrap",
              justifyContent: "flex-start",
              animation: "fadeUp .8s ease .9s both",
            }}
          >
            {[
              ["8+", "Projects Built"],
              ["2+", "Years Learning"],
              ["MERN", "Stack Expert"],
            ].map(([n, l]) => (
              <div key={l} style={{ textAlign: "left" }}>
                <div
                  style={{
                    fontFamily: "var(--ff-d)",
                    fontWeight: 700,
                    fontSize: "1.9rem",
                    color: "var(--cyan)",
                  }}
                >
                  {n}
                </div>

                <div
                  style={{
                    color: "var(--mu)",
                    fontSize: ".75rem",
                    letterSpacing: ".12em",
                    textTransform: "uppercase",
                    marginTop: ".3rem",
                  }}
                >
                  {l}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT SIDE (IMAGE) */}
        <div className="hero-image-side">
          <div className="hero-img-wrapper">
            <img
              src={heroImg}
              alt="Muhammad Usman"
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                display: "block"
              }}
            />
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div
        style={{
          position: "absolute",
          bottom: "2rem",
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: ".4rem",
          animation: "float 2.2s ease-in-out infinite",
        }}
      >
        <span
          style={{
            color: "var(--mu)",
            fontSize: ".7rem",
            letterSpacing: ".18em",
            textTransform: "uppercase",
          }}
        >
          scroll
        </span>
        <ChevronDown size={17} color="var(--cyan)" />
      </div>
    </section>
  );
}