import { Phone, Mail } from "lucide-react";
import { useLang } from "@/contexts/LanguageContext";

const TopBar = () => {
  const { lang, setLang, t } = useLang();
  return (
    <div className="bg-primary text-primary-foreground text-xs">
      <div className="container flex flex-wrap items-center justify-between gap-2 py-2">
        <div className="flex items-center gap-5">
          <a href="tel:18003456770" className="flex items-center gap-1.5 hover:text-accent-soft transition-smooth">
            <Phone className="h-3.5 w-3.5" /> {t("helpline")}
          </a>
          <a href="mailto:info@balligudanac.gov.in" className="hidden sm:flex items-center gap-1.5 hover:text-accent-soft transition-smooth">
            <Mail className="h-3.5 w-3.5" /> info@balligudanac.gov.in
          </a>
        </div>
        <div className="flex items-center gap-3">
          <a href="#main" className="hidden sm:inline hover:text-accent-soft transition-smooth">{t("skip")}</a>
          <div className="flex items-center gap-0.5 rounded-full bg-primary-foreground/10 p-0.5">
            <button
              type="button"
              onClick={() => setLang("en")}
              className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold transition-smooth ${
                lang === "en" ? "bg-accent text-accent-foreground" : "text-primary-foreground/80 hover:text-primary-foreground"
              }`}
              aria-pressed={lang === "en"}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLang("or")}
              className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold transition-smooth ${
                lang === "or" ? "bg-accent text-accent-foreground" : "text-primary-foreground/80 hover:text-primary-foreground"
              }`}
              aria-pressed={lang === "or"}
            >
              ଓଡ଼ିଆ
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TopBar;
