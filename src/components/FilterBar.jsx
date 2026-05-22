import useTaskStore from "../store/useTaskStore";

function FilterBar() {
  const filters = useTaskStore(
    (state) => state.filters
  );

  const setFilters = useTaskStore(
    (state) => state.setFilters
  );

  return (
    <div className="flex gap-4 mb-6 flex-wrap">
      <select
        value={filters.priority}
        onChange={(e) =>
          setFilters({
            ...filters,
            priority: e.target.value,
          })
        }
        className="p-2 rounded bg-slate-700"
      >
        <option value="">
          All Priorities
        </option>

        <option value="Low">
          Low
        </option>

        <option value="Medium">
          Medium
        </option>

        <option value="High">
          High
        </option>
      </select>

      <input
        type="text"
        placeholder="Filter by assignee"
        value={filters.assignee}
        onChange={(e) =>
          setFilters({
            ...filters,
            assignee: e.target.value,
          })
        }
        className="p-2 rounded bg-slate-700"
      />
    </div>
  );
}

export default FilterBar;