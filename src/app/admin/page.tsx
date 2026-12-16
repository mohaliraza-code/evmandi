import { getCategory } from "@/lib/config";
import { getStore, isFeatured, type ListingStatus } from "@/lib/data";
import { requireAdmin } from "@/lib/admin";
import { priceFull, phonePretty } from "@/lib/format";
import { adminLogout, setBatteryVerified, setStatus, verifyPayment } from "./actions";

const TABS: [ListingStatus | "payments", string][] = [
  ["pending", "Waiting for review"], ["payments", "Featured payments"], ["active", "Live"], ["sold", "Sold"], ["rejected", "Rejected"],
];

function Act({ id, status, label, kind = "ghost" }: { id: string; status: ListingStatus; label: string; kind?: string }) {
  return (
    <form action={setStatus}>
      <input type="hidden" name="id" value={id} />
      <input type="hidden" name="status" value={status} />
      <button className={`btn sm ${kind}`}>{label}</button>
    </form>
  );
}

export default async function Admin({ searchParams }: { searchParams: Promise<{ tab?: string }> }) {
  await requireAdmin();
  const want = (await searchParams).tab;
  const tab = (TABS.find(([k]) => k === want)?.[0] || "pending") as ListingStatus | "payments";
  const store = getStore();
  const items = await store.adminList(tab);

  return (
    <>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
        <h1 style={{ fontSize: "1.8rem" }}>Ads</h1>
        <div style={{ display: "flex", gap: 8 }}>
          <a className="btn sm ghost" href="/admin/bulk">Bulk upload (CSV)</a>
          <form action={adminLogout}><button className="btn sm ghost">Log out</button></form>
        </div>
      </div>
      {store.mode === "demo" && <p className="notice">Demo mode: Supabase is not connected, so ads are kept in memory and reset when the server restarts.</p>}
      <nav className="tabs">
        {TABS.map(([k, label]) => <a key={k} href={`/admin?tab=${k}`} aria-current={k === tab ? "page" : undefined}>{label}</a>)}
      </nav>
      {items.length === 0 ? (
        <p className="empty">Nothing here.</p>
      ) : (
        <div className="tablewrap">
          <table>
            <thead>
              <tr><th>Photo</th><th>Ad</th><th>Seller</th><th>Plan</th><th>Actions</th></tr>
            </thead>
            <tbody>
              {items.map((l) => (
                <tr key={l.id}>
                  <td>{l.images[0] ? <img className="thumb" src={l.images[0]} alt="" /> : <div className="thumb" />}<small className="hint">{l.images.length} photos</small></td>
                  <td>
                    <b>{l.title}</b><br />
                    <span className="hint">{getCategory(l.category)?.singular} · {l.brand} {l.model} · {l.condition} · {l.city}</span><br />
                    <span className="price" style={{ fontSize: "1rem" }}>{priceFull(l.price)}</span>
                    {l.batteryHealth ? <> · Battery {l.batteryHealth}%{l.batteryVerified ? " ✓ verified" : ""}</> : null}
                    {l.status === "active" && <> · <a href={`/ad/${l.slug}`} target="_blank">open</a></>}
                    {l.description && <details><summary className="hint">Description</summary><p className="desc">{l.description}</p></details>}
                  </td>
                  <td>
                    {l.sellerName}<br />
                    <a href={`https://wa.me/92${l.sellerPhone.slice(1)}`} target="_blank" rel="noopener">{phonePretty(l.sellerPhone)}</a><br />
                    <span className="hint">{l.sellerType}</span>
                  </td>
                  <td>
                    {l.featuredDays ? <span className="badge gold">Featured {l.featuredDays}d</span> : <span className="badge gray">Free</span>}<br />
                    {l.featuredDays && <span className="hint">Payment: {l.paymentStatus}{isFeatured(l) ? ` · until ${new Date(l.featuredUntil!).toLocaleDateString("en-PK")}` : ""}</span>}
                    {l.paymentRef && <div className="hint">TID: {l.paymentRef}</div>}
                    {l.paymentProof && <a href={l.paymentProof} target="_blank" rel="noopener">Screenshot</a>}
                  </td>
                  <td>
                    <div className="acts">
                      {l.status !== "active" && <Act id={l.id} status="active" label="Approve" kind="" />}
                      {l.status !== "rejected" && <Act id={l.id} status="rejected" label="Reject" />}
                      {l.status === "active" && <Act id={l.id} status="sold" label="Mark sold" />}
                      {l.batteryHealth ? (
                        <form action={setBatteryVerified}>
                          <input type="hidden" name="id" value={l.id} />
                          <input type="hidden" name="verified" value={l.batteryVerified ? "0" : "1"} />
                          <button className="btn sm ghost" title="Only after you or a dealer checked the battery">{l.batteryVerified ? "Remove battery badge" : "Verify battery"}</button>
                        </form>
                      ) : null}
                      {l.featuredDays && l.paymentStatus !== "verified" && (
                        <form action={verifyPayment}><input type="hidden" name="id" value={l.id} /><button className="btn sm dark">Payment received</button></form>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
