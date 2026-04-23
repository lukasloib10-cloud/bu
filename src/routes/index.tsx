import { createFileRoute } from "@tanstack/react-router";
import Layout from "@/components/site/Layout";
import Hero from "@/components/site/Hero";
import Announcements from "@/components/site/Announcements";
import Leadership from "@/components/site/Leadership";
import Services from "@/components/site/Services";
import Stats from "@/components/site/Stats";
import News from "@/components/site/News";
import WardOperations from "@/components/site/WardOperations";
import SwachhWorkforce from "@/components/site/SwachhWorkforce";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  return (
    <Layout>
      <Hero />
      <Announcements />
      <Leadership />
      <Services />
      <WardOperations />
      <SwachhWorkforce />
      <Stats />
      <News />
    </Layout>
  );
}
