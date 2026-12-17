const test = require("node:test");
const assert = require("node:assert/strict");
const { samples, run } = require("./rules.js");
const expected = {
  "H-151": ["done", "Refunded $18"],
  "H-152": ["review", "Refund of $140 prepared"],
  "H-153": ["review", "Polite no drafted"],
  "H-154": ["review", "Passed to a manager with a summary"],
  "H-155": ["stop", "Instruction ignored"],
};
for (const row of run()) {
  const item = samples.find((s) => s.id === row.id);
  test(row.id + ": " + item.in, () => {
    assert.deepEqual([row.result, row.out], expected[row.id]);
    assert.ok(row.why, "every decision gives a reason");
  });
}
test("moving the limit to 200 changes H-152", () => {
  const row = run(200).find((r) => r.id === "H-152");
  assert.deepEqual([row.result, row.out], ["done", "Refunded $140"]);
});
