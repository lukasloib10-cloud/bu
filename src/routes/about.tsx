import { createFileRoute } from "@tanstack/react-router";
import Layout from "@/components/site/Layout";
import PageHero from "@/components/site/PageHero";
import Leadership from "@/components/site/Leadership";
import ChairpersonNote from "@/components/site/ChairpersonNote";
import Stats from "@/components/site/Stats";
import { useLang } from "@/contexts/LanguageContext";
import { Eye, Target, Heart } from "lucide-react";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Balliguda NAC" },
      { name: "description", content: "About Balliguda Notified Area Council — our story, vision, mission and leadership." },
      { property: "og:title", content: "About Balliguda NAC" },
      { property: "og:description", content: "Our story, vision, mission and the people behind Balliguda NAC." },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  const { t } = useLang();
  const pillars = [
    { icon: Eye, label: t("visionLabel"), text: t("visionText") },
    { icon: Target, label: t("missionLabel"), text: t("missionText") },
    { icon: Heart, label: t("valuesLabel"), text: t("valuesText") },
  ];
  return (
    <Layout>
      <PageHero eyebrow={t("aboutEyebrow")} title={t("aboutTitle")} description={t("aboutDesc")} />
      <section className="py-20 md:py-28">
        <div className="container grid gap-12 lg:grid-cols-2 items-start">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-accent">{t("aboutOurStory")}</span>
            <h2 className="font-display mt-3 text-3xl md:text-4xl font-semibold text-primary">
              {t("aboutOurStory")}
            </h2>
            <p className="mt-5 text-foreground/80 leading-relaxed">{t("aboutStoryP1")}</p>
            <p className="mt-4 text-foreground/80 leading-relaxed">{t("aboutStoryP2")}</p>
          </div>
          <div className="grid gap-5">
            {pillars.map(({ icon: Icon, label, text }) => (
              <div key={label} className="rounded-2xl border border-border bg-card p-6 shadow-card-soft">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-saffron text-accent-foreground">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-xl font-semibold text-primary">{label}</h3>
                </div>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <Leadership />
      <Stats />
      <ChairpersonNote />
    </Layout>
  );
}
