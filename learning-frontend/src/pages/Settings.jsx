import Navbar from "../components/Navbar";
import "../css/Settings.css";
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

export default function Settings() {
  const navigate = useNavigate();

  // Read logged-in user from localStorage
  const storedUser = JSON.parse(localStorage.getItem("user"));

  const [name, setName] = useState(storedUser?.name || "");
  const [email, setEmail] = useState(storedUser?.email || "");

  // Read saved checkbox states
  const [settings, setSettings] = useState({
    emailNotif: false,
    courseNotif: false,
    reminderNotif: false,
    privateProfile: false,
    searchVisibility: false,
  });

  // Load saved settings on first load
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("userSettings"));
    if (saved) {
      setSettings(saved);
    }
  }, []);

  // Save settings whenever changed
  function updateSetting(key, value) {
    const updated = { ...settings, [key]: value };
    setSettings(updated);
    localStorage.setItem("userSettings", JSON.stringify(updated));
  }

  return (
    <>
      <Navbar showAuthLinks={false} />

      {/* GO BACK BUTTON */}
      <div className="back-btn-container">
        <button className="back-btn" onClick={() => navigate(-1)}>
          ← Go Back
        </button>
      </div>

      <div className="settings-container">
        <h2>Settings</h2>
        <p className="subtext">Manage your account preferences</p>

        {/* Profile Settings */}
        <div className="setting-card">
          <h3>Profile Settings</h3>
          <p>Update your basic information.</p>

          <div className="input-group">
            <label>Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div className="input-group">
            <label>Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
        </div>

        {/* Account Settings */}
        <div className="setting-card">
          <h3>Account Settings</h3>
          <p>Manage your login and security details.</p>

          <div className="input-group">
            <label>Change Password</label>
            <input type="password" placeholder="New Password" />
          </div>
        </div>

        {/* Notifications */}
        <div className="setting-card">
          <h3>Notifications</h3>
          <p>Choose when you get alerts.</p>

          <div className="toggle">
            <input
              type="checkbox"
              checked={settings.emailNotif}
              onChange={(e) => updateSetting("emailNotif", e.target.checked)}
            />
            <label>Email Notifications</label>
          </div>

          <div className="toggle">
            <input
              type="checkbox"
              checked={settings.courseNotif}
              onChange={(e) => updateSetting("courseNotif", e.target.checked)}
            />
            <label>Course Updates</label>
          </div>

          <div className="toggle">
            <input
              type="checkbox"
              checked={settings.reminderNotif}
              onChange={(e) => updateSetting("reminderNotif", e.target.checked)}
            />
            <label>Study Reminders</label>
          </div>
        </div>

        {/* Privacy */}
        <div className="setting-card">
          <h3>Privacy & Security</h3>
          <p>Control your privacy settings.</p>

          <div className="toggle">
            <input
              type="checkbox"
              checked={settings.privateProfile}
              onChange={(e) =>
                updateSetting("privateProfile", e.target.checked)
              }
            />
            <label>Make Profile Private</label>
          </div>

          <div className="toggle">
            <input
              type="checkbox"
              checked={settings.searchVisibility}
              onChange={(e) =>
                updateSetting("searchVisibility", e.target.checked)
              }
            />
            <label>Allow search engines to index profile</label>
          </div>
        </div>

        {/* FINAL BUTTON */}
        <div className="final-save">
          <button className="save-btn" onClick={() => navigate("/dashboard")}>
            Save & Go to Dashboard
          </button>
        </div>
      </div>
    </>
  );
}
