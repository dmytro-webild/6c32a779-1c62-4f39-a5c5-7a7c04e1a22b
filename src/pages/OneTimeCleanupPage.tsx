import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import ContactText from '@/components/sections/contact/ContactText';

export default function OneTimeCleanupPage() {
  const navItems = [{ name: "Home", href: "/" }, { name: "Weekly Removal", href: "/weekly-removal" }, { name: "Fortnightly Removal", href: "/fortnightly-removal" }, { name: "One-Time Cleanup", href: "/one-time-cleanup" }];
  return (
    <ThemeProvider borderRadius="soft">
      <NavbarLayoutFloatingOverlay navItems={navItems} brandName="PAWYARD" />
      <div style={{ paddingTop: "100px", paddingBottom: "100px", textAlign: "center" }}>
        <h1>One-Time Yard Cleanup</h1>
        <p>Planning an event or simply need a fresh start? Our professional one-time cleanup service clears your yard of all waste, leaving your outdoor space pristine and ready for enjoyment.</p>
      </div>
      <ContactText text="Ready to keep your yard clean?" buttons={[{ text: "Book Now", href: "https://calendly.com/pawyard18/30min" }]} />
    </ThemeProvider>
  );
}