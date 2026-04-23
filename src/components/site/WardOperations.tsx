import { Truck, Users, Recycle, MapPin } from "lucide-react";
import { useLang } from "@/contexts/LanguageContext";
import img1 from "@/assets/ward-vehicle-1.jpeg";
import img2 from "@/assets/ward-vehicle-2.jpeg";
import img3 from "@/assets/ward-vehicle-3.jpeg";

const WardOperations = () => {
  const { t } = useLang();

  const cards = [
    { img: img1, title: t("drainExcavator"), desc: t("drainExcavatorDesc"), icon: Recycle, ward: "W-04" },
    { img: img2, title: t("doorPickup"), desc: t("doorPickupDesc"), icon: Truck, ward: "W-07" },
    { img: img3, title: t("citizenSorting"), desc: t("citizenSortingDesc"), icon: Users, ward: "W-09" },
  ];

  const stats = [
    { value: "12", label: t("vehicles"), icon: Truck },
    { value: "85+", label: t("staff"), icon: Users },
    { value: "13", label: t("coverage"), icon: MapPin },
    { value: "6.2T", label: t("daily"), icon: Recycle },
  ];

  return (
    <section className="relative py-20 md:py-28 bg-gradient-sunrise">
      <div className="container">
        <div className="max-w-2xl">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-accent">
            {t("fieldOps")}
          </span>
          <h2 className="font-display mt-3 text-3xl md:text-5xl font-semibold text-primary">
            {t("wardOps")}
          </h2>
          <p className="mt-4 text-muted-foreground leading-relaxed">{t("wardOpsDesc")}</p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {cards.map(({ img, title, desc, icon: Icon, ward }) => (
            <article
              key={title}
              className="group relative overflow-hidden rounded-2xl bg-card shadow-card-soft transition-smooth hover:shadow-elegant hover:-translate-y-1"
            >
              <div className="relative aspect-[4/5] overflow-hidden">
                <img
                  src={img}
                  alt={title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-smooth group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/85 via-primary/20 to-transparent" />
                <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-accent px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-accent-foreground shadow-glow">
                  <Icon className="h-3.5 w-3.5" /> {ward}
                </span>
                <div className="absolute bottom-0 left-0 right-0 p-5 text-primary-foreground">
                  <h3 className="font-display text-lg font-semibold leading-snug">{title}</h3>
                  <p className="mt-1.5 text-sm text-primary-foreground/85 leading-relaxed">{desc}</p>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-4">
          {stats.map(({ value, label, icon: Icon }) => (
            <div
              key={label}
              className="flex items-center gap-4 rounded-2xl border border-border bg-card p-5 shadow-card-soft"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-saffron text-accent-foreground">
                <Icon className="h-5 w-5" />
              </div>
              <div>
                <div className="font-display text-2xl font-semibold text-primary leading-none">{value}</div>
                <div className="mt-1 text-xs uppercase tracking-wider text-muted-foreground">{label}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WardOperations;
