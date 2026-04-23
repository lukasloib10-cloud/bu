import { createFileRoute } from "@tanstack/react-router";
import Layout from "@/components/site/Layout";
import PageHero from "@/components/site/PageHero";
import { useLang } from "@/contexts/LanguageContext";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Balliguda NAC" },
      { name: "description", content: "Reach Balliguda Notified Area Council — office, phone, email and contact form." },
      { property: "og:title", content: "Contact Balliguda NAC" },
      { property: "og:description", content: "We respond to all queries within 3 working days." },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const { t, lang } = useLang();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success(lang === "en" ? "Message sent" : "ବାର୍ତ୍ତା ପଠାଗଲା", {
      description: lang === "en"
        ? "Thank you — we will respond within 3 working days."
        : "ଧନ୍ୟବାଦ — ଆମେ ୩ କାର୍ଯ୍ୟଦିବସ ମଧ୍ୟରେ ଉତ୍ତର ଦେବୁ।",
    });
  };

  const cards = [
    { icon: MapPin, title: lang === "en" ? "Office" : "କାର୍ଯ୍ୟାଳୟ", body: lang === "en" ? "NAC Office, Main Road, Balliguda, Kandhamal 762103" : "ଏନ୍.ଏ.ସି କାର୍ଯ୍ୟାଳୟ, ମୁଖ୍ୟ ସଡ଼କ, ବାଲିଗୁଡ଼ା, କନ୍ଧମାଳ ୭୬୨୧୦୩" },
    { icon: Phone, title: t("helpline").split(":")[0], body: "1800-345-6770" },
    { icon: Mail, title: "Email", body: "info@balligudanac.gov.in" },
    { icon: Clock, title: t("officeHours"), body: t("officeHoursVal") },
  ];

  return (
    <Layout>
      <PageHero eyebrow={t("contactEyebrow")} title={t("contactTitle")} description={t("contactDesc")} />
      <section className="py-20 md:py-24">
        <div className="container grid gap-10 lg:grid-cols-5">
          <div className="space-y-4 lg:col-span-2">
            {cards.map(({ icon: Icon, title, body }) => (
              <div key={title} className="flex gap-4 rounded-2xl border border-border bg-card p-5 shadow-card-soft">
                <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-saffron text-accent-foreground">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">{title}</p>
                  <p className="mt-1 text-sm font-medium text-foreground leading-relaxed">{body}</p>
                </div>
              </div>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="rounded-2xl border border-border bg-card p-6 md:p-8 shadow-card-soft lg:col-span-3 space-y-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">{t("contactName")}</label>
                <input required maxLength={100} className="mt-1.5 w-full rounded-lg border border-input bg-background px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-ring/40" />
              </div>
              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">{t("contactEmail")}</label>
                <input required type="email" maxLength={255} className="mt-1.5 w-full rounded-lg border border-input bg-background px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-ring/40" />
              </div>
            </div>
            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">{t("contactSubject")}</label>
              <input required maxLength={120} className="mt-1.5 w-full rounded-lg border border-input bg-background px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-ring/40" />
            </div>
            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">{t("contactMessage")}</label>
              <textarea required rows={6} maxLength={1000} className="mt-1.5 w-full rounded-lg border border-input bg-background px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring/40 resize-none" />
            </div>
            <Button type="submit" variant="hero" size="lg" className="w-full sm:w-auto">
              {t("contactSend")}
            </Button>
          </form>
        </div>

        <div className="container mt-12">
          <div className="overflow-hidden rounded-2xl border border-border shadow-card-soft">
            <div className="flex items-center justify-between bg-card px-5 py-3">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                  {lang === "en" ? "Find us on map" : "ମାନଚିତ୍ରରେ ଆମକୁ ଖୋଜନ୍ତୁ"}
                </p>
                <p className="mt-0.5 text-sm font-medium text-foreground">
                  {lang === "en"
                    ? "NAC Office, Main Road, Balliguda, Kandhamal 762103"
                    : "ଏନ୍.ଏ.ସି କାର୍ଯ୍ୟାଳୟ, ମୁଖ୍ୟ ସଡ଼କ, ବାଲିଗୁଡ଼ା, କନ୍ଧମାଳ ୭୬୨୧୦୩"}
                </p>
              </div>
              <a
                href="https://www.google.com/maps/search/?api=1&query=Balliguda+NAC+Office+Main+Road+Balliguda+Kandhamal+762103"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-semibold text-accent hover:text-accent/80 transition-smooth"
              >
                {lang === "en" ? "Open in Google Maps ↗" : "ଗୁଗଲ ମ୍ୟାପ୍‌ରେ ଖୋଲନ୍ତୁ ↗"}
              </a>
            </div>
            <iframe
              title="Balliguda NAC Office location"
              src="https://www.google.com/maps?q=Balliguda%2C%20Kandhamal%2C%20Odisha%20762103&z=15&output=embed"
              width="100%"
              height="420"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </section>
    </Layout>
  );
}
