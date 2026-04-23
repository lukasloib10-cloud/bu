import { Calendar, ArrowUpRight } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { useLang } from "@/contexts/LanguageContext";

const newsByLang = {
  en: [
    { date: "12 Apr 2026", tag: "Property Tax", title: "5% rebate on early property tax payment extended till 31 May 2026" },
    { date: "08 Apr 2026", tag: "Smart City", title: "Solar street-lighting project commissioned in Wards 6, 7 and 8" },
    { date: "02 Apr 2026", tag: "Sanitation", title: "Door-to-door waste collection schedule revised across all 13 wards" },
    { date: "28 Mar 2026", tag: "Tribal Welfare", title: "Annual Kondh cultural festival announced — registrations open" },
  ],
  or: [
    { date: "୧୨ ଅପ୍ରେଲ ୨୦୨୬", tag: "ସମ୍ପତ୍ତି କର", title: "ସମ୍ପତ୍ତି କରରେ ୫% ରିହାତି ୩୧ ମେ ୨୦୨୬ ପର୍ଯ୍ୟନ୍ତ ବଢ଼ାଗଲା" },
    { date: "୦୮ ଅପ୍ରେଲ ୨୦୨୬", tag: "ସ୍ମାର୍ଟ ସିଟି", title: "ୱାର୍ଡ ୬, ୭ ଓ ୮ରେ ସୌର ଷ୍ଟ୍ରିଟ୍ ଲାଇଟ୍ ଆରମ୍ଭ" },
    { date: "୦୨ ଅପ୍ରେଲ ୨୦୨୬", tag: "ସ୍ୱଚ୍ଛତା", title: "ସମସ୍ତ ୧୩ ୱାର୍ଡରେ ଘର-ଘର ଆବର୍ଜନା ସଂଗ୍ରହ ସମୟସୂଚୀ ସଂଶୋଧିତ" },
    { date: "୨୮ ମାର୍ଚ୍ଚ ୨୦୨୬", tag: "ଆଦିବାସୀ କଲ୍ୟାଣ", title: "ବାର୍ଷିକ କନ୍ଧ ସାଂସ୍କୃତିକ ମହୋତ୍ସବ ଘୋଷିତ — ପଞ୍ଜିକରଣ ଆରମ୍ଭ" },
  ],
} as const;

const News = () => {
  const { lang, t } = useLang();
  const news = newsByLang[lang];
  return (
    <section className="py-20 md:py-28">
      <div className="container">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-accent">{t("updates")}</span>
            <h2 className="font-display mt-3 text-3xl md:text-5xl font-semibold text-primary">
              {t("latestNews")}
            </h2>
          </div>
          <Link to="/news" className="text-sm font-semibold text-primary hover:text-accent transition-smooth inline-flex items-center gap-1">
            {t("viewAllNotices")} <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {news.map((n) => (
            <article
              key={n.title}
              className="group flex gap-5 rounded-2xl border border-border bg-card p-6 transition-smooth hover:border-accent/40 hover:shadow-elegant"
            >
              <div className="flex h-16 w-20 flex-shrink-0 flex-col items-center justify-center rounded-xl bg-gradient-saffron text-accent-foreground px-1 text-center">
                <Calendar className="h-4 w-4" />
                <span className="mt-1 text-[10px] font-bold leading-none">{n.date}</span>
              </div>
              <div>
                <span className="inline-block rounded-full bg-secondary px-3 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-primary">
                  {n.tag}
                </span>
                <h3 className="font-display mt-2 text-lg font-semibold leading-snug text-primary group-hover:text-accent transition-smooth">
                  {n.title}
                </h3>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default News;
