/*
 * Main application component for the Medical Management System
 */

import React from 'react';

function App() {
  const services = [
    { title: 'Appointments', description: 'Schedule and manage patient visits', icon: '📅', count: '12 today' },
    { title: 'Patient Records', description: 'Access medical histories and reports', icon: '📋', count: '248 records' },
    { title: 'Medications', description: 'Review prescriptions and reminders', icon: '💊', count: '8 due soon' },
  ];

  const viewDashboard = () => {
    document.querySelector('#services')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <main className="app-shell">
      <header className="hero">
        <div className="hero-content">
          <p className="eyebrow"><span aria-hidden="true">●</span> Medical Management System</p>
          <h1>Better care starts with better coordination.</h1>
          <p className="hero-copy">
            Manage appointments, patient information, and medications from one secure place.
          </p>
          <div className="hero-actions">
            <button className="primary-button" type="button" onClick={viewDashboard}>View dashboard <span aria-hidden="true">→</span></button>
            <span className="status"><span aria-hidden="true">✓</span> System operational</span>
          </div>
        </div>

        <aside className="hero-summary" aria-label="Daily overview">
          <p>Today’s overview</p>
          <strong>12</strong>
          <span>appointments</span>
          <div className="summary-footer"><i /> Next: 09:30 AM</div>
        </aside>
      </header>

      <section className="services" id="services" aria-label="Medical services">
        {services.map((service) => (
          <article className="service-card" key={service.title} tabIndex="0">
            <div className="service-heading">
              <span className="service-icon" aria-hidden="true">{service.icon}</span>
              <span className="service-count">{service.count}</span>
            </div>
            <div>
              <h2>{service.title}</h2>
              <p>{service.description}</p>
            </div>
            <button type="button" className="card-link" aria-label={`Open ${service.title}`}><span aria-hidden="true">→</span></button>
          </article>
        ))}
      </section>

      <style>{`
        :root { color-scheme: light; }
        * { box-sizing: border-box; }
        body { margin: 0; background: #f4f8f7; color: #17332d; font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif; }
        button { font: inherit; }
        .app-shell { min-height: 100vh; padding: clamp(20px, 5vw, 64px); }
        .hero { max-width: 1100px; min-height: 390px; margin: 0 auto; padding: clamp(32px, 6vw, 64px); display: flex; align-items: center; justify-content: space-between; gap: 48px; background: linear-gradient(135deg, #e1f3ef 0%, #f1f8f6 68%, #e7f4f1 100%); border: 1px solid #d3e8e3; border-radius: 28px; box-shadow: 0 20px 50px rgba(33, 91, 79, .08); }
        .hero-content { max-width: 650px; }
        .eyebrow { margin: 0 0 16px; color: #287668; font-weight: 800; letter-spacing: .1em; text-transform: uppercase; font-size: 12px; }
        .eyebrow span { display: inline-block; margin-right: 7px; color: #42a58f; font-size: 9px; }
        h1 { margin: 0; max-width: 680px; font-size: clamp(40px, 6vw, 68px); line-height: 1.02; letter-spacing: -.045em; }
        .hero-copy { max-width: 560px; margin: 20px 0 0; color: #4e6962; font-size: clamp(16px, 2vw, 19px); line-height: 1.6; }
        .hero-actions { display: flex; align-items: center; gap: 18px; margin-top: 28px; }
        .primary-button { border: 0; border-radius: 12px; padding: 14px 18px; background: #287668; color: white; font-weight: 750; cursor: pointer; box-shadow: 0 10px 24px rgba(40, 118, 104, .18); transition: transform .2s, background .2s, box-shadow .2s; }
        .primary-button span { display: inline-block; margin-left: 8px; transition: transform .2s; }
        .primary-button:hover { background: #1f6256; transform: translateY(-2px); box-shadow: 0 14px 28px rgba(40, 118, 104, .22); }
        .primary-button:hover span { transform: translateX(3px); }
        .primary-button:focus-visible, .card-link:focus-visible, .service-card:focus-visible { outline: 3px solid rgba(40, 118, 104, .28); outline-offset: 3px; }
        .status { color: #668079; font-size: 13px; font-weight: 700; }
        .status span { display: inline-grid; place-items: center; width: 20px; height: 20px; margin-right: 6px; border-radius: 50%; background: #d8eee8; color: #287668; }
        .hero-summary { width: 190px; flex: 0 0 190px; min-height: 230px; padding: 24px; display: flex; flex-direction: column; background: rgba(255, 255, 255, .82); border: 1px solid rgba(211, 232, 227, .9); border-radius: 20px; box-shadow: 0 16px 38px rgba(45, 93, 82, .1); backdrop-filter: blur(8px); }
        .hero-summary p { margin: 0 0 18px; color: #668079; font-size: 13px; font-weight: 800; }
        .hero-summary strong { font-size: 64px; line-height: 1; letter-spacing: -.06em; }
        .hero-summary > span { margin-top: 4px; color: #668079; }
        .summary-footer { margin-top: auto; padding-top: 16px; border-top: 1px solid #e1ebe8; color: #4e6962; font-size: 13px; font-weight: 700; }
        .summary-footer i { display: inline-block; width: 8px; height: 8px; margin-right: 7px; border-radius: 50%; background: #42a58f; box-shadow: 0 0 0 4px #e4f3ef; }
        .services { max-width: 1100px; margin: 24px auto 0; display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; scroll-margin-top: 24px; }
        .service-card { position: relative; min-height: 190px; padding: 22px; background: white; border: 1px solid #e1ebe8; border-radius: 18px; transition: transform .2s, border-color .2s, box-shadow .2s; }
        .service-card:hover { transform: translateY(-4px); border-color: #bfd8d2; box-shadow: 0 14px 32px rgba(38, 92, 79, .08); }
        .service-heading { display: flex; align-items: center; justify-content: space-between; margin-bottom: 18px; }
        .service-icon { display: grid; place-items: center; width: 48px; height: 48px; background: #eff7f5; border-radius: 12px; font-size: 24px; }
        .service-count { color: #668079; font-size: 12px; font-weight: 800; }
        h2 { margin: 2px 0 6px; font-size: 18px; }
        .service-card p { margin: 0; color: #668079; line-height: 1.5; }
        .card-link { position: absolute; right: 20px; bottom: 18px; width: 34px; height: 34px; border: 1px solid #dfeae7; border-radius: 50%; background: white; color: #287668; cursor: pointer; transition: background .2s, color .2s; }
        .card-link:hover { background: #287668; color: white; }
        @media (max-width: 800px) { .hero { align-items: flex-start; flex-direction: column; gap: 28px; } .hero-summary { width: 100%; min-height: 150px; } .hero-summary strong { font-size: 48px; } .services { grid-template-columns: 1fr; } }
        @media (max-width: 520px) { .app-shell { padding: 12px; } .hero { min-height: auto; padding: 28px 24px; border-radius: 20px; } h1 { font-size: 40px; } .hero-actions { align-items: flex-start; flex-direction: column; } }
      `}</style>
    </main>
  );
}

export default App;
