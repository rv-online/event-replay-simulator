import assert from "node:assert/strict";
import test from "node:test";
import { EventReplaySimulatorStore, seedEventReplaySimulator } from "../src/domain.js";

test("summarizes events", () => {
  const store = new EventReplaySimulatorStore();
  store.seed(seedEventReplaySimulator);
  const summary = store.summary();
  assert.equal(summary.total, 3);
  assert.ok(Object.keys(summary.states).length >= 1);
});

test("lists seeded events", () => {
  const store = new EventReplaySimulatorStore();
  store.seed(seedEventReplaySimulator);
  assert.equal(store.list().length, 3);
});
