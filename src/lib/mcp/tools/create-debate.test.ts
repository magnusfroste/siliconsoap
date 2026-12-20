import { beforeEach, describe, expect, it, vi } from "vitest";
import type { ToolContext } from "@lovable.dev/mcp-js";
import { invokeFunction } from "../supabase";
import tool from "./create-debate";

vi.mock("../supabase", () => ({
  requireAuth: vi.fn(),
  audited: vi.fn(async (_ctx, _entry, operation) => operation()),
  invokeFunction: vi.fn(async () => ({ status: 202, body: { id: "debate-id" } })),
  ok: vi.fn((value) => value),
  fail: vi.fn((error) => ({ error })),
  edgeFunctionErrorMessage: vi.fn((action, status, body) =>
    `${action} failed (${status}): ${body.error ?? body.message}`
  ),
}));

const ctx = {} as ToolContext;
const input = {
  topic: "A test topic",
  models: ["lab/a", "lab/b"],
  rounds: undefined,
  scenario_id: undefined,
  personas: undefined,
  agent_names: undefined,
  response_length: undefined,
  conversation_tone: undefined,
  agreement_bias: undefined,
  personality_intensity: undefined,
};

describe("create_debate errors", () => {
  beforeEach(() => vi.clearAllMocks());

  it("includes the HTTP status and upstream error detail", async () => {
    vi.mocked(invokeFunction).mockResolvedValueOnce({
      status: 429,
      body: { error: "Upstream rate limited" },
    });
    await expect(tool.handler(input, ctx)).resolves.toEqual({
      error: "Debate creation failed (429): Upstream rate limited",
    });
  });
});
