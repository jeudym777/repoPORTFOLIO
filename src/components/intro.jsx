import React from "react";
import "./stars.scss";
import fotoPerfil from "../img/FotoPerfilYeudiPortafolio.jpg";

const Intro = () => {
  const handleScrollToSection = (e, sectionId) => {
    e.preventDefault();
    const targetElement = document.getElementById(sectionId);
    if (targetElement) {
      const nav = document.querySelector("nav");
      const navHeight = nav ? nav.offsetHeight : 80;
      const targetPosition = targetElement.offsetTop - navHeight + 5;
      window.scrollTo({
        top: targetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <div id="home" className="intro route bg-image background">
      <div id="stars" />
      <div id="stars2" />
      <div id="stars3" />
      <div className="intro-content display-table">
        <div className="table-cell">
          <div className="container" style={{ display: 'flex', alignItems: 'center', gap: '32px', flexWrap: 'wrap', justifyContent: 'center' }}>
            <img
              src={fotoPerfil}
              alt="Yeudi Martínez Sánchez, Software Engineer"
              style={{
                width: 260,
                height: 260,
                objectFit: 'cover',
                objectPosition: 'center top',
                borderRadius: '50%',
                boxShadow: '0 6px 25px rgba(0,0,0,0.3)',
                background: '#eee',
              }}
            />
            <div style={{ textAlign: 'center', maxWidth: '700px' }}>
              <p style={{
                display: 'inline-block',
                margin: '0 0 14px 0',
                padding: '6px 16px',
                borderRadius: '20px',
                background: 'rgba(79, 195, 247, 0.12)',
                border: '1px solid rgba(79, 195, 247, 0.35)',
                color: '#e2f4fd',
                fontSize: '0.95rem',
                fontWeight: 600,
                letterSpacing: '0.3px'
              }}>
                Software Engineer at First Factory
              </p>
              <h1 className="intro-title mb-2" style={{ fontSize: 'clamp(2.1rem, 6vw, 2.9rem)', lineHeight: 1.15 }}>
                Yeudi Martínez Sánchez
              </h1>
              <p style={{ color: '#ffffff', fontSize: '1.35rem', fontWeight: 600, lineHeight: 1.35, margin: '0 0 14px 0' }}>
                Custom AI & Software Solutions for Businesses
              </p>
              <p className="intro-subtitle mb-3" style={{ 
                fontSize: '1.15rem', 
                color: '#4fc3f7', 
                fontWeight: 500,
                letterSpacing: '0.5px'
              }}>
                Computer Vision • Automation • Web Platforms • VR
              </p>
              <p style={{ 
                color: '#cbd5e1', 
                fontSize: '1.05rem', 
                lineHeight: 1.7,
                marginBottom: '25px'
              }}>
                I help companies build production-ready AI systems and high-performance web applications — from concept to deployment.
              </p>
              <div style={{ display: 'flex', gap: '15px', justifyContent: 'center', flexWrap: 'wrap' }}>
                <a
                  className="btn btn-primary px-4"
                  href="#work"
                  onClick={(e) => handleScrollToSection(e, "work")}
                  role="button"
                  style={{ 
                    fontSize: '1.05rem', 
                    padding: '12px 28px',
                    fontWeight: 600
                  }}
                >
                  See My Work
                </a>
                <a
                  className="btn btn-outline-light px-4"
                  href="#contact"
                  onClick={(e) => handleScrollToSection(e, "contact")}
                  role="button"
                  style={{ 
                    fontSize: '1rem', 
                    padding: '12px 28px'
                  }}
                >
                  Contact Me
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Intro;
