import { useState } from "react";
import {
  Trash2,
  Droplets,
  Lightbulb,
  HardHat,
  Shield,
  HeartPulse,
  BookOpen,
  Trees,
  Users,
  ArrowUpRight,
  type LucideIcon,
} from "lucide-react";
import { Link } from "@tanstack/react-router";
import { useLang } from "@/contexts/LanguageContext";
import ApplyDialog, { type DepartmentGroup } from "./ApplyDialog";

type ServiceItem = {
  key: string;
  en: string;
  or: string;
  descEn: string;
  descOr: string;
};

type DepartmentBlock = {
  id: string;
  icon: LucideIcon;
  en: string;
  or: string;
  services: ServiceItem[];
};

const departments: DepartmentBlock[] = [
  {
    id: "sanitation",
    icon: Trash2,
    en: "Sanitation & Solid Waste",
    or: "ସ୍ୱଚ୍ଛତା ଓ କଠିନ ଆବର୍ଜନା",
    services: [
      { key: "door-collection", en: "Door-to-door Collection", or: "ଘର-ଘର ସଂଗ୍ରହ", descEn: "Register your household for daily waste pickup.", descOr: "ଦୈନିକ ଆବର୍ଜନା ସଂଗ୍ରହ ପାଇଁ ପଞ୍ଜିକରଣ କରନ୍ତୁ।" },
      { key: "bulk-waste", en: "Bulk Waste Pickup", or: "ବହୁ ଆବର୍ଜନା ସଂଗ୍ରହ", descEn: "Request pickup for construction or bulk waste.", descOr: "ନିର୍ମାଣ କିମ୍ବା ବୁଲ୍କ ଆବର୍ଜନା ସଂଗ୍ରହ ପାଇଁ ଅନୁରୋଧ।" },
      { key: "drain-cleaning", en: "Drain Cleaning Request", or: "ନାଳ ସଫେଇ ଅନୁରୋଧ", descEn: "Report blocked drains in your ward.", descOr: "ଆପଣଙ୍କ ୱାର୍ଡରେ ଅବରୁଦ୍ଧ ନାଳ ରିପୋର୍ଟ କରନ୍ତୁ।" },
      { key: "dead-animal", en: "Dead Animal Removal", or: "ମୃତ ପଶୁ ଅପସାରଣ", descEn: "Request removal of carcasses from public area.", descOr: "ସର୍ବସାଧାରଣ ସ୍ଥାନରୁ ଶବ ଅପସାରଣ ପାଇଁ ଅନୁରୋଧ।" },
    ],
  },
  {
    id: "water",
    icon: Droplets,
    en: "Water Supply",
    or: "ପାଣି ଯୋଗାଣ",
    services: [
      { key: "new-water-connection", en: "New Water Connection", or: "ନୂଆ ପାଣି ସଂଯୋଗ", descEn: "Apply for a new piped water connection.", descOr: "ନୂଆ ପାଇପ୍ ପାଣି ସଂଯୋଗ ପାଇଁ ଆବେଦନ।" },
      { key: "water-bill", en: "Water Bill Payment", or: "ପାଣି ବିଲ ଦେୟ", descEn: "Pay your monthly water bill online.", descOr: "ଆପଣଙ୍କ ମାସିକ ପାଣି ବିଲ ଅନଲାଇନ ଦିଅନ୍ତୁ।" },
      { key: "water-leakage", en: "Leakage Complaint", or: "ଲିକେଜ୍ ଅଭିଯୋଗ", descEn: "Report a leakage in mains or your area.", descOr: "ମୁଖ୍ୟ ପାଇପ୍ କିମ୍ବା ଆପଣଙ୍କ ଅଞ୍ଚଳରେ ଲିକେଜ୍ ରିପୋର୍ଟ କରନ୍ତୁ।" },
      { key: "tanker-request", en: "Tanker Water Request", or: "ଟ୍ୟାଙ୍କର ପାଣି ଅନୁରୋଧ", descEn: "Request a water tanker during shortage.", descOr: "ଅଭାବ ସମୟରେ ପାଣି ଟ୍ୟାଙ୍କର ପାଇଁ ଅନୁରୋଧ।" },
    ],
  },
  {
    id: "lighting",
    icon: Lightbulb,
    en: "Street Lighting",
    or: "ଷ୍ଟ୍ରିଟ ଲାଇଟିଂ",
    services: [
      { key: "streetlight-fault", en: "Faulty Street Light", or: "ଖରାପ ଷ୍ଟ୍ରିଟ ଲାଇଟ", descEn: "Report a non-working street light.", descOr: "ଅଚଳ ଷ୍ଟ୍ରିଟ ଲାଇଟ ରିପୋର୍ଟ କରନ୍ତୁ।" },
      { key: "new-streetlight", en: "New Light Installation", or: "ନୂଆ ଲାଇଟ ସଂସ୍ଥାପନ", descEn: "Request installation of a new street light.", descOr: "ନୂଆ ଷ୍ଟ୍ରିଟ ଲାଇଟ ସଂସ୍ଥାପନ ପାଇଁ ଅନୁରୋଧ।" },
    ],
  },
  {
    id: "public-works",
    icon: HardHat,
    en: "Public Works",
    or: "ସରକାରୀ କାର୍ଯ୍ୟ",
    services: [
      { key: "building-plan", en: "Building Plan Approval", or: "ଗୃହ ନକ୍ସା ଅନୁମୋଦନ", descEn: "Submit and track building plan approval.", descOr: "ନକ୍ସା ଅନୁମୋଦନ ଦାଖଲ ଓ ଅନୁଗମନ କରନ୍ତୁ।" },
      { key: "road-repair", en: "Road Repair Request", or: "ରାସ୍ତା ମରାମତି ଅନୁରୋଧ", descEn: "Report potholes or damaged roads.", descOr: "ଗର୍ତ୍ତ କିମ୍ବା କ୍ଷତିଗ୍ରସ୍ତ ରାସ୍ତା ରିପୋର୍ଟ କରନ୍ତୁ।" },
      { key: "road-cutting", en: "Road Cutting Permission", or: "ରାସ୍ତା କଟିବା ଅନୁମତି", descEn: "Apply for utility road cutting permission.", descOr: "ୟୁଟିଲିଟି ପାଇଁ ରାସ୍ତା କଟିବା ଅନୁମତି।" },
      { key: "occupancy-certificate", en: "Occupancy Certificate", or: "ଅକ୍ୟୁପାନ୍ସି ପ୍ରମାଣପତ୍ର", descEn: "Apply after building completion.", descOr: "ଗୃହ ସଂପୂର୍ଣ୍ଣ ହେବା ପରେ ଆବେଦନ।" },
    ],
  },
  {
    id: "revenue",
    icon: Shield,
    en: "Revenue & Tax",
    or: "ରାଜସ୍ୱ ଓ କର",
    services: [
      { key: "property-tax", en: "Property Tax Payment", or: "ସମ୍ପତ୍ତି କର ଦେୟ", descEn: "Assess and pay your annual holding tax.", descOr: "ବାର୍ଷିକ ହୋଲ୍ଡିଂ କର ଦିଅନ୍ତୁ।" },
      { key: "property-mutation", en: "Property Mutation", or: "ସମ୍ପତ୍ତି ମ୍ୟୁଟେସନ୍", descEn: "Update ownership records after sale or inheritance.", descOr: "ବିକ୍ରୟ କିମ୍ବା ଉତ୍ତରାଧିକାର ପରେ ମାଲିକାନା ଅଦ୍ୟତନ।" },
      { key: "trade-license", en: "Trade License", or: "ବ୍ୟବସାୟ ଲାଇସେନ୍ସ", descEn: "New license, renewal and verification.", descOr: "ନୂଆ ଲାଇସେନ୍ସ, ନବୀକରଣ ଓ ଯାଞ୍ଚ।" },
      { key: "advertisement-tax", en: "Advertisement Tax", or: "ବିଜ୍ଞାପନ କର", descEn: "Pay tax for hoardings and signage.", descOr: "ହୋର୍ଡିଂ ଓ ସାଇନେଜ୍ ପାଇଁ କର ଦିଅନ୍ତୁ।" },
    ],
  },
  {
    id: "public-health",
    icon: HeartPulse,
    en: "Public Health",
    or: "ଜନସ୍ୱାସ୍ଥ୍ୟ",
    services: [
      { key: "birth-certificate", en: "Birth Certificate", or: "ଜନ୍ମ ପ୍ରମାଣପତ୍ର", descEn: "Apply for or download a birth certificate.", descOr: "ଜନ୍ମ ପ୍ରମାଣପତ୍ର ଆବେଦନ ବା ଡାଉନଲୋଡ କରନ୍ତୁ।" },
      { key: "death-certificate", en: "Death Certificate", or: "ମୃତ୍ୟୁ ପ୍ରମାଣପତ୍ର", descEn: "Register a death and obtain certificate.", descOr: "ମୃତ୍ୟୁ ପଞ୍ଜିକରଣ ଓ ପ୍ରମାଣପତ୍ର।" },
      { key: "fogging-request", en: "Fogging / Pest Control", or: "ଫଗିଂ / କୀଟ ନିୟନ୍ତ୍ରଣ", descEn: "Request mosquito fogging in your locality.", descOr: "ଆପଣଙ୍କ ଅଞ୍ଚଳରେ ଫଗିଂ ଅନୁରୋଧ।" },
      { key: "food-license", en: "Food Vendor License", or: "ଖାଦ୍ୟ ବିକ୍ରେତା ଲାଇସେନ୍ସ", descEn: "Apply for hawker / food vendor license.", descOr: "ହକର / ଖାଦ୍ୟ ବିକ୍ରେତା ଲାଇସେନ୍ସ ଆବେଦନ।" },
    ],
  },
  {
    id: "education",
    icon: BookOpen,
    en: "Education & Welfare",
    or: "ଶିକ୍ଷା ଓ କଲ୍ୟାଣ",
    services: [
      { key: "scholarship", en: "Scholarship Application", or: "ଛାତ୍ରବୃତ୍ତି ଆବେଦନ", descEn: "Apply for SC/ST/OBC scholarships.", descOr: "ଏସସି/ଏସଟି/ଓବିସି ଛାତ୍ରବୃତ୍ତି ଆବେଦନ।" },
      { key: "pension", en: "Old Age / Widow Pension", or: "ବୃଦ୍ଧ / ବିଧବା ଭତ୍ତା", descEn: "Apply under Madhubabu Pension Yojana.", descOr: "ମଧୁବାବୁ ପେନସନ୍ ଯୋଜନା ଅଧୀନରେ ଆବେଦନ।" },
      { key: "disability-cert", en: "Disability Certificate", or: "ଅକ୍ଷମତା ପ୍ରମାଣପତ୍ର", descEn: "Apply for disability certification.", descOr: "ଅକ୍ଷମତା ପ୍ରମାଣ ପାଇଁ ଆବେଦନ।" },
    ],
  },
  {
    id: "parks",
    icon: Trees,
    en: "Parks & Environment",
    or: "ଉଦ୍ୟାନ ଓ ପରିବେଶ",
    services: [
      { key: "tree-plantation", en: "Tree Plantation Request", or: "ବୃକ୍ଷରୋପଣ ଅନୁରୋଧ", descEn: "Request saplings for community plantation.", descOr: "ସମୁଦାୟ ରୋପଣ ପାଇଁ ଚାରା ଅନୁରୋଧ।" },
      { key: "tree-cutting", en: "Tree Cutting Permission", or: "ବୃକ୍ଷ କଟିବା ଅନୁମତି", descEn: "Apply for permission to fell a hazardous tree.", descOr: "ବିପଦଜନକ ବୃକ୍ଷ କଟିବା ପାଇଁ ଅନୁମତି।" },
      { key: "park-booking", en: "Park / Ground Booking", or: "ପାର୍କ / ମଇଦାନ ବୁକିଂ", descEn: "Reserve municipal park or ground.", descOr: "ମ୍ୟୁନିସିପାଲ ପାର୍କ କିମ୍ବା ମଇଦାନ ବୁକ କରନ୍ତୁ।" },
    ],
  },
  {
    id: "grievance",
    icon: Users,
    en: "Grievance & PR",
    or: "ଅଭିଯୋଗ ଓ ଜନସମ୍ପର୍କ",
    services: [
      { key: "general-grievance", en: "File a Grievance", or: "ଅଭିଯୋଗ ଦାଖଲ", descEn: "Report any civic issue and track resolution.", descOr: "ଯେକୌଣସି ନାଗରିକ ସମସ୍ୟା ରିପୋର୍ଟ କରି ଅନୁଗମନ କରନ୍ତୁ।" },
      { key: "rti", en: "RTI Application", or: "ଆର୍‍.ଟି.ଆଇ ଆବେଦନ", descEn: "File a Right to Information request.", descOr: "ସୂଚନା ଅଧିକାର ଆବେଦନ ଦାଖଲ କରନ୍ତୁ।" },
      { key: "feedback", en: "Citizen Feedback", or: "ନାଗରିକ ମତାମତ", descEn: "Share suggestions to improve our services.", descOr: "ଆମ ସେବାକୁ ଉନ୍ନତ କରିବା ପାଇଁ ପରାମର୍ଶ ଦିଅନ୍ତୁ।" },
    ],
  },
];

