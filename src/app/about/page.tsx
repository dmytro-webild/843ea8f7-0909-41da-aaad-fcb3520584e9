"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import NavbarStyleCentered from '@/components/navbar/NavbarStyleCentered/NavbarStyleCentered';
import MediaAbout from '@/components/sections/about/MediaAbout';
import FooterCard from '@/components/sections/footer/FooterCard';
import { Linkedin, Twitter } from "lucide-react";

export default function AboutPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="text-stagger"
      defaultTextAnimation="entrance-slide"
      borderRadius="rounded"
      contentWidth="medium"
      sizing="medium"
      background="circleGradient"
      cardStyle="glass-elevated"
      primaryButtonStyle="gradient"
      secondaryButtonStyle="glass"
      headingFontWeight="normal"
    >
      <ReactLenis root>
        <div id="nav" data-section="nav">
          <NavbarStyleCentered
            navItems={[
              { name: "Home", id: "/" },
              { name: "About", id: "/about" },
              { name: "News & Events", id: "/news-events" },
            ]}
            brandName="Cotton Holdings"
          />
        </div>
        <div id="about" data-section="about" className="pt-32">
          <MediaAbout
            title="About Cotton Holdings"
            description="Founded as a premier leader in restoration and infrastructure, Cotton Holdings has built a legacy on responding to the world's most critical facility challenges. Our history is one of rapid response, unwavering commitment to safety, and a deep-rooted mission to restore normalcy to communities and businesses alike. We combine specialized logistics with expert personnel to ensure resilience when it matters most."
            imageSrc="http://img.b2bpic.net/free-photo/business-professionals-watching-presentation-computer-monitor-together-discussing-project-sitting-workplace-pointing-display-business-communication-teamwork-concept_74855-11550.jpg?_wi=1"
            useInvertedBackground={false}
          />
        </div>
        <div id="footer" data-section="footer">
          <FooterCard
            logoText="Cotton Holdings, Inc."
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