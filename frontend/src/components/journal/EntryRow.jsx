export function EntryRow({ entry, onToggle }) {
  const isComplete = entry.status === "complete";

  return (
    <article className={`entry-row ${isComplete ? "completed" : ""}`}>
      <button
        className={`entry-symbol ${entry.type}`}
        onClick={onToggle}
        aria-label={`Mark "${entry.title}" ${isComplete ? "open" : "complete"}`}
      >
        {isComplete ? "x" : entry.symbol}
      </button>
      <div className="entry-copy">
        <p>{entry.title}</p>
        <div>
          <span>{entry.time}</span>
          <span className="entry-collection">{entry.collection}</span>
        </div>
      </div>
      {entry.priority && (
        <span className="priority" title="Priority">
          *
        </span>
      )}
      <button
        className="row-menu"
        aria-label={`More options for ${entry.title}`}
      >
        ...
      </button>
    </article>
  );
}
