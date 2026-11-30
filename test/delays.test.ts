import { test } from "node:test";
import assert from "node:assert/strict";
import { summarizeDelays } from "../src/tools.ts";
import type { ScheduleItem } from "../src/types.ts";

const t = (id: string, line: string, abbr: string, secLate: number, status = "") =>
  ({ TRAIN_ID: id, LINE: line, LINEABBREVIATION: abbr, LINECODE: "", DESTINATION: "Trenton", SEC_LATE: String(secLate), STATUS: status }) as unknown as ScheduleItem;

test("summarizeDelays counts each train once, worst lines first, and skips Amtrak", () => {
  const report = summarizeDelays([
    t("3801", "Northeast Corrdr", "NEC", 0),
    t("3801", "Northeast Corrdr", "NEC", 600), // same train seen later at another hub, 10 min late
    t("3803", "Northeast Corrdr", "NEC", 60),
    t("3201", "No Jersey Coast", "NJCL", 0, "Cancelled"),
    t("3203", "No Jersey Coast", "NJCL", 0),
    t("A2101", "AMTRAK", "AMTK", 1800),
  ]);
  assert.deepEqual(report.map((d) => d.short), ["NJCL", "NEC"]);
  const nec = report.find((d) => d.short === "NEC")!;
  assert.equal(nec.trains, 2);
  assert.equal(nec.late, 1);
  assert.equal(nec.worst?.train, "3801");
  assert.equal(nec.worst?.minutesLate, 10);
  const njcl = report.find((d) => d.short === "NJCL")!;
  assert.equal(njcl.cancelled, 1);
  assert.equal(njcl.worst, null);
});
