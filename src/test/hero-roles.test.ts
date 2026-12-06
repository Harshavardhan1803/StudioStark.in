import { describe, expect, it } from "vitest";
import { heroRoles, nextRoleIndex } from "@/data/heroRoles";

describe("hero roles", () => {
  it("lists the four roles", () => {
    expect([...heroRoles]).toEqual(["Video Editor", "Graphic Designer", "Content Creator", "UI/UX Designer"]);
  });
  it("never repeats the current role", () => {
    for (let c = 0; c < 4; c++) for (const r of [0, 0.3, 0.6, 0.999]) expect(nextRoleIndex(c, 4, () => r)).not.toBe(c);
  });
});
