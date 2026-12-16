"use client";
import { useActionState } from "react";
import type { Dict } from "@/lib/i18n";
import { submitPayment, type PostState } from "../../actions";

export function PaymentForm({ id, t }: { id: string; t: Dict }) {
  const [state, action, pending] = useActionState<PostState, FormData>(submitPayment, null);
  return (
    <form action={action} className="formgrid">
      <input type="hidden" name="id" value={id} />
      <div className="field">
        <label htmlFor="ref">{t.pPayRef}</label>
        <input id="ref" name="ref" className="input" maxLength={40} inputMode="numeric" />
      </div>
      <div className="field">
        <label htmlFor="proof">{t.pPayProof}</label>
        <input id="proof" name="proof" type="file" accept="image/*" className="input" />
      </div>
      {state?.error && <p className="notice err">{state.error}</p>}
      <button className="btn" type="submit" disabled={pending}>{pending ? "…" : t.pPaySend}</button>
    </form>
  );
}
