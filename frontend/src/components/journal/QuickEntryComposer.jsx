import { collections } from "../../utils/journalData";

export function QuickEntryComposer({
  activeCollection,
  addEntry,
  draft,
  setActiveCollection,
  setDraft,
  setShowComposer,
  showComposer,
}) {
  if (!showComposer) {
    return (
      <button className="add-line" onClick={() => setShowComposer(true)}>
        <span>+</span> Add a quick entry <kbd>n</kbd>
      </button>
    );
  }

  return (
    <form className="quick-composer" onSubmit={addEntry}>
      <span className="composer-symbol">•</span>
      <input
        autoFocus
        value={draft}
        onChange={(event) => setDraft(event.target.value)}
        placeholder="What needs your attention?"
        aria-label="New journal entry"
      />
      <select
        value={activeCollection}
        onChange={(event) => setActiveCollection(event.target.value)}
        aria-label="Entry collection"
      >
        {collections.map((collection) => (
          <option key={collection.name}>{collection.name}</option>
        ))}
      </select>
      <button type="submit" className="save-button">
        Add
      </button>
      <button
        type="button"
        className="cancel-button"
        onClick={() => setShowComposer(false)}
      >
        Cancel
      </button>
    </form>
  );
}
