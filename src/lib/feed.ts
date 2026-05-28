export type Row = {
  time: string;
  dest: string;
  via: string;
  track: string;
  status: string;
};

const DESTINATIONS = [
  ["GRAND CENTRAL", "PARK AVE", "1"],
  ["PENN STATION", "TRACK B", "7"],
  ["UNION DEPOT", "RIVERFRONT", "3"],
  ["NORTH STATION", "CHARLES", "12"],
  ["BACK BAY", "ORANGE LINE", "5"],
  ["JAMAICA", "WOODHAVEN", "9"],
  ["JFK AIRPORT", "AIRTRAIN", "14"],
  ["NEWARK", "DOWNTOWN", "2"],
  ["STAMFORD", "SHORE LINE", "4"],
  ["NEW HAVEN", "SHORE LINE", "6"],
  ["TRENTON", "PRINCETON", "10"],
  ["MONTAUK", "BABYLON", "11"],
  ["LONG BEACH", "ATLANTIC", "8"],
  ["YONKERS", "HUDSON LINE", "13"],
  ["POUGHKEEPSIE", "HUDSON LINE", "15"],
  ["WAKEFIELD", "HARLEM LINE", "16"],
  ["BREWSTER", "HARLEM LINE", "17"],
  ["SUNNYSIDE YARD", "EXPRESS", "18"],
  ["WASHINGTON DC", "ACELA", "1"],
  ["PHILADELPHIA", "ACELA", "2"],
  ["BOSTON SOUTH", "ACELA", "5"],
  ["MONTREAL", "ADIRONDACK", "7"],
  ["TORONTO", "MAPLE LEAF", "9"],
];

const STATUSES = [
  "ON TIME",
  "ON TIME",
  "ON TIME",
  "ON TIME",
  "BOARDING",
  "DELAYED 5",
  "DELAYED 10",
  "DELAYED 12",
  "ARRIVED",
  "CANCELLED",
];

function fmtTime(d: Date) {
  const h = String(d.getHours()).padStart(2, "0");
  const m = String(d.getMinutes()).padStart(2, "0");
  return `${h}:${m}`;
}

function rand<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

export function initialRows(n: number, now = new Date()): Row[] {
  const used = new Set<string>();
  const rows: Row[] = [];
  let cursor = new Date(now.getTime());
  while (rows.length < n) {
    const pick = rand(DESTINATIONS);
    if (used.has(pick[0])) continue;
    used.add(pick[0]);
    cursor = new Date(cursor.getTime() + (3 + Math.floor(Math.random() * 8)) * 60_000);
    rows.push({
      time: fmtTime(cursor),
      dest: pick[0],
      via: pick[1],
      track: pick[2],
      status: rand(STATUSES),
    });
  }
  return rows;
}

export function bumpRow(row: Row): Row {
  return { ...row, status: rand(STATUSES) };
}

export function rollNext(rows: Row[], now = new Date()): Row[] {
  const head = rows[0];
  const tail = rows.slice(1);
  const used = new Set(tail.map((r) => r.dest));
  let pick = rand(DESTINATIONS);
  let tries = 0;
  while (used.has(pick[0]) && tries < 20) {
    pick = rand(DESTINATIONS);
    tries += 1;
  }
  const last = tail.length ? parseTime(tail[tail.length - 1].time, now) : now;
  const next = new Date(last.getTime() + (3 + Math.floor(Math.random() * 8)) * 60_000);
  void head;
  return [
    ...tail,
    {
      time: fmtTime(next),
      dest: pick[0],
      via: pick[1],
      track: pick[2],
      status: rand(STATUSES),
    },
  ];
}

function parseTime(s: string, base: Date) {
  const [h, m] = s.split(":").map(Number);
  const d = new Date(base);
  d.setHours(h, m, 0, 0);
  return d;
}
