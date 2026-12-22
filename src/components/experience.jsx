import React from "react";
import logoTec from "../images/logos/logotec.png";
import logoPoderJudicial from "../images/logos/poderjudicial-Photoroom.png";
import { FIRST_FACTORY_LOGO } from "../utils/brandLogos";

const experiences = [
  {
    id: "first-factory",
    role: "Software Engineer",
    company: "First Factory",
    companyUrl: "https://firstfactory.com",
    period: "Present",
    current: true,
    logos: [{ src: FIRST_FACTORY_LOGO, alt: "First Factory", dark: true }],
    description:
      "Nearshore software development company delivering AI, cloud and full-stack solutions for U.S. clients. I work in client-dedicated engineering teams, building and maintaining production software.",
    tags: []
  },
  {
    id: "itcr-poder-judicial",
    role: "AI Engineer",
    company: "ITCR / Poder Judicial Costa Rica",
    period: "2025",
    logos: [
      { src: logoTec, alt: "TEC Costa Rica" },
      { src: logoPoderJudicial, alt: "Poder Judicial Costa Rica" }
    ],
    description:
      "Built and deployed real-time AI security modules for facial anti-spoofing and weapon detection, tested as a proof-of-concept with Costa Rica's Judicial Branch. Sub-100 ms latency and 90%+ accuracy.",
    tags: ["Python", "FaceNet", "YOLOv8", "OpenCV", "Computer Vision"]
  },
  {
    id: "freelance",
    role: "Freelance Software Developer — AI, Web & VR",
    company: "Independent",
    period: "",
    logos: [],
    description:
      "Delivered 7+ commercial websites that are live today, private LLM systems for document analysis, and Unity games for PC, mobile and VR. Worked directly with clients from requirements to deployment.",
    tags: ["React / Next.js", "Supabase", "LLMs / RAG", "Unity 3D", "C#"]
  }
];

const logoChip = (logo) => (
  <span
    key={logo.alt}
    style={{
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      height: "44px",
      padding: "0 14px",
      borderRadius: "10px",
      background: logo.dark ? "#0b1a2b" : "#ffffff",
      border: logo.dark ? "none" : "1px solid #e5e9f0"
    }}
  >
    <img
      src={logo.src}
      alt={logo.alt}
      style={{ height: logo.dark ? "14px" : "30px", width: "auto", objectFit: "contain" }}
    />
  </span>
);

const Experience = () => (
  <section id="experience" className="about-mf sect-pt4 route">
    <div className="container">
      <div className="row">
        <div className="col-sm-12">
          <div className="title-box text-center">
            <h3 className="title-a">Experience</h3>
            <div className="line-mf"></div>
          </div>
        </div>
      </div>
      <div className="row">
        <div className="col-sm-12">
          <div className="box-shadow-full" style={{ padding: "2.5rem 2rem" }}>
            {experiences.map((exp, i) => (
              <div
                key={exp.id}
                style={{
                  position: "relative",
                  paddingLeft: "28px",
                  paddingBottom: i === experiences.length - 1 ? 0 : "32px",
                  marginBottom: i === experiences.length - 1 ? 0 : "32px",
                  borderBottom: i === experiences.length - 1 ? "none" : "1px solid #edf0f4"
                }}
              >
                <span
                  aria-hidden="true"
                  style={{
                    position: "absolute",
                    left: 0,
                    top: "8px",
                    width: "12px",
                    height: "12px",
                    borderRadius: "50%",
                    background: exp.current ? "#0078ff" : "#b8c4d4",
                    boxShadow: exp.current ? "0 0 0 4px rgba(0,120,255,0.15)" : "none"
                  }}
                />
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "flex-start",
                    flexWrap: "wrap",
                    gap: "14px"
                  }}
                >
                  <div>
                    <h5 style={{ margin: "0 0 4px 0", color: "#1a2433", fontWeight: 700 }}>
                      {exp.role}
                    </h5>
                    <div style={{ color: "#0078ff", fontWeight: 600, fontSize: "0.98em" }}>
                      {exp.companyUrl ? (
                        <a href={exp.companyUrl} target="_blank" rel="noopener noreferrer" style={{ color: "#0078ff" }}>
                          {exp.company}
                        </a>
                      ) : (
                        exp.company
                      )}
                      {exp.period && (
                        <span style={{ color: "#6b7785", fontWeight: 500 }}> · {exp.period}</span>
                      )}
                      {exp.current && (
                        <span
                          style={{
                            marginLeft: "10px",
                            display: "inline-block",
                            background: "#e6f2ff",
                            color: "#0066cc",
                            borderRadius: "12px",
                            padding: "2px 10px",
                            fontSize: "0.78em",
                            fontWeight: 600,
                            verticalAlign: "middle"
                          }}
                        >
                          Current
                        </span>
                      )}
                    </div>
                  </div>
                  {exp.logos.length > 0 && (
                    <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
                      {exp.logos.map(logoChip)}
                    </div>
                  )}
                </div>
                <p style={{ margin: "14px 0 0 0", color: "#4a5563", fontSize: "0.95em", lineHeight: 1.65 }}>
                  {exp.description}
                </p>
                {exp.tags.length > 0 && (
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginTop: "14px" }}>
                    {exp.tags.map((tag) => (
                      <span
                        key={tag}
                        style={{
                          background: "#f1f4f8",
                          color: "#334155",
                          borderRadius: "14px",
                          padding: "4px 12px",
                          fontSize: "0.85em",
                          fontWeight: 500
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default Experience;
