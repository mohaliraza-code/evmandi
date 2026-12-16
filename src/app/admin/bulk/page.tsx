import { requireAdmin } from "@/lib/admin";
import { BulkForm } from "./BulkForm";

export default async function Bulk() {
  await requireAdmin();
  return (
    <>
      <a href="/admin">← Ads</a>
      <h1 style={{ fontSize: "1.8rem" }}>Bulk upload dealer ads</h1>
      <p>Upload a CSV (save from Excel or Google Sheets as CSV). Ads go live straight away. Download the <a href="/dealer-template.csv" download>template</a> to see the columns.</p>
      <BulkForm />
    </>
  );
}
