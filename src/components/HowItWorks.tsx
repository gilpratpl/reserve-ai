import { CheckCircle2, Settings2, Zap } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";

const HowItWorks = () => {
  const { language } = useLanguage();

  const copy = {
    es: {
      eyebrow: "Implementación llave en mano",
      titleStart: "En marcha en",
      titleAccent: "48 horas,",
      titleEnd: "sin complicaciones",
      subtitle: "Nuestro equipo configura tu restaurante contigo paso a paso.",
      steps: [
        {
          num: "01",
          title: "Configuramos tu sala y reglas",
          description:
            "Cargamos tu plano de mesas, horarios, turnos, carta y políticas de depósito junto a ti.",
        },
        {
          num: "02",
          title: "Activamos WhatsApp y teléfono",
          description:
            "Tu bot empieza a atender consultas y confirmar reservas 24/7 con el tono propio de tu restaurante.",
        },
        {
          num: "03",
          title: "Controlas y optimizas el servicio",
          description:
            "Gestiona la sala en tiempo real desde cualquier dispositivo, reduce no-shows y fideliza clientes.",
        },
      ],
    },
    ca: {
      eyebrow: "Implementació clau en mà",
      titleStart: "En marxa en",
      titleAccent: "48 hores,",
      titleEnd: "sense complicacions",
      subtitle: "El nostre equip configura el teu restaurant amb tu pas a pas.",
      steps: [
        {
          num: "01",
          title: "Configurem la sala i les regles",
          description:
            "Carreguem el teu plànol de taules, horaris, torns, carta i polítiques de dipòsit amb tu.",
        },
        {
          num: "02",
          title: "Activem WhatsApp i telèfon",
          description:
            "El teu bot comença a atendre consultes i confirmar reserves 24/7 amb el to propi del teu local.",
        },
        {
          num: "03",
          title: "Controles i optimitzes el servei",
          description:
            "Gestiona la sala en temps real des de qualsevol dispositiu, redueix no-shows i fidelitza clients.",
        },
      ],
    },
    en: {
      eyebrow: "Turnkey onboarding",
      titleStart: "Live in",
      titleAccent: "48 hours,",
      titleEnd: "zero friction",
      subtitle: "Our team configures your restaurant with you from day one.",
      steps: [
        {
          num: "01",
          title: "We configure your dining room",
          description:
            "We set up your floor plan, opening hours, shifts, menu, and deposit rules together with you.",
        },
        {
          num: "02",
          title: "Activate WhatsApp & phone",
          description:
            "Your AI host starts answering questions and confirming bookings 24/7 in your restaurant's voice.",
        },
        {
          num: "03",
          title: "Run a calmer, fuller service",
          description:
            "Track tables live from any device, cut no-shows, and grow repeat guests automatically.",
        },
      ],
    },
    it: {
      eyebrow: "Implementazione chiavi in mano",
      titleStart: "Operativo in",
      titleAccent: "48 ore,",
      titleEnd: "senza complicazioni",
      subtitle: "Il nostro team configura il tuo ristorante insieme a te passo dopo passo.",
      steps: [
        {
          num: "01",
          title: "Configuriamo sala e regole",
          description:
            "Carichiamo mappa tavoli, orari, turni, menù e politiche di deposito insieme a te.",
        },
        {
          num: "02",
          title: "Attiviamo WhatsApp e telefono",
          description:
            "Il bot inizia a rispondere e confermare prenotazioni 24/7 con lo stile del tuo locale.",
        },
        {
          num: "03",
          title: "Controlli e ottimizzi il servizio",
          description:
            "Gestisci la sala in tempo reale da qualsiasi dispositivo, riduci i no-show e fidelizza i clienti.",
        },
      ],
    },
  } as const;

  const t = copy[language];
  const icons = [Settings2, Zap, CheckCircle2];

  return (
    <section className="py-20 md:py-28 border-t border-border/60" id="how">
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

        <div className="grid md:grid-cols-3 gap-6">
          {t.steps.map((step, index) => {
            const Icon = icons[index];
            return (
              <div
                key={step.num}
                className="rounded-2xl bg-card border border-border/90 p-7 shadow-soft flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-11 h-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="font-mono-ui text-sm font-semibold text-muted-foreground/70">
                      {step.num}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-2.5">{step.title}</h3>
                  <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
