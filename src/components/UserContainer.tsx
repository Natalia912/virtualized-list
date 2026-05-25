import type { PropsWithChildren, RefObject, UIEvent } from "react";

type UserContainerProps = PropsWithChildren<{
  totalHeight: number;
  onScroll: (event: UIEvent<HTMLDivElement>) => void;
  viewportRef: RefObject<HTMLDivElement>;
}>;

export const UserContainer = ({
  children,
  totalHeight,
  onScroll,
  viewportRef,
}: UserContainerProps) => (
  <div className="list-container">
    <div className="list-header">
      <div></div>
      <div>User</div>
      <div>Role</div>
      <div>Joined</div>
      <div>Status</div>
    </div>
    <div className="scroll-viewport" ref={viewportRef} onScroll={onScroll}>
      <div className="total-height" style={{ height: totalHeight }}>
        <div className="visible-items">{children}</div>
      </div>
    </div>
  </div>
);
