import { ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import hero from "@/assets/hero-balliguda.jpg";
import { useLang } from "@/contexts/LanguageContext";

const Hero = () => {
  const { t } = useLang();
  return (
    <section id="main" className="relative isolate overflow-hidden">
      <img
        src={hero}
        alt="Misty hills and forests of Balliguda in Kandhamal at sunrise"
        className="absolute inset-0 h-full w-full object-cover"
        width={1920}
        height={1080}
      />
      <div className="absolute inset-0 bg-gradient-hero" />
      <div className="container relative z-10 py-28 md:py-40 lg:py-48">
        <div className="max-w-3xl animate-fade-up">
          <span className="inline-flex items-center gap-2 rounded-full border border-primary-foreground/30 bg-primary-foreground/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-primary-foreground backdrop-blur">
            <Sparkles className="h-3.5 w-3.5 text-accent" />
            {t("welcome")}
          </span>
          <h2 className="font-display mt-6 text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-semibold leading-[1.05] text-primary-foreground">
            {t("heroTitle1")} <br />
            <span className="text-gradient-saffron">{t("heroTitle2")}</span> {t("heroTitle3")}
          </h2>
          <p className="mt-6 max-w-xl text-base md:text-lg text-primary-foreground/85 leading-relaxed">
            {t("heroDesc")}
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Button variant="hero" size="xl">
              {t("payTax")} <ArrowRight className="h-4 w-4" />
            </Button>
            <Button variant="heroOutline" size="xl">
              {t("fileGrievance")}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
