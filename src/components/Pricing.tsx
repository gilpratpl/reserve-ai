import { Button } from "@/components/ui/button";
import { Check, Sparkles, X } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";

interface PricingProps {
  onSelectPlan?: (planName: string) => void;
}

interface PlanFeature {
  text: string;
  included: boolean;
}

const Pricing = ({ onSelectPlan }: PricingProps) => {
  const { language } = useLanguage();

  const copy = {
    es: {
      eyebrow: "Planes transparentes",
      titleStart: "Precios",
      titleAccent: "simples,",
      titleEnd: "sin permanencia",
      subtitle: "Sin costes ocultos ni comisiones por comensal. Cancela cuando quieras.",
      perMonth: "/mes",
      trialUnit: "· 14 días",
      popularTag: "Más popular",
      plans: [
        {
          name: "Prueba 14 días",
          price: "0",
          unit: "trial",
          description: "Prueba la plataforma completa durante 2 semanas",
          cta: "Empezar prueba gratis",
          popular: false,
          features: [
            { text: "Bot de WhatsApp 24/7", included: true },
            { text: "Dashboard completo y control de sala", included: true },
            { text: "Confirmaciones y recordatorios automáticos", included: true },
            { text: "Sin compromiso ni tarjeta", included: true },
            { text: "Depósitos anti no-show", included: false },
            { text: "Bot de llamadas telefónicas", included: false },
          ] as PlanFeature[],
        },
        {
          name: "Widget Web",
          price: "30",
          unit: "month",
          description: "Solo widget de reservas online para tu web",
          cta: "Solicitar Widget Web",
          popular: false,
          features: [
            { text: "Widget de reservas integrable en tu web", included: true },
            { text: "Dashboard completo y control de sala", included: true },
            { text: "Confirmaciones y recordatorios automáticos", included: true },
            { text: "Depósitos anti no-show", included: true },
            { text: "Bot de WhatsApp 24/7", included: false },
            { text: "Bot de llamadas telefónicas", included: false },
          ] as PlanFeature[],
        },
        {
          name: "Professional",
          price: "55",
          unit: "month",
          description: "Ideal para restaurantes consolidados",
          cta: "Solicitar Professional",
          popular: true,
          features: [
            { text: "Bot de WhatsApp 24/7 multiidioma", included: true },
            { text: "Dashboard completo y horarios en vivo", included: true },
            { text: "Confirmaciones y recordatorios inteligentes", included: true },
            { text: "Depósitos anti no-show y analítica avanzada", included: true },
            { text: "Soporte prioritario 24/7", included: true },
            { text: "Bot de llamadas telefónicas", included: false },
          ] as PlanFeature[],
        },
        {
          name: "Enterprise",
          price: "120",
          unit: "month",
          description: "Todo Professional + asistente de voz y multi-local",
          cta: "Solicitar Enterprise",
          popular: false,
          features: [
            { text: "Todo lo incluido en Professional", included: true },
            { text: "Bot de llamadas telefónicas con IA", included: true },
            { text: "Gestión multi-restaurante", included: true },
            { text: "Depósitos anti no-show y CRM avanzado", included: true },
            { text: "Onboarding dedicado con nuestro equipo", included: true },
            { text: "Soporte prioritario 24/7", included: true },
          ] as PlanFeature[],
        },
      ],
    },
    ca: {
      eyebrow: "Plans transparents",
      titleStart: "Preus",
      titleAccent: "simples,",
      titleEnd: "sense permanència",
      subtitle: "Sense costos ocults ni comissions per comensal. Cancel·la quan vulguis.",
      perMonth: "/mes",
      trialUnit: "· 14 dies",
      popularTag: "Més popular",
      plans: [
        {
          name: "Prova 14 dies",
          price: "0",
          unit: "trial",
          description: "Prova la plataforma completa durant 2 setmanes",
          cta: "Començar prova gratis",
          popular: false,
          features: [
            { text: "Bot de WhatsApp 24/7", included: true },
            { text: "Dashboard complet i control de sala", included: true },
            { text: "Confirmacions i recordatoris automàtics", included: true },
            { text: "Sense compromís ni targeta", included: true },
            { text: "Dipòsits anti no-show", included: false },
            { text: "Bot de trucades telefòniques", included: false },
          ] as PlanFeature[],
        },
        {
          name: "Widget Web",
          price: "30",
          unit: "month",
          description: "Només widget de reserves online per al teu web",
          cta: "Sol·licitar Widget Web",
          popular: false,
          features: [
            { text: "Widget de reserves integrable al teu web", included: true },
            { text: "Dashboard complet i control de sala", included: true },
            { text: "Confirmacions i recordatoris automàtics", included: true },
            { text: "Dipòsits anti no-show", included: true },
            { text: "Bot de WhatsApp 24/7", included: false },
            { text: "Bot de trucades telefòniques", included: false },
          ] as PlanFeature[],
        },
        {
          name: "Professional",
          price: "55",
          unit: "month",
          description: "Ideal per a restaurants consolidats",
          cta: "Sol·licitar Professional",
          popular: true,
          features: [
            { text: "Bot de WhatsApp 24/7 multiidioma", included: true },
            { text: "Dashboard complet i horaris en directe", included: true },
            { text: "Confirmacions i recordatoris intel·ligents", included: true },
            { text: "Dipòsits anti no-show i analítica avançada", included: true },
            { text: "Suport prioritari 24/7", included: true },
            { text: "Bot de trucades telefòniques", included: false },
          ] as PlanFeature[],
        },
        {
          name: "Enterprise",
          price: "120",
          unit: "month",
          description: "Tot Professional + assistent de veu i multi-local",
          cta: "Sol·licitar Enterprise",
          popular: false,
          features: [
            { text: "Tot el que inclou Professional", included: true },
            { text: "Bot de trucades telefòniques amb IA", included: true },
            { text: "Gestió multi-restaurant", included: true },
            { text: "Dipòsits anti no-show i CRM avançat", included: true },
            { text: "Onboarding dedicat amb el nostre equip", included: true },
            { text: "Suport prioritari 24/7", included: true },
          ] as PlanFeature[],
        },
      ],
    },
    en: {
      eyebrow: "Transparent pricing",
      titleStart: "Simple",
      titleAccent: "pricing,",
      titleEnd: "no lock-in",
      subtitle: "No hidden fees and zero per-cover commissions. Cancel anytime.",
      perMonth: "/mo",
      trialUnit: "· 14 days",
      popularTag: "Most popular",
      plans: [
        {
          name: "14-day Trial",
          price: "0",
          unit: "trial",
          description: "Test the full platform for 2 weeks",
          cta: "Start free trial",
          popular: false,
          features: [
            { text: "24/7 WhatsApp AI bot", included: true },
            { text: "Full dashboard & live table schedule", included: true },
            { text: "Automated confirmations & reminders", included: true },
            { text: "No commitment or credit card", included: true },
            { text: "Anti no-show deposits", included: false },
            { text: "AI phone voice assistant", included: false },
          ] as PlanFeature[],
        },
        {
          name: "Web Widget",
          price: "30",
          unit: "month",
          description: "Online booking widget for your website only",
          cta: "Choose Web Widget",
          popular: false,
          features: [
            { text: "Embeddable website booking widget", included: true },
            { text: "Full dashboard & live table schedule", included: true },
            { text: "Automated confirmations & reminders", included: true },
            { text: "Anti no-show deposits", included: true },
            { text: "24/7 WhatsApp AI bot", included: false },
            { text: "AI phone voice assistant", included: false },
          ] as PlanFeature[],
        },
        {
          name: "Professional",
          price: "55",
          unit: "month",
          description: "Built for established restaurants",
          cta: "Choose Professional",
          popular: true,
          features: [
            { text: "Multilingual 24/7 WhatsApp bot", included: true },
            { text: "Full dashboard & live table schedule", included: true },
            { text: "Smart confirmations & reminders", included: true },
            { text: "Anti no-show deposits & analytics", included: true },
            { text: "Priority 24/7 support", included: true },
            { text: "AI phone voice assistant", included: false },
          ] as PlanFeature[],
        },
        {
          name: "Enterprise",
          price: "120",
          unit: "month",
          description: "Everything in Professional + Voice AI & multi-venue",
          cta: "Choose Enterprise",
          popular: false,
          features: [
            { text: "Everything in Professional", included: true },
            { text: "AI phone call assistant", included: true },
            { text: "Multi-restaurant management", included: true },
            { text: "Anti no-show deposits & guest CRM", included: true },
            { text: "Dedicated onboarding with our team", included: true },
            { text: "Priority 24/7 support", included: true },
          ] as PlanFeature[],
        },
      ],
    },
    it: {
      eyebrow: "Piani trasparenti",
      titleStart: "Prezzi",
      titleAccent: "chiari,",
      titleEnd: "senza vincoli",
      subtitle: "Nessun costo nascosto né commissioni a coperto. Disdici quando vuoi.",
      perMonth: "/mese",
      trialUnit: "· 14 giorni",
      popularTag: "Più scelto",
      plans: [
        {
          name: "Prova 14 giorni",
          price: "0",
          unit: "trial",
          description: "Prova la piattaforma completa per 2 settimane",
          cta: "Inizia prova gratis",
          popular: false,
          features: [
            { text: "Bot WhatsApp 24/7", included: true },
            { text: "Dashboard completo e controllo sala", included: true },
            { text: "Conferme e promemoria automatici", included: true },
            { text: "Nessun impegno né carta", included: true },
            { text: "Depositi anti no-show", included: false },
            { text: "Bot di chiamate telefoniche", included: false },
          ] as PlanFeature[],
        },
        {
          name: "Widget Web",
          price: "30",
          unit: "month",
          description: "Solo widget di prenotazione online per il tuo sito",
          cta: "Richiedi Widget Web",
          popular: false,
          features: [
            { text: "Widget di prenotazione integrabile nel tuo sito", included: true },
            { text: "Dashboard completo e controllo sala", included: true },
            { text: "Conferme e promemoria automatici", included: true },
            { text: "Depositi anti no-show", included: true },
            { text: "Bot WhatsApp 24/7", included: false },
            { text: "Bot di chiamate telefoniche", included: false },
          ] as PlanFeature[],
        },
        {
          name: "Professional",
          price: "55",
          unit: "month",
          description: "Ideale per ristoranti consolidati",
          cta: "Richiedi Professional",
          popular: true,
          features: [
            { text: "Bot WhatsApp 24/7 multilingua", included: true },
            { text: "Dashboard completo e orari in tempo reale", included: true },
            { text: "Conferme e promemoria intelligenti", included: true },
            { text: "Depositi anti no-show e analitica avanzata", included: true },
            { text: "Supporto prioritario 24/7", included: true },
            { text: "Bot di chiamate telefoniche", included: false },
          ] as PlanFeature[],
        },
        {
          name: "Enterprise",
          price: "120",
          unit: "month",
          description: "Tutto Professional + assistente vocale e multi-locale",
          cta: "Richiedi Enterprise",
          popular: false,
          features: [
            { text: "Tutto ciò che include Professional", included: true },
            { text: "Bot di chiamate telefoniche con IA", included: true },
            { text: "Gestione multi-ristorante", included: true },
            { text: "Depositi anti no-show e CRM avanzato", included: true },
            { text: "Onboarding dedicato con il nostro team", included: true },
            { text: "Supporto prioritario 24/7", included: true },
          ] as PlanFeature[],
        },
      ],
    },
  } as const;

  const t = copy[language];

  return (
    <section className="py-20 md:py-28 border-t border-border/60" id="pricing">
      <div className="container mx-auto">
        <div className="max-w-2xl mb-14">
          <div className="text-xs font-mono-ui uppercase tracking-widest text-primary font-semibold mb-3">
            {t.eyebrow}
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-foreground leading-[1.1]">
            {t.titleStart}{" "}
            <span className="text-primary">{t.titleAccent}</span>{" "}
            {t.titleEnd}
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground mt-4">{t.subtitle}</p>
        </div>

        <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6 items-stretch">
          {t.plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative rounded-3xl p-6 sm:p-7 flex flex-col justify-between transition-all ${
                plan.popular
                  ? "bg-foreground text-background border-2 border-foreground shadow-medium"
                  : "bg-card text-foreground border border-border/90 shadow-soft"
              }`}
            >
              {plan.popular && (
                <div className="inline-flex items-center gap-1.5 self-start px-3 py-1 rounded-full bg-primary text-primary-foreground text-xs font-semibold mb-5">
                  <Sparkles className="w-3.5 h-3.5" />
                  {t.popularTag}
                </div>
              )}

              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-bold">{plan.name}</h3>
                  <p
                    className={`text-sm mt-1.5 ${
                      plan.popular ? "text-background/70" : "text-muted-foreground"
                    }`}
                  >
                    {plan.description}
                  </p>
                </div>

                <div className="flex items-baseline gap-1.5">
                  <span className="font-mono-ui text-4xl sm:text-5xl font-bold tracking-tight">
                    {plan.price}€
                  </span>
                  <span
                    className={`text-sm ${
                      plan.popular ? "text-background/70" : "text-muted-foreground"
                    }`}
                  >
                    {plan.unit === "trial" ? t.trialUnit : t.perMonth}
                  </span>
                </div>

                <Button
                  size="lg"
                  className={`w-full h-11 rounded-full font-semibold ${
                    plan.popular
                      ? "bg-primary hover:bg-primary-light text-primary-foreground"
                      : "bg-foreground hover:bg-foreground/90 text-background"
                  }`}
                  onClick={() => onSelectPlan?.(plan.name)}
                >
                  {plan.cta}
                </Button>

                <ul className="space-y-3 pt-2">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-sm">
                      {feature.included ? (
                        <Check
                          className={`w-4 h-4 shrink-0 mt-0.5 ${
                            plan.popular ? "text-primary-light" : "text-primary"
                          }`}
                        />
                      ) : (
                        <X
                          className={`w-4 h-4 shrink-0 mt-0.5 ${
                            plan.popular ? "text-background/30" : "text-muted-foreground/40"
                          }`}
                        />
                      )}
                      <span
                        className={
                          feature.included
                            ? plan.popular
                              ? "text-background/90"
                              : "text-foreground/90"
                            : plan.popular
                              ? "text-background/40 line-through"
                              : "text-muted-foreground/50 line-through"
                        }
                      >
                        {feature.text}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
