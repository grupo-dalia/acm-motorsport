"use server";

import { redirect } from "next/navigation";
import { currentAdmin } from "@/lib/supabase/auth";
import { db } from "@/lib/supabase/service";

const root="/admin/central/agenda";
const uuid=/^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i;
const fmt=new Intl.DateTimeFormat("sv-SE",{timeZone:"Europe/Madrid",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23"});
const local=(stamp:number)=>fmt.format(new Date(stamp)).replace(" ","T");
const read=(form:FormData,key:string)=>String(form.get(key)??"").trim();

function asMadrid(value:string) {
  if(!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(value))return null;
  const parsed=Date.parse(value+"Z");
  const matches=[1,2].map(h=>parsed-h*3600000).filter(t=>Number.isFinite(t)&&local(t)===value);
  return matches.length===1 ? matches[0] : null;
}

export async function planEditorEvent(form:FormData) {
  if(!(await currentAdmin()))redirect("/admin/login");
  const supa=db(); if(!supa)redirect(root+"?error=1");
  const raw=read(form,"title"), ideaId=read(form,"idea"), category=read(form,"category"), id=read(form,"event");
  const start=asMadrid(read(form,"start")), end=asMadrid(read(form,"end"));
  if(!["rodaje","directo","publicacion","agenda"].includes(category)||start==null||end==null||end<=start||end-start>36*3600000||raw.length>150||(id&&!uuid.test(id))||(ideaId&&!uuid.test(ideaId)))redirect(root+"?error=1");
  let title=raw;
  if(ideaId){
    const idea=await supa.from("central_updates").select("title").eq("id",ideaId).eq("category","idea").maybeSingle();
    if(idea.error||!idea.data)redirect(root+"?error=1");
    if(!title)title=idea.data.title.slice(0,150);
  }
  if(!title)redirect(root+"?error=1");
  const fields={title,category,starts_at:new Date(start).toISOString(),ends_at:new Date(end).toISOString(),idea_id:ideaId||null,state:"queued",changed_at:new Date().toISOString()};
  const result=id?await supa.from("central_editorial_events").update(fields).eq("id",id).in("state",["queued","synced","conflict"]):await supa.from("central_editorial_events").insert(fields);
  if(result.error)redirect(root+"?error=1");
  redirect(root+"?ok=1");
}
