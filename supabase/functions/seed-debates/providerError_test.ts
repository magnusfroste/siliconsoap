import { assertEquals } from "https://deno.land/std@0.177.0/testing/asserts.ts";
import { openRouterProviderError } from "./providerError.ts";

Deno.test("provider errors retain the OpenRouter status and message", () => {
  assertEquals(
    openRouterProviderError("lab/model", 402, { error: { message: "Insufficient credits" } }, ""),
    "OpenRouter error for lab/model: 402 - Insufficient credits",
  );
  assertEquals(
    openRouterProviderError("lab/model", 429, { error: { message: "Rate limited" } }, ""),
    "OpenRouter error for lab/model: 429 - Rate limited",
  );
});

Deno.test("provider errors retain a non-JSON upstream response", () => {
  assertEquals(
    openRouterProviderError("lab/model", 502, null, "Bad gateway"),
    "OpenRouter error for lab/model: 502 - Bad gateway",
  );
});
