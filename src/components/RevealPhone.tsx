"use client";
import { useState } from "react";

/** Shows the seller number on tap, like OLX and PakWheels. */
export function RevealPhone({ masked, encoded, label, callLabel }: { masked: string; encoded: string; label: string; callLabel: string }) {
  const [phone, setPhone] = useState<string | null>(null);
  if (phone)
    return (
      <a className="btn dark block" href={`tel:${phone}`}>
        {callLabel} {phone.replace(/^(\d{4})(\d{7})$/, "$1-$2")}
      </a>
    );
  return (
    <button className="btn dark block" type="button" onClick={() => setPhone(atob(encoded))}>
      {masked} · {label}
    </button>
  );
}
