import { useState } from "react";
import { MessageCircle } from "lucide-react";
import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import HowItWorks from "@/components/HowItWorks";
import Pricing from "@/components/Pricing";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import RequestDemoModal from "@/components/RequestDemoModal";
import { useLanguage } from "@/i18n/LanguageContext";
import { DEMO_AUTO_LOGIN_URL, getWhatsAppUrl, trackMetaEvent } from "@/lib/analytics";

const Index = () => {
  const { language } = useLanguage();
  const [isRequestModalOpen, setIsRequestModalOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<string | undefined>(undefined);

  const openRequestDemo = (planName?: string) => {
    setSelectedPlan(planName);
    setIsRequestModalOpen(true);
  };

  const openLiveDemo = () => {
    trackMetaEvent("ViewContent", { content_name: "Live Demo Auto-Login", language });
    window.open(DEMO_AUTO_LOGIN_URL, "_blank", "noopener,noreferrer");
  };

  const whatsappLabel = {
    es: "WhatsApp",
    ca: "WhatsApp",
    en: "WhatsApp",
    it: "WhatsApp",
  }[language];

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation onRequestDemoClick={() => openRequestDemo()} />

      <main>
        <Hero
          onRequestDemoClick={() => openRequestDemo()}
          onLiveDemoClick={openLiveDemo}
        />
        <Features />
        <HowItWorks />
        <Pricing onSelectPlan={(plan) => openRequestDemo(plan)} />
        <Contact />
      </main>

      <Footer />

      <RequestDemoModal
        open={isRequestModalOpen}
        onOpenChange={setIsRequestModalOpen}
        selectedPlan={selectedPlan}
        onOpenLiveDemo={openLiveDemo}
      />

      {/* Floating WhatsApp Direct Button */}
      <a
        href={getWhatsAppUrl(language)}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackMetaEvent("Contact", { channel: "whatsapp_floating" })}
        aria-label="Contactar por WhatsApp"
        className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-[#25D366] hover:bg-[#1ebe5d] text-white px-4 py-3 shadow-medium transition-transform hover:scale-105"
      >
        <MessageCircle className="w-5 h-5 fill-white/15" />
        <span className="text-sm font-semibold hidden sm:inline">{whatsappLabel}</span>
      </a>
    </div>
  );
};

export default Index;
