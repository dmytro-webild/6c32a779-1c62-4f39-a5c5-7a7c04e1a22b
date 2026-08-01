import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import ContactText from '@/components/sections/contact/ContactText';

export default function FortnightlyRemovalPage() {
  const navItems = [{ name: "Home", href: "/" }, { name: "Weekly Removal", href: "/weekly-removal" }, { name: "Fortnightly Removal", href: "/fortnightly-removal" }, { name: "One-Time Cleanup", href: "/one-time-cleanup" }];
  return (
    <ThemeProvider borderRadius="soft">
      <NavbarLayoutFloatingOverlay navItems={navItems} brandName="PAWYARD" />
      <div style={{ paddingTop: "100px", paddingBottom: "100px", textAlign: "center" }}>
        <h1>Fortnightly Dog Waste Removal</h1>
        <p>For yards that require maintenance every two weeks, our thorough cleaning service provides reliable upkeep and sanitary waste disposal at regular intervals.</p>
      </div>
      <ContactText text="Ready to keep your yard clean?" buttons={[{ text: "Book Now", href: "https://calendly.com/pawyard18/30min" }]} />
    </ThemeProvider>
  );
}