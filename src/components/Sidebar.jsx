import { useState } from "react";

const universities = [
  { name: "Abertay University", count: 286 },
  { name: "MDIS Singapore", count: 12 },
  { name: "Nanyang Institute", count: 8 },
  { name: "Derby University", count: 54 },
  { name: "Coventry University", count: 97 },
];

const programLevelPills = [
  "UG", "PG", "PhD", "Diploma", "Pathway", "Online",
];

export default function Sidebar() {
  const [tuition, setTuition] = useState(50000);
  const [openSections, setOpenSections] = useState({
    eligibility: true,
    universities: true,
    level: true,
    tuition: true,
  });
  const [activeLevels, setActiveLevels] = useState([]);

  const toggle = (key) =>
    setOpenSections((s) => ({ ...s, [key]: !s[key] }));

  const toggleLevel = (level) =>
    setActiveLevels((p) =>
      p.includes(level) ? p.filter((l) => l !== level) : [...p, level]
    );

  return (
    <aside className="filter-sidebar">
      <div className="filter-sidebar-header">
        <div className="filter-sidebar-title">
          <span>🎛</span> Filters
        </div>
        <button className="btn-reset-all">Reset all</button>
      </div>

      {/* ── Eligibility ── */}
      <div className={`filter-section ${openSections.eligibility ? "open" : ""}`}>
        <div
          className="filter-section-header"
          onClick={() => toggle("eligibility")}
        >
          <span className="filter-section-label">Eligibility Profile</span>
          <span className="filter-section-arrow">▾</span>
        </div>
        {openSections.eligibility && (
          <div className="filter-section-body">
            <label className="sb-checkbox">
              <input type="checkbox" />
              Country of Education ≠ Residence
            </label>

            <div style={{ marginBottom: 8 }}>
              <label style={{ fontSize: "11.5px", fontWeight: 700, color: "var(--gray-600)", display: "block", marginBottom: 4 }}>
                Highest Qualification *
              </label>
              <select className="sb-select"><option>Select Qualification</option><option>Bachelor's</option><option>Master's</option></select>
            </div>

            <div style={{ marginBottom: 8 }}>
              <label style={{ fontSize: "11.5px", fontWeight: 700, color: "var(--gray-600)", display: "block", marginBottom: 4 }}>
                Grading System (UG) *
              </label>
              <div className="inline-pair">
                <select className="sb-select"><option>Select</option></select>
                <input className="sb-input" type="text" placeholder="Score" />
              </div>
            </div>

            <label className="sb-checkbox">
              <input type="checkbox" />
              Secondary school from different country
            </label>

            <div style={{ marginBottom: 8 }}>
              <label style={{ fontSize: "11.5px", fontWeight: 700, color: "var(--gray-600)", display: "block", marginBottom: 4 }}>
                English Proficiency Exam *
              </label>
              <select className="sb-select">
                <option>Select Exam</option>
                <option>IELTS</option>
                <option>PTE</option>
                <option>TOEFL</option>
                <option>DET</option>
              </select>
            </div>

            <div style={{ marginBottom: 8 }}>
              <label style={{ fontSize: "11.5px", fontWeight: 700, color: "var(--gray-600)", display: "block", marginBottom: 4 }}>
                Other Exams
              </label>
              <select className="sb-select">
                <option>Select Exam</option>
                <option>GRE</option>
                <option>GMAT</option>
                <option>SAT</option>
              </select>
            </div>

            <div style={{ marginBottom: 8 }}>
              <label style={{ fontSize: "11.5px", fontWeight: 700, color: "var(--gray-600)", display: "block", marginBottom: 4 }}>
                Rankings
              </label>
              <select className="sb-select">
                <option>Any Ranking</option>
                <option>Top 100</option>
                <option>Top 200</option>
                <option>Top 500</option>
              </select>
            </div>

            <div style={{ marginBottom: 4 }}>
              <label style={{ fontSize: "11.5px", fontWeight: 700, color: "var(--gray-600)", display: "block", marginBottom: 4 }}>
                Work Experience (Years)
              </label>
              <input className="sb-input" type="text" placeholder="e.g. 2" />
            </div>

            <div className="sidebar-actions">
              <button className="btn-reset">Reset ↺</button>
              <button className="btn-apply">Apply</button>
            </div>
          </div>
        )}
      </div>

      {/* ── Program Level ── */}
      <div className={`filter-section ${openSections.level ? "open" : ""}`}>
        <div
          className="filter-section-header"
          onClick={() => toggle("level")}
        >
          <span className="filter-section-label">Program Level</span>
          <span className="filter-section-arrow">▾</span>
        </div>
        {openSections.level && (
          <div className="filter-section-body">
            <div className="level-pills">
              {programLevelPills.map((level) => (
                <button
                  key={level}
                  className={`level-pill ${activeLevels.includes(level) ? "active" : ""}`}
                  onClick={() => toggleLevel(level)}
                >
                  {level}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* ── Universities ── */}
      <div className={`filter-section ${openSections.universities ? "open" : ""}`}>
        <div
          className="filter-section-header"
          onClick={() => toggle("universities")}
        >
          <span className="filter-section-label">Universities</span>
          <span className="filter-section-arrow">▾</span>
        </div>
        {openSections.universities && (
          <div className="filter-section-body">
            <div className="uni-search-wrap">
              <span className="srch-icon">🔍</span>
              <input className="sb-input" type="text" placeholder="Search university…" style={{ paddingLeft: "28px" }} />
            </div>
            <div className="uni-list">
              {universities.map((u) => (
                <label key={u.name} className="uni-check">
                  <input type="checkbox" />
                  <span>{u.name} <strong style={{ color: "var(--gray-400)" }}>({u.count})</strong></span>
                </label>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* ── Tuition Fees ── */}
      <div className={`filter-section ${openSections.tuition ? "open" : ""}`}>
        <div
          className="filter-section-header"
          onClick={() => toggle("tuition")}
        >
          <span className="filter-section-label">Tuition Fees</span>
          <span className="filter-section-arrow">▾</span>
        </div>
        {openSections.tuition && (
          <div className="filter-section-body">
            <div className="tuition-slider-wrap">
              <input
                type="range"
                className="tuition-slider"
                min={0}
                max={100000}
                step={1000}
                value={tuition}
                onChange={(e) => setTuition(Number(e.target.value))}
              />
              <div className="tuition-label">
                <span>0</span>
                <span style={{ fontWeight: 700, color: "var(--primary)" }}>
                  Up to {tuition.toLocaleString()}
                </span>
              </div>
            </div>
          </div>
        )}
      </div>
    </aside>
  );
}
