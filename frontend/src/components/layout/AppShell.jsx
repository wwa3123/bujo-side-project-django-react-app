import { collections } from "../../utils/journalData";

function getViewLabel(view) {
  return view === "daily"
    ? "Daily log"
    : view === "monthly"
      ? "Monthly log"
      : "Insights";
}

export function AppShell({
  activeCollection,
  children,
  setActiveCollection,
  setView,
  view,
}) {
  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <span className="brand-mark">bu</span>
          <span>bujo</span>
        </div>
        <div className="profile">
          <div className="avatar">W</div>
          <div>
            <strong>Welcome back</strong>
            <span>Wwa&apos;s journal</span>
          </div>
          <button className="icon-button" aria-label="Open profile menu">
            ...
          </button>
        </div>
        <nav className="main-nav" aria-label="Main navigation">
          <button
            className={view === "daily" ? "nav-item active" : "nav-item"}
            onClick={() => setView("daily")}
          >
            <span>+</span>Daily log
          </button>
          <button
            className={view === "monthly" ? "nav-item active" : "nav-item"}
            onClick={() => setView("monthly")}
          >
            <span>#</span>Monthly log
          </button>
          <button
            className={view === "insights" ? "nav-item active" : "nav-item"}
            onClick={() => setView("insights")}
          >
            <span>~</span>Insights
          </button>
        </nav>
        <div className="sidebar-heading">
          <span>Collections</span>
          <button className="plain-button">+</button>
        </div>
        <div className="collection-list">
          {collections.slice(1).map((collection) => (
            <button
              key={collection.name}
              className={
                activeCollection === collection.name
                  ? "collection-nav active"
                  : "collection-nav"
              }
              onClick={() => {
                setActiveCollection(collection.name);
                setView("daily");
              }}
            >
              <span className={`collection-icon ${collection.tone}`}>
                {collection.icon}
              </span>
              <span>{collection.name}</span>
              <small>{collection.meta.split(" ")[0]}</small>
            </button>
          ))}
        </div>
        <div className="sidebar-footer">
          <button className="nav-item">
            <span>*</span>Customize symbols
          </button>
          <button className="nav-item">
            <span>?</span>Help &amp; shortcuts
          </button>
        </div>
      </aside>
      <main className="main-content">
        <header className="topbar">
          <button className="mobile-menu" aria-label="Open navigation">
            =
          </button>
          <div className="breadcrumbs">
            <span>September 2026</span>
            <span>/</span>
            <strong>{getViewLabel(view)}</strong>
          </div>
          <div className="topbar-actions">
            <button className="search-button" aria-label="Search entries">
              Search <kbd>/</kbd>
            </button>
            <button className="circle-button" aria-label="Notifications">
              !
            </button>
            <button className="avatar small">W</button>
          </div>
        </header>
        {children}
      </main>
    </div>
  );
}