const Services = () => {
  const { lang, t } = useLang();
  const [open, setOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<string | undefined>(undefined);

  const handleApply = (key: string) => {
    setSelectedService(key);
    setOpen(true);
  };

  const serviceGroups: DepartmentGroup[] = departments.map((d) => ({
    department: lang === "en" ? d.en : d.or,
    services: d.services.map((s) => ({
      value: s.key,
      label: lang === "en" ? s.en : s.or,
    })),
  }));

  return (
    <section className="py-20 md:py-28">
      <div className="container">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-accent">
              {t("citizenServices")}
            </span>
            <h2 className="font-display mt-3 text-3xl md:text-5xl font-semibold text-primary">
              {t("quickServices")}
            </h2>
            <p className="mt-3 text-muted-foreground">{t("quickServicesDesc")}</p>
          </div>
          <button
            type="button"
            onClick={() => {
              setSelectedService(undefined);
              setOpen(true);
            }}
            className="text-sm font-semibold text-primary hover:text-accent transition-smooth inline-flex items-center gap-1"
          >
            {t("applyAnyService")} <ArrowUpRight className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-12 space-y-12">
          {departments.map((dept) => {
            const DeptIcon = dept.icon;
            return (
              <div key={dept.id}>
                <div className="flex items-center gap-3 mb-5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-saffron text-accent-foreground">
                    <DeptIcon className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-xl md:text-2xl font-semibold text-primary">
                    {lang === "en" ? dept.en : dept.or}
                  </h3>
                </div>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {dept.services.map((s) => (
                    <button
                      key={s.key}
                      type="button"
                      onClick={() => handleApply(s.key)}
                      className="group relative overflow-hidden rounded-2xl border border-border bg-card p-5 text-left transition-smooth hover:-translate-y-1 hover:border-accent/40 hover:shadow-elegant"
                    >
                      <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-accent-soft/0 transition-smooth group-hover:bg-accent-soft" />
                      <div className="relative">
                        <h4 className="font-display text-base font-semibold text-primary leading-snug">
                          {lang === "en" ? s.en : s.or}
                        </h4>
                        <p className="mt-1.5 text-sm text-muted-foreground leading-relaxed">
                          {lang === "en" ? s.descEn : s.descOr}
                        </p>
                        <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-accent">
                          {t("applyNow")}
                          <ArrowUpRight className="h-3.5 w-3.5 transition-smooth group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-12 text-center">
          <Link
            to="/departments"
            className="text-sm font-semibold text-primary hover:text-accent transition-smooth inline-flex items-center gap-1"
          >
            {t("viewAll")} <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </div>

      <ApplyDialog
        open={open}
        onOpenChange={setOpen}
        defaultService={selectedService}
        serviceGroups={serviceGroups}
      />
    </section>
  );
};

export default Services;
