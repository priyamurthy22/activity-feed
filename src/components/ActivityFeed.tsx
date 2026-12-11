
import { useMemo, useState } from "react";
import type { Activity } from "../types/activity";

interface ActivityFeedProps {
  events: Activity[];
  loading?: boolean;
  error?: string | null;
}

function ActivityFeed({
  events,
  loading = false,
  error = null
}: ActivityFeedProps) {
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");

  // Search and filter activities
  const filteredEvents = useMemo(() => {
    return events.filter((event) => {
      const matchesFilter =
        filter === "All" || event.type === filter;

      const matchesSearch =
        event.title.toLowerCase().includes(search.toLowerCase()) ||
        event.description.toLowerCase().includes(search.toLowerCase());

      return matchesFilter && matchesSearch;
    });
  }, [events, filter, search]);

  // Group activities by date
  const groupedEvents = useMemo(() => {
    return filteredEvents.reduce<Record<string, Activity[]>>(
      (groups, event) => {
        if (!groups[event.date]) {
          groups[event.date] = [];
        }

        groups[event.date].push(event);
        return groups;
      },
      {}
    );
  }, [filteredEvents]);

  // Loading state
  if (loading) {
    return (
      <p className="state-message" role="status">
        Loading activities...
      </p>
    );
  }

  // Error state
  if (error) {
    return (
      <p className="state-message error" role="alert">
        {error}
      </p>
    );
  }

  return (
    <div className="feed-container">

      {/* Header */}
      <div className="feed-header">
        <div>
          <p className="eyebrow">YOUR WORKSPACE</p>
          <h1>Activity Feed</h1>
          <p className="subtitle">
            Keep track of everything happening in your workspace.
          </p>
        </div>

        <div className="header-icon">✦</div>
      </div>

      {/* Search and filters */}
      <div className="toolbar">
        <input
          className="search-input"
          type="search"
          placeholder="Search activities..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          aria-label="Search activities"
        />

        <div className="filters" aria-label="Filter activities">
          {["All", "Meeting", "Update", "Task"].map((type) => (
            <button
              key={type}
              className={`filter-button ${
                filter === type ? "active" : ""
              }`}
              onClick={() => setFilter(type)}
              aria-pressed={filter === type}
            >
              {type === "All" ? "All activities" : type}
            </button>
          ))}
        </div>
      </div>

      {/* Activity summary */}
      <div className="feed-summary">
        <h2>Recent activities</h2>
        <span>{filteredEvents.length} activities</span>
      </div>

      {/* Activity list */}
      {filteredEvents.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">⌕</div>

          <h3>No activities found</h3>

          <p>Try changing your search or filter.</p>

          <button
            className="reset-button"
            onClick={() => {
              setFilter("All");
              setSearch("");
            }}
          >
            Clear filters
          </button>
        </div>
      ) : (
        Object.entries(groupedEvents)
          .sort(([a], [b]) => b.localeCompare(a))
          .map(([date, activities]) => (
            <section className="date-group" key={date}>

              {/* Date heading */}
              <h3 className="date-heading">
                {new Date(date + "T00:00:00").toLocaleDateString(
                  "en-IN",
                  {
                    weekday: "long",
                    day: "numeric",
                    month: "long",
                    year: "numeric"
                  }
                )}
              </h3>

              {/* Activities for each date */}
              {activities.map((activity) => (
                <article
                  className="activity-card"
                  key={activity.id}
                >
                  <div
                    className={`activity-icon ${activity.type.toLowerCase()}`}
                    aria-hidden="true"
                  >
                    {activity.type === "Meeting"
                      ? "▦"
                      : activity.type === "Update"
                      ? "↻"
                      : "✓"}
                  </div>

                  <div className="activity-content">

                    <div className="activity-title-row">
                      <h4>{activity.title}</h4>

                      <span
                        className={`type-tag ${activity.type.toLowerCase()}`}
                      >
                        {activity.type}
                      </span>
                    </div>

                    <p>{activity.description}</p>

                    <div className="activity-meta">
                      <span>◷ {activity.time}</span>
                      <span>By {activity.person}</span>
                    </div>

                  </div>
                </article>
              ))}
            </section>
          ))
      )}

      {/* Footer */}
      <footer>
        Activity Feed Prototype · Sample data
      </footer>

    </div>
  );
}

export default ActivityFeed;
