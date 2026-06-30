import { getProperties, getFeaturedProperty } from "@/lib/data";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { PropertiesSection } from "@/components/PropertiesSection";
import { AdvisorSection } from "@/components/AdvisorSection";
import { Footer } from "@/components/Footer";

export default async function Home() {
  const properties = await getProperties();
  const featured = await getFeaturedProperty();

  return (
    <>
      <Header />
      <main id="top">
        <Hero featured={featured} />
        <PropertiesSection properties={properties} />
        <AdvisorSection />
      </main>
      <Footer />
    </>
  );
}
