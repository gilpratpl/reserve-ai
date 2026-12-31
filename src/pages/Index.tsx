import { useState } from "react";
import { ExternalLink, MessageCircle } from "lucide-react";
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

  const clientCopy = {
    es: {
      eyebrow: "En producción",
      text: "Restaurantes que gestionan sus reservas con Reserbot:",
      name: "Restaurant El Floc",
    },
    ca: {
      eyebrow: "En producció",
      text: "Restaurants que gestionen les seves reserves amb Reserbot:",
      name: "Restaurant El Floc",
    },
    en: {
      eyebrow: "Live in production",
      text: "Restaurants managing reservations with Reserbot:",
      name: "Restaurant El Floc",
    },
    it: {
      eyebrow: "In produzione",
      text: "Ristoranti che gestiscono le prenotazioni con Reserbot:",
      name: "Restaurant El Floc",
    },
  }[language];

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation onRequestDemoClick={() => openRequestDemo()} />

      <main>
        <Hero
          onRequestDemoClick={() => openRequestDemo()}
          onLiveDemoClick={openLiveDemo}
        />

        {/* Real client reference */}
        <section className="border-y border-border/60 bg-card/40 py-5">
          <div className="container mx-auto flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-5 text-center sm:text-left">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 px-2.5 py-0.5 text-[11px] font-mono-ui font-semibold text-emerald-700 dark:text-emerald-400">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              {clientCopy.eyebrow}
            </span>
            <span className="text-sm text-muted-foreground">{clientCopy.text}</span>
            <a
              href="https://elfloc.com/es/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background px-4 py-1.5 text-sm font-semibold text-foreground hover:border-primary hover:text-primary transition-colors shadow-sm"
            >
              <span>{clientCopy.name}</span>
              <ExternalLink className="w-3.5 h-3.5 text-primary" />
            </a>
          </div>
        </section>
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
