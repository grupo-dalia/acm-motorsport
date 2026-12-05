import { NextResponse } from "next/server";
import { contributionInput } from "@/domain/sponsorship";
import { startContribution } from "@/integrations/sponsorship";
import { clientKey, rateLimit } from "@/lib/rate-limit";

/** Crea la aportación pendiente y la sesión de Stripe. El importe se decide en el servidor. */
export async function POST(req: Request) {
  if (!rateLimit(clientKey(req, "sp-checkout"), 5).ok) return NextResponse.json({ error: "rate_limited" }, { status: 429 });
  const parsed = contributionInput.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "invalid", issues: parsed.error.issues.map((i) => ({ path: i.path.join("."), message: i.message })) }, { status: 422 });
  try {
    const r = await startContribution(parsed.data);
    if ("error" in r) return NextResponse.json(r, { status: r.error === "invalid_amount" ? 422 : 503 });
    return NextResponse.json(r);
  } catch (e) {
    console.error("[patrocinio] checkout", e);
    return NextResponse.json({ error: "stripe_error" }, { status: 502 });
  }
}
