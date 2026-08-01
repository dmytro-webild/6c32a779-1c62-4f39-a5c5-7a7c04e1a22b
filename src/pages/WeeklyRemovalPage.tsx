import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import ContactText from '@/components/sections/contact/ContactText';

export default function WeeklyRemovalPage() {
  const navItems = [{ name: "Home", href: "/" }, { name: "Weekly Removal", href: "/weekly-removal" }, { name: "Fortnightly Removal", href: "/fortnightly-removal" }, { name: "One-Time Cleanup", href: "/one-time-cleanup" }];
  return (
    <ThemeProvider borderRadius="soft">
      <NavbarLayoutFloatingOverlay navItems={navItems} brandName="PAWYARD" />
      <div style={{ paddingTop: "100px", paddingBottom: "100px", textAlign: "center" }}>
        <h1>Weekly Dog Waste Removal</h1>
        <p>Our consistent weekly service ensures your yard remains clean and safe for your furry friends. Every week, our team visits your property to clear waste and ensure hygienic conditions.</p>
      </div>
      <ContactText text="Ready to keep your yard clean?" buttons={[{ text: "Book Now", href: "https://calendly.com/pawyard18/30min" }]} />
    </ThemeProvider>
  );
}