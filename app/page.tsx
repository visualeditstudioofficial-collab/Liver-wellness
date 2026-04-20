import product from "@/data/product.json";
import { ProductData } from "@/lib/types";

// Layout
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

// Sections
import Hero from "@/components/sections/Hero";
import Benefits from "@/components/sections/Benefits";
import Ingredients from "@/components/sections/Ingredients";
import Certifications from "@/components/sections/Certifications";
import ProductInfo from "@/components/sections/ProductInfo";
import PricingCTA from "@/components/sections/PricingCTA";
import Testimonials from "@/components/sections/Testimonials";
import FAQ from "@/components/sections/FAQ";
import Contact from "@/components/sections/Contact";

// Floating
import FloatingActions from "@/components/FloatingActions";

// Cast JSON to typed ProductData
const data = product as unknown as ProductData;

export default function HomePage() {
  return (
    <>
      <Navbar
        productName={data.product_name}
        navLinks={data.nav_links}
        phone={data.contact_details.phone}
        phoneDisplay={data.contact_details.phone_display}
      />

      <main>
        <Hero
          productName={data.product_name}
          tagline={data.tagline}
          description={data.description}
          category={data.category}
          packSize={data.pack_size}
          ctaButtons={data.hero_cta_buttons}
          trustBadges={data.trust_badges}
          contact={data.contact_details}
        />

        <Benefits benefits={data.benefits} />

        <Ingredients ingredients={data.ingredients} />

        <Certifications certifications={data.certifications} />

        <ProductInfo
          dosage={data.dosage}
          storageInstructions={data.storage_instructions}
          additionalNotes={data.additional_notes}
          packSize={data.pack_size}
          batchDetails={data.batch_details}
        />

        <PricingCTA
          pricing={data.pricing}
          contact={data.contact_details}
          productName={data.product_name}
          packSize={data.pack_size}
        />

        <Testimonials testimonials={data.testimonials} />

        <FAQ faq={data.faq} />

        <Contact
          contactDetails={data.contact_details}
          manufacturer={data.manufacturer}
          marketer={data.marketer}
          productName={data.product_name}
        />
      </main>

      <Footer
        data={{
          product_name: data.product_name,
          manufacturer: data.manufacturer,
          marketer: data.marketer,
          contact_details: data.contact_details,
          license: data.license,
          batch_details: data.batch_details,
          category: data.category,
          nav_links: data.nav_links,
        }}
      />

      <FloatingActions
        contactDetails={data.contact_details}
        productName={data.product_name}
      />
    </>
  );
}
