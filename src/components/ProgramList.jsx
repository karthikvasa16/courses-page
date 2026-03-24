import { useState } from "react";

const programs = [
  {
    id: 1,
    name: "Accounting and Finance (IQAF) — MSc by Research",
    tags: ["Scholarship Available", "MOI Acceptable", "Affordable University"],
    university: "Abertay University",
    country: "United Kingdom 🇬🇧",
    intakes: [{ label: "Oct", status: "Open" }, { label: "Feb", status: "Closed" }],
    duration: "12 Months",
    fee: "GBP 12,000",
    appFee: "No App Fee",
    logoLetter: "A",
  },
  {
    id: 2,
    name: "Accounting and Finance (IQAF) — MPhil",
    tags: ["Scholarship Available", "MOI Acceptable", "Affordable University"],
    university: "Abertay University",
    country: "United Kingdom 🇬🇧",
    intakes: [{ label: "Oct", status: "Open" }, { label: "Feb", status: "Open" }, { label: "Jun", status: "Open" }],
    duration: "24 Months",
    fee: "GBP 10,750",
    appFee: "No App Fee",
    logoLetter: "A",
  },
  {
    id: 3,
    name: "Accounting and Finance (IQAF) — PhD",
    tags: ["Scholarship Available", "MOI Acceptable"],
    university: "Abertay University",
    country: "United Kingdom 🇬🇧",
    intakes: [{ label: "Oct", status: "Open" }, { label: "Jun", status: "Closed" }],
    duration: "36 Months",
    fee: "GBP 10,750",
    appFee: "No App Fee",
    logoLetter: "A",
  },
  {
    id: 4,
    name: "Accounting and Finance BA (Hons)",
    tags: ["Scholarship Available", "MOI Acceptable", "Affordable University"],
    university: "Abertay University",
    country: "United Kingdom 🇬🇧",
    intakes: [{ label: "Sep", status: "Open" }],
    duration: "48 Months",
    fee: "GBP 15,000",
    appFee: "No App Fee",
    logoLetter: "A",
  },
  {
    id: 5,
    name: "Accounting and Finance with Business Analytics BA (Hons)",
    tags: ["Scholarship Available", "Affordable University"],
    university: "Abertay University",
    country: "United Kingdom 🇬🇧",
    intakes: [{ label: "Sep", status: "Open" }],
    duration: "48 Months",
    fee: "GBP 15,000",
    appFee: "No App Fee",
    logoLetter: "A",
  },
  {
    id: 6,
    name: "Accounting and Finance with Law BA (Hons)",
    tags: ["MOI Acceptable", "Affordable University"],
    university: "Abertay University",
    country: "United Kingdom 🇬🇧",
    intakes: [{ label: "Sep", status: "Open" }],
    duration: "48 Months",
    fee: "GBP 15,000",
    appFee: "No App Fee",
    logoLetter: "A",
  },
  {
    id: 7,
    name: "Business Administration — MBA",
    tags: ["Scholarship Available", "IELTS Waiver"],
    university: "Coventry University",
    country: "United Kingdom 🇬🇧",
    intakes: [{ label: "Jan", status: "Open" }, { label: "Sep", status: "Open" }],
    duration: "12 Months",
    fee: "GBP 17,500",
    appFee: "No App Fee",
    logoLetter: "C",
  },
  {
    id: 8,
    name: "Computer Science — MSc",
    tags: ["STEM Programs", "Scholarship Available"],
    university: "Derby University",
    country: "United Kingdom 🇬🇧",
    intakes: [{ label: "Sep", status: "Open" }, { label: "Jan", status: "Open" }],
    duration: "12 Months",
    fee: "GBP 14,000",
    appFee: "No App Fee",
    logoLetter: "D",
  },
];

const tagColors = {
  "Scholarship Available":  "tag-green",
  "MOI Acceptable":         "tag-blue",
  "Affordable University":  "tag-teal",
  "IELTS Waiver":           "tag-purple",
  "STEM Programs":          "tag-orange",
};

