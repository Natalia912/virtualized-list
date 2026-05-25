import type { CSSProperties } from "react";
import { ROLE_META, STATUS_COLOR, type User } from "../assets/data";

export const Row = ({ user, style }: { user: User; style?: CSSProperties }) => {
  const meta = ROLE_META[user.role] ?? { color: "gray", icon: "ti-user" };

  return (
    <div className="row" style={style}>
      <div
        className="avatar"
        style={{ background: user.avatarBg, color: user.avatarFg }}
      >
        {user.initials}
      </div>

      <div className="user-info">
        <div className="user-name">{user.name}</div>
        <div className="user-email">{user.email}</div>
      </div>

      <div>
        <span
          className="role-badge"
          style={{
            background: `var(--color-background-${meta.color})`,
            color: `var(--color-text-${meta.color})`,
          }}
        >
          <i className={`ti ${meta.icon}`} aria-hidden="true"></i>
          {user.role}
        </span>
      </div>

      <div className="joined">{user.joined}</div>

      <div style={{ textAlign: "center" }}>
        <div
          className="status-dot"
          style={{ background: STATUS_COLOR[user.status] }}
          title={user.status}
        ></div>
      </div>
    </div>
  );
};
