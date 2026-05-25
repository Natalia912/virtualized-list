import { Filters } from "./components/Filters";
import { Row } from "./components/Row";
import { Stats } from "./components/Stats";
import { UserContainer } from "./components/UserContainer";
import { useDisplayUsers } from "./hooks/useDisplayUsers";
import { useFilteredUsers } from "./hooks/useFilteredUsers";
import { useGetUsers } from "./hooks/useGetUsers";

function App() {
  const { users } = useGetUsers();

  const {
    query,
    role,
    status,
    setQuery,
    setRole,
    setStatus,
    filteredUsers,
    filteredCount,
    subtitle,
  } = useFilteredUsers(users);

  const {
    visibleUsers,
    totalHeight,
    rowsRendered,
    scrollTop,
    handleScroll,
    viewportRef,
  } = useDisplayUsers(filteredUsers);

  return (
    <div className="app">
      <div className="header">
        <h1>Team directory</h1>
        <p>{subtitle}</p>
      </div>

      <Stats
        totalUsers={filteredCount}
        rows={rowsRendered}
        scrollPosition={scrollTop}
      />

      <Filters
        query={query}
        role={role}
        status={status}
        onQueryChange={setQuery}
        onRoleChange={setRole}
        onStatusChange={setStatus}
      />

      <UserContainer
        totalHeight={totalHeight}
        onScroll={handleScroll}
        viewportRef={viewportRef}
      >
        {visibleUsers.map(({ user, top }) => (
          <Row key={user.id} user={user} style={{ top, height: 57 }} />
        ))}
      </UserContainer>
    </div>
  );
}

export default App;
