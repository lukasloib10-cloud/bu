import { useLang } from "@/contexts/LanguageContext";
import { Link } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  description?: string;
}

const PageHero = ({ eyebrow, title, description }: PageHeroProps) => {
  const { t } = useLang();
  return (
    <section className="relative overflow-hidden bg-gradient-forest py-20 text-primary-foreground">
      <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full bg-accent/20 blur-3xl" />
      <div className="absolute -left-32 bottom-0 h-72 w-72 rounded-full bg-primary-glow/20 blur-3xl" />
      <div className="container relative">
        <nav className="flex items-center gap-2 text-xs font-medium text-primary-foreground/70">
          <Link to="/" className="hover:text-accent transition-smooth">{t("navHome")}</Link>
          <ChevronRight className="h-3 w-3" />
          <span className="text-primary-foreground">{title}</span>
        </nav>
        <span className="mt-6 inline-block text-xs font-bold uppercase tracking-[0.25em] text-accent">
          {eyebrow}
        </span>
        <h1 className="font-display mt-3 text-4xl md:text-5xl lg:text-6xl font-semibold leading-tight">
          {title}
        </h1>
        {description && (
          <p className="mt-5 max-w-2xl text-base md:text-lg text-primary-foreground/85 leading-relaxed">
            {description}
          </p>
        )}
      </div>
    </section>
  );
};

export default PageHero;
