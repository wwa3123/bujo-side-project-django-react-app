import { AppShell } from "./components/layout/AppShell";
import { useJournal } from "./hooks/useJournal";
import { DailyLogPage } from "./pages/DailyLogPage";
import { InsightsPage } from "./pages/InsightsPage";
import { MonthlyLogPage } from "./pages/MonthlyLogPage";
import "./App.css";

function App() {
  const journal = useJournal();

  return (
    <AppShell
      activeCollection={journal.activeCollection}
      setActiveCollection={journal.setActiveCollection}
      view={journal.view}
      setView={journal.setView}
    >
      {journal.view === "daily" && <DailyLogPage journal={journal} />}
      {journal.view === "monthly" && <MonthlyLogPage />}
      {journal.view === "insights" && (
        <InsightsPage
          entries={journal.entries}
          completionRate={journal.completionRate}
        />
      )}
    </AppShell>
  );
}

export default App;
