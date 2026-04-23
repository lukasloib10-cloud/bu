import { createFileRoute } from "@tanstack/react-router";
import Layout from "@/components/site/Layout";
import PageHero from "@/components/site/PageHero";
import Services from "@/components/site/Services";
import WardOperations from "@/components/site/WardOperations";
import { useLang } from "@/contexts/LanguageContext";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Citizen Services — Balliguda NAC" },
      { name: "description", content: "Apply, pay and track all citizen services online — property tax, certificates, trade license, water, grievances and more." },
      { property: "og:title", content: "Citizen Services — Balliguda NAC" },
      { property: "og:description", content: "Apply for any citizen service online in a few clicks." },
    ],
  }),
  component: ServicesPage,
});

function ServicesPage() {
  const { t } = useLang();
  return (
    <Layout>
      <PageHero eyebrow={t("citizenServices")} title={t("quickServices")} description={t("quickServicesDesc")} />
      <Services />
      <WardOperations />
    </Layout>
  );
}
