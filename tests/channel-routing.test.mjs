import assert from "node:assert/strict";
import test from "node:test";

import {
  selectChannelManager,
  toggleChannelManager,
} from "../app/channel-routing.mjs";

test("adds and removes manager chips while keeping at least one recipient", () => {
  assert.deepEqual(
    toggleChannelManager(["anna", "mikhail"], "maria"),
    ["anna", "mikhail", "maria"],
  );
  assert.deepEqual(
    toggleChannelManager(["anna", "mikhail"], "anna"),
    ["mikhail"],
  );
  assert.deepEqual(toggleChannelManager(["mikhail"], "mikhail"), ["mikhail"]);
});

test("routes every lead to the sole manager selected for a channel", () => {
  const managerId = selectChannelManager(
    ["mikhail"],
    ["anna", "mikhail", "maria"],
    { anna: 639, mikhail: 635, maria: 631 },
  );

  assert.equal(managerId, "mikhail");
});

test("uses round robin between selected managers who are currently free", () => {
  const managerId = selectChannelManager(
    ["anna", "mikhail", "maria"],
    ["anna", "mikhail"],
    { anna: 639, mikhail: 635, maria: 631 },
  );

  assert.equal(managerId, "mikhail");
});

test("keeps the lead queued when none of the selected managers are free", () => {
  const managerId = selectChannelManager(
    ["mikhail"],
    ["anna", "maria"],
    { anna: 639, mikhail: 635, maria: 631 },
  );

  assert.equal(managerId, null);
});
