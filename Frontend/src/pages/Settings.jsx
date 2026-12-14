/*
  Settings page component
 */
import React, { useState } from "react";

const Settings = () => {
  const [activeSection, setActiveSection] = useState("profile");
  const [saved, setSaved] = useState(false);
  const [profile, setProfile] = useState({
    name: "",
    email: "",
    phone: "",
  });
  const [notifications, setNotifications] = useState({
    appointments: false,
    prescriptions: false,
    reports: false,
  });

  const handleSave = (event) => {
    event?.preventDefault();
    setSaved(true);
    window.setTimeout(() => setSaved(false), 2500);
  };

  const sections = [
    { id: "profile", label: "Profile", icon: "👤" },
    { id: "notifications", label: "Notifications", icon: "🔔" },
    { id: "security", label: "Security", icon: "🔒" },
  ];

  return (
    <main style={styles.page}>
      <header style={styles.header}>
        <div>
          <p style={styles.eyebrow}>Account</p>
          <h1 style={styles.title}>Settings</h1>
        </div>
        {saved && <div style={styles.saved}>✓ Changes saved</div>}
      </header>

      <div style={styles.layout}>
        <aside style={styles.sidebar} aria-label="Settings sections">
          {sections.map((section) => (
            <button
              key={section.id}
              type="button"
              onClick={() => setActiveSection(section.id)}
              style={
                activeSection === section.id
                  ? { ...styles.navButton, ...styles.navButtonActive }
                  : styles.navButton
              }
            >
              <span aria-hidden="true">{section.icon}</span>
              {section.label}
            </button>
          ))}
        </aside>

        <section style={styles.content}>
          {activeSection === "profile" && (
            <form onSubmit={handleSave}>
              <h2 style={styles.sectionTitle}>Profile information</h2>
              <p style={styles.description}>Update your personal and contact details.</p>
              <div style={styles.fieldGrid}>
                <label style={styles.field}>
                  <span style={styles.label}>Full name</span>
                  <input
                    style={styles.input}
                    value={profile.name}
                    onChange={(event) => setProfile({ ...profile, name: event.target.value })}
                  />
                </label>
                <label style={styles.field}>
                  <span style={styles.label}>Email address</span>
                  <input
                    type="email"
                    style={styles.input}
                    value={profile.email}
                    onChange={(event) => setProfile({ ...profile, email: event.target.value })}
                  />
                </label>
                <label style={styles.field}>
                  <span style={styles.label}>Phone number</span>
                  <input
                    type="tel"
                    style={styles.input}
                    value={profile.phone}
                    onChange={(event) => setProfile({ ...profile, phone: event.target.value })}
                  />
                </label>
              </div>
              <button type="submit" style={styles.primaryButton}>Save changes</button>
            </form>
          )}

          {activeSection === "notifications" && (
            <div>
              <h2 style={styles.sectionTitle}>Notification preferences</h2>
              <p style={styles.description}>Choose what you would like to be notified about.</p>
              {[
                ["appointments", "Appointment reminders", "Reminders before upcoming appointments."],
                ["prescriptions", "Prescription updates", "Alerts when prescriptions are created or changed."],
                ["reports", "Lab and medical reports", "Notifications when new reports are available."],
              ].map(([key, title, description]) => (
                <div key={key} style={styles.toggleRow}>
                  <div>
                    <strong style={styles.toggleTitle}>{title}</strong>
                    <p style={styles.toggleDescription}>{description}</p>
                  </div>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={notifications[key]}
                    aria-label={title}
                    onClick={() => setNotifications({ ...notifications, [key]: !notifications[key] })}
                    style={notifications[key] ? { ...styles.switch, ...styles.switchOn } : styles.switch}
                  >
                    <span
                      style={notifications[key] ? { ...styles.switchThumb, ...styles.switchThumbOn } : styles.switchThumb}
                    />
                  </button>
                </div>
              ))}
              <button type="button" style={styles.primaryButton} onClick={handleSave}>Save preferences</button>
            </div>
          )}

          {activeSection === "security" && (
            <div>
              <h2 style={styles.sectionTitle}>Security</h2>
              <p style={styles.description}>Manage password and account security options.</p>
              <form onSubmit={handleSave}>
                <div style={styles.fieldGrid}>
                  <label style={styles.field}>
                    <span style={styles.label}>Current password</span>
                    <input type="password" style={styles.input} placeholder="Enter current password" />
                  </label>
                  <label style={styles.field}>
                    <span style={styles.label}>New password</span>
                    <input type="password" style={styles.input} placeholder="Enter new password" />
                  </label>
                </div>
                <button type="submit" style={styles.primaryButton}>Update password</button>
              </form>
            </div>
          )}
        </section>
      </div>
    </main>
  );
};

