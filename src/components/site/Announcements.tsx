import { Megaphone } from "lucide-react";
import { useLang } from "@/contexts/LanguageContext";

const itemsByLang = {
  en: [
    "Online property tax payment is live — pay before 31 May for 5% rebate.",
    "Apply for trade license renewal online without visiting the NAC office.",
    "Grievance redressal: average resolution within 7 working days.",
    "Tender notice: Solar street-light installation across Wards 6–10 — closing 30 Apr 2026.",
    "Door-to-door waste collection now active in all 13 wards of Balliguda.",
  ],
  or: [
    "ଅନଲାଇନ ସମ୍ପତ୍ତି କର ଦେୟ ଆରମ୍ଭ — ୩୧ ମେ ପୂର୍ବରୁ ଦେଲେ ୫% ରିହାତି।",
    "ବ୍ୟବସାୟ ଲାଇସେନ୍ସ ନବୀକରଣ ପାଇଁ ଅନଲାଇନ ଆବେଦନ କରନ୍ତୁ।",
    "ଅଭିଯୋଗ ସମାଧାନ: ଗଡ଼ ସମୟ ୭ କାର୍ଯ୍ୟଦିବସ।",
    "ଟେଣ୍ଡର ବିଜ୍ଞପ୍ତି: ୱାର୍ଡ ୬–୧୦ରେ ସୌର ଷ୍ଟ୍ରିଟ୍ ଲାଇଟ୍ — ୩୦ ଅପ୍ରେଲ ୨୦୨୬ ଶେଷ।",
    "ବାଲିଗୁଡ଼ାର ସମସ୍ତ ୧୩ ୱାର୍ଡରେ ଘର-ଘର ଆବର୍ଜନା ସଂଗ୍ରହ ଚାଲୁ।",
  ],
} as const;

const Announcements = () => {
  const { lang, t } = useLang();
  const loop = [...itemsByLang[lang], ...itemsByLang[lang]];
  return (
    <div className="border-y border-border bg-accent-soft/60">
      <div className="container flex items-center gap-4 py-3">
        <span className="hidden sm:inline-flex items-center gap-2 rounded-md bg-primary px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-primary-foreground">
          <Megaphone className="h-3.5 w-3.5" /> {t("announcements")}
        </span>
        <div className="relative flex-1 overflow-hidden">
          <div className="flex w-max gap-12 animate-marquee whitespace-nowrap text-sm text-foreground/80">
            {loop.map((text, i) => (
              <span key={i} className="flex items-center gap-3">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                {text}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Announcements;
