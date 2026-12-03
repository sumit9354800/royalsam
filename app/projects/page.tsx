import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import ProjectGallery from "@/components/ProjectGallery";
import CTASection from "@/components/CTASection";
import SectionHeading from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "Projects & Portfolio – Luxury Home Interiors Delhi",
  description:
    "Explore Royal Sam Interior's portfolio of modular kitchens, luxury living rooms and contemporary residential interiors designed for homes in Delhi NCR.",
  alternates: { canonical: "/projects" },
  openGraph: { title: "Our Projects | Royal Sam Interior", url: "/projects" },
};

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        eyebrow="Portfolio"
        title="Our Work"
        intro="Kitchens, living rooms and complete homes — designed with light, proportion and craft."
        photo="residence"
        focus="50% 60%"
      />
      <section className="section">
        <div className="container-site">
          <SectionHeading eyebrow="Selected Projects" title="Browse by space" align="center" />
          <div className="mt-12">
            <ProjectGallery />
          </div>
        </div>
      </section>
      <CTASection title="Like what you see?" text="Tell us about your space and we'll create a design that's entirely your own." />
    </>
  );
}
