import { createFileRoute } from "@tanstack/react-router";
import Layout from "@/components/site/Layout";
import PageHero from "@/components/site/PageHero";
import { useLang } from "@/contexts/LanguageContext";
import { Trash2, Droplets, Lightbulb, HardHat, Shield, HeartPulse, BookOpen, Trees, Users } from "lucide-react";

export const Route = createFileRoute("/departments")({
  head: () => ({
    meta: [
      { title: "Departments — Balliguda NAC" },
      { name: "description", content: "Specialised departments and teams of Balliguda Notified Area Council." },
      { property: "og:title", content: "Departments — Balliguda NAC" },
      { property: "og:description", content: "Sanitation, water, public works, revenue, public health and more." },
    ],
  }),
  component: DepartmentsPage,
});

function DepartmentsPage() {
  const { t, lang } = useLang();

  const depts = [
    { icon: Trash2, en: "Sanitation & Solid Waste", or: "ସ୍ୱଚ୍ଛତା ଓ କଠିନ ଆବର୍ଜନା", staff: 32, head: { en: "Sri R. Naik", or: "ଶ୍ରୀ ଆର୍. ନାୟକ" } },
    { icon: Droplets, en: "Water Supply", or: "ପାଣି ଯୋଗାଣ", staff: 14, head: { en: "Sri P. Behera", or: "ଶ୍ରୀ ପି. ବେହେରା" } },
    { icon: Lightbulb, en: "Street Lighting", or: "ଷ୍ଟ୍ରିଟ ଲାଇଟିଂ", staff: 9, head: { en: "Smt. M. Kanhar", or: "ଶ୍ରୀମତୀ ଏମ୍. କନ୍ହର" } },
    { icon: HardHat, en: "Public Works", or: "ସରକାରୀ କାର୍ଯ୍ୟ", staff: 21, head: { en: "Sri B. Sahu", or: "ଶ୍ରୀ ବି. ସାହୁ" } },
    { icon: Shield, en: "Revenue & Tax", or: "ରାଜସ୍ୱ ଓ କର", staff: 11, head: { en: "Sri J. Pradhan", or: "ଶ୍ରୀ ଜେ. ପ୍ରଧାନ" } },
    { icon: HeartPulse, en: "Public Health", or: "ଜନସ୍ୱାସ୍ଥ୍ୟ", staff: 17, head: { en: "Dr. S. Mishra", or: "ଡା. ଏସ୍. ମିଶ୍ର" } },
    { icon: BookOpen, en: "Education & Welfare", or: "ଶିକ୍ଷା ଓ କଲ୍ୟାଣ", staff: 8, head: { en: "Smt. L. Digal", or: "ଶ୍ରୀମତୀ ଏଲ୍. ଡିଗଲ" } },
    { icon: Trees, en: "Parks & Environment", or: "ଉଦ୍ୟାନ ଓ ପରିବେଶ", staff: 6, head: { en: "Sri T. Majhi", or: "ଶ୍ରୀ ଟି. ମାଝୀ" } },
    { icon: Users, en: "Grievance & PR", or: "ଅଭିଯୋଗ ଓ ଜନସମ୍ପର୍କ", staff: 5, head: { en: "Smt. K. Pradhan", or: "ଶ୍ରୀମତୀ କେ. ପ୍ରଧାନ" } },
  ];

  return (
    <Layout>
      <PageHero eyebrow={t("deptEyebrow")} title={t("deptTitle")} description={t("deptDesc")} />
      <section className="py-20 md:py-24">
        <div className="container grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {depts.map(({ icon: Icon, en, or, staff, head }) => (
            <article key={en} className="group rounded-2xl border border-border bg-card p-6 transition-smooth hover:-translate-y-1 hover:border-accent/40 hover:shadow-elegant">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-secondary text-primary transition-smooth group-hover:bg-gradient-saffron group-hover:text-accent-foreground">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="font-display text-lg font-semibold text-primary leading-snug">
                  {lang === "en" ? en : or}
                </h3>
              </div>
              <div className="mt-5 flex items-center justify-between border-t border-border pt-4 text-sm">
                <div>
                  <p className="text-xs uppercase tracking-wider text-muted-foreground">Head</p>
                  <p className="font-medium text-foreground">{lang === "en" ? head.en : head.or}</p>
                </div>
                <div className="text-right">
                  <p className="text-xs uppercase tracking-wider text-muted-foreground">{t("staffCount")}</p>
                  <p className="font-display text-xl font-semibold text-accent">{staff}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </Layout>
  );
}
