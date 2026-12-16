"use client";
import { useActionState } from "react";
import { adminLogin } from "../actions";

export default function AdminLogin() {
  const [err, action, pending] = useActionState(adminLogin, null);
  return (
    <form action={action} className="panel formgrid" style={{ maxWidth: 380, margin: "40px auto" }}>
      <h1 style={{ fontSize: "1.5rem" }}>Admin login</h1>
      <div className="field">
        <label htmlFor="password">Password</label>
        <input id="password" name="password" type="password" className="input" required autoFocus />
      </div>
      {err && <p className="notice err">{err}</p>}
      <button className="btn" disabled={pending}>Log in</button>
    </form>
  );
}
