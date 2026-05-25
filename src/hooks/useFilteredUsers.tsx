import { useMemo, useState } from "react";
import type { User } from "../assets/data";
import { useDebounce } from "./useDebounce";

export const useFilteredUsers = (users: User[]) => {
  const [query, setQuery] = useState("");
  const [role, setRole] = useState("all");
  const [status, setStatus] = useState("all");

  const debouncedQuery = useDebounce(query, 250);

  const normalizedQuery = debouncedQuery.trim().toLowerCase();

  const filteredUsers = useMemo(() => {
    const roleFilter = role !== "all";
    const statusFilter = status !== "all";

    return users.filter((user) => {
      if (
        normalizedQuery &&
        !user.name.toLowerCase().includes(normalizedQuery) &&
        !user.email.toLowerCase().includes(normalizedQuery)
      ) {
        return false;
      }

      if (roleFilter && user.role.toLowerCase() !== role) {
        return false;
      }

      if (statusFilter && user.status !== status) {
        return false;
      }

      return true;
    });
  }, [users, normalizedQuery, role, status]);

  const filteredCount = filteredUsers.length;
  const subtitle = `Showing ${filteredCount.toLocaleString()} of ${users.length.toLocaleString()} users`;

  return {
    query,
    role,
    status,
    setQuery,
    setRole,
    setStatus,
    filteredUsers,
    filteredCount,
    subtitle,
  };
};
