"use client";

import ReactLenis from "lenis/react";
import ContactText from '@/components/sections/contact/ContactText';
import FaqBase from '@/components/sections/faq/FaqBase';
import FeatureBento from '@/components/sections/feature/FeatureBento';
import FooterSimple from '@/components/sections/footer/FooterSimple';
import HeroCarouselLogo from '@/components/sections/hero/heroCarouselLogo/HeroCarouselLogo';
import InlineImageSplitTextAbout from '@/components/sections/about/InlineImageSplitTextAbout';
import MetricCardFourteen from '@/components/sections/metrics/MetricCardFourteen';
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import PricingCardThree from '@/components/sections/pricing/PricingCardThree';
import { CheckCircle, Mail, Search, Zap } from "lucide-react";

export default function LandingPage() {
  const navItems = [
    { name: "Home", href: "/" },
    { name: "About", href: "/#about" },
    { name: "Weekly Removal", href: "/weekly-removal" },
    { name: "Fortnightly Removal", href: "/fortnightly-removal" },
    { name: "One-Time Cleanup", href: "/one-time-cleanup" },
    { name: "Contact", href: "/#contact" },
  ];
  return (
    <ReactLenis root>
      <div id="nav" data-section="nav" data-webild-component="NavbarLayoutFloatingOverlay" data-webild-component-path="@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay">
        <NavbarLayoutFloatingOverlay
          navItems={navItems}
          brandName="PAWYARD"
        />
      </div>

      <div id="hero" data-section="hero" data-webild-component="HeroCarouselLogo" data-webild-component-path="@/components/sections/hero/heroCarouselLogo/HeroCarouselLogo">
        <HeroCarouselLogo
          logoText="PAWYARD"
          description="We handle the mess. You enjoy the yard."
          buttons={[{ text: "Book a Free Inspection", href: "https://calendly.com/pawyard18/30min" }]}
          slides={[{ imageSrc: "https://img.b2bpic.net/premium-photo/funny-dogs-posing-looking-around-joyful-pets-standing-with-opened-snout-green-forest_116317-14586.jpg?id=26682818", imageAlt: "Hero Image 1" }, { imageSrc: "http://img.b2bpic.net/free-photo/happy-pet-dogs-playing-grass_1359-219.jpg", imageAlt: "Hero Image 2" }]}
        />
      </div>

      <div id="about" data-section="about" data-webild-component="InlineImageSplitTextAbout" data-webild-component-path="@/components/sections/about/InlineImageSplitTextAbout">
        <InlineImageSplitTextAbout
          useInvertedBackground={false}
          heading={[{ type: "text", content: "At PawYard, we're passionate dog lovers on a mission to keep Melbourne yards clean, safe, and enjoyable for both pets and owners." }, { type: "image", src: "http://img.b2bpic.net/free-photo/young-happy-smiling-woman-orange-dress-having-fun-playing-running-with-dog-park-summer-style-cheerful-mood_285396-5203.jpg", alt: "About PawYard" }]}
        />
      </div>

      <div id="pricing" data-section="pricing" data-webild-component="PricingCardThree" data-webild-component-path="@/components/sections/pricing/PricingCardThree">
        <PricingCardThree
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          plans={[{ id: "poop-patrol", name: "Poop Patrol", price: "$33", features: ["Standard yard cleanup", "Every week", "Sealed waste disposal"], buttons: [{ text: "View", href: "/weekly-removal" }] }, { id: "golden-scooper", name: "Golden Scooper", price: "$48", features: ["Thorough cleanup", "Bi-weekly cleaning", "Sealed waste disposal"], buttons: [{ text: "View", href: "/fortnightly-removal" }] }, { id: "top-dog", name: "Top Dog", price: "$97", features: ["Complete yard cleanup", "Single visit", "Sanitized removal"], buttons: [{ text: "View", href: "/one-time-cleanup" }] }]}
          title="Our Services"
          description="Tailored plans for your yard's needs."
        />
      </div>

      <div id="process" data-section="process" data-webild-component="FeatureBento" data-webild-component-path="@/components/sections/feature/FeatureBento">
        <FeatureBento
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          features={[{ title: "Free Inspection", description: "We visit your yard within 10km of the city.", bentoComponent: "reveal-icon", icon: Search }, { title: "Choose Plan", description: "Select the service that works best for your dog.", bentoComponent: "reveal-icon", icon: CheckCircle }, { title: "Email Booking", description: "Drop us a line at pawyard18@gmail.com.", bentoComponent: "reveal-icon", icon: Mail }, { title: "We Get It Done", description: "One-time cleanups often done same-day.", bentoComponent: "reveal-icon", icon: Zap }]}
          title="Our Process"
          description="It's simple, honest work."
        />
      </div>

      <div id="hygiene" data-section="hygiene" data-webild-component="FaqBase" data-webild-component-path="@/components/sections/faq/FaqBase">
        <FaqBase
          textboxLayout="default"
          useInvertedBackground={false}
          faqs={[{ id: "1", title: "Sanitization", content: "We use vet-approved disinfectants on every tool at every job site." }, { id: "2", title: "Disease Prevention", content: "We work to prevent parvovirus and other bacteria cross-contamination." }, { id: "3", title: "Disposal", content: "Waste is sealed airtight and put in your red bin. Takeaway is available for $2/visit." }]}
          title="Hygiene & Safety"
          description="Your pet's health is our top priority."
          faqsAnimation="slide-up"
        />
      </div>

      <div id="why-us" data-section="why-us" data-webild-component="MetricCardFourteen" data-webild-component-path="@/components/sections/metrics/MetricCardFourteen">
        <MetricCardFourteen
          useInvertedBackground={false}
          title="Why Choose Us?"
          tag="Expert Care"
          metrics={[{ id: "1", value: "10km", description: "Local Melbourne radius" }, { id: "2", value: "1yr+", description: "Professional experience" }, { id: "3", value: "Daily", description: "One-time cleanup availability" }, { id: "4", value: "Vet", description: "Approved hygiene protocols" }]}
          metricsAnimation="slide-up"
        />
      </div>

      <div id="contact" data-section="contact" data-webild-component="ContactText" data-webild-component-path="@/components/sections/contact/ContactText">
        <ContactText
          useInvertedBackground={false}
          background={{ variant: "gradient-bars" }}
          text="Your yard deserves to be a safe, clean space for your dogs to play. Email us at pawyard18@gmail.com or follow our mess-free journey on Instagram @pawyardmelb."
          buttons={[{ text: "Book Now", href: "https://calendly.com/pawyard18/30min" }, { text: "Instagram", href: "https://instagram.com/pawyardmelb" }]}
        />
      </div>

      <div id="footer" data-section="footer" data-webild-component="FooterSimple" data-webild-component-path="@/components/sections/footer/FooterSimple">
        <FooterSimple
          columns={[{ title: "PawYard", items: [{ label: "About Us", href: "/#about" }, { label: "Services", href: "/#pricing" }] }, { title: "Contact", items: [{ label: "Email: pawyard18@gmail.com", href: "mailto:pawyard18@gmail.com" }, { label: "Instagram: @pawyardmelb", href: "https://instagram.com/pawyardmelb" }] }]}
          bottomLeftText="© 2024 PawYard Melbourne"
          bottomRightText="Built with passion."
        />
      </div>
    </ReactLenis>
  );
}