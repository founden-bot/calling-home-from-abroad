(()=>{ "use strict"; const modules = {}; const require = id => modules[id];
modules["./calendar"] = (()=>{ const exports = {};
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.stamp = stamp;
exports.fold = fold;
function stamp(ms) {
    return new Date(ms).toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
}
function fold(line) {
    const encoder = new TextEncoder();
    let out = "", size = 0;
    for (const ch of line) {
        const bytes = encoder.encode(ch).byteLength;
        if (size + bytes > 75) {
            out += "\r\n ";
            size = 1;
        }
        out += ch;
        size += bytes;
    }
    return out;
}

return exports; })();
modules["./office-calendar"] = (()=>{ const exports = {};
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.openingLabel = void 0;
exports.officeEvent = officeEvent;
exports.saveOpening = saveOpening;
const calendar_1 = require("./calendar");
exports.openingLabel = {
    en: "Add opening time to calendar",
    es: "Añadir la apertura al calendario",
    pt: "Adicionar a abertura ao calendário",
    tl: "Ilagay sa kalendaryo ang oras ng pagbubukas",
    de: "Öffnungszeit im Kalender speichern",
    fr: "Ajouter l’ouverture à mon agenda",
    it: "Aggiungi l’apertura al calendario",
    ja: "受付開始をカレンダーに追加",
    ko: "업무 시작 시간을 캘린더에 추가",
    nl: "Openingstijd in agenda zetten",
    tr: "Açılış saatini takvime ekle",
    ar: "إضافة وقت بدء العمل إلى التقويم",
    pl: "Dodaj godzinę otwarcia do kalendarza",
};
function calendarText(value) {
    return value.replace(/\\/g, "\\\\").replace(/\r\n?|\n/g, "\\n").replace(/[,;]/g, "\\$&");
}
function officeEvent(item, now) {
    const start = item.opens.getTime();
    if (!Number.isFinite(start) || start <= now || !/^[1-9]\d{5,14}$/.test(item.digits) || !/^[A-Z]{2}$/.test(item.iso2))
        return null;
    const dial = new URL(item.home);
    dial.search = new URLSearchParams({
        to: item.iso2, n: item.digits, utm_source: "office-calendar", utm_medium: "calendar",
        utm_campaign: "office-hours-abroad", utm_content: item.source,
    }).toString();
    dial.hash = "call";
    const name = calendarText(item.org);
    return [
        "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//" + dial.host + "//Office hours//EN",
        "CALSCALE:GREGORIAN", "BEGIN:VEVENT",
        "UID:opening-" + item.digits + "-" + (0, calendar_1.stamp)(start) + "@" + dial.host,
        "DTSTAMP:" + (0, calendar_1.stamp)(now), "DTSTART:" + (0, calendar_1.stamp)(start), "DTEND:" + (0, calendar_1.stamp)(start + 15 * 60000),
        "CLASS:PRIVATE", "TRANSP:TRANSPARENT", "SUMMARY:" + name,
        "DESCRIPTION:+" + item.digits + "\\n" + dial.href,
        "URL:" + dial.href, "BEGIN:VALARM", "TRIGGER:PT0S", "ACTION:DISPLAY",
        "DESCRIPTION:" + name, "END:VALARM", "END:VEVENT", "END:VCALENDAR", "",
    ].map(calendar_1.fold).join("\r\n");
}
function saveOpening(item) {
    const event = officeEvent(item, Date.now());
    if (!event)
        return false;
    const link = document.createElement("a");
    link.href = URL.createObjectURL(new Blob([event], { type: "text/calendar;charset=utf-8" }));
    link.download = "office-call.ics";
    document.body.append(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(link.href), 30000);
    return true;
}

return exports; })();
modules["./line-hours"] = (()=>{ const exports = {};
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.windowOnDate = windowOnDate;
exports.instantAt = instantAt;
exports.readerClock = readerClock;
exports.readState = readState;
function windowOnDate(slot, weekday, date) {
    if (!slot.days.includes(weekday))
        return false;
    return !slot.occurrence || Math.ceil(Number(date.slice(-2)) / 7) === slot.occurrence;
}
const LINE_ZONE = "America/New_York";
const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const ZONE_ALIASES = {
    "America/Bermuda": "Atlantic/Bermuda",
    "Europe/Kyiv": "Europe/Kiev",
    "America/Ciudad_Juarez": "America/Ojinaga",
    "Asia/Qostanay": "Asia/Almaty",
};
function safeZone(tz) {
    for (const candidate of [tz, ZONE_ALIASES[tz]].filter((v) => Boolean(v))) {
        try {
            new Intl.DateTimeFormat("en-US", { timeZone: candidate });
            return candidate;
        }
        catch {
        }
    }
    return null;
}
function wallClock(tz, at) {
    const parts = new Intl.DateTimeFormat("en-US", {
        timeZone: tz,
        weekday: "short",
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit",
        hourCycle: "h23",
    }).formatToParts(at);
    const get = (type) => parts.find((p) => p.type === type)?.value ?? "";
    return {
        weekday: WEEKDAYS.indexOf(get("weekday")),
        year: Number(get("year")),
        month: Number(get("month")),
        day: Number(get("day")),
        minutes: Number(get("hour")) * 60 + Number(get("minute")),
    };
}
function instantAt(tz, year, month, day, hour, minute) {
    const asUtc = Date.UTC(year, month - 1, day, hour, minute);
    let guess = asUtc;
    for (let i = 0; i < 2; i++) {
        const w = wallClock(tz, new Date(guess));
        const shownAsUtc = Date.UTC(w.year, w.month - 1, w.day, Math.floor(w.minutes / 60), w.minutes % 60);
        guess += asUtc - shownAsUtc;
    }
    return new Date(guess);
}
function readerClock(at, now, intl) {
    const sameDay = at.toDateString() === now.toDateString();
    const midnight = (d) => Date.UTC(d.getFullYear(), d.getMonth(), d.getDate());
    const far = midnight(at) - midnight(now) >= 6 * 86400000;
    return new Intl.DateTimeFormat(intl, {
        ...(sameDay ? {} : { weekday: "long" }),
        ...(far ? { month: "long", day: "numeric" } : {}),
        hour: "numeric",
        minute: "2-digit",
    }).format(at);
}
const LOOKAHEAD_DAYS = 22;
function isoDate(year, month, day) {
    return `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}
function closedFromMinute(closures, date) {
    const c = closures.find((x) => x.date === date);
    if (!c || c.hours)
        return null;
    return c.from ? c.from[0] * 60 + c.from[1] : 0;
}
function hoursOn(windows, closures, date, weekday) {
    const minutes = (w) => ({ o: w.open[0] * 60 + w.open[1], c: w.close[0] * 60 + w.close[1] });
    const own = closures.find((x) => x.date === date)?.hours;
    if (own)
        return [minutes(own)];
    const cut = closedFromMinute(closures, date) ?? Number.POSITIVE_INFINITY;
    return windows
        .filter((w) => windowOnDate(w, weekday, date))
        .map(minutes)
        .map(({ o, c }) => ({ o, c: Math.min(c, cut) }))
        .filter(({ o, c }) => o < c);
}
function readState(windows, now, lineZone = LINE_ZONE, closures = []) {
    const zone = Intl.DateTimeFormat().resolvedOptions().timeZone || "your time zone";
    const LINE = safeZone(lineZone);
    if (windows === "always") {
        if (!closures.length || !LINE)
            return { kind: "always", zone };
        try {
            const ny = wallClock(LINE, now);
            const cut = closedFromMinute(closures, isoDate(ny.year, ny.month, ny.day));
            if (cut === null)
                return { kind: "always", zone };
            if (ny.minutes < cut) {
                return { kind: "open", until: instantAt(LINE, ny.year, ny.month, ny.day, Math.floor(cut / 60), cut % 60), zone };
            }
            for (let d = 1; d < LOOKAHEAD_DAYS; d++) {
                const probe = new Date(Date.UTC(ny.year, ny.month - 1, ny.day + d, 12));
                const y = probe.getUTCFullYear();
                const m = probe.getUTCMonth() + 1;
                const day = probe.getUTCDate();
                if (closedFromMinute(closures, isoDate(y, m, day)) !== 0) {
                    return { kind: "closed", opens: instantAt(LINE, y, m, day, 0, 0), zone, holiday: true };
                }
            }
            return null;
        }
        catch {
            return null;
        }
    }
    if (!LINE)
        return null;
    try {
        const ny = wallClock(LINE, now);
        const today = isoDate(ny.year, ny.month, ny.day);
        for (const { o, c } of hoursOn(windows, closures, today, ny.weekday)) {
            if (ny.minutes >= o && ny.minutes < c) {
                return { kind: "open", until: instantAt(LINE, ny.year, ny.month, ny.day, Math.floor(c / 60), c % 60), zone };
            }
        }
        const holidayHours = closures.find((x) => x.date === today)?.hours;
        const cutToday = holidayHours ? holidayHours.close[0] * 60 + holidayHours.close[1] : closedFromMinute(closures, today);
        const holidayToday = cutToday !== null &&
            ny.minutes >= cutToday &&
            windows.some((w) => windowOnDate(w, ny.weekday, today) && w.close[0] * 60 + w.close[1] > cutToday);
        for (let d = 0; d < LOOKAHEAD_DAYS; d++) {
            const probe = new Date(Date.UTC(ny.year, ny.month - 1, ny.day + d, 12));
            const weekday = probe.getUTCDay();
            const y = probe.getUTCFullYear();
            const m = probe.getUTCMonth() + 1;
            const day = probe.getUTCDate();
            const openings = hoursOn(windows, closures, isoDate(y, m, day), weekday)
                .map(({ o }) => instantAt(LINE, y, m, day, Math.floor(o / 60), o % 60))
                .filter((t) => t.getTime() > now.getTime())
                .sort((a, b) => a.getTime() - b.getTime());
            if (openings.length)
                return { kind: "closed", opens: openings[0], zone, ...(holidayToday ? { holiday: true } : {}) };
        }
        return null;
    }
    catch {
        return null;
    }
}

return exports; })();
(function runPage({readState}, {saveOpening}) {
  const data = JSON.parse(document.getElementById("facts").textContent);
  const local = new Intl.DateTimeFormat(data.intl, { weekday:"short", month:"short", day:"numeric", hour:"numeric", minute:"2-digit" });
  const panels = Array.from(document.querySelectorAll("article"));
  function update() {
    const now = new Date();
    panels.forEach((card, i) => {
      const row = data.rows[i];
      const state = readState(row.windows, now, row.zone, row.closures);
      const button = card.querySelector("button");
      button.hidden = state?.kind !== "closed";
      button.onclick = button.hidden ? null : () => {
        if (!saveOpening({ ...row, home:data.home, opens:state.opens, source:"github" })) update();
      };
      card.querySelector(".status").textContent = !state ? "" : state.kind === "always" ? data.always :
        data[state.kind].replace("{time}", local.format(state.opens || state.until)).replace("{tz}", state.zone);
    });
  }
  update();
  window.addEventListener("pageshow", update);
  document.addEventListener("visibilitychange", update);
  window.setInterval(update, 30000);
})(modules["./line-hours"], modules["./office-calendar"]); })();