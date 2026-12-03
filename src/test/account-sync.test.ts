import { describe, expect, it } from "vitest";
import { chatsForNotebooks, parseExport, stateHash, syncDecision } from "@/lib/account-sync";

const h = stateHash({ a: 1 });
describe("syncDecision", () => {
  it("uploads when the account has no cloud copy", () => expect(syncDecision({ localHash: h, meta: {}, cloudAt: null })).toBe("upload"));
  it("downloads when only the cloud changed", () =>
    expect(syncDecision({ localHash: h, meta: { syncedAt: "2026-01-01T00:00:00Z", syncedHash: h }, cloudAt: "2026-02-01T00:00:00Z" })).toBe("download"));
  it("uploads when only this device changed", () =>
    expect(syncDecision({ localHash: stateHash({ a: 2 }), meta: { syncedAt: "2026-02-01T00:00:00Z", syncedHash: h }, cloudAt: "2026-02-01T00:00:00Z" })).toBe("upload"));
  it("flags a conflict when both changed", () =>
    expect(syncDecision({ localHash: stateHash({ a: 2 }), meta: { syncedAt: "2026-01-01T00:00:00Z", syncedHash: h }, cloudAt: "2026-02-01T00:00:00Z" })).toBe("conflict"));
  it("does nothing when already in sync", () =>
    expect(syncDecision({ localHash: h, meta: { syncedAt: "2026-02-01T00:00:00Z", syncedHash: h }, cloudAt: "2026-02-01T00:00:00Z" })).toBe("none"));
});

describe("account data isolation", () => {
  it("keeps only this account's notebook chats", () =>
    expect(Object.keys(chatsForNotebooks({ n1: [], other: [] }, ["n1"]))).toEqual(["n1"]));
  it("rejects files that are not AulaPlus exports", () => {
    expect(parseExport("{}")).toBeNull();
    expect(parseExport("nope")).toBeNull();
    expect(parseExport(JSON.stringify({ version: 1, state: { role: "teacher" } }))?.state).toEqual({ role: "teacher" });
  });
});
