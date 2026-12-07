"use server";

import { randomUUID } from "node:crypto";
import { redirect } from "next/navigation";
import { currentAdmin } from "@/lib/supabase/auth";
import { db } from "@/lib/supabase/service";

const root = "/admin/central/facturacion";
const uuid = /^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i;

async function guard() {
  const admin = await currentAdmin();
  if (!admin) redirect("/admin/login");
  const supa = db();
  if (!supa) redirect(root + "?error=db");
  return { admin, supa };
}

export async function configureBillingSeries(form: FormData) {
  const { admin, supa } = await guard();
  const id = String(form.get("draft") ?? "");
  const prefix = String(form.get("prefix") ?? "").trim().toUpperCase();
  const last = String(form.get("last") ?? "");
  if (!uuid.test(id) || !/^[A-Z0-9][A-Z0-9-]{0,20}$/.test(prefix) || !/^\d{1,6}$/.test(last) || form.get("verified") !== "on") redirect(root + "?error=config");
  const draft = await supa.from("central_service_drafts").select("issuer_nif").eq("id", id).maybeSingle();
  if (!draft.data) redirect(root + "?error=config");
  const y = Number(new Intl.DateTimeFormat("en", { year: "numeric", timeZone: "Europe/Madrid" }).format(new Date()));
  if (y !== 2026) redirect(root + "?error=year");
  const result = await supa.from("central_service_series").insert({ issuer_nif: draft.data.issuer_nif, fiscal_year: y, prefix, last_number: Number(last), configured_by: admin.id });
  if (result.error) redirect(root + "?error=config");
  redirect(root + "?ok=series");
}

export async function issueBillingDraft(form: FormData) {
  const { admin, supa } = await guard();
  const id = String(form.get("draft") ?? "");
  if (!uuid.test(id) || form.get("reviewed") !== "on" || form.get("issue") !== "on") redirect(root + "?error=review");
  const result = await supa.rpc("central_issue_service_invoice", { p_draft: id, p_admin: admin.id });
  if (result.error || !result.data) redirect(root + "?error=issue");
  redirect(root + "?ok=issued");
}

const get = (f: FormData, k: string) => String(f.get(k) ?? "").trim();
function decimals(value: string) {
  if (!/^\d{1,7}(?:[.,]\d{1,2})?$/.test(value)) return -1;
  return Math.round(Number(value.replace(",", ".")) * 100);
}

export async function addBillingDraft(form: FormData) {
  const { supa } = await guard();
  const issuer = await supa.from("central_service_drafts").select("issuer_nif,issuer_name,issuer_address").order("created_at", { ascending: true }).limit(1).maybeSingle();
  if (!issuer.data) redirect(root + "?error=db");
  const client_name = get(form,"client"), client_nif = get(form,"nif").toUpperCase().replace(/[- ]/g,""), client_address = get(form,"address"), concept = get(form,"concept");
  const service_dates = [...new Set(get(form,"dates").split(/[,;\s]+/))].sort();
  const base_cents = decimals(get(form,"base")), vat_bps = decimals(get(form,"vat")), withholding_bps = decimals(get(form,"withholding"));
  const validDate = (d: string) => {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(d)) return false;
    const parsed = new Date(d + "T12:00:00Z");
    return !Number.isNaN(parsed.getTime()) && parsed.toISOString().slice(0,10) === d;
  };
  if (!client_name || client_name.length > 120 || !/^[A-Z0-9]{9,14}$/.test(client_nif) || !client_address || client_address.length > 220 || !concept || concept.length > 300 || service_dates.length > 31 || !service_dates.every(validDate) || base_cents < 1 || base_cents > 100000000 || vat_bps < 0 || vat_bps > 10000 || withholding_bps < 0 || withholding_bps > 10000) redirect(root + "?error=draft");
  const result = await supa.from("central_service_drafts").insert({ source_key: randomUUID(), ...issuer.data, client_name,client_nif,client_address,concept,service_dates,base_cents,vat_bps,withholding_bps });
  if (result.error) redirect(root + "?error=draft");
  redirect(root + "?ok=draft");
}