export default function ProgramList({ selectedPrograms, onToggle }) {
  const [view, setView] = useState("grid"); // "grid" | "list"

  return (
    <div className="results-pane">
      {/* ── Results header ── */}
      <div className="results-header">
        <div className="results-count">
          <span>{programs.length}</span> of 204 programs found
          &nbsp;&bull;&nbsp; Page 1 of 21
        </div>
        <div className="results-controls">
          <div className="view-toggle">
            <button
              className={`view-btn ${view === "grid" ? "active" : ""}`}
              onClick={() => setView("grid")}
              title="Grid view"
            >⊞</button>
            <button
              className={`view-btn ${view === "list" ? "active" : ""}`}
              onClick={() => setView("list")}
              title="List view"
            >☰</button>
          </div>
          <select className="sort-select">
            <option>Sort: Featured</option>
            <option>Tuition: Low → High</option>
            <option>Tuition: High → Low</option>
            <option>Duration: Short → Long</option>
            <option>Ranking</option>
          </select>
        </div>
      </div>

      {/* ── Cards grid ── */}
      <div className="cards-grid">
        {programs.map((prog) => (
          <ProgramCard
            key={prog.id}
            program={prog}
            selected={selectedPrograms.includes(prog.id)}
            onToggle={() => onToggle(prog.id)}
          />
        ))}
      </div>

      {/* ── Pagination ── */}
      <div className="pagination">
        <button>‹</button>
        {[1, 2, 3, 4, "…", 21].map((p, i) => (
          <button key={i} className={p === 1 ? "active-page" : ""}>{p}</button>
        ))}
        <button>›</button>
      </div>
    </div>
  );
}

function ProgramCard({ program, selected, onToggle }) {
  const [liked, setLiked] = useState(false);
  const [saved, setSaved] = useState(false);

  const handleCardClick = (e) => {
    if (e.target.closest(".shortlist-btn") || e.target.closest(".card-checkbox") || e.target.closest(".card-actions")) return;
    onToggle();
  };

  return (
    <div
      className={`prog-card ${selected ? "selected" : ""}`}
      onClick={handleCardClick}
    >
      {/* Header row */}
      <div className="card-header">
        <input
          type="checkbox"
          className="card-checkbox"
          checked={selected}
          readOnly
          onClick={(e) => { e.stopPropagation(); onToggle(); }}
        />
        <div className="card-uni-logo">{program.logoLetter}</div>

        {/* Like + Save actions */}
        <div className="card-actions">
          <button
            className={`card-action-btn like-btn ${liked ? "liked" : ""}`}
            onClick={(e) => { e.stopPropagation(); setLiked((v) => !v); }}
            title="Like this program"
          >
            {liked ? "♥" : "♡"}
          </button>
          <button
            className={`card-action-btn save-btn ${saved ? "saved" : ""}`}
            onClick={(e) => { e.stopPropagation(); setSaved((v) => !v); }}
            title="Save for later"
          >
            <svg 
              width="15" height="15" 
              viewBox="0 0 24 24" 
              fill={saved ? "currentColor" : "none"} 
              stroke="currentColor" 
              strokeWidth="2.5" 
              strokeLinecap="round" 
              strokeLinejoin="round"
            >
              <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path>
            </svg>
          </button>
        </div>
      </div>

      {/* Body */}
      <div className="card-body">
        {/* Title */}
        <div className="card-title">{program.name}</div>

        {/* Tags */}
        <div className="card-tags">
          {program.tags.map((tag) => (
            <span key={tag} className={`tag ${tagColors[tag] || "tag-gray"}`}>{tag}</span>
          ))}
        </div>

        {/* Meta */}
        <div className="card-meta">
          <div className="card-meta-item">
            <span className="icon">🏫</span>
            {program.university}
          </div>
          <div className="card-meta-item">
            <span className="icon">📍</span>
            {program.country}
          </div>
          <div className="card-meta-item">
            <span className="icon">⏱</span>
            {program.duration}
          </div>
        </div>

        {/* Intakes */}
        <div className="card-intakes">
          <span className="intake-label-sm">Intakes:</span>
          {program.intakes.map((intake, i) => (
            <span
              key={i}
              className={`intake-badge ${intake.status.toLowerCase()}`}
            >
              {intake.status} · {intake.label}
            </span>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div className="card-footer">
        <div className="card-fee">
          <div className="card-fee-amount">{program.fee}</div>
          <div className="card-fee-label">Yearly Tuition</div>
        </div>
        <div className="card-action-buttons">
          <button
            className="shortlist-btn"
            onClick={(e) => e.stopPropagation()}
          >
            Shortlist
          </button>
          <button
            className="apply-btn"
            onClick={(e) => { e.stopPropagation(); alert("Applying to " + program.name); }}
          >
            Apply →
          </button>
        </div>
      </div>
    </div>
  );
}
