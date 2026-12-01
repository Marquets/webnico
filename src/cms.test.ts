import { describe, expect, it } from "vitest";
import { localPhoto } from "./cms";

describe("localPhoto", () => {
  it("serves TinaCloud photo URLs from the site itself", () => {
    expect(localPhoto("https://assets.tina.io/3a00bc64-1837-4d7e-940a-cc1f1c0c7126/sesiones/nico-camisa.jpg")).toBe(
      "/sesiones/nico-camisa.jpg",
    );
    expect(localPhoto("/sesiones/nico-camisa.jpg")).toBe("/sesiones/nico-camisa.jpg");
  });
});
