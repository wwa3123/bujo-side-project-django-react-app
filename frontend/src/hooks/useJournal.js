import { useMemo, useState } from "react";
import { initialEntries } from "../utils/journalData";

export function useJournal() {
  const [view, setView] = useState("daily");
  const [entries, setEntries] = useState(initialEntries);
  const [draft, setDraft] = useState("");
  const [activeCollection, setActiveCollection] = useState("Today");
  const [showComposer, setShowComposer] = useState(false);

  const completed = useMemo(
    () => entries.filter((entry) => entry.status === "complete").length,
    [entries],
  );
  const completionRate = entries.length
    ? Math.round((completed / entries.length) * 100)
    : 0;

  function addEntry(event) {
    event.preventDefault();
    const title = draft.trim();
    if (!title) return;

    setEntries((current) => [
      ...current,
      {
        id: Date.now(),
        type: "task",
        symbol: "•",
        title,
        collection: activeCollection,
        time: "Now",
        status: "open",
        priority: false,
      },
    ]);
    setDraft("");
    setShowComposer(false);
  }

  function toggleEntry(id) {
    setEntries((current) =>
      current.map((entry) =>
        entry.id === id
          ? {
              ...entry,
              status: entry.status === "complete" ? "open" : "complete",
            }
          : entry,
      ),
    );
  }

  return {
    activeCollection,
    addEntry,
    completionRate,
    draft,
    entries,
    setActiveCollection,
    setDraft,
    setShowComposer,
    setView,
    showComposer,
    toggleEntry,
    view,
  };
}
