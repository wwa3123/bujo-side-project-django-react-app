import {
  CollectionCard,
  ProgressCard,
} from "../components/journal/JournalSidebarCards";
import { EntryRow } from "../components/journal/EntryRow";
import { QuickEntryComposer } from "../components/journal/QuickEntryComposer";

export function DailyLogPage({ journal }) {
  return (
    <div className="page">
      <section className="page-heading">
        <div>
          <p className="eyebrow">Tuesday, September 9, 2026</p>
          <h1>A day well noted.</h1>
          <p className="subtitle">
            Capture what matters. Let the rest find its place.
          </p>
        </div>
        <button
          className="primary-button"
          onClick={() => journal.setShowComposer(true)}
        >
          <span>+</span> New entry
        </button>
      </section>
      <div className="date-strip">
        <button className="date-arrow" aria-label="Previous day">
          &larr;
        </button>
        <div className="date-item">
          <small>Mon</small>
          <strong>08</strong>
        </div>
        <div className="date-item selected">
          <small>Tue</small>
          <strong>09</strong>
        </div>
        <div className="date-item">
          <small>Wed</small>
          <strong>10</strong>
        </div>
        <div className="date-item">
          <small>Thu</small>
          <strong>11</strong>
        </div>
        <div className="date-item">
          <small>Fri</small>
          <strong>12</strong>
        </div>
        <button className="date-arrow" aria-label="Next day">
          &rarr;
        </button>
      </div>
      <div className="workspace-grid">
        <section className="journal-card">
          <div className="card-header">
            <div>
              <span className="section-label">Daily log</span>
              <h2>Tuesday, September 9</h2>
            </div>
            <button className="plain-button">•••</button>
          </div>
          <div className="entry-list">
            {journal.entries.map((entry) => (
              <EntryRow
                key={entry.id}
                entry={entry}
                onToggle={() => journal.toggleEntry(entry.id)}
              />
            ))}
          </div>
          <QuickEntryComposer {...journal} />
        </section>
        <aside className="right-rail">
          <ProgressCard entries={journal.entries} />
          <CollectionCard
            activeCollection={journal.activeCollection}
            setActiveCollection={journal.setActiveCollection}
          />
        </aside>
      </div>
    </div>
  );
}
