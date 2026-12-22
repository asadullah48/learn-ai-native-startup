import { test } from "node:test";
import { strict as assert } from "node:assert";
import { daysOverdue } from "./daysOverdue.ts";

test("returns 5 when payment is 5 days overdue", () => {
  const result = daysOverdue("2026-01-10", "2026-01-15");

  assert.equal(result, 5);
});
test("returns 0 when payment is due today", () => {
  const result = daysOverdue("2026-01-15", "2026-01-15");

  assert.equal(result, 0);
});

test("returns 0 when payment is not yet due", () => {
  const result = daysOverdue("2026-01-20", "2026-01-15");

  assert.equal(result, 0);
});
