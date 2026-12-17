import { connection } from "next/server";
import { getConfig } from "@/src/lib/config";

export async function GET(): Promise<Response> {
  await connection();
  return Response.json({ status: "ok", commit: getConfig().commit });
}
