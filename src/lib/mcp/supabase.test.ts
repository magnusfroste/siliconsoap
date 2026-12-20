import { describe, expect, it } from "vitest";
import { edgeFunctionErrorMessage, toolErrorMessage } from "./supabase";

describe("toolErrorMessage", () => {
  it("joins returned error content for the audit log", () => {
    expect(toolErrorMessage({
      isError: true,
      content: [
        { type: "text", text: "OpenRouter 402" },
        { type: "text", text: "Insufficient credits" },
      ],
    })).toBe("OpenRouter 402\nInsufficient credits");
  });

  it("truncates error content and falls back when it is empty", () => {
    expect(toolErrorMessage({ content: [{ text: "x".repeat(1001) }] })).toHaveLength(1000);
    expect(toolErrorMessage({ content: [{ text: "  " }] })).toBe("tool returned an error");
    expect(toolErrorMessage({ content: [] })).toBe("tool returned an error");
  });
});

describe("edgeFunctionErrorMessage", () => {
  it("includes the HTTP status and error detail", () => {
    expect(edgeFunctionErrorMessage("Seeding", 502, { error: "OpenRouter 429: rate limited" }))
      .toBe("Seeding failed (502): OpenRouter 429: rate limited");
    expect(edgeFunctionErrorMessage("Debate creation", 400, { message: "Invalid model" }))
      .toBe("Debate creation failed (400): Invalid model");
  });

  it("serializes other response bodies and limits details to 500 characters", () => {
    expect(edgeFunctionErrorMessage("Seeding", 500, { upstream: "timeout" }))
      .toBe('Seeding failed (500): {"upstream":"timeout"}');
    expect(edgeFunctionErrorMessage("Seeding", 500, { error: "x".repeat(600) }))
      .toBe(`Seeding failed (500): ${"x".repeat(500)}`);
  });
});
