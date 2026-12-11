import { act, renderHook } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { MOBILE_QUERY, useMobileLayout } from "@/hooks/useMobileLayout";

const original = window.matchMedia;
afterEach(() => {
  window.matchMedia = original;
});

const fakeMedia = (initial: boolean) => {
  let listener: ((event: MediaQueryListEvent) => void) | null = null;
  const queries: string[] = [];
  window.matchMedia = ((query: string) => {
    queries.push(query);
    return {
      matches: initial,
      media: query,
      addEventListener: (_: string, fn: (event: MediaQueryListEvent) => void) => (listener = fn),
      removeEventListener: () => (listener = null),
    } as unknown as MediaQueryList;
  }) as typeof window.matchMedia;
  return { fire: (matches: boolean) => listener?.({ matches } as MediaQueryListEvent), queries };
};

describe("useMobileLayout", () => {
  it("já começa no valor certo, sem render de computador antes", () => {
    const media = fakeMedia(true);
    const { result } = renderHook(() => useMobileLayout());
    expect(result.current).toBe(true);
    expect(media.queries).toContain(MOBILE_QUERY);
  });

  it("acompanha a troca de largura", () => {
    const media = fakeMedia(true);
    const { result } = renderHook(() => useMobileLayout());
    act(() => media.fire(false));
    expect(result.current).toBe(false);
  });
});
