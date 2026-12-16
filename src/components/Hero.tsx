import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import {
  ArrowRight,
  Check,
  CheckCheck,
  CreditCard,
  ExternalLink,
  MessageCircle,
  Play,
  Sun,
} from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";

interface HeroProps {
  onRequestDemoClick?: () => void;
  onLiveDemoClick?: () => void;
}

type ScenarioId = "booking" | "deposit" | "change";

const Hero = ({ onRequestDemoClick, onLiveDemoClick }: HeroProps) => {
  const { language } = useLanguage();
  const [activeScenario, setActiveScenario] = useState<ScenarioId>("booking");
  const [step, setStep] = useState<1 | 2 | 3>(3);
  const [videoOpen, setVideoOpen] = useState(false);

  const copy = {
    es: {
      badge: "IA para restaurantes · WhatsApp y teléfono",
      titleStart: "Llena tu sala sin",
      titleAccent: "perder",
      titleEnd: "ni una reserva",
      subtitle:
        "Tu asistente de IA atiende WhatsApp y llamadas 24/7, asigna mesas en tiempo real y cobra depósitos para eliminar los no-shows.",
      primaryCta: "Solicitar demo",
      liveDemoCta: "Probar demo en directo",
      videoLink: "Ver vídeo de 1 min",
      stats: [
        { value: "24/7", label: "Atención automática" },
        { value: "< 5s", label: "Respuesta en WhatsApp" },
        { value: "+50", label: "Restaurantes activos" },
      ],
      scenarios: {
        booking: {
          tab: "Reserva 24/7",
          guestMsg: "Hola! ¿Tenéis mesa para 4 este viernes a las 21:00 en la terraza?",
          botReply:
            "¡Hola Marta! Sí, tenemos la mesa ☀T12 libre en terraza a las 21:00. Reserva confirmada para 4 personas. ¡Os esperamos!",
          guestName: "Marta G.",
          meta: "4 pax · ☀ Terraza T12",
          time: "21:00",
          status: "Confirmada",
        },
        deposit: {
          tab: "Anti no-show",
          guestMsg: "Queremos reservar para 8 personas el sábado a las 14:00.",
          botReply:
            "Perfecto, Carlos. Para grupos de 8 necesitamos un depósito de 40€ (se descuenta de la cuenta). Aquí tienes el enlace seguro ✓",
          guestName: "Carlos R.",
          meta: "8 pax · Sala T6 · 40€",
          time: "14:00",
          status: "Depósito pagado",
        },
        change: {
          tab: "Cambio al instante",
          guestMsg: "¿Podemos mover nuestra reserva de las 20:30 a las 21:30?",
          botReply:
            "¡Hecho, Laura! Hemos movido tu mesa T4 a las 21:30 automáticamente. Todo actualizado.",
          guestName: "Laura M.",
          meta: "2 pax · Sala T4",
          time: "21:30",
          status: "Actualizada",
        },
      },
      liveLabel: "Sincronizado en vivo",
      timelineTitle: "Horario de hoy · Reserbot",
      videoModalTitle: "Reserbot en acción",
    },
    ca: {
      badge: "IA per a restaurants · WhatsApp i telèfon",
      titleStart: "Omple la sala sense",
      titleAccent: "perdre",
      titleEnd: "ni una reserva",
      subtitle:
        "El teu assistent d'IA atén WhatsApp i trucades 24/7, assigna taules en temps real i cobra dipòsits per eliminar els no-shows.",
      primaryCta: "Sol·licitar demo",
      liveDemoCta: "Provar demo en directe",
      videoLink: "Veure vídeo d'1 min",
      stats: [
        { value: "24/7", label: "Atenció automàtica" },
        { value: "< 5s", label: "Resposta a WhatsApp" },
        { value: "+50", label: "Restaurants actius" },
      ],
      scenarios: {
        booking: {
          tab: "Reserva 24/7",
          guestMsg: "Hola! Teniu taula per a 4 aquest divendres a les 21:00 a la terrassa?",
          botReply:
            "Hola Marta! Sí, tenim la taula ☀T12 lliure a terrassa a les 21:00. Reserva confirmada per a 4 persones. Us hi esperem!",
          guestName: "Marta G.",
          meta: "4 pax · ☀ Terrassa T12",
          time: "21:00",
          status: "Confirmada",
        },
        deposit: {
          tab: "Anti no-show",
          guestMsg: "Voldríem reservar per a 8 persones dissabte a les 14:00.",
          botReply:
            "Perfecte, Carlos. Per a grups de 8 demanem un dipòsit de 40€ (es descompta del compte). Aquí tens l'enllaç segur ✓",
          guestName: "Carlos R.",
          meta: "8 pax · Sala T6 · 40€",
          time: "14:00",
          status: "Dipòsit pagat",
        },
        change: {
          tab: "Canvi a l'instant",
          guestMsg: "Podem moure la nostra reserva de les 20:30 a les 21:30?",
          botReply:
            "Fet, Laura! Hem mogut la teva taula T4 a les 21:30 automàticament. Tot actualitzat.",
          guestName: "Laura M.",
          meta: "2 pax · Sala T4",
          time: "21:30",
          status: "Actualitzada",
        },
      },
      liveLabel: "Sincronitzat en directe",
      timelineTitle: "Horari d'avui · Reserbot",
      videoModalTitle: "Reserbot en acció",
    },
    en: {
      badge: "AI for restaurants · WhatsApp & phone",
      titleStart: "Fill every table without",
      titleAccent: "missing",
      titleEnd: "a booking",
      subtitle:
        "Your AI host answers WhatsApp and phone calls 24/7, assigns tables in real time, and collects deposits to eliminate no-shows.",
      primaryCta: "Book a demo",
      liveDemoCta: "Try live demo",
      videoLink: "Watch 1-min video",
      stats: [
        { value: "24/7", label: "Automated host" },
        { value: "< 5s", label: "WhatsApp reply" },
        { value: "+50", label: "Active restaurants" },
      ],
      scenarios: {
        booking: {
          tab: "24/7 Booking",
          guestMsg: "Hi! Do you have a table for 4 this Friday at 9:00 PM on the terrace?",
          botReply:
            "Hi Marta! Yes, terrace table ☀T12 is open at 21:00. Your booking for 4 is confirmed. See you Friday!",
          guestName: "Marta G.",
          meta: "4 pax · ☀ Terrace T12",
          time: "21:00",
          status: "Confirmed",
        },
        deposit: {
          tab: "No-show deposit",
          guestMsg: "We'd like to book for 8 guests on Saturday at 2:00 PM.",
          botReply:
            "Sounds great, Carlos! For groups of 8 we require a €40 deposit (deducted from your bill). Here's your secure payment link ✓",
          guestName: "Carlos R.",
          meta: "8 pax · Room T6 · €40",
          time: "14:00",
          status: "Deposit paid",
        },
        change: {
          tab: "Instant reschedule",
          guestMsg: "Could we move our 20:30 reservation to 21:30?",
          botReply:
            "Done, Laura! We moved your table T4 to 21:30 automatically. Everything is updated.",
          guestName: "Laura M.",
          meta: "2 pax · Room T4",
          time: "21:30",
          status: "Updated",
        },
      },
      liveLabel: "Synced live",
      timelineTitle: "Today's schedule · Reserbot",
      videoModalTitle: "Reserbot in action",
    },
    it: {
      badge: "IA per ristoranti · WhatsApp e telefono",
      titleStart: "Riempi la sala senza",
      titleAccent: "perdere",
      titleEnd: "una prenotazione",
      subtitle:
        "Il tuo assistente IA risponde su WhatsApp e telefono 24/7, assegna i tavoli in tempo reale e gestisce depositi anti no-show.",
      primaryCta: "Richiedi demo",
      liveDemoCta: "Prova la demo live",
      videoLink: "Guarda video (1 min)",
      stats: [
        { value: "24/7", label: "Risposta automatica" },
        { value: "< 5s", label: "Risposta WhatsApp" },
        { value: "+50", label: "Ristoranti attivi" },
      ],
      scenarios: {
        booking: {
          tab: "Prenotazione 24/7",
          guestMsg: "Ciao! Avete un tavolo per 4 venerdì alle 21:00 in terrazza?",
          botReply:
            "Ciao Marta! Sì, abbiamo il tavolo ☀T12 libero in terrazza alle 21:00. Prenotazione confermata per 4 persone!",
          guestName: "Marta G.",
          meta: "4 pax · ☀ Terrazza T12",
          time: "21:00",
          status: "Confermata",
        },
        deposit: {
          tab: "Anti no-show",
          guestMsg: "Vorremmo prenotare per 8 persone sabato alle 14:00.",
          botReply:
            "Perfetto, Carlos. Per gruppi di 8 richiediamo un deposito di 40€ (scalato dal conto). Ecco il link sicuro ✓",
          guestName: "Carlos R.",
          meta: "8 pax · Sala T6 · 40€",
          time: "14:00",
          status: "Deposito pagato",
        },
        change: {
          tab: "Cambio istantaneo",
          guestMsg: "Possiamo spostare la nostra prenotazione dalle 20:30 alle 21:30?",
          botReply:
            "Fatto, Laura! Abbiamo spostato il tavolo T4 alle 21:30 automaticamente. Tutto aggiornato.",
          guestName: "Laura M.",
          meta: "2 pax · Sala T4",
          time: "21:30",
          status: "Aggiornata",
        },
      },
      liveLabel: "Sincronizzato live",
      timelineTitle: "Orario di oggi · Reserbot",
      videoModalTitle: "Reserbot in azione",
    },
  } as const;

  const t = copy[language];
  const scenario = t.scenarios[activeScenario];

  // Replay smooth sequence when switching scenario
  useEffect(() => {
    setStep(1);
    const t1 = setTimeout(() => setStep(2), 450);
    const t2 = setTimeout(() => setStep(3), 950);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [activeScenario]);

  const scenarioTabs: { id: ScenarioId; label: string }[] = [
    { id: "booking", label: t.scenarios.booking.tab },
    { id: "deposit", label: t.scenarios.deposit.tab },
    { id: "change", label: t.scenarios.change.tab },
  ];

  return (
    <section className="relative pt-28 pb-16 md:pt-36 md:pb-24 overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 w-[560px] h-[560px] rounded-full bg-primary/[0.06] blur-3xl"
      />
      <div className="container relative mx-auto">
        <div className="grid lg:grid-cols-[1.02fr_1.08fr] gap-12 lg:gap-14 items-center">
          {/* Left: Editorial Copy */}
          <div className="space-y-7 text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-card border border-border/90 shadow-sm">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-xs font-medium text-foreground/80">
                {t.badge}
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold tracking-tight text-foreground leading-[1.08]">
              {t.titleStart}{" "}
              <span className="text-primary">{t.titleAccent}</span>{" "}
              {t.titleEnd}
            </h1>

            <p className="text-base sm:text-lg text-muted-foreground max-w-xl leading-relaxed">
              {t.subtitle}
            </p>

            {/* CTAs */}
            <div className="space-y-3.5">
              <div className="flex flex-col sm:flex-row gap-3">
                <Button
                  size="lg"
                  className="h-12 px-7 rounded-full bg-primary hover:bg-primary-dark text-primary-foreground font-semibold text-base shadow-medium"
                  onClick={onRequestDemoClick}
                >
                  {t.primaryCta}
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>

                <Button
                  size="lg"
                  variant="outline"
                  className="h-12 px-6 rounded-full bg-card hover:bg-secondary/70 border-border text-foreground font-semibold text-base shadow-soft"
                  onClick={onLiveDemoClick}
                >
                  <ExternalLink className="mr-2 w-4 h-4 text-primary" />
                  {t.liveDemoCta}
                </Button>
              </div>

              <div>
                <button
                  type="button"
                  onClick={() => setVideoOpen(true)}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
                >
                  <Play className="w-3.5 h-3.5 text-primary fill-primary" />
                  <span className="underline underline-offset-4 decoration-border hover:decoration-primary">
                    {t.videoLink}
                  </span>
                </button>
              </div>
            </div>

            {/* Crisp Metrics */}
            <div className="grid grid-cols-3 gap-6 pt-6 border-t border-border/80 max-w-md">
              {t.stats.map((stat) => (
                <div key={stat.label}>
                  <div className="font-mono-ui text-2xl sm:text-3xl font-semibold text-foreground">
                    {stat.value}
                  </div>
                  <div className="text-xs text-muted-foreground mt-0.5">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Signature Interactive Moment (WhatsApp -> Live Schedule) */}
          <div className="relative">
            {/* Scenario Switcher */}
            <div className="flex items-center justify-between gap-2 mb-3 flex-wrap">
              <div className="inline-flex items-center gap-1 rounded-full bg-card border border-border/80 p-1 shadow-sm">
                {scenarioTabs.map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveScenario(tab.id)}
                    className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${
                      activeScenario === tab.id
                        ? "bg-foreground text-background shadow-sm"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
              <span className="inline-flex items-center gap-1.5 text-[11px] font-mono-ui text-muted-foreground">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                {t.liveLabel}
              </span>
            </div>

            {/* Interactive Split Card */}
            <div className="rounded-2xl bg-card border border-border/90 shadow-medium overflow-hidden">
              {/* Top: WhatsApp Conversation */}
              <div className="bg-[#ECE5DD] p-4 sm:p-5 border-b border-border/80">
                <div className="flex items-center justify-between mb-3.5 pb-2.5 border-b border-black/10">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-full bg-[#075E54] text-white flex items-center justify-center">
                      <MessageCircle className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-[#111B21] leading-tight">
                        WhatsApp · Reserbot IA
                      </div>
                      <div className="text-[10px] text-[#075E54] font-medium">online · 24/7</div>
                    </div>
                  </div>
                  <span className="font-mono-ui text-[10px] text-[#54656F] bg-white/70 px-2 py-0.5 rounded-full">
                    {scenario.time}
                  </span>
                </div>

                <div className="space-y-2.5">
                  {/* Guest Bubble */}
                  <div className="flex justify-end">
                    <div className="max-w-[85%] rounded-2xl rounded-tr-sm bg-[#DCF8C6] px-3.5 py-2.5 text-xs sm:text-sm text-[#111B21] shadow-sm">
                      <p>{scenario.guestMsg}</p>
                      <div className="flex items-center justify-end gap-1 mt-1 text-[10px] text-[#54656F]">
                        <span>20:14</span>
                        <CheckCheck className="w-3 h-3 text-[#34B7F1]" />
                      </div>
                    </div>
                  </div>

                  {/* AI Bot Bubble */}
                  <div
                    className={`flex justify-start transition-all duration-300 ${
                      step >= 2 ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"
                    }`}
                  >
                    <div className="max-w-[88%] rounded-2xl rounded-tl-sm bg-white px-3.5 py-2.5 text-xs sm:text-sm text-[#111B21] shadow-sm border border-black/5">
                      <p>{scenario.botReply}</p>
                      <div className="flex items-center justify-between mt-1.5 text-[10px] text-[#54656F]">
                        <span className="font-mono-ui text-primary font-medium">Reserbot IA · 1.2s</span>
                        <span>20:14</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom: Live Reserbot Schedule Preview */}
              <div className="p-4 sm:p-5 bg-card">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-semibold text-foreground">{t.timelineTitle}</span>
                  <div className="flex items-center gap-3 text-[10px] text-muted-foreground">
                    <span className="inline-flex items-center gap-1">
                      <span className="w-2 h-2 rounded-full bg-primary" />
                      {scenario.status}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Sun className="w-3 h-3 text-amber-500" />
                      Terrassa
                    </span>
                  </div>
                </div>

                {/* Mini Table Grid */}
                <div className="grid grid-cols-4 gap-2 text-xs">
                  {/* Static existing bookings */}
                  <div className="rounded-lg border border-border/70 bg-background/60 p-2.5">
                    <div className="font-mono-ui text-[10px] text-muted-foreground mb-1">T4 · 4p</div>
                    <div className="rounded-md bg-secondary px-2 py-1.5">
                      <div className="font-semibold text-[11px] truncate">Marc V.</div>
                      <div className="font-mono-ui text-[10px] text-muted-foreground">20:00</div>
                    </div>
                  </div>

                  <div className="rounded-lg border border-border/70 bg-background/60 p-2.5">
                    <div className="font-mono-ui text-[10px] text-muted-foreground mb-1">T6 · 8p</div>
                    {activeScenario === "deposit" ? (
                      <div
                        className={`rounded-md px-2 py-1.5 transition-all duration-500 ${
                          step >= 3
                            ? "bg-primary text-primary-foreground shadow-sm scale-100 opacity-100"
                            : "bg-secondary/50 opacity-30 scale-95"
                        }`}
                      >
                        <div className="font-semibold text-[11px] truncate flex items-center gap-1">
                          <CreditCard className="w-3 h-3 shrink-0" />
                          {scenario.guestName}
                        </div>
                        <div className="font-mono-ui text-[10px] opacity-90">14:00 · 40€</div>
                      </div>
                    ) : (
                      <div className="rounded-md bg-amber-100/80 text-amber-950 px-2 py-1.5">
                        <div className="font-semibold text-[11px] truncate">Anna S.</div>
                        <div className="font-mono-ui text-[10px] opacity-80">20:30 · 6p</div>
                      </div>
                    )}
                  </div>

                  <div className="rounded-lg border border-border/70 bg-background/60 p-2.5">
                    <div className="font-mono-ui text-[10px] text-muted-foreground mb-1">T8 · 2p</div>
                    {activeScenario === "change" ? (
                      <div
                        className={`rounded-md px-2 py-1.5 transition-all duration-500 ${
                          step >= 3
                            ? "bg-primary text-primary-foreground shadow-sm scale-100 opacity-100"
                            : "bg-secondary/50 opacity-30 scale-95"
                        }`}
                      >
                        <div className="font-semibold text-[11px] truncate">{scenario.guestName}</div>
                        <div className="font-mono-ui text-[10px] opacity-90">21:30 ✓</div>
                      </div>
                    ) : (
                      <div className="rounded-md bg-secondary px-2 py-1.5">
                        <div className="font-semibold text-[11px] truncate">Pau D.</div>
                        <div className="font-mono-ui text-[10px] text-muted-foreground">21:00</div>
                      </div>
                    )}
                  </div>

                  <div className="rounded-lg border border-amber-200/80 bg-amber-50/60 p-2.5">
                    <div className="font-mono-ui text-[10px] text-amber-800 mb-1">☀T12 · 4p</div>
                    {activeScenario === "booking" ? (
                      <div
                        className={`rounded-md px-2 py-1.5 transition-all duration-500 ${
                          step >= 3
                            ? "bg-primary text-primary-foreground shadow-sm scale-100 opacity-100"
                            : "bg-secondary/50 opacity-30 scale-95"
                        }`}
                      >
                        <div className="font-semibold text-[11px] truncate">{scenario.guestName}</div>
                        <div className="font-mono-ui text-[10px] opacity-90">21:00 · 4p</div>
                      </div>
                    ) : (
                      <div className="rounded-md border border-dashed border-amber-300 px-2 py-1.5 text-[10px] text-amber-800/70">
                        21:00
                      </div>
                    )}
                  </div>
                </div>

                {/* Live Sync Toast inside preview */}
                <div
                  className={`mt-3 flex items-center justify-between rounded-xl bg-background border border-border/80 px-3.5 py-2 transition-all duration-300 ${
                    step >= 3 ? "opacity-100 translate-y-0" : "opacity-40 translate-y-1"
                  }`}
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <div className="w-5 h-5 rounded-full bg-emerald-500/15 text-emerald-700 flex items-center justify-center shrink-0">
                      <Check className="w-3 h-3" />
                    </div>
                    <span className="text-xs font-semibold text-foreground truncate">
                      {scenario.guestName}
                    </span>
                    <span className="text-xs text-muted-foreground truncate hidden sm:inline">
                      · {scenario.meta}
                    </span>
                  </div>
                  <span className="text-[11px] font-mono-ui font-medium text-primary shrink-0">
                    {scenario.status}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* On-demand Video Modal (switches automatically between CA and ES) */}
      <Dialog open={videoOpen} onOpenChange={setVideoOpen}>
        <DialogContent className="sm:max-w-4xl p-4 sm:p-6">
          <DialogHeader>
            <DialogTitle>{t.videoModalTitle}</DialogTitle>
          </DialogHeader>
          <div className="rounded-xl overflow-hidden bg-black border border-border">
            <video
              key={language === "ca" ? "ca" : "es"}
              className="w-full aspect-video"
              src={language === "ca" ? "/reserbot-ca.mp4" : "/reserbot-es.mp4"}
              controls
              autoPlay
              playsInline
              preload="metadata"
            />
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default Hero;
