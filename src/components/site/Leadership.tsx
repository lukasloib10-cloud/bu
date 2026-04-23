import cm from "@/assets/cm-odisha.jpg";
import temple from "@/assets/temple-balliguda.jpg";
import chairman from "@/assets/chairman-balliguda.jpeg";
import eo from "@/assets/bibekananda-dalai.jpeg";
import sanitation from "@/assets/sanitation-expert-balliguda.jpeg";
import hiteswar from "@/assets/hiteswar-nayak.jpeg";
import { useLang } from "@/contexts/LanguageContext";

const leadersByLang = {
  en: [
    { img: cm, name: "Shri Mohan Charan Majhi", title: "Hon'ble Chief Minister", org: "Government of Odisha" },
    { img: chairman, name: "Shri Gobinda Chandra Pradhan", title: "Chairman", org: "Balliguda Notified Area Council" },
    { img: eo, name: "Sri Bibekananda Dalai", title: "Executive Officer", org: "Balliguda Notified Area Council" },
    { img: hiteswar, name: "Sri Hiteswar Nayak", title: "Sanitation Expert", org: "Balliguda Notified Area Council" },
  ],
  or: [
    { img: cm, name: "ଶ୍ରୀ ମୋହନ ଚରଣ ମାଝୀ", title: "ମାନ୍ୟବର ମୁଖ୍ୟମନ୍ତ୍ରୀ", org: "ଓଡ଼ିଶା ସରକାର" },
    { img: chairman, name: "ଶ୍ରୀ ଗୋବିନ୍ଦ ଚନ୍ଦ୍ର ପ୍ରଧାନ", title: "ଅଧ୍ୟକ୍ଷ", org: "ବାଲିଗୁଡ଼ା ବିଜ୍ଞାପିତ ଅଞ୍ଚଳ ପରିଷଦ" },
    { img: eo, name: "ଶ୍ରୀ ବିବେକାନନ୍ଦ ଦଳାଇ", title: "କାର୍ଯ୍ୟନିର୍ବାହୀ ଅଧିକାରୀ", org: "ବାଲିଗୁଡ଼ା ବିଜ୍ଞାପିତ ଅଞ୍ଚଳ ପରିଷଦ" },
    { img: hiteswar, name: "ଶ୍ରୀ ହିତେଶ୍ୱର ନାୟକ", title: "ସ୍ୱଚ୍ଛତା ବିଶେଷଜ୍ଞ", org: "ବାଲିଗୁଡ଼ା ବିଜ୍ଞାପିତ ଅଞ୍ଚଳ ପରିଷଦ" },
  ],
} as const;

const Leadership = () => {
  const { lang, t } = useLang();
  const leaders = leadersByLang[lang];
  return (
    <section className="relative bg-gradient-sunrise py-20 md:py-28">
      <div className="container">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-accent">{t("ourLeadership")}</span>
          <h2 className="font-display mt-3 text-3xl md:text-5xl font-semibold text-primary">
            {t("guiding")}
          </h2>
          <p className="mt-4 text-muted-foreground">
            {t("guidingDesc")}
          </p>
        </div>

        <div className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {leaders.map((l) => (
            <article
              key={l.name}
              className="group rounded-2xl bg-card p-6 shadow-card-soft transition-smooth hover:shadow-elegant hover:-translate-y-1"
            >
              <div className="overflow-hidden rounded-xl">
                <img
                  src={l.img}
                  alt={l.name}
                  loading="lazy"
                  width={768}
                  height={896}
                  className="aspect-[4/5] w-full object-cover transition-smooth group-hover:scale-105"
                />
              </div>
              <h3 className="font-display mt-5 text-xl font-semibold text-primary">{l.name}</h3>
              <p className="text-sm font-medium text-accent">{l.title}</p>
              <p className="text-sm text-muted-foreground">{l.org}</p>
            </article>
          ))}

          <article className="relative overflow-hidden rounded-2xl shadow-elegant md:col-span-2 lg:col-span-1">
            <img
              src={temple}
              alt="Tribal hill shrine in Balliguda forests"
              loading="lazy"
              width={1024}
              height={1024}
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/95 via-primary/60 to-primary/20" />
            <div className="relative flex h-full min-h-[420px] flex-col justify-end p-6 text-primary-foreground">
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-accent">e-Governance</span>
              <p className="font-display mt-2 text-2xl font-semibold leading-snug">
                Blessed by the hills, <br />guided by tradition.
              </p>
              <p className="mt-2 text-sm text-primary-foreground/80">
                Honouring Kondh tribal heritage as we build a connected Balliguda.
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
};

export default Leadership;
