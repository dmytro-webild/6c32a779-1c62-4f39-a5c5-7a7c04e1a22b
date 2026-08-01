"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import FooterSimple from '@/components/sections/footer/FooterSimple';
import ContactText from '@/components/sections/contact/ContactText';

export default function WeeklyServicePage() {
  return (
    <ThemeProvider
        defaultButtonVariant="icon-arrow"
        defaultTextAnimation="background-highlight"
        borderRadius="soft"
        contentWidth="small"
        sizing="mediumSizeLargeTitles"
        background="floatingGradient"
        cardStyle="subtle-shadow"
        primaryButtonStyle="radial-glow"
        secondaryButtonStyle="radial-glow"
        headingFontWeight="normal"
    >
      <ReactLenis root>
        <div id="nav" data-section="nav">
          <NavbarLayoutFloatingOverlay
            navItems={[
              { name: "Home", href: "/" },
              { name: "About", href: "/#about" },
              { name: "Services", href: "/#pricing" },
              { name: "Weekly Service", href: "/weekly-service" },
              { name: "Contact", href: "/#contact" },
            ]}
            brandName="PAWYARD"
          />
        </div>
        
        <div style={{ padding: "100px 20px", textAlign: "center" }}>
          <h1>Weekly Service</h1>
          <p>Maintain a consistently clean yard with our professional weekly maintenance plan.</p>
        </div>

        <div id="contact" data-section="contact">
          <ContactText
            useInvertedBackground={false}
            background={{ variant: "gradient-bars" }}
            text="Ready to start your weekly yard service? Email us at pawyard18@gmail.com to get started."
            buttons={[
              { text: "Book Now", href: "https://calendly.com/pawyard18/30min" },
            ]}
          />
        </div>

        <div id="footer" data-section="footer">
          <FooterSimple
            columns={[
              { title: "PawYard", items: [{ label: "Home", href: "/" }, { label: "Services", href: "/#pricing" }] },
              { title: "Contact", items: [{ label: "Email: pawyard18@gmail.com", href: "mailto:pawyard18@gmail.com" }] },
            ]}
            bottomLeftText="© 2024 PawYard Melbourne"
            bottomRightText="Built with passion."
          />
        </div>
      </ReactLenis>
    </ThemeProvider>
  );
}