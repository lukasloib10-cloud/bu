import { Button } from "@/components/ui/button";
import { ArrowRight, Mail, Phone, MapPin } from "lucide-react";
import emblem from "@/assets/balliguda-emblem.jpeg";
import { useLang } from "@/contexts/LanguageContext";

const addressByLang = {
  en: <>NAC Office, Main Road,<br />Balliguda, Kandhamal 762103</>,
  or: <>ଏନ୍.ଏ.ସି କାର୍ଯ୍ୟାଳୟ, ମୁଖ୍ୟ ସଡ଼କ,<br />ବାଲିଗୁଡ଼ା, କନ୍ଧମାଳ ୭୬୨୧୦୩</>,
};
const linksByLang = {
  en: ["About NAC", "Departments", "Tenders", "RTI", "Careers"],
  or: ["ଏନ୍.ଏ.ସି ବିଷୟରେ", "ବିଭାଗ", "ଟେଣ୍ଡର", "ଆର୍.ଟି.ଆଇ", "ନିଯୁକ୍ତି"],
};
const orgFootByLang = { en: "Government of Odisha", or: "ଓଡ଼ିଶା ସରକାର" };
const aboutFootByLang = {
  en: "The official citizen portal of the Notified Area Council of Balliguda — serving the people of Kandhamal with transparent, accessible and inclusive governance.",
  or: "ବାଲିଗୁଡ଼ା ବିଜ୍ଞାପିତ ଅଞ୍ଚଳ ପରିଷଦର ଅଫିସିଆଲ ନାଗରିକ ପୋର୍ଟାଲ — କନ୍ଧମାଳର ଲୋକଙ୍କୁ ସ୍ୱଚ୍ଛ, ସୁଗମ୍ୟ ଓ ସମାବେଶୀ ଶାସନ ସହ ସେବା ଯୋଗାଇଦେଉଛି।",
};

const CtaFooter = () => {
  const { lang, t } = useLang();
  return (
    <div>
      <section className="relative overflow-hidden bg-gradient-forest py-20 text-primary-foreground">
        <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full bg-accent/20 blur-3xl animate-float-slow" />
        <div className="container relative text-center">
          <h2 className="font-display text-3xl md:text-5xl font-semibold max-w-3xl mx-auto leading-tight">
            {t("helpUs")} <span className="text-gradient-saffron">{t("evenSimpler")}</span>
          </h2>
          <p className="mt-5 max-w-xl mx-auto text-primary-foreground/80">
            {t("feedbackDesc")}
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Button variant="hero" size="xl">
              {t("submitFeedback")} <ArrowRight className="h-4 w-4" />
            </Button>
            <Button variant="heroOutline" size="xl">
              {t("contactUs")}
            </Button>
          </div>
        </div>
      </section>

      <footer className="bg-primary text-primary-foreground/80">
        <div className="container grid gap-10 py-16 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="flex items-center gap-3">
              <img src={emblem} alt="Balliguda emblem" className="h-12 w-12 rounded-full object-cover ring-2 ring-accent/40" />
              <div>
                <p className="font-display text-lg font-semibold text-primary-foreground">{t("orgName")}</p>
                <p className="text-xs uppercase tracking-wider opacity-70">{orgFootByLang[lang]}</p>
              </div>
            </div>
            <p className="mt-5 max-w-md text-sm leading-relaxed">
              {aboutFootByLang[lang]}
            </p>
          </div>

          <div>
            <h4 className="font-display text-base font-semibold text-primary-foreground">{t("quickLinks")}</h4>
            <ul className="mt-4 space-y-2 text-sm">
              {linksByLang[lang].map((l) => (
                <li key={l}><a href="#" className="hover:text-accent transition-smooth">{l}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display text-base font-semibold text-primary-foreground">{t("contact")}</h4>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-start gap-2"><MapPin className="h-4 w-4 mt-0.5 text-accent" /> <span>{addressByLang[lang]}</span></li>
              <li className="flex items-center gap-2"><Phone className="h-4 w-4 text-accent" /> 1800-345-6770</li>
              <li className="flex items-center gap-2"><Mail className="h-4 w-4 text-accent" /> info@balligudanac.gov.in</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-primary-foreground/10">
          <div className="container flex flex-col sm:flex-row items-center justify-between gap-3 py-5 text-xs">
            <p>© {new Date().getFullYear()} {t("orgName")}. {t("rights")}</p>
            <p className="opacity-70">{t("designedFor")}</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default CtaFooter;
