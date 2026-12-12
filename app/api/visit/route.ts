import { cookies } from "next/headers";
import { rpc, sameOrigin } from "../../../lib/server";
export async function POST(req: Request) {
  if (!sameOrigin(req)) return new Response(null, { status: 403 });
  const jar = await cookies(),
    id = jar.get("epic_visitor")?.value;
  if (!id || !/^[a-f0-9-]{36}$/i.test(id))
    return new Response(null, { status: 400 });
  try {
    const r = await rpc("epic_visit", {
      visitor: id,
      variant_name: jar.get("epic_variant")?.value === "B" ? "B" : "A",
    });
    return new Response(null, { status: r.ok ? 204 : 503 });
  } catch {
    return new Response(null, { status: 503 });
  }
}
