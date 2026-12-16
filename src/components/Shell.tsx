import type { Dict, Lang } from "@/lib/i18n";
import { SITE, waLink } from "@/lib/config";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { WhatsAppIcon } from "./Icon";

export function Shell({ t, lang, q, children, mobilebar }: { t: Dict; lang: Lang; q?: string; children: React.ReactNode; mobilebar?: boolean }) {
  return (
    <>
      <Header t={t} lang={lang} q={q} />
      <main className={mobilebar ? "has-mobilebar" : undefined}>{children}</main>
      <Footer t={t} />
      {!mobilebar && (
        <a className="fab" href={waLink("Assalam o Alaikum EV Mandi", SITE.whatsapp)} target="_blank" rel="noopener" aria-label="WhatsApp EV Mandi">
          <WhatsAppIcon size={28} />
        </a>
      )}
    </>
  );
}
