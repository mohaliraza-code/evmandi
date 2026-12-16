import { getDict } from "@/lib/i18n";
import { Shell } from "@/components/Shell";

export default async function NotFound() {
  const { t, lang } = await getDict();
  return (
    <Shell t={t} lang={lang}>
      <div className="wrap">
        <div className="empty" style={{ margin: "48px 0" }}>
          <h1 style={{ fontSize: "2rem", color: "var(--ink)" }}>404</h1>
          <p>{t.notFound}</p>
          <a className="btn" href="/">{t.backHome}</a>
        </div>
      </div>
    </Shell>
  );
}
