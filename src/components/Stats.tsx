export const Stats = ({
  totalUsers,
  rows,
  scrollPosition = 0,
}: {
  totalUsers: number;
  rows: number;
  scrollPosition: number;
}) => (
  <div className="stats">
    <div className="stat">
      <div className="stat-label">Total users</div>
      <div className="stat-value" id="stat-total">
        {totalUsers ?? "-"}
      </div>
    </div>
    <div className="stat">
      <div className="stat-label">Rendered rows</div>
      <div className="stat-value" id="stat-rendered">
        {rows ?? "-"}
      </div>
    </div>
    <div className="stat">
      <div className="stat-label">Scroll position</div>
      <div className="stat-value" id="stat-scroll">
        {scrollPosition}px
      </div>
    </div>
  </div>
);
