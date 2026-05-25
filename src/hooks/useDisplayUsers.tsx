import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { CSSProperties, RefObject, UIEvent } from "react";
import type { User } from "../assets/data";

const ITEM_HEIGHT = 57;
const OVERSCAN = 5;

type VisibleUser = {
  user: User;
  index: number;
  top: number;
  style: CSSProperties;
};

export const useDisplayUsers = (users: User[]) => {
  const [scrollTop, setScrollTop] = useState(0);
  const [viewportHeight, setViewportHeight] = useState(400);
  const viewportRef = useRef<HTMLDivElement | null>(null);

  const totalHeight = users.length * ITEM_HEIGHT;

  const startIndex = Math.max(
    0,
    Math.floor(scrollTop / ITEM_HEIGHT) - OVERSCAN,
  );

  const endIndex = Math.min(
    users.length - 1,
    Math.ceil((scrollTop + viewportHeight) / ITEM_HEIGHT) + OVERSCAN,
  );

  const visibleUsers = useMemo<VisibleUser[]>(() => {
    return users.slice(startIndex, endIndex + 1).map((user, offset) => {
      const index = startIndex + offset;
      return {
        user,
        index,
        top: index * ITEM_HEIGHT,
        style: { top: index * ITEM_HEIGHT, height: ITEM_HEIGHT },
      };
    });
  }, [users, startIndex, endIndex]);

  const rowsRendered = visibleUsers.length;

  const handleScroll = useCallback((event: UIEvent<HTMLDivElement>) => {
    setScrollTop(event.currentTarget.scrollTop);
  }, []);

  useEffect(() => {
    const element = viewportRef.current;
    if (!element) return;

    const updateHeight = () => {
      setViewportHeight(element.clientHeight || 520);
    };

    updateHeight();

    const observer = new ResizeObserver(updateHeight);
    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return {
    visibleUsers,
    totalHeight,
    rowsRendered,
    scrollTop,
    handleScroll,
    viewportRef: viewportRef as RefObject<HTMLDivElement>,
  };
};
