import { ScrollProgressBar } from "@/components/ScrollProgressBar";
import { ChapterRail } from "@/components/ChapterRail";
import { HeroSection } from "@/components/HeroSection";
import { DiscoverySection } from "@/components/DiscoverySection";
import { StackSection } from "@/components/StackSection";
import { ExperienceSection } from "@/components/ExperienceSection";
import { StorySection } from "@/components/StorySection";
import { RecognitionSection } from "@/components/RecognitionSection";
import { FooterSection } from "@/components/FooterSection";
import { SectionBlurJoint } from "@/components/SectionBlurJoint";

export default function Home() {
  return (
    <main className="w-full min-h-screen bg-[#141619] flex flex-col">
      <ScrollProgressBar />
      <ChapterRail />
      {/* 1. Homepage Hero framed inside crisp dark border with rounded corners */}
      <div className="w-full bg-[#141619] p-2.5 sm:p-3.5 lg:p-4">
        <HeroSection />
      </div>

      {/* Hero outer frame (#141619) -> Selected Systems Deep Cool Gray (#1C1E22) */}
      <SectionBlurJoint
        fromDark="#141619"
        toDark="#1C1E22"
        fromLight="#141619"
        toLight="#FCFCFC"
        heightClass="h-6 sm:h-8"
      />

      {/* 2. Selected Systems on Deep Cool Gray (#1C1E22) */}
      <DiscoverySection />

      {/* 3. Tech Stack Frosted Freezing Blue (#054960) Glass Ribbon */}
      <StackSection />

      {/* 4. Industrial Experience on Crisp Ghost White (#FCFCFC) Architectural Plate */}
      <ExperienceSection />

      {/* Clean Freezing Blue Hairline Architectural Break -> Engineering Workflow Portal (#16191D) */}
      <div
        aria-hidden="true"
        className="w-full h-[2px]"
        style={{
          background:
            "linear-gradient(90deg, rgba(5,73,96,0.15) 0%, #054960 50%, rgba(5,73,96,0.15) 100%)",
        }}
      />

      {/* 5. Engineering Workflow Two-Act Visual Climax */}
      <StorySection />

      {/* Workflow (#16191D) -> Deep Cool Gray Honors (#1F2126) */}
      <SectionBlurJoint
        fromDark="#16191D"
        toDark="#1F2126"
        fromLight="#FCFCFC"
        toLight="#FCFCFC"
        heightClass="h-6 sm:h-8"
      />

      {/* 6. Education & Recognition on Matte Cool Gray (#1F2126) */}
      <RecognitionSection />

      {/* Cool Gray Honors (#1F2126) -> Exact Freezing Blue Contact Pivot (#054960) */}
      <SectionBlurJoint
        fromDark="#1F2126"
        midDark="#123543"
        toDark="#054960"
        fromLight="#FCFCFC"
        midLight="#7EA3B0"
        toLight="#054960"
        heightClass="h-10 sm:h-14"
      />

      {/* 7. Open to Roles, Contact Form & Closing Wordmark on Exact Freezing Blue (#054960) */}
      <FooterSection />
    </main>
  );
}
