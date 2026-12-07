import { PDFDocument, StandardFonts, rgb } from "pdf-lib";
import { currentAdmin } from "@/lib/supabase/auth";
import { db } from "@/lib/supabase/service";
import { formatPrice } from "@/lib/format";

export const dynamic = "force-dynamic";
const noCache = { "Cache-Control":"private, no-store", "X-Content-Type-Options":"nosniff" };
const date = (d: string) => d.split("-").reverse().join("/");

export async function GET(req: Request, {params}: {params: Promise<{id:string}>}) {
  if (!(await currentAdmin())) return Response.redirect(new URL("/admin/login", req.url),307);
  const {id} = await params;
  if (!/^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i.test(id)) return new Response(null,{status:404,headers:noCache});
  const supa = db();
  if (!supa) return new Response(null,{status:503,headers:noCache});
  const result = await supa.from("central_service_invoices").select("display_number,issued_on,snapshot,vat_cents,withholding_cents,total_cents").eq("id",id).maybeSingle();
  if (result.error) return new Response(null,{status:503,headers:noCache});
  if (!result.data) return new Response(null,{status:404,headers:noCache});
  const r=result.data, s=r.snapshot;
  const doc=await PDFDocument.create();
  const page=doc.addPage([595,842]);
  const normal=await doc.embedFont(StandardFonts.Helvetica);
  const bold=await doc.embedFont(StandardFonts.HelveticaBold);
  const ink=rgb(.08,.14,.23);
  let y=786;
  const write=(value:string,size=11,heavy=false)=>{
    // Standard PDF fonts cover Spanish characters. Replace unsupported characters without affecting snapshot.
    const txt=[...value.replace(/[\u00a0\u202f]/g," ")].map(ch=>{
      if(ch==="\n") return ch;
      try{ normal.encodeText(ch); return ch; }catch{return "?";}
    }).join("");
    const font=heavy ? bold : normal;
    const maxW=495;
    for(const paragraph of txt.split("\n")){
      let line="";
      for(const ch of paragraph){
        if(font.widthOfTextAtSize(line+ch,size)>maxW){page.drawText(line,{x:50,y,size,font,color:ink});y-=size+5;line="";}
        line+=ch;
      }
      if(line) page.drawText(line,{x:50,y,size,font,color:ink});
      y-=size+5;
    }
  };
  write(`Factura ${r.display_number}`,23,true);
  write(`Fecha de emisión: ${date(r.issued_on)}`); y-=17;
  write("Emisor",12,true); write(s.issuer_name); write(`NIF: ${s.issuer_nif}`); write(s.issuer_address); y-=13;
  write("Destinatario",12,true); write(s.client_name); write(`NIF: ${s.client_nif}`); write(s.client_address); y-=13;
  write("Servicio",12,true); write(s.concept);
  write(`Fechas de prestación: ${(s.service_dates as string[]).map(date).join(", ")}`,10); y-=14;
  write(`Base imponible: ${formatPrice(s.base_cents)}`);
  write(`IVA (${s.vat_bps/100} %): ${formatPrice(r.vat_cents)}`);
  write(`Retención IRPF (${s.withholding_bps/100} %): -${formatPrice(r.withholding_cents)}`);
  y-=8; write(`Total a cobrar: ${formatPrice(r.total_cents)}`,16,true);
  const bytes=await doc.save();
  return new Response(Buffer.from(bytes),{headers:{...noCache,"Content-Type":"application/pdf","Content-Disposition":`attachment; filename="Factura-${r.display_number}.pdf"`}});
}
