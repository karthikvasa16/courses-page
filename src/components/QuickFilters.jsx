import { useState } from "react";

const filters = [
  { label: "Faster Offer TAT",               count: 0 },
  { label: "Scholarship Available",           count: 196 },
  { label: "High Offer Acceptance Rate",      count: 0 },
  { label: "English Proficiency Waiver",      count: 8 },
  { label: "Affordable University",           count: 196 },
  { label: "Co-op & Internships",             count: 0 },
  { label: "High Job Demand",                 count: 0 },
  { label: "No Tuition Deposit (US)",         count: 0 },
  { label: "Major City",                      count: 0 },
  { label: "MOI Acceptable",                  count: 196 },
  { label: "Uni has own English Test",        count: 0 },
  { label: "No Interview Required",           count: 0 },
  { label: "MBA Programs",                    count: 0 },
  { label: "Russell Group (UK)",              count: 0 },
];

export default function QuickFilters() {
  const [active, setActive] = useState([]);

  const toggle = (label) =>
    setActive((prev) =>
      prev.includes(label) ? prev.filter((f) => f !== label) : [...prev, label]
    );

  return (
    <div className="quick-filters-row">
      <span className="qf-label">Quick&nbsp;Filters:</span>
      <div className="qf-scroll">
        {filters.map((f) => {
          const on = active.includes(f.label);
          return (
            <button
              key={f.label}
              className={`qf-chip ${on ? "active" : ""}`}
              onClick={() => toggle(f.label)}
            >
              {f.label}
              {f.count > 0 && <span className="chip-count">{f.count}</span>}
            </button>
          );
        })}
      </div>
    </div>
  );
}
