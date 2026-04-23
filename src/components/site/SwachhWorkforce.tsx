import team from "@/assets/swachh-team-balliguda.jpeg";
import training from "@/assets/sanitation-training-balliguda.jpeg";
import { useLang } from "@/contexts/LanguageContext";

const SwachhWorkforce = () => {
  const { t } = useLang();
  return (
    <section className="bg-background py-20 md:py-28">
      <div className="container">
        <div className="max-w-2xl">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-accent">
            {t("workforceEyebrow")}
          </span>
          <h2 className="font-display mt-3 text-3xl md:text-5xl font-semibold text-primary">
            {t("workforceTitle")}
          </h2>
          <p className="mt-4 text-muted-foreground">{t("workforceDesc")}</p>
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-2">
          <article className="group overflow-hidden rounded-2xl bg-card shadow-card-soft transition-smooth hover:shadow-elegant hover:-translate-y-1">
            <div className="overflow-hidden">
              <img
                src={team}
                alt={t("swachhTeam")}
                loading="lazy"
                className="aspect-[4/3] w-full object-cover transition-smooth group-hover:scale-105"
              />
            </div>
            <div className="p-6">
              <h3 className="font-display text-xl font-semibold text-primary">{t("swachhTeam")}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{t("swachhTeamDesc")}</p>
            </div>
          </article>

          <article className="group overflow-hidden rounded-2xl bg-card shadow-card-soft transition-smooth hover:shadow-elegant hover:-translate-y-1">
            <div className="overflow-hidden">
              <img
                src={training}
                alt={t("trainingCert")}
                loading="lazy"
                className="aspect-[4/3] w-full object-cover transition-smooth group-hover:scale-105"
              />
            </div>
            <div className="p-6">
              <h3 className="font-display text-xl font-semibold text-primary">{t("trainingCert")}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{t("trainingCertDesc")}</p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
};

export default SwachhWorkforce;
