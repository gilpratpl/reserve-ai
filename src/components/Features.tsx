import { useState } from "react";
import {
  BarChart3,
  CalendarClock,
  Check,
  CheckCheck,
  CreditCard,
  FileText,
  MessageSquare,
  PhoneCall,
  ShieldCheck,
  Sparkles,
  ZoomIn,
} from "lucide-react";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { useLanguage } from "@/i18n/LanguageContext";
import { getFeatureImages } from "@/config/featureImages";

type TabId = "bot" | "schedule" | "payments" | "analytics";

interface ZoomableFrameProps {
  src: string;
  alt: string;
  zoomHint: string;
}

const ZoomableFrame = ({ src, alt, zoomHint }: ZoomableFrameProps) => (
  <Dialog>
    <DialogTrigger asChild>
      <button
        type="button"
        className="group relative w-full overflow-hidden rounded-xl border border-border/80 bg-white shadow-soft focus:outline-none focus:ring-2 focus:ring-primary"
      >
        <img
          src={src}
          alt={alt}
          loading="lazy"
          className="w-full h-auto object-cover transition-transform duration-300 group-hover:scale-[1.015]"
        />
        <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-foreground/80 px-3 py-1 text-[11px] font-medium text-background backdrop-blur-sm opacity-90 group-hover:opacity-100">
          <ZoomIn className="w-3.5 h-3.5" />
          {zoomHint}
        </span>
      </button>
    </DialogTrigger>
    <DialogContent className="max-w-5xl border-none bg-transparent p-0 shadow-none">
      <img src={src} alt={alt} className="w-full h-auto rounded-2xl shadow-medium" />
    </DialogContent>
  </Dialog>
);

