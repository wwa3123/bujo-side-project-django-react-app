import { monthDays, weekdays } from "../utils/journalData";

export function MonthlyLogPage() {
  return (
    <div className="page">
      <section className="page-heading">
        <div>
          <p className="eyebrow">Your bigger picture</p>
          <h1>September 2026.</h1>
          <p className="subtitle">A bird&apos;s-eye view of your month.</p>
        </div>
        <button className="outline-button">Today</button>
      </section>
      <section className="month-card">
        <div className="month-header">
          <button className="plain-button">&larr;</button>
          <h2>September 2026</h2>
          <button className="plain-button">&rarr;</button>
        </div>
        <div className="weekdays">
          {weekdays.map((day) => (
            <span key={day}>{day}</span>
          ))}
        </div>
        <div className="month-grid">
          {monthDays.map((item) => (
            <button
              key={item.day}
              className={`month-day ${item.selected ? "selected" : ""}`}
            >
              <span>{item.day}</span>
              {item.entries && <i>{item.entries}</i>}
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
