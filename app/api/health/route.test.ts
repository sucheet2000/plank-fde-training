import { connection } from "next/server";
import { describe, expect, it, vi } from "vitest";
import { GET } from "./route";

vi.mock("next/server", () => ({
  connection: vi.fn(async () => {}),
}));

describe("GET /api/health", () => {
  it("responds 200 with status ok and the commit", async () => {
    vi.stubEnv("VERCEL_GIT_COMMIT_SHA", "0cab5425e1f3a9d2b7c8e6f4a1b2c3d4e5f6a7b8");

    const response = await GET();

    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({ status: "ok", commit: "0cab542" });
  });

  it("reports the local commit when Vercel has not set one", async () => {
    vi.stubEnv("VERCEL_GIT_COMMIT_SHA", undefined);

    const response = await GET();

    expect(await response.json()).toEqual({ status: "ok", commit: "local" });
  });

  it("waits for a real request so the response is never prerendered", async () => {
    vi.mocked(connection).mockClear();

    await GET();

    expect(connection).toHaveBeenCalled();
  });
});
