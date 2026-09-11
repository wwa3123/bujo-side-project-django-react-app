export function ProgressCard({ entries }) {
  const completed = entries.filter(
    (entry) => entry.status === "complete",
  ).length;
  const progress = entries.length ? (completed / entries.length) * 100 : 0;

  return (
    <section className="progress-card">
      <div className="card-header">
        <span className="section-label">Today&apos;s rhythm</span>
        <span className="spark">↗ 12%</span>
      </div>
      <div className="progress-summary">
        <strong>
          {completed}
          <small>/{entries.length}</small>
        </strong>
        <div>
          <p>entries completed</p>
          <span>Keep the gentle momentum.</span>
        </div>
      </div>
      <div className="progress-bar">
        <span style={{ width: `${progress}%` }} />
      </div>
      <div className="mini-stats">
        <span>
          <strong>3</strong> tasks
        </span>
        <span>
          <strong>1</strong> note
        </span>
        <span>
          <strong>1</strong> event
        </span>
      </div>
    </section>
  );
}

export function CollectionCard({ activeCollection, setActiveCollection }) {
  return (
    <section className="collection-card">
      <div className="card-header">
        <span className="section-label">Jump to collection</span>
        <button className="plain-button">•••</button>
      </div>
      <div className="collection-switcher">
        <span className="collection-icon sage">PL</span>
        <div>
          <strong>{activeCollection}</strong>
          <span>Continue where you left off</span>
        </div>
        <button className="plain-button">⌄</button>
      </div>
      <div className="collection-dots">
        <button
          className="dot active"
          aria-label="Product launch"
          onClick={() => setActiveCollection("Product launch")}
        />
        <button
          className="dot"
          aria-label="Personal"
          onClick={() => setActiveCollection("Personal")}
        />
        <button
          className="dot"
          aria-label="Daily notes"
          onClick={() => setActiveCollection("Daily notes")}
        />
      </div>
    </section>
  );
}
