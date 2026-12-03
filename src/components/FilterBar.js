function FilterBar({
  timeFilter,
  selectedDate,
  onTimeFilterChange,
  onDateChange,
  onReset,
}) {
  return (
    <div className="filter-bar">
      <div className="filter-buttons">
        <button
          type="button"
          className={timeFilter === "all" ? "filter-btn active" : "filter-btn"}
          onClick={() => onTimeFilterChange("all")}
        >
          All
        </button>
        <button
          type="button"
          className={
            timeFilter === "today" ? "filter-btn active" : "filter-btn"
          }
          onClick={() => onTimeFilterChange("today")}
        >
          Today
        </button>
        <button
          type="button"
          className={
            timeFilter === "upcoming" ? "filter-btn active" : "filter-btn"
          }
          onClick={() => onTimeFilterChange("upcoming")}
        >
          Upcoming
        </button>
        <button
          type="button"
          className={
            timeFilter === "overdue" ? "filter-btn active" : "filter-btn"
          }
          onClick={() => onTimeFilterChange("overdue")}
        >
          Overdue
        </button>
      </div>

      <div className="filter-date">
        <label htmlFor="date-filter">Filter by date:</label>
        <input
          id="date-filter"
          type="date"
          value={selectedDate}
          onChange={(e) => onDateChange(e.target.value)}
        />
        {(timeFilter !== "all" || selectedDate) && (
          <button type="button" className="reset-btn" onClick={onReset}>
            Clear
          </button>
        )}
      </div>
    </div>
  );
}

export default FilterBar;