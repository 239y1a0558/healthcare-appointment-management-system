import React from 'react';
import '../App.css';
import AuthenticateCard from './AuthenticateCard';

const Home = ({ onAuthenticated }) => {
  return (
    <div className="home-shell">
      {/* HERO SECTION */}
      <section className="hero-section">
        <div className="hero-inner">
          {/* LEFT: Title, subtitle, stats */}
          <div>
            <div className="hero-left-header">
              <div className="hero-logo-text">
                <span className="logo-mark">+</span>
                <span className="logo-text">CareConnect</span>
              </div>
              <span className="hero-badge">Unified Portal</span>
            </div>

            <h1 className="hero-title">
              Smart
              <span className="hero-highlight"> healthcare workflows</span>
              <br />
              for patients, doctors & reception.
            </h1>

            <p className="hero-subtitle">
              A modern portal inspired by hospital dashboards: book visits, add notes,
              view records, and coordinate appointments across roles.
            </p>

            <div className="hero-cta-row">
              <button
                className="btn"
                onClick={() => {
                  /* scroll to login on small screens */
                  const el = document.getElementById('login-panel');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                Get started
              </button>
              <span className="hero-cta-secondary">
                Explore role-based dashboards
              </span>
            </div>

            <div className="hero-stat-row">
              <div className="hero-stat">
                <div className="hero-stat-label">Daily appointments</div>
                <div className="hero-stat-value">120+</div>
              </div>
              <div className="hero-stat">
                <div className="hero-stat-label">Avg. wait time</div>
                <div className="hero-stat-value">8 min</div>
              </div>
              <div className="hero-stat">
                <div className="hero-stat-label">Clinics onboarded</div>
                <div className="hero-stat-value">35</div>
              </div>
            </div>
          </div>

          {/* RIGHT: Login + mini illustration */}
          <div className="hero-right">
            <div id="login-panel">
              <AuthenticateCard onAuthenticated={onAuthenticated} />
            </div>

            <div className="hero-illustration-card">
              <div className="hero-illustration-thumb">
                {/* use 1.webp from public */}
                <img src={`${process.env.PUBLIC_URL}/1.webp`} alt="Dashboard preview" />
              </div>
              <div className="hero-illustration-text">
                <div className="hero-illustration-title">
                  Live clinic overview
                </div>
                <div className="hero-illustration-sub">
                  Snapshot of appointments, patient flow, and doctor workload in one
                  glance, similar to a professional dashboard.
                </div>
              </div>
            </div>

            <p className="hero-meta">
              Designed for real-world hospital use cases, not just a simple demo page.
            </p>
          </div>
        </div>
      </section>

      {/* FEATURES SECTION BELOW HERO */}
      <section className="features-section">
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-title">Patient journey</div>
            <p className="feature-text">
              Patients can book appointments, track upcoming visits, and view their
              medical history in a clean, organized dashboard.
            </p>
          </div>
          <div className="feature-card">
            <div className="feature-title">Doctor workspace</div>
            <p className="feature-text">
              Doctors see focused appointment lists, add medical notes, and access
              records with minimal clicks—designed around real clinical workflows.
            </p>
          </div>
          <div className="feature-card">
            <div className="feature-title">Reception control center</div>
            <p className="feature-text">
              Receptionists manage all appointments, reschedule with ease, and keep the
              entire day&apos;s schedule running smoothly.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;