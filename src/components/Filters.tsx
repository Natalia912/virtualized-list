import { roleOptions, statusOptions } from "../assets/filter-options";

type FiltersProps = {
  query: string;
  role: string;
  status: string;
  onQueryChange: (value: string) => void;
  onRoleChange: (value: string) => void;
  onStatusChange: (value: string) => void;
};

export const Filters = ({
  query,
  role,
  status,
  onQueryChange,
  onRoleChange,
  onStatusChange,
}: FiltersProps) => {
  return (
    <div className="toolbar">
      <div className="search-wrap">
        <label htmlFor="search" className="sr-only">
          Search
        </label>
        <input
          type="text"
          id="search"
          name="search"
          placeholder="Search by name or email…"
          value={query}
          onChange={(event) => onQueryChange(event.target.value)}
        />
      </div>
      <label htmlFor="role-filter" className="sr-only">
        Role filter
      </label>
      <select
        id="role-filter"
        value={role}
        onChange={(event) => onRoleChange(event.target.value)}
      >
        {roleOptions.map((op) => (
          <option key={op.value} value={op.value}>
            {op.name}
          </option>
        ))}
      </select>
      <label htmlFor="status-filter" className="sr-only">
        Status filter
      </label>
      <select
        id="status-filter"
        value={status}
        onChange={(event) => onStatusChange(event.target.value)}
      >
        {statusOptions.map((op) => (
          <option key={op.value} value={op.value}>
            {op.name}
          </option>
        ))}
      </select>
    </div>
  );
};
