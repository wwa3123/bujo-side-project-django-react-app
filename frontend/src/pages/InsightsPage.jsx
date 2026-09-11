import { activityHeights } from "../utils/journalData";

export function InsightsPage({ entries, completionRate }) {
  return (
    <div className="page">
      <section className="page-heading">
        <div>
          <p className="eyebrow">A little reflection</p>
          <h1>Your rhythm.</h1>
          <p className="subtitle">
            Patterns are easier to see from a little distance.
          </p>
        </div>
        <select className="period-select" aria-label="Insight period">
          <option>Last 30 days</option>
          <option>This year</option>
        </select>
      </section>
      <div className="insight-grid">
        <section className="metric-card featured">
          <span className="section-label">Completion rate</span>
          <strong>{completionRate}%</strong>
          <p>of your entries found their finish line.</p>
          <div className="insight-chart">
            <i />
            <i />
            <i />
            <i />
            <i />
            <i />
            <i />
          </div>
        </section>
        <section className="metric-card">
          <span className="section-label">Most active day</span>
          <strong>Tuesday</strong>
          <p>That&apos;s when ideas seem to find you.</p>
          <span className="metric-note">18 entries this month</span>
        </section>
        <section className="metric-card">
          <span className="section-label">Entries this month</span>
          <strong>{entries.length + 24}</strong>
          <p>A steady, thoughtful pace.</p>
          <span className="metric-note">+12% from August</span>
        </section>
      </div>
      <section className="activity-card">
        <div className="card-header">
          <div>
            <span className="section-label">Activity</span>
            <h2>Your month at a glance</h2>
          </div>
        </div>
        <div className="activity-bars">
          {activityHeights.map((height, index) => (
            <div className="activity-bar" key={index}>
              <span style={{ height: `${height}%` }} />
              <small>{index + 1}</small>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
