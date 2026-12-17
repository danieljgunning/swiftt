/* Swiftt Coffee: small interactions, no dependencies.
   Edit HOURS and CLOSURES below when the trading times change. */

// Opening hours by day number (0 = Sunday), as decimal hours in Coffs Harbour time. null = closed.
const HOURS = {
  0: null,
  1: [5.5, 12],
  2: [5.5, 12],
  3: [5.5, 12],
  4: [5.5, 12],
  5: [5.5, 12],
  6: [6.5, 12],
};

// Holiday closures. Dates are inclusive, YYYY-MM-DD. `notice` shows in the hero from `showFrom` until `to`.
const CLOSURES = [
  {
    from: "2026-12-25",
    to: "2027-01-04",
    showFrom: "2026-12-01",
    notice: "Closed 25 Dec – 4 Jan for Christmas. Back Tuesday 5 Jan.",
  },
];

const TZ = "Australia/Sydney";
const DAY_NAMES = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

/* ---------- time in Coffs Harbour ---------- */
function coffsNow() {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat("en-AU", {
      timeZone: TZ, year: "numeric", month: "2-digit", day: "2-digit",
      hour: "2-digit", minute: "2-digit", hourCycle: "h23", weekday: "short",
    }).formatToParts(new Date()).map((p) => [p.type, p.value])
  );
  const date = `${parts.year}-${parts.month}-${parts.day}`;
  const day = new Date(`${date}T12:00:00Z`).getUTCDay();
  return { date, day, hour: Number(parts.hour) + Number(parts.minute) / 60 };
}

function addDays(isoDate, n) {
  const d = new Date(`${isoDate}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + n);
  return { date: d.toISOString().slice(0, 10), day: d.getUTCDay() };
}

const closureOn = (date) => CLOSURES.find((c) => date >= c.from && date <= c.to);

function fmt(h) {
  const hr = Math.floor(h);
  const min = Math.round((h - hr) * 60);
  const suffix = hr >= 12 ? "pm" : "am";
  const h12 = hr % 12 || 12;
  return min ? `${h12}:${String(min).padStart(2, "0")}${suffix}` : `${h12}${suffix}`;
}

/* ---------- open / closed pill ---------- */
function updateStatus() {
  const el = document.querySelector("[data-status]");
  if (!el) return;
  const text = el.querySelector("[data-status-text]");
  const now = coffsNow();
  const todays = closureOn(now.date) ? null : HOURS[now.day];

  let open = false;
  let message;

  if (todays && now.hour >= todays[0] && now.hour < todays[1]) {
    open = true;
    message = `Open now · until ${fmt(todays[1])}`;
  } else if (todays && now.hour < todays[0]) {
    message = `Opens ${fmt(todays[0])} today`;
  } else {
    // find the next open day, skipping closures
    for (let i = 1; i <= 21; i++) {
      const next = addDays(now.date, i);
      const hrs = closureOn(next.date) ? null : HOURS[next.day];
      if (hrs) {
        const when = i === 1 ? "tomorrow" : DAY_NAMES[next.day];
        message = `${closureOn(now.date) ? "Closed for Christmas · " : "Closed · "}opens ${when} ${fmt(hrs[0])}`;
        break;
      }
    }
  }

  text.textContent = message || "Closed";
  el.classList.toggle("is-open", open);
  el.classList.toggle("is-closed", !open);

  // highlight today in the hours table
  document.querySelectorAll(".hours tr").forEach((tr) => {
    tr.classList.toggle("today", (tr.dataset.days || "").split(",").map(Number).includes(now.day));
  });
}

/* ---------- holiday notice ---------- */
function updateNotice() {
  const el = document.querySelector("[data-notice]");
  if (!el) return;
  const { date } = coffsNow();
  const c = CLOSURES.find((c) => date >= (c.showFrom || c.from) && date <= c.to);
  if (c) {
    el.textContent = c.notice;
    el.hidden = false;
  }
}

/* ---------- reveal on scroll ---------- */
const io = new IntersectionObserver(
  (entries) => entries.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
  }),
  { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
);
document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

/* ---------- misc ---------- */
document.querySelectorAll("[data-year]").forEach((el) => (el.textContent = new Date().getFullYear()));

updateStatus();
updateNotice();
setInterval(updateStatus, 60 * 1000);