const Features = () => {
  const { language } = useLanguage();
  const [activeTab, setActiveTab] = useState<TabId>("bot");
  const images = getFeatureImages(language);

  const copy = {
    es: {
      eyebrow: "Plataforma todo en uno",
      titleStart: "Todo tu restaurante,",
      titleAccent: "bajo control",
      subtitle:
        "Un solo sistema que conecta WhatsApp, llamadas telefónicas, control de sala y depósitos anti no-show.",
      zoomHint: "Ampliar",
      tabs: {
        bot: {
          label: "WhatsApp y Voz IA",
          headline: "Atiende cada reserva al instante, 24/7",
          body: "Tu asistente conversacional entiende lenguaje natural en varios idiomas, consulta disponibilidad real y confirma mesas por WhatsApp o teléfono sin interrumpir el servicio.",
          points: [
            "Respuestas naturales en segundos, incluso en hora punta o de madrugada",
            "Confirmaciones, modificaciones y recordatorios automáticos",
            "Asistente telefónico de voz integrado en el mismo horario",
          ],
          mockCallTitle: "Llamada entrante · Voz IA",
          mockCallSub: "«Mesa para 6 el sábado a las 21:00» → Confirmada T5",
          mockWaQ: "Hola! ¿Podéis pasarme la carta y reservar para 4 mañana a las 14:00?",
          mockWaA: "¡Claro! Aquí tienes nuestra carta digital 📄 y te confirmo mesa para 4 mañana a las 14:00 (T3).",
          mockReminder: "Recordatorio automático enviado 2h antes",
        },
        schedule: {
          label: "Horario y Sala",
          headline: "Todas tus mesas y turnos de un vistazo",
          body: "Visualiza la ocupación en tiempo real por franjas horarias, diferencia interior y terraza, y controla cada estado del servicio en un clic.",
          points: [
            "Vista cronológica clara con zonas de interior y terraza",
            "Estados en directo: confirmada, cliente sentado, completada o pago pendiente",
            "Bloqueo rápido de mesas y gestión multi-restaurante",
          ],
          imageAlt: "Horario de reservas en tiempo real de Reserbot",
        },
        payments: {
          label: "Depósitos Anti No-Show",
          headline: "Acaba con las mesas vacías de última hora",
          body: "Solicita automáticamente un depósito por tarjeta para grupos grandes o fechas clave. Si el cliente no aparece, tu restaurante queda protegido.",
          points: [
            "Enlace de pago seguro enviado automáticamente por WhatsApp",
            "Control de estado: pagado, pendiente o liberado automáticamente",
            "Reduce los no-shows hasta un 80% sin llamadas incómodas",
          ],
          mockHeader: "Transacciones de depósito",
          mockBadge: "Protección activa",
          mockRows: [
            { guest: "Familia Puig · 8 pax", slot: "Sáb 14:00", amount: "80 €", status: "Pagado" },
            { guest: "Elena V. · 6 pax", slot: "Sáb 21:00", amount: "60 €", status: "Pagado" },
            { guest: "Grupo Empresa · 10 pax", slot: "Dom 13:30", amount: "100 €", status: "Pendiente" },
          ],
        },
        analytics: {
          label: "Analítica y Carta",
          headline: "Datos reales y carta siempre al día",
          body: "Conoce la duración media de tus turnos, identifica tus clientes más fieles y comparte el menú del día o promociones directamente por WhatsApp.",
          points: [
            "Métricas de asistencia, puntualidad y rotación de mesas",
            "Historial CRM de clientes frecuentes y preferencias",
            "Envío automático de carta, menú del día y eventos por WhatsApp",
          ],
          kpi1Label: "Tasa de asistencia",
          kpi1Val: "96%",
          kpi2Label: "Duración media",
          kpi2Val: "82 min",
          kpi3Label: "Reservas IA / mes",
          kpi3Val: "418",
          mediaTitle: "Contenido compartido por el bot",
          mediaTags: ["Menú del día", "Carta PDF", "Eventos", "Promociones"],
        },
      },
    },
    ca: {
      eyebrow: "Plataforma tot en u",
      titleStart: "Tot el teu restaurant,",
      titleAccent: "sota control",
      subtitle:
        "Un sol sistema que connecta WhatsApp, trucades telefòniques, control de sala i dipòsits anti no-show.",
      zoomHint: "Ampliar",
      tabs: {
        bot: {
          label: "WhatsApp i Veu IA",
          headline: "Atén cada reserva a l'instant, 24/7",
          body: "El teu assistent conversacional entén llenguatge natural en diversos idiomes, consulta disponibilitat real i confirma taules per WhatsApp o telèfon sense interrompre el servei.",
          points: [
            "Respostes naturals en segons, fins i tot en hora punta o de matinada",
            "Confirmacions, modificacions i recordatoris automàtics",
            "Assistent telefònic de veu integrat al mateix horari",
          ],
          mockCallTitle: "Trucada entrant · Veu IA",
          mockCallSub: "«Taula per a 6 dissabte a les 21:00» → Confirmada T5",
          mockWaQ: "Hola! Em podeu passar la carta i reservar per a 4 demà a les 14:00?",
          mockWaA: "I tant! Aquí tens la carta digital 📄 i et confirmo taula per a 4 demà a les 14:00 (T3).",
          mockReminder: "Recordatori automàtic enviat 2h abans",
        },
        schedule: {
          label: "Horari i Sala",
          headline: "Totes les taules i torns d'una ullada",
          body: "Visualitza l'ocupació en temps real per franges horàries, diferencia interior i terrassa, i controla cada estat del servei en un clic.",
          points: [
            "Vista cronològica clara amb zones d'interior i terrassa",
            "Estats en directe: confirmada, client assegut, completada o pagament pendent",
            "Bloqueig ràpid de taules i gestió multi-restaurant",
          ],
          imageAlt: "Horari de reserves en temps real de Reserbot",
        },
        payments: {
          label: "Dipòsits Anti No-Show",
          headline: "Acaba amb les taules buides d'última hora",
          body: "Sol·licita automàticament un dipòsit amb targeta per a grups grans o dates clau. Si el client no apareix, el teu restaurant queda protegit.",
          points: [
            "Enllaç de pagament segur enviat automàticament per WhatsApp",
            "Control d'estat: pagat, pendent o alliberat automàticament",
            "Redueix els no-shows fins a un 80% sense trucades incòmodes",
          ],
          mockHeader: "Transaccions de dipòsit",
          mockBadge: "Protecció activa",
          mockRows: [
            { guest: "Família Puig · 8 pax", slot: "Dis 14:00", amount: "80 €", status: "Pagat" },
            { guest: "Elena V. · 6 pax", slot: "Dis 21:00", amount: "60 €", status: "Pagat" },
            { guest: "Grup Empresa · 10 pax", slot: "Diu 13:30", amount: "100 €", status: "Pendent" },
          ],
        },
        analytics: {
          label: "Analítica i Carta",
          headline: "Dades reals i carta sempre al dia",
          body: "Coneix la durada mitjana dels torns, identifica els clients més fidels i comparteix el menú del dia o promocions directament per WhatsApp.",
          points: [
            "Mètriques d'assistència, puntualitat i rotació de taules",
            "Historial CRM de clients freqüents i preferències",
            "Enviament automàtic de carta, menú del dia i esdeveniments per WhatsApp",
          ],
          kpi1Label: "Taxa d'assistència",
          kpi1Val: "96%",
          kpi2Label: "Durada mitjana",
          kpi2Val: "82 min",
          kpi3Label: "Reserves IA / mes",
          kpi3Val: "418",
          mediaTitle: "Contingut compartit pel bot",
          mediaTags: ["Menú del dia", "Carta PDF", "Esdeveniments", "Promocions"],
        },
      },
    },
    en: {
      eyebrow: "All-in-one platform",
      titleStart: "Your entire dining room,",
      titleAccent: "under control",
      subtitle:
        "One system connecting WhatsApp, phone calls, real-time table schedules, and anti no-show deposits.",
      zoomHint: "Expand",
      tabs: {
        bot: {
          label: "WhatsApp & Voice AI",
          headline: "Answer every booking instantly, 24/7",
          body: "Your conversational AI understands natural language across multiple languages, checks live availability, and confirms tables via WhatsApp or phone without interrupting service.",
          points: [
            "Natural replies in seconds, even during peak service or after hours",
            "Automated confirmations, reschedules, and smart reminders",
            "Voice phone assistant synced with the exact same schedule",
          ],
          mockCallTitle: "Incoming call · Voice AI",
          mockCallSub: "“Table for 6 on Saturday at 9 PM” → Confirmed T5",
          mockWaQ: "Hi! Could you send the menu and book for 4 tomorrow at 2:00 PM?",
          mockWaA: "Of course! Here's our digital menu 📄 and your table for 4 is confirmed tomorrow at 14:00 (T3).",
          mockReminder: "Smart reminder sent automatically 2h before",
        },
        schedule: {
          label: "Live Schedule",
          headline: "Every table and shift at a glance",
          body: "Track real-time occupancy across time slots, separate indoor and terrace seating, and update service statuses with one tap.",
          points: [
            "Clean timeline view with indoor and terrace zones",
            "Live statuses: confirmed, seated, completed, or pending payment",
            "One-click table blocking and multi-restaurant support",
          ],
          imageAlt: "Reserbot real-time reservation schedule",
        },
        payments: {
          label: "Anti No-Show Deposits",
          headline: "Put an end to empty last-minute tables",
          body: "Automatically request a card deposit for large groups or peak dates. Protect your revenue without awkward phone calls.",
          points: [
            "Secure payment link sent automatically inside WhatsApp",
            "Live status tracking: paid, pending, or auto-released",
            "Cut no-shows by up to 80% effortlessly",
          ],
          mockHeader: "Deposit transactions",
          mockBadge: "Protection active",
          mockRows: [
            { guest: "Puig Family · 8 pax", slot: "Sat 14:00", amount: "€80", status: "Paid" },
            { guest: "Elena V. · 6 pax", slot: "Sat 21:00", amount: "€60", status: "Paid" },
            { guest: "Corporate Team · 10 pax", slot: "Sun 13:30", amount: "€100", status: "Pending" },
          ],
        },
        analytics: {
          label: "Analytics & Menu",
          headline: "Real insights and always-fresh menus",
          body: "Track average dining duration, spot your most loyal guests, and let the bot share your daily menu or promotions on WhatsApp.",
          points: [
            "Attendance rate, punctuality, and table turnover metrics",
            "Guest CRM history with repeat visits and notes",
            "Automatic sharing of daily menus, PDFs, and special events",
          ],
          kpi1Label: "Attendance rate",
          kpi1Val: "96%",
          kpi2Label: "Avg. duration",
          kpi2Val: "82 min",
          kpi3Label: "AI bookings / mo",
          kpi3Val: "418",
          mediaTitle: "Content shared by your bot",
          mediaTags: ["Daily menu", "PDF Menu", "Events", "Promotions"],
        },
      },
    },
    it: {
      eyebrow: "Piattaforma tutto in uno",
      titleStart: "Tutto il tuo ristorante,",
      titleAccent: "sotto controllo",
      subtitle:
        "Un unico sistema che collega WhatsApp, chiamate telefoniche, controllo sala e depositi anti no-show.",
      zoomHint: "Ingrandisci",
      tabs: {
        bot: {
          label: "WhatsApp e Voce IA",
          headline: "Rispondi a ogni prenotazione all'istante, 24/7",
          body: "Il tuo assistente conversazionale capisce il linguaggio naturale in più lingue, verifica la disponibilità reale e conferma i tavoli su WhatsApp o telefono.",
          points: [
            "Risposte naturali in pochi secondi, anche nelle ore di punta",
            "Conferme, modifiche e promemoria automatici",
            "Assistente vocale telefonico sincronizzato sullo stesso orario",
          ],
          mockCallTitle: "Chiamata in arrivo · Voce IA",
          mockCallSub: "«Tavolo per 6 sabato alle 21:00» → Confermato T5",
          mockWaQ: "Ciao! Potete inviarmi il menù e prenotare per 4 domani alle 14:00?",
          mockWaA: "Certo! Ecco il menù digitale 📄 e confermo il tavolo per 4 domani alle 14:00 (T3).",
          mockReminder: "Promemoria automatico inviato 2h prima",
        },
        schedule: {
          label: "Orario e Sala",
          headline: "Tutti i tavoli e turni a colpo d'occhio",
          body: "Visualizza l'occupazione in tempo reale per fascia oraria, separa sala e terrazza e gestisci ogni stato del servizio con un clic.",
          points: [
            "Vista cronologica chiara con zone interne e terrazza",
            "Stati live: confermata, cliente seduto, completata o deposito pendente",
            "Blocco rapido dei tavoli e gestione multi-ristorante",
          ],
          imageAlt: "Orario prenotazioni in tempo reale Reserbot",
        },
        payments: {
          label: "Depositi Anti No-Show",
          headline: "Basta tavoli vuoti all'ultimo minuto",
          body: "Richiedi automaticamente un deposito con carta per gruppi grandi o date speciali. Proteggi il fatturato senza chiamate scomode.",
          points: [
            "Link di pagamento sicuro inviato automaticamente su WhatsApp",
            "Stato in tempo reale: pagato, in attesa o rilasciato",
            "Riduci i no-show fino all'80% senza sforzo",
          ],
          mockHeader: "Transazioni di deposito",
          mockBadge: "Protezione attiva",
          mockRows: [
            { guest: "Famiglia Puig · 8 pax", slot: "Sab 14:00", amount: "80 €", status: "Pagato" },
            { guest: "Elena V. · 6 pax", slot: "Sab 21:00", amount: "60 €", status: "Pagato" },
            { guest: "Gruppo Azienda · 10 pax", slot: "Dom 13:30", amount: "100 €", status: "In attesa" },
          ],
        },
        analytics: {
          label: "Analitica e Menù",
          headline: "Dati reali e menù sempre aggiornato",
          body: "Scopri la durata media dei turni, i clienti più fedeli e condividi il menù del giorno o le promozioni direttamente su WhatsApp.",
          points: [
            "Metriche di presenza, puntualità e rotazione tavoli",
            "CRM clienti frequenti con storico visite",
            "Invio automatico di menù del giorno, carta PDF ed eventi",
          ],
          kpi1Label: "Tasso di presenza",
          kpi1Val: "96%",
          kpi2Label: "Durata media",
          kpi2Val: "82 min",
          kpi3Label: "Prenotazioni IA / mese",
          kpi3Val: "418",
          mediaTitle: "Contenuti condivisi dal bot",
          mediaTags: ["Menù del giorno", "Carta PDF", "Eventi", "Promozioni"],
        },
      },
    },
  } as const;

  const t = copy[language];
  const current = t.tabs[activeTab];

  const tabItems: { id: TabId; icon: typeof MessageSquare; label: string }[] = [
    { id: "bot", icon: MessageSquare, label: t.tabs.bot.label },
    { id: "schedule", icon: CalendarClock, label: t.tabs.schedule.label },
    { id: "payments", icon: CreditCard, label: t.tabs.payments.label },
    { id: "analytics", icon: BarChart3, label: t.tabs.analytics.label },
  ];

  return (
    <section className="py-20 md:py-28 border-t border-border/60" id="features">
      <div className="container mx-auto">
        {/* Header */}
        <div className="max-w-2xl mb-12">
          <div className="inline-flex items-center gap-2 text-xs font-mono-ui uppercase tracking-widest text-primary font-semibold mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            {t.eyebrow}
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-foreground leading-[1.1]">
            {t.titleStart}{" "}
            <span className="text-primary">{t.titleAccent}</span>
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground mt-4 leading-relaxed">
            {t.subtitle}
          </p>
        </div>

        {/* Interactive Tab Bar */}
        <div
          className="flex items-center gap-2 overflow-x-auto pb-3 mb-8 no-scrollbar"
          role="tablist"
        >
          {tabItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(item.id)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-semibold whitespace-nowrap transition-all border ${
                  isActive
                    ? "bg-foreground text-background border-foreground shadow-soft"
                    : "bg-card text-muted-foreground border-border/80 hover:text-foreground hover:border-foreground/30"
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? "text-primary-light" : "text-primary"}`} />
                {item.label}
              </button>
            );
          })}
        </div>

        {/* Tab Showcase Panel */}
        <div className="rounded-3xl bg-card border border-border/90 shadow-soft p-6 sm:p-8 lg:p-10">
          <div className="grid lg:grid-cols-[0.9fr_1.2fr] gap-8 lg:gap-12 items-center">
            {/* Left: Description */}
            <div className="space-y-6">
              <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground leading-tight">
                {current.headline}
              </h3>
              <p className="text-base text-muted-foreground leading-relaxed">{current.body}</p>
              <ul className="space-y-3.5 pt-1">
                {current.points.map((point, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <span className="w-5 h-5 rounded-full bg-primary/12 text-primary flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3.5 h-3.5" />
                    </span>
                    <span className="text-sm sm:text-base text-foreground/90">{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right: Visual */}
            <div className="w-full">
              {activeTab === "bot" && (
                <div className="space-y-3.5">
                  {/* WhatsApp visual */}
                  <div className="rounded-2xl bg-[#ECE5DD] p-4 sm:p-5 border border-border/80 shadow-sm space-y-3">
                    <div className="flex justify-end">
                      <div className="max-w-[85%] rounded-2xl rounded-tr-sm bg-[#DCF8C6] px-4 py-2.5 text-sm text-[#111B21] shadow-sm">
                        <p>{t.tabs.bot.mockWaQ}</p>
                        <div className="flex justify-end items-center gap-1 mt-1 text-[10px] text-[#54656F]">
                          <span>19:42</span>
                          <CheckCheck className="w-3 h-3 text-[#34B7F1]" />
                        </div>
                      </div>
                    </div>
                    <div className="flex justify-start">
                      <div className="max-w-[88%] rounded-2xl rounded-tl-sm bg-white px-4 py-2.5 text-sm text-[#111B21] shadow-sm">
                        <p>{t.tabs.bot.mockWaA}</p>
                        <div className="flex justify-between items-center mt-1.5 text-[10px] text-[#54656F]">
                          <span className="font-mono-ui text-primary font-semibold">Reserbot IA</span>
                          <span>19:42</span>
                        </div>
                      </div>
                    </div>
                    <div className="text-center pt-1">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-white/80 px-3 py-1 text-[11px] font-medium text-[#075E54]">
                        <Check className="w-3 h-3" />
                        {t.tabs.bot.mockReminder}
                      </span>
                    </div>
                  </div>

                  {/* Voice AI card */}
                  <div className="rounded-2xl bg-background border border-border/80 p-4 flex items-center gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-primary/12 text-primary flex items-center justify-center shrink-0">
                      <PhoneCall className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs font-mono-ui uppercase tracking-wider text-primary font-semibold">
                        {t.tabs.bot.mockCallTitle}
                      </div>
                      <div className="text-sm font-medium text-foreground mt-0.5">
                        {t.tabs.bot.mockCallSub}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === "schedule" && (
                <ZoomableFrame
                  src={images.schedule}
                  alt={t.tabs.schedule.imageAlt}
                  zoomHint={t.zoomHint}
                />
              )}

              {activeTab === "payments" && (
                <div className="rounded-2xl bg-background border border-border/90 p-5 sm:p-6 shadow-sm space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <ShieldCheck className="w-5 h-5 text-primary" />
                      <span className="font-bold text-sm sm:text-base text-foreground">
                        {t.tabs.payments.mockHeader}
                      </span>
                    </div>
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/12 text-emerald-700 text-xs font-semibold">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                      {t.tabs.payments.mockBadge}
                    </span>
                  </div>

                  <div className="divide-y divide-border/70 rounded-xl bg-card border border-border/80 overflow-hidden">
                    {t.tabs.payments.mockRows.map((row, idx) => (
                      <div
                        key={idx}
                        className="flex items-center justify-between gap-3 px-4 py-3.5 text-sm"
                      >
                        <div className="min-w-0">
                          <div className="font-semibold text-foreground truncate">{row.guest}</div>
                          <div className="font-mono-ui text-xs text-muted-foreground">{row.slot}</div>
                        </div>
                        <div className="flex items-center gap-3 shrink-0">
                          <span className="font-mono-ui font-semibold text-foreground">
                            {row.amount}
                          </span>
                          <span
                            className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                              idx < 2
                                ? "bg-emerald-500/12 text-emerald-700"
                                : "bg-amber-500/15 text-amber-800"
                            }`}
                          >
                            {row.status}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === "analytics" && (
                <div className="space-y-4">
                  <div className="grid grid-cols-3 gap-3">
                    <div className="rounded-2xl bg-background border border-border/80 p-4">
                      <div className="text-xs text-muted-foreground">{t.tabs.analytics.kpi1Label}</div>
                      <div className="font-mono-ui text-2xl sm:text-3xl font-bold text-emerald-700 mt-1">
                        {t.tabs.analytics.kpi1Val}
                      </div>
                    </div>
                    <div className="rounded-2xl bg-background border border-border/80 p-4">
                      <div className="text-xs text-muted-foreground">{t.tabs.analytics.kpi2Label}</div>
                      <div className="font-mono-ui text-2xl sm:text-3xl font-bold text-foreground mt-1">
                        {t.tabs.analytics.kpi2Val}
                      </div>
                    </div>
                    <div className="rounded-2xl bg-background border border-border/80 p-4">
                      <div className="text-xs text-muted-foreground">{t.tabs.analytics.kpi3Label}</div>
                      <div className="font-mono-ui text-2xl sm:text-3xl font-bold text-primary mt-1">
                        {t.tabs.analytics.kpi3Val}
                      </div>
                    </div>
                  </div>

                  <div className="rounded-2xl bg-background border border-border/80 p-5 space-y-3">
                    <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
                      <FileText className="w-4 h-4 text-primary" />
                      {t.tabs.analytics.mediaTitle}
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {t.tabs.analytics.mediaTags.map((tag) => (
                        <span
                          key={tag}
                          className="px-3 py-1.5 rounded-full bg-card border border-border text-xs font-medium text-foreground shadow-sm"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;
