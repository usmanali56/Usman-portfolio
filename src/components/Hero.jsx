import { Mail, ChevronDown, Layers } from "lucide-react";
import heroImg from "../assets/hero.png"; // <-- apni image ka path change kar dein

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
      <div
        className="inner"
        style={{
          position: "relative",
          zIndex: 1,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "4rem",
          minHeight: "100vh",
          paddingTop: "5rem",
          paddingBottom: "4rem",
          flexWrap: "wrap",
        }}
      >
        {/* LEFT SIDE */}
        <div style={{ flex: 1, minWidth: "320px" }}>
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
                fontSize: "clamp(2.4rem,6.5vw,5.2rem)",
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
                fontSize: "clamp(1.1rem,2.8vw,1.55rem)",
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
              animation: "fadeUp .8s ease .9s both",
            }}
          >
            {[
              ["8+", "Projects Built"],
              ["2+", "Years Learning"],
              ["MERN", "Stack Expert"],
            ].map(([n, l]) => (
              <div key={l}>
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

        {/* RIGHT SIDE IMAGE */}
        <div
          style={{
            flex: 1,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            minWidth: "320px",
          }}
        >
          <div
            style={{
              width: "380px",
              height: "380px",
              borderRadius: "50%",
              overflow: "hidden",
              border: "6px solid rgba(0,212,255,.3)",
              boxShadow: "0 0 40px rgba(0,212,255,.35)",
              animation: "float 4s ease-in-out infinite",
            }}
          >
            <img
              src={heroImg}
              alt="Muhammad Usman"
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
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