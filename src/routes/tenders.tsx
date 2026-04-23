import { createFileRoute } from "@tanstack/react-router";
import Layout from "@/components/site/Layout";
import PageHero from "@/components/site/PageHero";
import { useLang } from "@/contexts/LanguageContext";
import { FileText, Download, Calendar, Wallet } from "lucide-react";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/tenders")({
  head: () => ({
    meta: [
      { title: "Tenders — Balliguda NAC" },
      { name: "description", content: "Active tenders, RFPs and EOIs floated by Balliguda NAC." },
      { property: "og:title", content: "Active Tenders — Balliguda NAC" },
      { property: "og:description", content: "Open procurement opportunities published by Balliguda NAC." },
    ],
  }),
  component: TendersPage,
});

function TendersPage() {
  const { t, lang } = useLang();

  const tenders = [
    { ref: "BLG/NAC/2026/T-014", en: "Solar street-light installation across Wards 6–10", or: "ୱାର୍ଡ ୬–୧୦ରେ ସୌର ଷ୍ଟ୍ରିଟ୍ ଲାଇଟ୍ ସଂସ୍ଥାପନ", closing: "30 Apr 2026", value: "₹ 78.5 L", tag: { en: "Open", or: "ଖୋଲା" } },
    { ref: "BLG/NAC/2026/T-013", en: "Mechanised drain cleaning equipment — supply", or: "ଯାନ୍ତ୍ରିକ ନାଳ ସଫେଇ ଯନ୍ତ୍ର — ଯୋଗାଣ", closing: "06 May 2026", value: "₹ 32.0 L", tag: { en: "Open", or: "ଖୋଲା" } },
    { ref: "BLG/NAC/2026/T-012", en: "Construction of community toilet block, Ward 9", or: "ୱାର୍ଡ ୯ରେ ସମୁଦାୟ ଶୌଚାଳୟ ନିର୍ମାଣ", closing: "12 May 2026", value: "₹ 24.6 L", tag: { en: "Open", or: "ଖୋଲା" } },
    { ref: "BLG/NAC/2026/T-011", en: "Annual maintenance — water supply pumps", or: "ବାର୍ଷିକ ରକ୍ଷଣାବେକ୍ଷଣ — ପାଣି ଯୋଗାଣ ପମ୍ପ", closing: "18 May 2026", value: "₹ 9.8 L", tag: { en: "Open", or: "ଖୋଲା" } },
  ];

  return (
    <Layout>
      <PageHero eyebrow={t("tendersEyebrow")} title={t("tendersTitle")} description={t("tendersDesc")} />
      <section className="py-20 md:py-24">
        <div className="container space-y-5">
          {tenders.map((te) => (
            <article key={te.ref} className="group rounded-2xl border border-border bg-card p-6 md:p-8 transition-smooth hover:border-accent/40 hover:shadow-elegant">
              <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
                <div className="flex gap-5">
                  <div className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-saffron text-accent-foreground">
                    <FileText className="h-6 w-6" />
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-xs font-mono text-muted-foreground">{te.ref}</span>
                      <span className="rounded-full bg-accent-soft px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-accent">
                        {lang === "en" ? te.tag.en : te.tag.or}
                      </span>
                    </div>
                    <h3 className="font-display mt-1.5 text-lg md:text-xl font-semibold text-primary leading-snug">
                      {lang === "en" ? te.en : te.or}
                    </h3>
                    <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar className="h-4 w-4 text-accent" /> {t("closingOn")}: <strong className="text-foreground">{te.closing}</strong>
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Wallet className="h-4 w-4 text-accent" /> {t("estValue")}: <strong className="text-foreground">{te.value}</strong>
                      </span>
                    </div>
                  </div>
                </div>
                <Button variant="default" className="rounded-full">
                  <Download className="h-4 w-4" /> {t("downloadDoc")}
                </Button>
              </div>
            </article>
          ))}
        </div>
      </section>
    </Layout>
  );
}
