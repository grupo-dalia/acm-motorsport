import { PDFDocument, StandardFonts, rgb, type PDFFont } from "pdf-lib";

type Fields = {
  issuer_name: string; issuer_nif: string; issuer_address: string;
  client_name: string; client_nif: string; client_address: string;
  concept: string; service_dates: string[]; base_cents: number; vat_bps: number; withholding_bps: number;
};
export type ServiceInvoicePdf = {
  display_number: string; issued_on: string; snapshot: Fields; vat_cents: number; withholding_cents: number; total_cents: number;
};

const date = (d: string) => d.split("-").reverse().join("/");
const euro = new Intl.NumberFormat("es-ES", { style: "currency", currency: "EUR", useGrouping: "always" });
const amount = (c: number) => euro.format(c / 100);
const percent = (bp: number) => new Intl.NumberFormat("es-ES", { maximumFractionDigits: 2 }).format(bp / 100) + " %";

export async function renderServiceInvoice(record: ServiceInvoicePdf) {
  const d = record.snapshot;
  const doc = await PDFDocument.create();
  doc.setTitle(`Factura ${record.display_number} | ACM Motorsport`);
  doc.setAuthor("ACM Motorsport");
  const page = doc.addPage([595.28, 841.89]);
  const normal = await doc.embedFont(StandardFonts.Helvetica);
  const bold = await doc.embedFont(StandardFonts.HelveticaBold);
  const brand = await doc.embedFont(StandardFonts.HelveticaBoldOblique);
  const ink = rgb(.07, .12, .21), muted = rgb(.30,.36,.44), soft=rgb(.946,.958,.976), rule=rgb(.86,.886,.92);
  const red=rgb(.85,.12,.19), gold=rgb(.945,.75,0), paper=rgb(1,1,1), faded=rgb(.78,.83,.90);
  const left=44, right=551, width=right-left;
  const safe=(input:string, font:PDFFont)=>
    [...input.normalize("NFC").replace(/[\u00a0\u202f]/g," ")].map(ch=>{
      if(ch==="\n") return ch;
      try{ font.encodeText(ch); return ch; }catch{return "?";}
    }).join("");
  const text=(s:string,x:number,y:number,size=11,font=normal,color=ink,align:"left"|"right"="left")=>{
    const v=safe(s,font).replace(/\n/g," ");
    page.drawText(v,{x:align==="right"?x-font.widthOfTextAtSize(v,size):x,y,size,font,color});
  };
  const rect=(x:number,y:number,w:number,h:number,color=soft)=>page.drawRectangle({x,y,width:w,height:h,color});
  const hr=(y:number,x=left,end=right,color=rule)=>page.drawLine({start:{x,y},end:{x:end,y},thickness:.8,color});
  function wrap(s:string,w:number,size:number,font=normal){
    const lines:string[]=[];
    for(const paragraph of safe(s,font).split("\n")){
      let line="";
      for(const token of paragraph.trim().split(/\s+/)){
        const candidate=line?line+" "+token:token;
        if(font.widthOfTextAtSize(candidate,size)<=w){line=candidate;continue;}
        if(line) lines.push(line);
        line="";
        for(const ch of token){
          if(font.widthOfTextAtSize(line+ch,size)>w){lines.push(line);line="";}
          line+=ch;
        }
      }
      lines.push(line);
    }
    return lines;
  }
  const lines=(items:string[],x:number,y:number,size=10,font=normal,color=ink,step=14)=>{
    items.forEach((v,i)=>text(v,x,y-i*step,size,font,color));
    return y-items.length*step;
  };

  rect(left,704,width,94,ink);
  rect(left,704,width,3,red);
  // ACM brand mark from public/icon.svg and the ACM Motorsport wordmark.
  rect(left+16,729,40,40,rgb(.03,.04,.06));
  page.drawSvgPath("M14 46 L26 16 H34 L46 46 H38 L35.5 39 H24.5 L22 46 Z M26.8 33 H33.2 L30 24 Z",{x:left+16,y:769,scale:.625,color:paper});
  for(const [top,h,color] of [[14,8,red],[22,12,gold],[34,8,red]] as const) {
    rect(left+16+48*.625,769-(top+h)*.625,4*.625,h*.625,color);
  }
  text("ACM",left+68,751,27,brand,paper);
  text("MOTORSPORT",left+69,733,9,bold,faded);
  text("FACTURA",right-16,771,8,bold,faded,"right");
  const maxNumber=215;
  const numberSize=Math.min(25,maxNumber*25/Math.max(1,bold.widthOfTextAtSize(safe(record.display_number,bold),25)));
  text(record.display_number,right-16,743,numberSize,bold,paper,"right");
  text(`Emitida el ${date(record.issued_on)}`,right-16,724,9,normal,faded,"right");

  const gap=14, card=(width-gap)/2, top=683;
  const people=[
    { label:"EMISOR",name:d.issuer_name,tax:d.issuer_nif,address:d.issuer_address },
    { label:"DESTINATARIO",name:d.client_name,tax:d.client_nif,address:d.client_address },
  ].map(p=>({...p, nameLines:wrap(p.name,card-28,12,bold), addressLines:wrap(p.address,card-28,10)}));
  const cardHeight=Math.max(92,...people.map(p=>55+p.nameLines.length*15+p.addressLines.length*14));
  for (const [i,p] of people.entries()){
    const x=left+i*(card+gap);
    rect(x,top-cardHeight,card,cardHeight);
    text(p.label,x+14,top-18,8,bold,muted);
    let at=lines(p.nameLines,x+14,top-37,12,bold,ink,15);
    text(`NIF ${p.tax}`,x+14,at-2,10,normal,muted); at-=17;
    lines(p.addressLines,x+14,at,10,normal,ink,14);
  }

  let y=top-cardHeight-32;
  text("CONCEPTO",left+8,y,8,bold,muted);
  text("BASE",right-8,y,8,bold,muted,"right");
  hr(y-9);
  y-=28;
  text(amount(d.base_cents),right-8,y,11,bold,ink,"right");
  y=lines(wrap(d.concept,width-135,11,bold),left+8,y,11,bold,ink,15)-4;
  y=lines(wrap("Fechas del servicio: "+d.service_dates.map(date).join(", "),width-16,9),left+8,y,9,normal,muted,13)-12;
  hr(y);
  const taxX=left+width*.47;
  for(const [label,cents] of [
    ["Base imponible",d.base_cents],
    [`IVA (${percent(d.vat_bps)})`,record.vat_cents],
    [`Retención IRPF (${percent(d.withholding_bps)})`,-record.withholding_cents],
  ] as const){
    y-=23;
    text(label,taxX,y,10,normal,muted);
    text(amount(cents),right-8,y,11,bold,ink,"right");
  }
  y-=52;
  rect(left,y,width,37,ink);
  rect(left,y,3,37,red);
  text("TOTAL A COBRAR",left+13,y+13,9,bold,paper);
  text(amount(record.total_cents),right-13,y+10,18,bold,paper,"right");

  hr(76);
  text("ACM MOTORSPORT",left,56,8,bold,ink);
  text("www.acmmotorsport.com",left,40,9,normal,muted);
  text("hola@acmmotorsport.com",right,56,9,normal,muted,"right");
  text("1 / 1",right,40,8,normal,muted,"right");
  return doc.save();
}
