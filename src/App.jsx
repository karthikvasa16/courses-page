import { useState } from "react";
import Sidebar from "./components/Sidebar";
import SearchBar from "./components/SearchBar";
import ProgramList from "./components/ProgramList";
import AdvancedSearch from "./components/AdvancedSearch";
import "./App.css";

export default function App() {
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [selectedPrograms, setSelectedPrograms] = useState([]);

  const toggleProgram = (id) => {
    setSelectedPrograms((prev) =>
      prev.includes(id) ? prev.filter((p) => p !== id) : [...prev, id]
    );
  };

  return (
    <div className="app">

      {/* ── Fixed glass topbar ── */}
      <header className="topbar">
        <div className="logo">GuideUni</div>
        <div className="topbar-right">
          <button className="notif-btn">🔔<span className="dot" /></button>
          <div className="user-chip">
            <div className="user-avatar">RK</div>
            <span className="user-name">Rajesh ▾</span>
          </div>
        </div>
      </header>

      {/* ── Body below topbar: sidenav + filter sidebar + right panel ── */}
      <div className="body-wrap">

        {/* Narrow icon nav */}
        <nav className="sidenav">
          <SideNav />
        </nav>

        {/* Filter sidebar – full height, starts at same level as search strip */}
        <aside className="filter-sidebar">
          <Sidebar />
        </aside>

        {/* Right panel: search strip + advanced + results */}
        <div className="right-panel">

          {/* Horizontal search strip + quick filters + advanced dropdown */}
          <SearchBar />

          {/* Scrollable results area */}
          <div className="results-scroll">
            <ProgramList
              selectedPrograms={selectedPrograms}
              onToggle={toggleProgram}
            />
          </div>
        </div>
      </div>

      {/* Floating selection action bar */}
      {selectedPrograms.length > 0 && (
        <div className="selection-bar">
          <span className="selection-count">{selectedPrograms.length} Selected</span>
          <div className="sel-bar-divider" />
          <button onClick={() => setSelectedPrograms([])}>✕ Deselect All</button>
          <button>⊞ Compare</button>
          <button>↓ Download</button>
          <button className="primary">⚡ Download Top 20</button>
        </div>
      )}
    </div>
  );
}

function SideNav() {
  const items = [
    { icon: "⊞", label: "Dashboard" },
    { icon: "❤", label: "Wishlist" },
    { icon: "📄", label: "Applications" },
    { icon: "🔍", label: "Search", active: true },
    { icon: "📋", label: "Shortlist" },
    { icon: "👤", label: "Profile" },
    { icon: "💬", label: "Messages" },
    { icon: "⚙", label: "Settings" },
  ];
  return (
    <ul className="sidenav-list">
      {items.map((item) => (
        <li key={item.label} className={`sidenav-item ${item.active ? "active" : ""}`} title={item.label}>
          {item.icon}
        </li>
      ))}
    </ul>
  );
}
