import { Quote, ArrowRight } from "lucide-react";
import chair from "@/assets/chairperson-balliguda.jpg";
import { Button } from "@/components/ui/button";
import { useLang } from "@/contexts/LanguageContext";

const quote = {
  en: "\"Balliguda is more than a town — it is a tribute to the resilience of the Kondh people and the beauty of the Eastern Ghats. Together, we are transforming sanitation, mobility and digital governance to make every ward cleaner, greener and better connected.\"",
  or: "\"ବାଲିଗୁଡ଼ା କେବଳ ଏକ ସହର ନୁହେଁ — ଏହା କନ୍ଧ ଲୋକଙ୍କ ସ୍ଥିରତା ଓ ପୂର୍ବ ଘାଟର ସୌନ୍ଦର୍ଯ୍ୟକୁ ଶ୍ରଦ୍ଧାଞ୍ଜଳି। ଏକାଠି ଆମେ ସ୍ୱଚ୍ଛତା, ଗମନାଗମନ ଓ ଡିଜିଟାଲ ଶାସନକୁ ରୂପାନ୍ତରିତ କରି ପ୍ରତ୍ୟେକ ୱାର୍ଡକୁ ସ୍ୱଚ୍ଛ, ସବୁଜ ଓ ଅଧିକ ସଂଯୁକ୍ତ କରୁଛୁ।\"",
};
const chairName = { en: "Shri Padmanabha Pradhan", or: "ଶ୍ରୀ ପଦ୍ମନାଭ ପ୍ରଧାନ" };
const chairTitle = { en: "Chairperson, Balliguda Notified Area Council", or: "ଅଧ୍ୟକ୍ଷ, ବାଲିଗୁଡ଼ା ବିଜ୍ଞାପିତ ଅଞ୍ଚଳ ପରିଷଦ" };
const yearsLabel = { en: "Years of service", or: "ସେବାର ବର୍ଷ" };

const ChairpersonNote = () => {
  const { lang, t } = useLang();
  return (
    <section className="py-20 md:py-28 bg-secondary/30">
      <div className="container grid items-center gap-12 lg:grid-cols-2">
        <div className="relative">
          <div className="absolute -inset-4 -z-10 rounded-3xl bg-gradient-saffron opacity-20 blur-2xl" />
          <div className="overflow-hidden rounded-3xl shadow-elegant">
            <img
              src={chair}
              alt="Chairperson, Balliguda Notified Area Council"
              loading="lazy"
              width={768}
              height={896}
              className="aspect-[4/5] w-full object-cover"
            />
          </div>
          <div className="absolute -bottom-6 -right-4 rounded-2xl bg-card px-5 py-4 shadow-elegant">
            <div className="font-display text-2xl font-semibold text-primary">15+</div>
            <div className="text-xs uppercase tracking-wider text-muted-foreground">{yearsLabel[lang]}</div>
          </div>
        </div>

        <div>
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-accent">{t("leadership")}</span>
          <h2 className="font-display mt-3 text-3xl md:text-5xl font-semibold text-primary">
            {t("fromChair")}
          </h2>
          <Quote className="mt-8 h-10 w-10 text-accent" />
          <blockquote className="mt-3 text-lg md:text-xl leading-relaxed text-foreground/85 font-display italic">
            {quote[lang]}
          </blockquote>
          <div className="mt-8">
            <p className="font-display text-lg font-semibold text-primary">{chairName[lang]}</p>
            <p className="text-sm text-muted-foreground">{chairTitle[lang]}</p>
          </div>
          <Button variant="default" className="mt-8 rounded-full">
            {t("learnMore")} <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ChairpersonNote;
