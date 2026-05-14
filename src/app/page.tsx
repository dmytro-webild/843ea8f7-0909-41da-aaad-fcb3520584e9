"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactText from '@/components/sections/contact/ContactText';
import FaqBase from '@/components/sections/faq/FaqBase';
import FeatureCardTwentySix from '@/components/sections/feature/FeatureCardTwentySix';
import FooterCard from '@/components/sections/footer/FooterCard';
import HeroBillboardScroll from '@/components/sections/hero/HeroBillboardScroll';
import MediaAbout from '@/components/sections/about/MediaAbout';
import MetricCardSeven from '@/components/sections/metrics/MetricCardSeven';
import NavbarStyleCentered from '@/components/navbar/NavbarStyleCentered/NavbarStyleCentered';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import TestimonialCardSix from '@/components/sections/testimonial/TestimonialCardSix';
import { Linkedin, Twitter } from "lucide-react";

export default function LandingPage() {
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
        {
          name: "Home",
          id: "hero",
        },
        {
          name: "About",
          id: "about",
        },
        {
          name: "Capabilities",
          id: "capabilities",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="Cotton Holdings"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboardScroll
      background={{
        variant: "plain",
      }}
      title="Restoring Resilience. Protecting Infrastructure."
      description="Cotton Holdings, Inc. provides high-stakes disaster restoration, infrastructure support, and professional facility management on a global scale."
      imageSrc="http://img.b2bpic.net/free-photo/photorealistic-scene-with-warehouse-logistics-operations_23-2151468906.jpg?_wi=1"
      imageAlt="Cotton Holdings operational site"
    />
  </div>

  <div id="about" data-section="about">
      <MediaAbout
      useInvertedBackground={true}
      title="A Legacy of Operational Excellence"
      description="With a focus on speed, safety, and precision, we serve public and private entities, providing specialized services during their most critical moments."
      imageSrc="http://img.b2bpic.net/free-photo/business-professionals-watching-presentation-computer-monitor-together-discussing-project-sitting-workplace-pointing-display-business-communication-teamwork-concept_74855-11550.jpg?_wi=1"
      imageAlt="Cotton Holdings team"
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardSeven
      animationType="depth-3d"
      textboxLayout="split"
      useInvertedBackground={false}
      metrics={[
        {
          id: "m1",
          value: "30+",
          title: "Years of Experience",
          items: [
            "Decades of growth",
            "Global expertise",
          ],
        },
        {
          id: "m2",
          value: "100%",
          title: "Commitment Rate",
          items: [
            "Always on time",
            "Safety first",
          ],
        },
        {
          id: "m3",
          value: "24/7",
          title: "Readiness State",
          items: [
            "Immediate deployment",
            "Around the clock",
          ],
        },
      ]}
      title="Proven Impact"
      description="Measured results across decades of service delivery."
    />
  </div>

  <div id="capabilities" data-section="capabilities">
      <FeatureCardTwentySix
      textboxLayout="inline-image"
      useInvertedBackground={true}
      features={[
        {
          title: "Disaster Restoration",
          description: "Large-scale mitigation and recovery services.",
          imageSrc: "http://img.b2bpic.net/free-photo/paper-craft-art-cogs_53876-88560.jpg?_wi=1",
          buttonIcon: "Zap",
        },
        {
          title: "Environmental Remediation",
          description: "Strict compliance and hazard management.",
          imageSrc: "http://img.b2bpic.net/free-photo/people-doing-community-service-by-collecting-trash-nature_23-2149109140.jpg?_wi=1",
          buttonIcon: "Shield",
        },
        {
          title: "Facility Infrastructure",
          description: "Ongoing property and system maintenance.",
          imageSrc: "http://img.b2bpic.net/free-photo/low-angle-view-business-buildings_1359-1058.jpg",
          buttonIcon: "Award",
        },
        {
          title: "Strategic Deployment",
          description: "Mobile command and logistic support.",
          imageSrc: "http://img.b2bpic.net/free-photo/man-monitoring-global-data-high-tech-control-room_23-2152029070.jpg",
          buttonIcon: "Star",
        },
      ]}
      title="Core Capabilities"
      description="Comprehensive service offerings designed for complex industrial requirements."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardSix
      animationType="scale-rotate"
      textboxLayout="split"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",
          name: "John Doe",
          handle: "@partner",
          testimonial: "Cotton Holdings is the gold standard for site restoration.",
          imageSrc: "http://img.b2bpic.net/free-vector/gradient-data-logo-template_23-2149200605.jpg",
          imageAlt: "minimal tech brand logo",
        },
        {
          id: "2",
          name: "Jane Smith",
          handle: "@ops",
          testimonial: "Professional, efficient, and deeply dedicated team.",
          imageSrc: "http://img.b2bpic.net/free-photo/photorealistic-scene-with-warehouse-logistics-operations_23-2151468906.jpg?_wi=2",
          imageAlt: "minimal tech brand logo",
        },
        {
          id: "3",
          name: "Bob Wilson",
          handle: "@lead",
          testimonial: "Unparalleled speed during our last infrastructure crisis.",
          imageSrc: "http://img.b2bpic.net/free-photo/business-professionals-watching-presentation-computer-monitor-together-discussing-project-sitting-workplace-pointing-display-business-communication-teamwork-concept_74855-11550.jpg?_wi=2",
          imageAlt: "minimal tech brand logo",
        },
        {
          id: "4",
          name: "Alice Brown",
          handle: "@safety",
          testimonial: "Their adherence to safety protocols is top notch.",
          imageSrc: "http://img.b2bpic.net/free-photo/paper-craft-art-cogs_53876-88560.jpg?_wi=2",
          imageAlt: "minimal tech brand logo",
        },
        {
          id: "5",
          name: "Charlie Davis",
          handle: "@mgr",
          testimonial: "Reliable partner for all our facility needs.",
          imageSrc: "http://img.b2bpic.net/free-photo/people-doing-community-service-by-collecting-trash-nature_23-2149109140.jpg?_wi=2",
          imageAlt: "minimal tech brand logo",
        },
      ]}
      title="Industry Trusted"
      description="What our long-term partners say about our service standard."
    />
  </div>

  <div id="socialProof" data-section="socialProof">
      <SocialProofOne
      textboxLayout="default"
      useInvertedBackground={true}
      names={[
        "Alpha Solutions",
        "Beta Energy",
        "Gamma Logistics",
        "Delta Management",
        "Epsilon Construction",
        "Zeta Infrastructure",
        "Eta Consulting",
      ]}
      title="Strategic Partnerships"
      description="Collaborating with leaders in global industry."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqBase
      textboxLayout="split"
      useInvertedBackground={false}
      faqs={[
        {
          id: "1",
          title: "How quickly can you deploy?",
          content: "Our teams are prepared for rapid deployment 24/7.",
        },
        {
          id: "2",
          title: "What industries do you serve?",
          content: "We cover government, energy, logistics, and commercial sectors.",
        },
        {
          id: "3",
          title: "Do you provide international support?",
          content: "Yes, we support operations globally.",
        },
      ]}
      title="Common Questions"
      description="Key insights into our operational methodology."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactText
      useInvertedBackground={true}
      background={{
        variant: "gradient-bars",
      }}
      text="Ready to discuss your operational needs? Get in touch with our leadership team today."
      buttons={[
        {
          text: "Contact Us",
          href: "#",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterCard
      logoText="Cotton Holdings, Inc."
      copyrightText="© 2025 Cotton Holdings, Inc. All rights reserved."
      socialLinks={[
        {
          icon: Linkedin,
          href: "#",
          ariaLabel: "LinkedIn",
        },
        {
          icon: Twitter,
          href: "#",
          ariaLabel: "Twitter",
        },
      ]}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
