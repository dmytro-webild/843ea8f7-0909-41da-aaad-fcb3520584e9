"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import NavbarStyleCentered from '@/components/navbar/NavbarStyleCentered/NavbarStyleCentered';
import FooterCard from '@/components/sections/footer/FooterCard';
import BlogCardThree from '@/components/sections/blog/BlogCardThree';
import { Linkedin, Twitter } from "lucide-react";

export default function NewsEventsPage() {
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
        <div id="blog" data-section="blog" className="pt-32">
          <BlogCardThree
            title="Latest News & Events"
            description="Stay updated with our latest company initiatives, restoration projects, and industry insights."
            animationType="slide-up"
            textboxLayout="default"
            useInvertedBackground={false}
            blogs={[
              {
                id: "1",                category: "Company News",                title: "Cotton Holdings Announces Expansion",                excerpt: "We are excited to announce our new expansion into regional emergency response centers.",                imageSrc: "http://img.b2bpic.net/free-photo/diverse-business-people-working-office_23-2148777322.jpg?_wi=1",                authorName: "Corporate Team",                authorAvatar: "http://img.b2bpic.net/free-photo/medium-shot-smiley-woman-wearing-headset_23-2148818274.jpg?_wi=1",                date: "October 24, 2024"
              },
              {
                id: "2",                category: "Industry Insight",                title: "Preparing for Seasonal Infrastructure Demands",                excerpt: "Expert strategies to maintain operational resilience during peak storm seasons.",                imageSrc: "http://img.b2bpic.net/free-photo/construction-site-workers_23-2148906323.jpg?_wi=1",                authorName: "Safety Division",                authorAvatar: "http://img.b2bpic.net/free-photo/medium-shot-smiley-woman-wearing-headset_23-2148818274.jpg?_wi=1",                date: "October 20, 2024"
              }
            ]}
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