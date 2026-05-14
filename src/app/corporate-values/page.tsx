"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import NavbarStyleCentered from '@/components/navbar/NavbarStyleCentered/NavbarStyleCentered';
import FeatureCardTwentySix from '@/components/sections/feature/FeatureCardTwentySix';
import FooterCard from '@/components/sections/footer/FooterCard';
import { Linkedin, Twitter, ShieldCheck, HeartHandshake, Award, Users } from "lucide-react";

export default function CorporateValuesPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="elastic-effect"
        defaultTextAnimation="entrance-slide"
        borderRadius="rounded"
        contentWidth="smallMedium"
        sizing="mediumLargeSizeMediumTitles"
        background="aurora"
        cardStyle="gradient-mesh"
        primaryButtonStyle="gradient"
        secondaryButtonStyle="layered"
        headingFontWeight="normal"
    >
      <ReactLenis root>
        <div id="nav" data-section="nav">
          <NavbarStyleCentered
            navItems={[
              { name: "Home", id: "/" },
              { name: "About", id: "/about" },
              { name: "Values", id: "/corporate-values" },
              { name: "Capabilities", id: "/capabilities" },
              { name: "Contact", id: "/contact" },
            ]}
            brandName="Cotton Holdings"
          />
        </div>

        <div id="values" data-section="values">
          <FeatureCardTwentySix
            textboxLayout="inline-image"
            useInvertedBackground={true}
            title="Our Core Values"
            description="Guiding principles that define our commitment to excellence and reliability in every operation."
            features={[
              {
                title: "Honesty & Integrity",                description: "We operate with transparency, building trust through ethical conduct in every project.",                buttonIcon: ShieldCheck,
              },
              {
                title: "Customer Satisfaction",                description: "Your needs drive our service, ensuring every solution is tailored to achieve superior results.",                buttonIcon: HeartHandshake,
              },
              {
                title: "Operational Excellence",                description: "Precision and quality are at the heart of our facility management and infrastructure services.",                buttonIcon: Award,
              },
              {
                title: "Team Synergy",                description: "Collaboration is our strength, combining expertise to solve complex challenges together.",                buttonIcon: Users,
              },
            ]}
          />
        </div>

        <div id="footer" data-section="footer">
          <FooterCard
            logoText="Cotton Holdings, Inc."
            copyrightText="© 2025 Cotton Holdings, Inc. All rights reserved."
            socialLinks={[
              { icon: Linkedin, href: "#", ariaLabel: "LinkedIn" },
              { icon: Twitter, href: "#", ariaLabel: "Twitter" },
            ]}
          />
        </div>
      </ReactLenis>
    </ThemeProvider>
  );
}