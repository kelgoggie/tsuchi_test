import Header from "@/components/Header"
import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"
import ContactSection from "@/components/ContactSection"
import PageFade from "@/components/PageFade"

// Header, nav, contact and footer live here so they persist across navigation;
// only the page content (and its fade-in) changes between routes.
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative min-h-screen bg-paper">
      <Header />
      <Navbar />
      <PageFade>{children}</PageFade>
      <ContactSection />
      <Footer />
    </div>
  )
}
