import { useState } from "react";
import AdvancedSearch from "./AdvancedSearch";

const quickFilters = [
  { label: "Scholarship Available", count: 196 },
  { label: "English Proficiency Waiver", count: 8 },
  { label: "Affordable University", count: 196 },
  { label: "MOI Acceptable", count: 196 },
  { label: "Faster Offer TAT", count: 0 },
  { label: "High Offer Acceptance Rate", count: 0 },
  { label: "Co-op & Internships", count: 0 },
  { label: "High Job Demand", count: 0 },
  { label: "No Tuition Deposit (US)", count: 0 },
  { label: "Major City", count: 0 },
  { label: "Russell Group (UK)", count: 0 },
  { label: "No Interview Required", count: 0 },
];

export default function SearchBar() {
  const [activeChips, setActiveChips] = useState([]);
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [showQuickFilters, setShowQuickFilters] = useState(false);

  const toggleChip = (label) =>
    setActiveChips((prev) =>
      prev.includes(label) ? prev.filter((c) => c !== label) : [...prev, label]
    );

  const handleAdvancedToggle = () => {
    setShowAdvanced((prev) => !prev);
    setShowQuickFilters(false); // close the other
  };

  const handleQuickToggle = () => {
    setShowQuickFilters((prev) => !prev);
    setShowAdvanced(false); // close the other
  };

  return (
    <div className="search-strip">

      {/* ── ROW 1: Main search input + Search button ── */}
      <div className="search-row-main">
        <div className="search-field main">
          <span className="search-icon">🔍</span>
          <input type="text" placeholder="Search program, university, or country…" />
        </div>
        <button className="search-btn">Search Programs</button>
      </div>

      {/* ── ROW 2: Filter dropdowns + Toggle buttons ── */}
      <div className="search-row-filters">
        <div className="filter-dropdowns">
          <select className="top-filter-select">
            <option value="">Intake</option>
            <option>Jan 2026</option>
            <option>May 2026</option>
            <option>Sep 2026</option>
            <option>Jan 2027</option>
          </select>
          <select className="top-filter-select">
            <option value="">Year</option>
            <option>2026</option>
            <option>2027</option>
            <option>2028</option>
          </select>
          <select className="top-filter-select">
            <option value="">Nationality</option>
            <option>Indian</option>
            <option>Nepalese</option>
            <option>Sri Lankan</option>
          </select>
          <select className="top-filter-select">
            <option value="">State</option>
            <option>Telangana</option>
            <option>Maharashtra</option>
            <option>Karnataka</option>
          </select>

          {/* Advanced Search toggle button */}
          <button
            className={`advanced-toggle ${showAdvanced ? "active" : ""}`}
            onClick={handleAdvancedToggle}
          >
            {showAdvanced ? "▲" : "▼"} Advanced
          </button>

          {/* Quick Filters toggle button */}
          <button
            className={`advanced-toggle ${showQuickFilters ? "active" : ""}`}
            onClick={handleQuickToggle}
          >
            {showQuickFilters ? "▲" : "▼"} Quick Filters
          </button>
        </div>
      </div>

      {/* ── FLOATING PANELS ── */}
      
      {showAdvanced && (
        <AdvancedSearch onClose={() => setShowAdvanced(false)} />
      )}

      {showQuickFilters && (
        <div className="advanced-panel quick-filters-panel">
          <div className="adv-header">
            <div className="adv-title">⚡ Quick Filters</div>
            <div className="adv-actions">
              <button className="btn-clear-adv" onClick={() => setActiveChips([])}>Clear</button>
              <button className="btn-apply-adv" onClick={() => setShowQuickFilters(false)}>Close</button>
            </div>
          </div>
          <div className="qf-grid">
            {quickFilters.map((f) => {
              const on = activeChips.includes(f.label);
              return (
                <button
                  key={f.label}
                  className={`qf-chip ${on ? "active" : ""}`}
                  onClick={() => toggleChip(f.label)}
                >
                  {f.label}
                  {f.count > 0 && <span className="chip-count">{f.count}</span>}
                </button>
              );
            })}
          </div>
        </div>
      )}

    </div>
  );
}
