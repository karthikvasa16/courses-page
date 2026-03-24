import { useState } from "react";

const programLevels = [
  "Undergraduate (UG)",
  "Postgraduate (PG)",
  "PhD / Research",
  "UG+PG Accelerated",
  "Pathway Programs (UG)",
  "Pathway Programs (PG)",
  "Diploma / Certificate",
  "Online / Distance",
  "English Language",
  "Hybrid Programs",
  "Semester Abroad",
  "Twinning (UG)",
  "Twinning (PG)",
];

const requirements = [
  "PTE", "TOEFL iBT", "IELTS", "DET", "SAT", "ACT", "GRE", "GMAT",
  "Without English Proficiency", "Without GRE", "Without GMAT",
  "STEM Programs", "App Fee Waiver (100%)", "Scholarship Available",
  "15 Years of Education", "Open Programs",
];

export default function AdvancedSearch({ onClose }) {
  return (
    <div className="advanced-panel">
      <div className="adv-header">
        <div className="adv-title">🔧 Advanced Filters</div>
        <div className="adv-actions">
          <button className="btn-clear-adv">Clear All</button>
          <button className="btn-apply-adv" onClick={onClose}>Apply & Close</button>
        </div>
      </div>

      <div className="adv-grid">
        {/* Col 1: Program Level */}
        <div className="adv-section">
          <h4>Program Level</h4>
          <div className="checkbox-list">
            {programLevels.map((lvl) => (
              <label key={lvl} className="check-item">
                <input type="checkbox" /> {lvl}
              </label>
            ))}
          </div>
        </div>

        {/* Col 2: Location */}
        <div className="adv-section">
          <h4>Location</h4>
          <div className="filter-group">
            <label>Country</label>
            <select>
              <option>Select Country</option>
              <option>United Kingdom</option>
              <option>Australia</option>
              <option>Canada</option>
              <option>USA</option>
              <option>Ireland</option>
            </select>
          </div>
          <div className="filter-group">
            <label>Province / State</label>
            <input type="text" placeholder="Type province or state…" />
          </div>
          <div className="filter-group">
            <label>Study Area</label>
            <select>
              <option>Select Study Area</option>
              <option>Business</option>
              <option>Engineering</option>
              <option>Medicine</option>
            </select>
          </div>
          <div className="filter-group">
            <label>Discipline Area</label>
            <select><option>Select Discipline</option></select>
          </div>
        </div>

        {/* Col 3: Duration & Exam */}
        <div className="adv-section">
          <h4>Duration</h4>
          <div className="filter-group">
            <label>Duration Range</label>
            <select>
              <option>Any Duration</option>
              <option>6 Months</option>
              <option>12 Months</option>
              <option>24 Months</option>
              <option>36 Months</option>
              <option>48 Months</option>
            </select>
          </div>
          <div className="filter-group">
            <label>ESL / ELP Available</label>
            <select><option>Any</option><option>Yes</option><option>No</option></select>
          </div>
        </div>

        {/* Col 4: Requirements */}
        <div className="adv-section">
          <h4>Requirements</h4>
          <div className="checkbox-list">
            {requirements.map((req) => (
              <label key={req} className="check-item">
                <input type="checkbox" /> {req}
              </label>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