const styles = {
  page: { minHeight: "100%", padding: "32px", background: "#f6f8fb", color: "#172033", boxSizing: "border-box" },
  header: { display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "24px" },
  eyebrow: { margin: "0 0 4px", color: "#667085", fontSize: "13px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em" },
  title: { margin: 0, fontSize: "32px", letterSpacing: "-0.02em" },
  saved: { borderRadius: "999px", background: "#dcfce7", color: "#166534", padding: "10px 14px", fontSize: "14px", fontWeight: 700 },
  layout: { display: "grid", gridTemplateColumns: "220px minmax(0, 760px)", gap: "24px", maxWidth: "1040px" },
  sidebar: { display: "flex", flexDirection: "column", gap: "6px" },
  navButton: { display: "flex", alignItems: "center", gap: "10px", border: 0, borderRadius: "10px", background: "transparent", color: "#667085", cursor: "pointer", padding: "12px 14px", textAlign: "left", fontSize: "15px", fontWeight: 600 },
  navButtonActive: { background: "#ffffff", color: "#315bea", boxShadow: "0 2px 10px rgba(27, 39, 94, 0.07)" },
  content: { border: "1px solid #e5e9f2", borderRadius: "16px", background: "#ffffff", padding: "28px", boxShadow: "0 8px 28px rgba(27, 39, 94, 0.06)" },
  sectionTitle: { margin: "0 0 6px", fontSize: "20px" },
  description: { margin: "0 0 24px", color: "#667085", fontSize: "14px" },
  fieldGrid: { display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "18px", maxWidth: "620px", marginBottom: "24px" },
  field: { display: "flex", flexDirection: "column", gap: "8px" },
  label: { color: "#344054", fontSize: "13px", fontWeight: 700 },
  input: { width: "100%", boxSizing: "border-box", border: "1px solid #d0d5dd", borderRadius: "8px", background: "#ffffff", color: "#172033", padding: "11px 12px", outline: "none", fontSize: "14px" },
  primaryButton: { border: 0, borderRadius: "8px", background: "#315bea", color: "#ffffff", cursor: "pointer", padding: "11px 16px", fontSize: "14px", fontWeight: 700 },
  toggleRow: { display: "flex", alignItems: "center", justifyContent: "space-between", borderBottom: "1px solid #edf0f5", padding: "16px 0" },
  toggleTitle: { color: "#344054", fontSize: "14px" },
  toggleDescription: { margin: "5px 0 0", color: "#667085", fontSize: "13px" },
  switch: { position: "relative", flexShrink: 0, width: "44px", height: "24px", border: 0, borderRadius: "999px", background: "#d0d5dd", cursor: "pointer", padding: 0 },
  switchOn: { background: "#315bea" },
  switchThumb: { position: "absolute", left: "3px", top: "3px", width: "18px", height: "18px", borderRadius: "50%", background: "#ffffff", transition: "transform 0.2s ease", boxShadow: "0 1px 3px rgba(0,0,0,0.2)" },
  switchThumbOn: { transform: "translateX(20px)" },
};

export default Settings;