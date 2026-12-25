import { test } from "node:test";
import { strict as assert } from "node:assert";
import { daysOverdue } from "./daysOverdue-v2.mjs";

test("counts complete overdue calendar days across a month boundary", () => {
  const result = daysOverdue("2026-02-27", "2026-03-02");

  assert.equal(result, 3);
});

test("returns 0 when today equals the due date", () => {
  const result = daysOverdue("2026-06-30", "2026-06-30");

  assert.equal(result, 0);
});

test("throws an error for an invalid calendar date", () => {
  assert.throws(() => daysOverdue("2026-02-30", "2026-03-05"));
});
