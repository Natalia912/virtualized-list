type FilterOption = {
  name: string;
  value: string;
};

export const roleOptions: FilterOption[] = [
  { name: "All roles", value: "all" },
  { name: "Engineer", value: "engineer" },
  { name: "Designer", value: "designer" },
  { name: "Product", value: "product" },
  { name: "Data", value: "data" },
];

export const statusOptions: FilterOption[] = [
  { name: "All statuses", value: "all" },
  { name: "Active", value: "active" },
  { name: "Away", value: "away" },
  { name: "Offline", value: "offline" },
];
