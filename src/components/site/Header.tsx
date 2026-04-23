import { Search } from "lucide-react";
import { Link } from "@tanstack/react-router";
import emblem from "@/assets/balliguda-emblem.jpeg";
import { useLang } from "@/contexts/LanguageContext";

const Header = () => {
  const { t } = useLang();
  const navItems: { label: string; to: "/" | "/about" | "/departments" | "/services" | "/tenders" | "/news" | "/contact" }[] = [
    { label: t("navHome"), to: "/" },
    { label: t("navAbout"), to: "/about" },
    { label: t("navDept"), to: "/departments" },
    { label: t("navServices"), to: "/services" },
    { label: t("navTenders"), to: "/tenders" },
    { label: t("navNews"), to: "/news" },
    { label: t("navContact"), to: "/contact" },
  ];
  return (
    <header className="bg-secondary/40 border-b border-border">
      <div className="container flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 py-5">
        <Link to="/" className="flex items-center gap-4 group">
          <img src={emblem} alt="Balliguda NAC emblem" className="h-14 w-14 rounded-full object-cover ring-2 ring-accent/40 shadow-card-soft" />
          <div>
            <p className="font-display text-xl md:text-2xl font-semibold text-primary leading-tight group-hover:text-accent transition-smooth">
              {t("orgName")}
            </p>
            <p className="text-xs md:text-sm text-muted-foreground">
              {t("orgSub")}
            </p>
          </div>
        </Link>
        <div className="relative w-full lg:w-80">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input
            type="search"
            placeholder={t("search")}
            className="w-full rounded-full border border-border bg-background py-2.5 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-ring/40"
          />
        </div>
      </div>
      <nav className="border-t border-border bg-background/60 backdrop-blur">
        <div className="container flex items-center gap-1 overflow-x-auto">
          {navItems.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              activeOptions={{ exact: item.to === "/" }}
              activeProps={{ className: "border-accent text-primary" }}
              inactiveProps={{ className: "border-transparent text-muted-foreground hover:text-primary hover:border-accent/40" }}
              className="whitespace-nowrap px-4 py-3 text-sm font-medium transition-smooth border-b-2"
            >
              {item.label}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  );
};

export default Header;
