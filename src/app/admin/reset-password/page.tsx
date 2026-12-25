"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import Link from "next/link";
import { createSupabaseBrowserClient } from "@/lib/supabase/browser";

export default function ResetPasswordPage() {
  const [error, setError] = useState("");
  const [saved, setSaved] = useState(false);
  const [loading, setLoading] = useState(false);

  async function updatePassword(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setError("");
    const form = new FormData(event.currentTarget);
    const password = String(form.get("password"));
    if (password !== String(form.get("confirmPassword"))) { setError("Those passwords do not match."); return; }
    setLoading(true);
    const { error: updateError } = await createSupabaseBrowserClient().auth.updateUser({ password });
    setLoading(false);
    if (updateError) { setError(updateError.message); return; }
    setSaved(true);
  }

  return <main className="grid min-h-screen place-items-center bg-[#0f0f0f] px-6 py-16"><div className="w-full max-w-md border border-white/10 bg-[#121513] p-7 sm:p-9">
    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#7f887f]">Account recovery / 02</p>
    <h1 className="mt-3 text-3xl font-medium tracking-[-0.04em]">Set a new password</h1>
    {saved ? <><p role="status" className="mt-5 text-sm text-[#b9d5b1]">Your password has been updated.</p><Link href="/admin" className="mt-6 inline-block font-mono text-[10px] uppercase tracking-wider text-[#8cba85]">Continue to admin →</Link></> : <form onSubmit={updatePassword} className="mt-8 space-y-5">
      <label className="block"><span className="mb-2 block font-mono text-[9px] uppercase tracking-[0.16em] text-[#8a938a]">New password</span><input name="password" type="password" autoComplete="new-password" minLength={8} required className="h-12 w-full border border-white/10 bg-[#0d0f0e] px-3 text-sm text-white outline-none focus:border-[#8cba85]/70" /></label>
      <label className="block"><span className="mb-2 block font-mono text-[9px] uppercase tracking-[0.16em] text-[#8a938a]">Confirm password</span><input name="confirmPassword" type="password" autoComplete="new-password" minLength={8} required className="h-12 w-full border border-white/10 bg-[#0d0f0e] px-3 text-sm text-white outline-none focus:border-[#8cba85]/70" /></label>
      {error && <p role="alert" className="text-sm text-[#e99386]">{error}</p>}
      <button disabled={loading} className="h-12 w-full bg-[#a6cb9e] font-mono text-[10px] uppercase tracking-[0.16em] text-[#101311] disabled:opacity-50">{loading ? "Updating…" : "Update password"}</button>
    </form>}
  </div></main>;
}
