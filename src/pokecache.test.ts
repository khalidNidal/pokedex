import { describe, expect, test, vi } from "vitest";
import { Cache } from "./pokecache";

describe("Cache", () => {
  test("adds and gets an item", () => {
    const cache = new Cache(10000);
    cache.add("test-key", { name: "pikachu" });
    const val = cache.get<{ name: string }>("test-key");
    expect(val).toEqual({ name: "pikachu" });
    cache.stopReapLoop();
  });

  test("reaps old items", async () => {
    const interval = 10;
    const cache = new Cache(interval);
    cache.add("test-key", "test-val");
    
    // انتظر وقتاً أطول من الـ interval
    await new Promise((resolve) => setTimeout(resolve, interval * 2));
    
    expect(cache.get("test-key")).toBeUndefined();
    cache.stopReapLoop();
  });
});

