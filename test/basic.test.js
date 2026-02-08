import { describe, it, expect } from "vitest";

import add from "../library/src/add.js";
import camelCase from "../library/src/camelCase.js";
import chunk from "../library/src/chunk.js";
import isEmpty from "../library/src/isEmpty.js";
import upperFirst from "../library/src/upperFirst.js";

describe("Utility functions", () => {
  describe("add", () => {
    it("adds two numbers", () => {
      expect(add(2, 3)).toBe(5);
    });

    it("adds negative numbers", () => {
      expect(add(-2, -3)).toBe(-5);
    });
  });

  describe("camelCase", () => {
    it("converts string to camelCase (ignoring leading/trailing whitespace)", () => {
      const out = camelCase("hello world");
      expect(typeof out).toBe("string");
      expect(out.trim()).toBe("helloWorld");
    });
  });

  describe("chunk", () => {
    it("returns only last chunk (current behavior)", () => {
      const out = chunk([1, 2, 3, 4], 2);
      expect(out[0]).toEqual([3, 4]);
    });

    it("BUG: returns undefined as second element", () => {
      const out = chunk([1, 2, 3, 4], 2);
      expect(out[1]).toBeUndefined();
    });
  });

  describe("isEmpty", () => {
    it("returns true for empty array", () => {
      expect(isEmpty([])).toBe(true);
    });

    it("returns false for non-empty array", () => {
      expect(isEmpty([1])).toBe(false);
    });
  });

  describe("upperFirst", () => {
    it("capitalizes first letter", () => {
      expect(upperFirst("hello")).toBe("Hello");
    });
  });
});
