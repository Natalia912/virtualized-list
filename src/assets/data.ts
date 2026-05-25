const firstNames = [
  "Alice",
  "Ben",
  "Carlos",
  "Diana",
  "Ethan",
  "Fatima",
  "George",
  "Hannah",
  "Ivan",
  "Julia",
  "Kevin",
  "Layla",
  "Marcus",
  "Nina",
  "Oscar",
  "Priya",
  "Quinn",
  "Rachel",
  "Sam",
  "Tara",
  "Uma",
  "Victor",
  "Wendy",
  "Xander",
  "Yasmine",
  "Zoe",
  "Aaron",
  "Bella",
  "Chris",
  "Dara",
  "Eli",
  "Fiona",
  "Gavin",
  "Hana",
  "Ian",
  "Jade",
  "Kai",
  "Luna",
  "Milo",
  "Nora",
  "Owen",
  "Pia",
  "Remy",
  "Sara",
  "Tom",
  "Uri",
  "Vera",
  "Will",
  "Xia",
  "Yara",
];

const lastNames = [
  "Smith",
  "Johnson",
  "Williams",
  "Brown",
  "Jones",
  "Garcia",
  "Miller",
  "Davis",
  "Wilson",
  "Moore",
  "Taylor",
  "Anderson",
  "Thomas",
  "Jackson",
  "White",
  "Harris",
  "Martin",
  "Thompson",
  "Young",
  "Lee",
  "Walker",
  "Hall",
  "Allen",
  "King",
  "Wright",
  "Scott",
  "Torres",
  "Nguyen",
  "Hill",
  "Adams",
  "Baker",
  "Nelson",
  "Carter",
  "Mitchell",
  "Perez",
  "Roberts",
  "Turner",
  "Phillips",
  "Campbell",
  "Parker",
  "Evans",
  "Edwards",
  "Collins",
  "Stewart",
  "Sanchez",
  "Morris",
  "Rogers",
  "Reed",
  "Cook",
  "Morgan",
];

export const ROLES = [
  "Engineer",
  "Designer",
  "Product",
  "Marketing",
  "Data",
] as const;

export const ROLE_META = {
  Engineer: { color: "blue", icon: "ti-code" },
  Designer: { color: "purple", icon: "ti-palette" },
  Product: { color: "teal", icon: "ti-chart-bar" },
  Marketing: { color: "coral", icon: "ti-speakerphone" },
  Data: { color: "amber", icon: "ti-database" },
};

export const STATUSES = ["active", "away", "offline"] as const;

export const STATUS_COLOR = {
  active: "#1D9E75",
  away: "#EF9F27",
  offline: "#B4B2A9",
};

const companies = [
  "Acme Corp",
  "Globex",
  "Initech",
  "Umbrella",
  "Hooli",
  "Pied Piper",
  "Dunder Mifflin",
  "Vandelay",
  "Bluth Co",
  "Sterling Cooper",
];
const domains = [
  "gmail.com",
  "outlook.com",
  "yahoo.com",
  "proton.me",
  "hey.com",
];

const avatarPalettes = [
  ["#E6F1FB", "#0C447C"],
  ["#E1F5EE", "#085041"],
  ["#EEEDFE", "#3C3489"],
  ["#FAECE7", "#712B13"],
  ["#FAEEDA", "#633806"],
  ["#FBEAF0", "#72243E"],
];

// Deterministic pseudo-random — same seed always gives same list
function seededRand(seed: number) {
  const x = Math.sin(seed + 1) * 10000;
  return x - Math.floor(x);
}

function pick<T>(arr: T[], seed: number) {
  return arr[Math.floor(seededRand(seed) * arr.length)];
}

function genDate(seed: number) {
  const y = 2019 + Math.floor(seededRand(seed) * 5);
  const m = String(1 + Math.floor(seededRand(seed + 1) * 12)).padStart(2, "0");
  const d = String(1 + Math.floor(seededRand(seed + 2) * 28)).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export type User = {
  id: number;
  name: string;
  email: string;
  role: (typeof ROLES)[number];
  status: (typeof STATUSES)[number];
  company: string;
  joined: string;
  initials: string;
  avatarBg: string;
  avatarFg: string;
};

export function generateUsers(count = 10_000): User[] {
  return Array.from({ length: count }, (_, i) => {
    const firstName = pick(firstNames, i * 3);
    const lastName = pick(lastNames, i * 3 + 1);
    const role = pick([...ROLES], i * 3 + 2);
    const status = pick([...STATUSES], i * 7);
    const company = pick(companies, i * 5);
    const domain = pick(domains, i * 4);
    const [avatarBg, avatarFg] =
      avatarPalettes[Math.floor(seededRand(i * 2) * avatarPalettes.length)];

    return {
      id: i + 1,
      name: `${firstName} ${lastName}`,
      email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}${i}@${domain}`,
      role,
      status,
      company,
      joined: genDate(i * 9),
      initials: `${firstName[0]}${lastName[0]}`,
      avatarBg,
      avatarFg,
    };
  });
}
