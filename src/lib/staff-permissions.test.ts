import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { canManageStaffStatus } from "@/lib/staff-permissions";

describe("staff activation permissions", () => {
  it("allows only a confirmed administrator role", () => {
    assert.equal(canManageStaffStatus(true, false), true);
    assert.equal(canManageStaffStatus(false, false), false);
    assert.equal(canManageStaffStatus(true, true), false);
    assert.equal(canManageStaffStatus(false, true), false);
  });
});