import { renderServiceInvoice } from "@/integrations/billing/service-invoice-pdf";
import { currentAdmin } from "@/lib/supabase/auth";
import { db } from "@/lib/supabase/service";

export const dynamic = "force-dynamic";
const noCache = { "Cache-Control":"private, no-store", "X-Content-Type-Options":"nosniff" };

export async function GET(req: Request, {params}: {params: Promise<{id:string}>}) {
  if (!(await currentAdmin())) return Response.redirect(new URL("/admin/login", req.url),307);
  const {id} = await params;
  if (!/^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i.test(id)) return new Response(null,{status:404,headers:noCache});
  const supa = db();
  if (!supa) return new Response(null,{status:503,headers:noCache});
  const result = await supa.from("central_service_invoices").select("display_number,issued_on,snapshot,vat_cents,withholding_cents,total_cents").eq("id",id).maybeSingle();
  if (result.error) return new Response(null,{status:503,headers:noCache});
  if (!result.data) return new Response(null,{status:404,headers:noCache});
  const r=result.data;
  const bytes=await renderServiceInvoice(r);
  return new Response(Buffer.from(bytes),{headers:{...noCache,"Content-Type":"application/pdf","X-ACM-PDF-Template":"acm-2","Content-Disposition":`attachment; filename="Factura-${r.display_number}-ACM-Motorsport.pdf"`}});
}
