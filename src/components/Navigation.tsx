import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight, Menu, X } from "lucide-react";
import { LANGUAGE_OPTIONS, useLanguage } from "@/i18n/LanguageContext";

interface NavigationProps {
  onRequestDemoClick?: () => void;
}

const Navigation = ({ onRequestDemoClick }: NavigationProps) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [showStickyCta, setShowStickyCta] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { language, setLanguage } = useLanguage();

  const copy = {
    es: {
      product: "Producto",
      howItWorks: "Cómo funciona",
      pricing: "Precios",
      contact: "Contacto",
      login: "Acceder",
      cta: "Pedir demo",
      languageLabel: "Idioma",
    },
    en: {
      product: "Product",
      howItWorks: "How it works",
      pricing: "Pricing",
      contact: "Contact",
      login: "Log in",
      cta: "Book a demo",
      languageLabel: "Language",
    },
    ca: {
      product: "Producte",
      howItWorks: "Com funciona",
      pricing: "Preus",
      contact: "Contacte",
      login: "Accedir",
      cta: "Demanar demo",
      languageLabel: "Idioma",
    },
    it: {
      product: "Prodotto",
      howItWorks: "Come funziona",
      pricing: "Prezzi",
      contact: "Contatto",
      login: "Accedi",
      cta: "Richiedi demo",
      languageLabel: "Lingua",
    },
  } as const;

  const t = copy[language];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 16);
      setShowStickyCta(window.scrollY > 420);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { href: "#features", label: t.product },
    { href: "#how", label: t.howItWorks },
    { href: "#pricing", label: t.pricing },
    { href: "#contact", label: t.contact },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-background/85 backdrop-blur-xl border-b border-border/70 shadow-soft"
          : "bg-transparent"
      }`}
    >
      <div className="container mx-auto">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Brand */}
          <a href="#" className="flex items-center gap-2.5 group">
            <img
              src="/logo.svg"
              alt="Reserbot logo"
              className="w-9 h-9 md:w-10 md:h-10 rounded-full shadow-sm transition-transform group-hover:scale-105"
            />
            <div className="flex flex-col leading-none">
              <span className="text-lg md:text-xl font-bold tracking-tight text-foreground">
                Reserbot
              </span>
              <span className="text-[10px] font-mono-ui uppercase tracking-widest text-muted-foreground">
                by NDXai
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-7" aria-label="Main navigation">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center gap-3">
            {/* Language selector */}
            <div className="flex items-center gap-0.5 rounded-full border border-border/80 bg-card/80 p-0.5 text-xs">
              {LANGUAGE_OPTIONS.map((option) => (
                <button
                  key={option.code}
                  type="button"
                  onClick={() => setLanguage(option.code)}
                  className={`px-2 py-1 rounded-full font-medium transition-colors ${
                    option.code === language
                      ? "bg-foreground text-background"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {option.short}
                </button>
              ))}
            </div>

            <a
              href="https://reserbot.ndxai.eu/login"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium text-muted-foreground hover:text-foreground px-3 py-2 rounded-full border border-border/80 bg-card/70 hover:bg-card transition-colors"
            >
              {t.login}
            </a>

            {showStickyCta && (
              <Button
                size="sm"
                className="h-9 px-4 rounded-full bg-primary hover:bg-primary-dark text-primary-foreground font-semibold shadow-soft animate-in fade-in duration-200"
                onClick={onRequestDemoClick}
              >
                {t.cta}
                <ArrowRight className="ml-1.5 w-3.5 h-3.5" />
              </Button>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="flex lg:hidden items-center gap-2">
            {showStickyCta && (
              <Button
                size="sm"
                className="h-8 px-3 rounded-full bg-primary hover:bg-primary-dark text-primary-foreground text-xs font-semibold animate-in fade-in duration-200"
                onClick={onRequestDemoClick}
              >
                {t.cta}
              </Button>
            )}
            <button
              type="button"
              className="p-2 rounded-lg text-foreground hover:bg-secondary/80 transition-colors"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden py-5 border-t border-border/70 bg-background/98 backdrop-blur-xl">
            <div className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-base font-medium text-foreground hover:text-primary py-1.5 transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.label}
                </a>
              ))}

              <div className="flex items-center justify-between pt-3 mt-1 border-t border-border/60">
                <span className="text-xs font-medium text-muted-foreground">{t.languageLabel}</span>
                <div className="flex items-center gap-1 rounded-full border border-border bg-card p-0.5 text-xs">
                  {LANGUAGE_OPTIONS.map((option) => (
                    <button
                      key={option.code}
                      type="button"
                      onClick={() => setLanguage(option.code)}
                      className={`px-2.5 py-1 rounded-full font-medium transition-colors ${
                        option.code === language
                          ? "bg-foreground text-background"
                          : "text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      {option.short}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2.5 pt-2">
                <a
                  href="https://reserbot.ndxai.eu/login"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full"
                >
                  <Button variant="outline" className="w-full rounded-full">
                    {t.login}
                  </Button>
                </a>
                <Button
                  className="w-full rounded-full bg-primary hover:bg-primary-dark text-primary-foreground"
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    onRequestDemoClick?.();
                  }}
                >
                  {t.cta}
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Navigation;
