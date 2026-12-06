import assert from "node:assert/strict";
import { test } from "node:test";
import plugin from "@askrjs/lint";

test("the built package exports an Oxlint plugin", () => {
  assert.equal(plugin.meta.name, "@askrjs/lint");
  assert.equal(typeof plugin.rules, "object");
  assert.ok(plugin.rules);
});
