"use client";
import { useActionState } from "react";
import { bulkUpload, type BulkResult } from "../actions";

export function BulkForm() {
  const [res, action, pending] = useActionState<BulkResult, FormData>(bulkUpload, null);
  return (
    <form action={action} className="panel formgrid" style={{ maxWidth: 560 }}>
      <input name="file" type="file" accept=".csv,text/csv" className="input" required />
      <button className="btn" disabled={pending}>{pending ? "Uploading…" : "Upload"}</button>
      {res?.ok != null && <p className="notice ok">{res.ok} ads added.</p>}
      {res?.errors && (
        <div className="notice err">
          Nothing was added. Fix these lines and upload again:
          <ul>{res.errors.map((e) => <li key={e}>{e}</li>)}</ul>
        </div>
      )}
    </form>
  );
}
