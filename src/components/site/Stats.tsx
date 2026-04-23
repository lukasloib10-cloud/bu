import { useLang } from "@/contexts/LanguageContext";

const Stats = () => {
  const { t } = useLang();
  const stats = [
    { value: "28K+", label: t("population") },
    { value: "13", label: t("wards") },
    { value: "12.4", label: t("area") },
    { value: "6,200+", label: t("households") },
  ];
  return (
    <section className="bg-gradient-forest py-20 text-primary-foreground">
      <div className="container">
        <h2 className="font-display text-center text-3xl md:text-5xl font-semibold">
          Balliguda <span className="text-accent">{t("ataGlance")}</span>
        </h2>
        <div className="mt-12 grid grid-cols-2 gap-6 md:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <div className="font-display text-4xl md:text-6xl font-semibold text-accent-soft">{s.value}</div>
              <div className="mt-2 text-sm uppercase tracking-widest text-primary-foreground/75">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
