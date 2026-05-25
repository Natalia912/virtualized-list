import { useMemo } from "react";
import { generateUsers } from "../assets/data";

export const useGetUsers = () => {
  const users = useMemo(() => generateUsers(), []);

  return { users };
};
