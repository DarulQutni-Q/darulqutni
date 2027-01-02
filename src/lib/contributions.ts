import snapshot from "../data/contributions-snapshot.json";

// Real contribution data, fetched at build time from the public GitHub
// contributions fragment (no token needed). If the fetch fails, fall back
// to the committed snapshot and keep its date on the label.
const currentYear = Number(
  new Intl.DateTimeFormat("en", { year: "numeric", timeZone: "Asia/Jakarta" }).format(new Date()),
);
const YEARS = [String(currentYear), String(currentYear - 1)];

async function fetchYear(year: string) {
  const res = await fetch(
    `https://github.com/users/DarulQutni-Q/contributions?from=${year}-01-01&to=${year}-12-31`,
    { headers: { "user-agent": "Mozilla/5.0" } },
  );
  if (!res.ok) throw new Error(`contributions ${year}: ${res.status}`);
  const html = await res.text();
  const totalMatch = html.match(/([\d,]+)\s+contributions?\s+in/);
  const days = new Map(
    [...html.matchAll(/data-date="(\d{4}-\d{2}-\d{2})"[^>]*data-level="(\d)"/g)].map(
      (m) => [m[1], Number(m[2])],
    ),
  );
  if (!totalMatch || days.size < 300) throw new Error(`contributions ${year}: bad payload`);
  const levels: number[] = [];
  const d = new Date(Date.UTC(Number(year), 0, 1));
  while (d.getUTCFullYear() === Number(year)) {
    levels.push(days.get(d.toISOString().slice(0, 10)) ?? 0);
    d.setUTCDate(d.getUTCDate() + 1);
  }
  return { total: Number(totalMatch[1].replace(/,/g, "")), levels };
}

export async function getContributions() {
  try {
    const years: Record<string, { total: number; levels: number[] }> = {};
    for (const year of YEARS) years[year] = await fetchYear(year);
    const asOf = new Date().toLocaleDateString("en-GB", {
      day: "numeric",
      month: "short",
      year: "numeric",
      timeZone: "Asia/Jakarta",
    });
    return { asOf, years };
  } catch {
    return snapshot;
  }
}
