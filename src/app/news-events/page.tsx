"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import NavbarStyleCentered from '@/components/navbar/NavbarStyleCentered/NavbarStyleCentered';
import BlogCardOne from '@/components/sections/blog/BlogCardOne';
import FooterCard from '@/components/sections/footer/FooterCard';
import { Linkedin, Twitter } from "lucide-react";

export default function NewsEventsPage() {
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
              { name: "Capabilities", id: "/capabilities" },
              { name: "News & Events", id: "/news-events" },
              { name: "Contact", id: "/contact" },
            ]}
            brandName="Cotton Holdings"
          />
        </div>

        <div id="news" data-section="news">
          <BlogCardOne
            title="News & Events"
            description="Latest updates and upcoming events from Cotton Holdings."
            animationType="slide-up"
            textboxLayout="default"
            blogs={[
              {
                id: "1",                category: "Event",                title: "CrawFest 2026",                excerpt: "Join us for our annual flagship event featuring networking, industry insights, and community engagement.",                imageSrc: "http://img.b2bpic.net/free-photo/people-doing-community-service-by-collecting-trash-nature_23-2149109140.jpg?_wi=1",                authorName: "Admin",                authorAvatar: "http://img.b2bpic.net/free-vector/gradient-data-logo-template_23-2149200605.jpg",                date: "2026-05-15"
              },
              {
                id: "2",                category: "Update",                title: "Q1 Infrastructure Report",                excerpt: "A deep dive into our latest disaster restoration projects and operational milestones.",                imageSrc: "http://img.b2bpic.net/free-photo/man-monitoring-global-data-high-tech-control-room_23-2152029070.jpg",                authorName: "Communications",                authorAvatar: "http://img.b2bpic.net/free-vector/gradient-data-logo-template_23-2149200605.jpg",                date: "2026-04-01"
              }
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