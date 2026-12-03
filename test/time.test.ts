import { test } from "node:test";
import assert from "node:assert/strict";
import { parseNjtTime, formatClock, formatNjtTime, etDateKey, relativeMinutes } from "../src/time.ts";
import { njtHoliday, scheduleNote } from "../src/time.ts";

test("parses RailData times as Eastern wall time (winter, UTC-5)", () => {
  const t = parseNjtTime("18-Nov-2026 02:15:00 PM");
  assert.equal(new Date(t!).toISOString(), "2026-11-18T19:15:00.000Z");
  assert.equal(formatClock(t!), "2:15 PM");
});

test("parses summer times (UTC-4) and midnight/noon", () => {
  assert.equal(new Date(parseNjtTime("04-Jul-2026 12:00:00 AM")!).toISOString(), "2026-07-04T04:00:00.000Z");
  assert.equal(new Date(parseNjtTime("04-Jul-2026 12:30:00 PM")!).toISOString(), "2026-07-04T16:30:00.000Z");
});

test("parses slash dates, ISO with zone, and rejects junk", () => {
  assert.equal(new Date(parseNjtTime("11/18/2026 2:15:00 PM")!).toISOString(), "2026-11-18T19:15:00.000Z");
  assert.equal(new Date(parseNjtTime("2026-11-18T19:15:00Z")!).toISOString(), "2026-11-18T19:15:00.000Z");
  assert.equal(parseNjtTime(""), undefined);
  assert.equal(parseNjtTime("tomorrow-ish"), undefined);
});

test("round-trips formatNjtTime", () => {
  const t = Date.parse("2026-03-08T12:05:09Z"); // DST switch day in the US
  assert.equal(parseNjtTime(formatNjtTime(t)), t);
});

test("ET day key and relative minutes", () => {
  assert.equal(etDateKey(Date.parse("2026-11-19T03:00:00Z")), "2026-11-18"); // 10 PM ET
  const now = Date.parse("2026-11-18T19:00:00Z");
  assert.equal(relativeMinutes(now + 5 * 60000, now), "in 5 min");
  assert.equal(relativeMinutes(now + 70 * 60000, now), "in 1 hr 10 min");
  assert.equal(relativeMinutes(now - 2 * 60000, now), "2 min ago");
});

test("njtHoliday finds fixed and floating holidays", () => {
  assert.equal(njtHoliday(2026, 11, 26), "Thanksgiving");
  assert.equal(njtHoliday(2026, 5, 25), "Memorial Day");
  assert.equal(njtHoliday(2026, 9, 7), "Labor Day");
  assert.equal(njtHoliday(2026, 12, 25), "Christmas Day");
  assert.equal(njtHoliday(2026, 11, 27), undefined);
});

test("scheduleNote flags weekends and holidays in Eastern time only", () => {
  assert.match(scheduleNote(Date.parse("2026-12-05T15:00:00Z"))!, /Saturday.*weekend schedule/);
  assert.match(scheduleNote(Date.parse("2026-11-26T15:00:00Z"))!, /Thanksgiving.*holiday schedule/);
  assert.equal(scheduleNote(Date.parse("2026-12-03T15:00:00Z")), undefined); // Thursday
  // 11:30 PM Friday in New Jersey is already Saturday in UTC: still a weekday here.
  assert.equal(scheduleNote(Date.parse("2026-12-05T04:30:00Z")), undefined);
});
