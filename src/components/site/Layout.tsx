import { ReactNode } from "react";
import TopBar from "./TopBar";
import Header from "./Header";
import CtaFooter from "./CtaFooter";

const Layout = ({ children }: { children: ReactNode }) => {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <TopBar />
      <Header />
      <main className="flex-1">{children}</main>
      <CtaFooter />
    </div>
  );
};

export default Layout;
