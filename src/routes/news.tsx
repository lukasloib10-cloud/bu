import { createFileRoute } from "@tanstack/react-router";
import Layout from "@/components/site/Layout";
import PageHero from "@/components/site/PageHero";
import { useLang } from "@/contexts/LanguageContext";
import { Calendar, ArrowUpRight } from "lucide-react";

export const Route = createFileRoute("/news")({
  head: () => ({
    meta: [
      { title: "News & Notices — Balliguda NAC" },
      { name: "description", content: "Latest news, decisions and notices from Balliguda Notified Area Council." },
      { property: "og:title", content: "News & Notices — Balliguda NAC" },
      { property: "og:description", content: "Stay updated on civic decisions, public works and announcements." },
    ],
  }),
  component: NewsPage,
});

function NewsPage() {
  const { t, lang } = useLang();

  const articles = {
    en: [
      { date: "12 Apr 2026", tag: "Property Tax", title: "5% rebate on early property tax payment extended till 31 May 2026", desc: "Citizens can avail the 5% rebate by paying their annual holding tax before 31 May. Online payments are processed instantly." },
      { date: "08 Apr 2026", tag: "Smart City", title: "Solar street-lighting project commissioned in Wards 6, 7 and 8", desc: "112 new solar LED lights installed across three wards as part of the green-energy initiative." },
      { date: "02 Apr 2026", tag: "Sanitation", title: "Door-to-door waste collection schedule revised across all 13 wards", desc: "New morning route timings and segregation guidelines released to improve coverage." },
      { date: "28 Mar 2026", tag: "Tribal Welfare", title: "Annual Kondh cultural festival announced — registrations open", desc: "Three-day festival celebrating Kondh music, dance, cuisine and craftsmanship begins 18 May." },
      { date: "20 Mar 2026", tag: "Public Works", title: "Drain de-silting drive begins ahead of monsoon", desc: "Mechanised excavators deployed across low-lying wards to prevent waterlogging." },
      { date: "12 Mar 2026", tag: "Health", title: "Free health camps planned in 6 wards through April", desc: "General health screenings, blood-sugar tests and child immunisation available free of cost." },
    ],
    or: [
      { date: "୧୨ ଅପ୍ରେଲ ୨୦୨୬", tag: "ସମ୍ପତ୍ତି କର", title: "ସମ୍ପତ୍ତି କରରେ ୫% ରିହାତି ୩୧ ମେ ୨୦୨୬ ପର୍ଯ୍ୟନ୍ତ", desc: "୩୧ ମେ ପୂର୍ବରୁ ଦେଲେ ୫% ରିହାତି ମିଳିବ। ଅନଲାଇନ ଦେୟ ତତ୍କ୍ଷଣାତ୍ ପ୍ରକ୍ରିୟାକୃତ।" },
      { date: "୦୮ ଅପ୍ରେଲ ୨୦୨୬", tag: "ସ୍ମାର୍ଟ ସିଟି", title: "ୱାର୍ଡ ୬, ୭ ଓ ୮ରେ ସୌର ଷ୍ଟ୍ରିଟ୍ ଲାଇଟ୍ ଆରମ୍ଭ", desc: "ସବୁଜ ଶକ୍ତି ପହଲରେ ୩ ୱାର୍ଡରେ ୧୧୨ଟି ସୌର LED ଲାଗିଲା।" },
      { date: "୦୨ ଅପ୍ରେଲ ୨୦୨୬", tag: "ସ୍ୱଚ୍ଛତା", title: "ସମସ୍ତ ୧୩ ୱାର୍ଡରେ ଘର-ଘର ଆବର୍ଜନା ସଂଗ୍ରହ ସମୟସୂଚୀ ସଂଶୋଧିତ", desc: "ନୂଆ ସକାଳ ରୁଟ୍ ଓ ପୃଥକୀକରଣ ଗାଇଡଲାଇନ ଜାରି।" },
      { date: "୨୮ ମାର୍ଚ୍ଚ ୨୦୨୬", tag: "ଆଦିବାସୀ କଲ୍ୟାଣ", title: "ବାର୍ଷିକ କନ୍ଧ ସାଂସ୍କୃତିକ ମହୋତ୍ସବ — ପଞ୍ଜିକରଣ ଆରମ୍ଭ", desc: "୧୮ ମେରୁ ୩ ଦିନ ଧରି କନ୍ଧ ସଙ୍ଗୀତ, ନୃତ୍ୟ, ଖାଦ୍ୟ ଓ କାରୁକାର୍ଯ୍ୟର ଉତ୍ସବ।" },
      { date: "୨୦ ମାର୍ଚ୍ଚ ୨୦୨୬", tag: "ସରକାରୀ କାର୍ଯ୍ୟ", title: "ବର୍ଷା ପୂର୍ବରୁ ନାଳ ସଫେଇ ଅଭିଯାନ ଆରମ୍ଭ", desc: "ନୀଚା ଅଞ୍ଚଳରେ ଯାନ୍ତ୍ରିକ ଖନକ ସାହାଯ୍ୟରେ ସଫେଇ କରାଯାଉଛି।" },
      { date: "୧୨ ମାର୍ଚ୍ଚ ୨୦୨୬", tag: "ସ୍ୱାସ୍ଥ୍ୟ", title: "ଏପ୍ରିଲରେ ୬ ୱାର୍ଡରେ ମାଗଣା ସ୍ୱାସ୍ଥ୍ୟ ଶିବିର", desc: "ସାଧାରଣ ଯାଞ୍ଚ, ସୁଗାର ଟେଷ୍ଟ ଓ ଶିଶୁ ଟିକାକରଣ ମାଗଣା।" },
    ],
  };

  return (
    <Layout>
      <PageHero eyebrow={t("newsEyebrow")} title={t("newsTitle")} description={t("newsDesc")} />
      <section className="py-20 md:py-24">
        <div className="container grid gap-6 md:grid-cols-2">
          {articles[lang].map((n) => (
            <article key={n.title} className="group flex gap-5 rounded-2xl border border-border bg-card p-6 transition-smooth hover:border-accent/40 hover:shadow-elegant">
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
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{n.desc}</p>
                <a href="#" className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-accent">
                  {t("readMore")} <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>
    </Layout>
  );
}
