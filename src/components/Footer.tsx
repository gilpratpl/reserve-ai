import { Link } from "react-router-dom";
import { useLanguage } from "@/i18n/LanguageContext";

const Footer = () => {
  const { language } = useLanguage();

  const copy = {
    es: {
      brandDescription:
        "Reservas automáticas con IA para restaurantes. WhatsApp, llamadas, control de sala y depósitos anti no-show.",
      productBy: "Producto de",
      productLabel: "Producto",
      companyLabel: "Empresa",
      linkFeatures: "Producto",
      linkHow: "Cómo funciona",
      linkPricing: "Precios",
      linkContact: "Contacto",
      linkLogin: "Acceder a la app",
      linkPrivacy: "Privacidad",
      linkTerms: "Condiciones",
      linkNotice: "Aviso legal",
      bottomTextPrefix: "© 2026 Reserbot ·",
      bottomTextSuffix: ". Todos los derechos reservados.",
    },
    en: {
      brandDescription:
        "AI-powered restaurant bookings. WhatsApp, phone calls, live table management, and anti no-show deposits.",
      productBy: "A product by",
      productLabel: "Product",
      companyLabel: "Company",
      linkFeatures: "Product",
      linkHow: "How it works",
      linkPricing: "Pricing",
      linkContact: "Contact",
      linkLogin: "Open app",
      linkPrivacy: "Privacy Policy",
      linkTerms: "Terms",
      linkNotice: "Legal Notice",
      bottomTextPrefix: "© 2026 Reserbot ·",
      bottomTextSuffix: ". All rights reserved.",
    },
    ca: {
      brandDescription:
        "Reserves automàtiques amb IA per a restaurants. WhatsApp, trucades, control de sala i dipòsits anti no-show.",
      productBy: "Producte de",
      productLabel: "Producte",
      companyLabel: "Empresa",
      linkFeatures: "Producte",
      linkHow: "Com funciona",
      linkPricing: "Preus",
      linkContact: "Contacte",
      linkLogin: "Accedir a l'app",
      linkPrivacy: "Privacitat",
      linkTerms: "Condicions",
      linkNotice: "Avís legal",
      bottomTextPrefix: "© 2026 Reserbot ·",
      bottomTextSuffix: ". Tots els drets reservats.",
    },
    it: {
      brandDescription:
        "Prenotazioni automatiche con IA per ristoranti. WhatsApp, chiamate, controllo sala e depositi anti no-show.",
      productBy: "Prodotto di",
      productLabel: "Prodotto",
      companyLabel: "Azienda",
      linkFeatures: "Prodotto",
      linkHow: "Come funziona",
      linkPricing: "Prezzi",
      linkContact: "Contatto",
      linkLogin: "Accedi all'app",
      linkPrivacy: "Privacy",
      linkTerms: "Condizioni",
      linkNotice: "Note legali",
      bottomTextPrefix: "© 2026 Reserbot ·",
      bottomTextSuffix: ". Tutti i diritti riservati.",
    },
  } as const;

  const t = copy[language];

  return (
    <footer className="bg-card/70 border-t border-border/80">
      <div className="container mx-auto py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-10">
          {/* Brand */}
          <div className="lg:col-span-2 space-y-3.5">
            <div className="flex items-center gap-2.5">
              <img src="/logo.svg" alt="Reserbot logo" className="w-10 h-10 rounded-full" />
              <span className="text-xl font-bold tracking-tight">Reserbot</span>
            </div>
            <p className="text-sm text-muted-foreground max-w-sm leading-relaxed">
              {t.brandDescription}
            </p>
            <p className="text-xs text-muted-foreground">
              {t.productBy}{" "}
              <a
                href="https://ndxai.eu"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline font-semibold"
              >
                Neural Dynamics AI S.L. (NDXai)
              </a>
            </p>
          </div>

          {/* Product links */}
          <div>
            <h4 className="text-sm font-semibold mb-3.5">{t.productLabel}</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#features" className="text-muted-foreground hover:text-primary transition-colors">
                  {t.linkFeatures}
                </a>
              </li>
              <li>
                <a href="#how" className="text-muted-foreground hover:text-primary transition-colors">
                  {t.linkHow}
                </a>
              </li>
              <li>
                <a href="#pricing" className="text-muted-foreground hover:text-primary transition-colors">
                  {t.linkPricing}
                </a>
              </li>
            </ul>
          </div>

          {/* Company links */}
          <div>
            <h4 className="text-sm font-semibold mb-3.5">{t.companyLabel}</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#contact" className="text-muted-foreground hover:text-primary transition-colors">
                  {t.linkContact}
                </a>
              </li>
              <li>
                <a
                  href="https://reserbot.ndxai.eu/login"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  {t.linkLogin}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 border-t border-border/70 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-muted-foreground">
          <p>
            {t.bottomTextPrefix}{" "}
            <a
              href="https://ndxai.eu"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline font-medium"
            >
              Neural Dynamics AI S.L.
            </a>
            {t.bottomTextSuffix}
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <Link to="/privacidad" className="hover:text-primary transition-colors">
              {t.linkPrivacy}
            </Link>
            <Link to="/condiciones" className="hover:text-primary transition-colors">
              {t.linkTerms}
            </Link>
            <Link to="/aviso-legal" className="hover:text-primary transition-colors">
              {t.linkNotice}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
