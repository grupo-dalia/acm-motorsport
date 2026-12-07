import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowLeft, CalendarDays } from "lucide-react";
import { Container } from "@/components/ui/container";
import { currentAdmin } from "@/lib/supabase/auth";
import { db } from "@/lib/supabase/service";
import { planEditorEvent } from "./actions";

export const dynamic = "force-dynamic";
const input="w-full rounded-md border border-line-dark bg-white px-3 py-2";
const date=new Intl.DateTimeFormat("es-ES",{dateStyle:"medium",timeStyle:"short",timeZone:"Europe/Madrid"});
const fieldDate=new Intl.DateTimeFormat("sv-SE",{timeZone:"Europe/Madrid",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23"});
const groups=[["rodaje","Rodaje"],["directo","Directo"],["publicacion","Publicación"],["agenda","Otro"]] as const;
const state:Record<string,string>={queued:"Pendiente de sincronizar",synced:"En Google Calendar",conflict:"Revisar cambio",unscheduled:"Sin fecha activa"};

export default async function EditorialCalendar({searchParams}: {searchParams:Promise<{ok?:string;error?:string}>}) {
  if(!(await currentAdmin()))redirect("/admin/login");
  const {ok,error}=await searchParams;
  const supa=db();
  const [agenda,ideas]=await Promise.all([
    supa?.from("central_editorial_events").select("id,title,category,starts_at,ends_at,idea_id,state").gte("ends_at",new Date().toISOString()).order("starts_at").limit(80),
    supa?.from("central_updates").select("id,title").eq("category","idea").order("created_at",{ascending:false}).limit(30),
  ]);
  const available=ideas?.data??[];
  const renderFields=(r?:{id:string;title:string;category:string;starts_at:string;ends_at:string;idea_id:string|null})=><>
    {r&&<input type="hidden" name="event" value={r.id}/>}
    <label className="block text-sm sm:col-span-2">Título<input className={input} name="title" defaultValue={r?.title} maxLength={150} placeholder="Si eliges una idea, puedes dejarlo en blanco"/></label>
    <label className="block text-sm">Tipo<select name="category" className={input} defaultValue={r?.category??"rodaje"}>{groups.map(([k,v])=><option key={k} value={k}>{v}</option>)}</select></label>
    <label className="block text-sm">Idea (opcional)<select name="idea" className={input} defaultValue={r?.idea_id??""}><option value="">Sin asociar</option>{available.map(i=><option key={i.id} value={i.id}>{i.title}</option>)}</select></label>
    <label className="block text-sm">Inicio<input className={input} type="datetime-local" name="start" defaultValue={r?fieldDate.format(new Date(r.starts_at)).replace(" ","T"):undefined} required/></label>
    <label className="block text-sm">Fin<input className={input} type="datetime-local" name="end" defaultValue={r?fieldDate.format(new Date(r.ends_at)).replace(" ","T"):undefined} required/></label>
    <div className="sm:col-span-2"><button className="rounded-md bg-midnight px-4 py-2 text-sm font-bold text-paper">{r?"Guardar cambios":"Guardar en la agenda"}</button></div>
  </>;
  return <Container className="mx-auto max-w-5xl space-y-6">
    <header className="rounded-2xl bg-midnight p-6 text-paper sm:p-9">
      <Link href="/admin/central" className="inline-flex items-center gap-2 text-sm text-paper/80"><ArrowLeft className="size-4" aria-hidden="true"/> Central ACM</Link>
      <h1 className="t-display mt-3">Agenda de contenido</h1>
      <p className="mt-2 text-paper/80">Rodajes, directos y publicaciones. Solo «ACM Contenido», sin citas personales.</p>
    </header>
    {ok&&<p role="status" className="rounded-lg bg-mist p-4 text-sm">Guardado en la Central. Revisa el estado de sincronización del evento.</p>}
    {error&&<p role="alert" className="rounded-lg bg-mist p-4 text-sm">No se pudo guardar. Revisa el título y las horas en península. La hora del cambio de horario puede ser ambigua.</p>}
    {!agenda||agenda.error ? <p role="status">No se pudo consultar la agenda.</p> : <>
      <section className="rounded-xl border border-line-dark bg-white p-5">
        <h2 className="font-bold"><CalendarDays className="mr-2 inline size-5" aria-hidden="true"/>Poner fecha</h2>
        <p className="mt-2 text-sm text-slate">Horas de España peninsular. No se envían invitaciones.</p>
        <form action={planEditorEvent} className="mt-4 grid gap-3 sm:grid-cols-2">{renderFields()}</form>
      </section>
      <section aria-label="Próximos eventos" className="space-y-3">
        {!agenda.data?.length&&<p>No hay eventos programados.</p>}
        {agenda.data?.map(r=><article key={r.id} className="rounded-xl border border-line-dark bg-white p-5">
          <div className="flex flex-wrap justify-between gap-2"><h2 className="font-bold">{r.title}</h2><p className="text-sm text-slate">{state[r.state]??"Por revisar"}</p></div>
          <p className="mt-1 text-sm">{date.format(new Date(r.starts_at))} · {date.format(new Date(r.ends_at))}</p>
          {r.state!=="unscheduled"&&<details className="mt-3"><summary className="cursor-pointer text-sm font-bold">Cambiar fecha o título</summary><form action={planEditorEvent} className="mt-3 grid gap-3 sm:grid-cols-2">{renderFields(r)}</form></details>}
        </article>)}
      </section>
    </>}
  </Container>;
}
