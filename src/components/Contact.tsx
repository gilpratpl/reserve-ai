import { useEffect } from "react";
import { useForm, ValidationError } from "@formspree/react";
import { Button } from "@/components/ui/button";
import { CheckCircle2, Clock, Mail, MapPin, MessageCircle, Phone, Send } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";
import {
  CONTACT_EMAIL,
  CONTACT_PHONE_DISPLAY,
  CONTACT_PHONE_RAW,
  FORMSPREE_FORM_ID,
  getWhatsAppUrl,
  trackMetaEvent,
} from "@/lib/analytics";

const inputClass =
  "w-full rounded-xl border border-input bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-colors";

const Contact = () => {
  const { language } = useLanguage();
  const [state, handleSubmit] = useForm(FORMSPREE_FORM_ID);

  const copy = {
    es: {
      eyebrow: "Contacto directo",
      titleStart: "¿Hablamos de tu",
      titleAccent: "restaurante?",
      subtitle:
        "Escríbenos por WhatsApp o rellena el formulario y te responderemos en menos de 24 horas.",
      waCardTitle: "Respuesta rápida por WhatsApp",
      waCardBody: "Escríbenos directamente y resuelve cualquier duda al momento.",
      waButton: "Abrir WhatsApp",
      emailLabel: "Email",
      phoneLabel: "Teléfono",
      officeLabel: "Oficina",
      officeLocation: "Vic, Barcelona · Neural Dynamics AI (NDXai)",
      scheduleLabel: "Horario",
      scheduleValue: "Lun–Vie 9:00–18:00 · Sáb 10:00–14:00",
      formTitle: "Envíanos un mensaje",
      formSubtitle: "Llega directamente a nuestro equipo.",
      name: "Tu nombre",
      restaurant: "Nombre del restaurante",
      email: "Correo electrónico",
      phone: "Teléfono o WhatsApp",
      message: "Cuéntanos qué necesitas (mesas, turnos, WhatsApp, llamadas...)",
      submit: "Enviar mensaje",
      submitting: "Enviando...",
      successTitle: "¡Mensaje enviado!",
      successBody: "Gracias por escribirnos. Te responderemos lo antes posible.",
      errorGeneric: "Ha ocurrido un error al enviar. Puedes escribirnos directamente por WhatsApp.",
    },
    ca: {
      eyebrow: "Contacte directe",
      titleStart: "Parlem del teu",
      titleAccent: "restaurant?",
      subtitle:
        "Escriu-nos per WhatsApp o omple el formulari i et respondrem en menys de 24 hores.",
      waCardTitle: "Resposta ràpida per WhatsApp",
      waCardBody: "Escriu-nos directament i resol qualsevol dubte al moment.",
      waButton: "Obrir WhatsApp",
      emailLabel: "Correu",
      phoneLabel: "Telèfon",
      officeLabel: "Oficina",
      officeLocation: "Vic, Barcelona · Neural Dynamics AI (NDXai)",
      scheduleLabel: "Horari",
      scheduleValue: "Dl–Dv 9:00–18:00 · Ds 10:00–14:00",
      formTitle: "Envia'ns un missatge",
      formSubtitle: "Arriba directament al nostre equip.",
      name: "El teu nom",
      restaurant: "Nom del restaurant",
      email: "Correu electrònic",
      phone: "Telèfon o WhatsApp",
      message: "Explica'ns què necessites (taules, torns, WhatsApp, trucades...)",
      submit: "Enviar missatge",
      submitting: "Enviant...",
      successTitle: "Missatge enviat!",
      successBody: "Gràcies per escriure'ns. Et respondrem tan aviat com puguem.",
      errorGeneric: "Hi ha hagut un error en enviar. Pots escriure'ns directament per WhatsApp.",
    },
    en: {
      eyebrow: "Direct contact",
      titleStart: "Let's talk about your",
      titleAccent: "restaurant",
      subtitle: "Message us on WhatsApp or fill out the form and we'll get back to you within 24h.",
      waCardTitle: "Fast reply on WhatsApp",
      waCardBody: "Message our team directly and get your questions answered right away.",
      waButton: "Open WhatsApp",
      emailLabel: "Email",
      phoneLabel: "Phone",
      officeLabel: "Office",
      officeLocation: "Vic, Barcelona · Neural Dynamics AI (NDXai)",
      scheduleLabel: "Hours",
      scheduleValue: "Mon–Fri 9:00–18:00 · Sat 10:00–14:00",
      formTitle: "Send us a message",
      formSubtitle: "Goes straight to our team.",
      name: "Your name",
      restaurant: "Restaurant name",
      email: "Email address",
      phone: "Phone or WhatsApp",
      message: "Tell us what you need (tables, shifts, WhatsApp, voice bot...)",
      submit: "Send message",
      submitting: "Sending...",
      successTitle: "Message sent!",
      successBody: "Thanks for reaching out. We'll reply as soon as possible.",
      errorGeneric: "Something went wrong. Feel free to reach us directly on WhatsApp.",
    },
    it: {
      eyebrow: "Contatto diretto",
      titleStart: "Parliamo del tuo",
      titleAccent: "ristorante?",
      subtitle:
        "Scrivici su WhatsApp o compila il modulo e ti risponderemo entro 24 ore.",
      waCardTitle: "Risposta rapida su WhatsApp",
      waCardBody: "Scrivici direttamente e risolvi subito qualsiasi dubbio.",
      waButton: "Apri WhatsApp",
      emailLabel: "Email",
      phoneLabel: "Telefono",
      officeLabel: "Ufficio",
      officeLocation: "Vic, Barcellona · Neural Dynamics AI (NDXai)",
      scheduleLabel: "Orari",
      scheduleValue: "Lun–Ven 9:00–18:00 · Sab 10:00–14:00",
      formTitle: "Inviaci un messaggio",
      formSubtitle: "Arriva direttamente al nostro team.",
      name: "Il tuo nome",
      restaurant: "Nome del ristorante",
      email: "Email",
      phone: "Telefono o WhatsApp",
      message: "Raccontaci di cosa hai bisogno (tavoli, turni, WhatsApp, chiamate...)",
      submit: "Invia messaggio",
      submitting: "Invio in corso...",
      successTitle: "Messaggio inviato!",
      successBody: "Grazie per averci scritto. Ti risponderemo al più presto.",
      errorGeneric: "Si è verificato un errore. Puoi scriverci direttamente su WhatsApp.",
    },
  } as const;

  const t = copy[language];

  useEffect(() => {
    if (state.succeeded) {
      trackMetaEvent("Lead", { content_name: "Contact Form", language });
    }
  }, [state.succeeded, language]);

  return (
    <section className="py-20 md:py-28 border-t border-border/60" id="contact">
      <div className="container mx-auto">
        <div className="max-w-2xl mb-14">
          <div className="text-xs font-mono-ui uppercase tracking-widest text-primary font-semibold mb-3">
            {t.eyebrow}
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-foreground leading-[1.1]">
            {t.titleStart}{" "}
            <span className="text-primary">{t.titleAccent}</span>
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground mt-4">{t.subtitle}</p>
        </div>

        <div className="grid lg:grid-cols-[0.95fr_1.15fr] gap-8 items-start">
          {/* Left: Direct Channels */}
          <div className="space-y-5">
            {/* Highlighted WhatsApp Card */}
            <div className="rounded-3xl bg-[#0B4F43] text-white p-6 sm:p-7 shadow-soft space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-2xl bg-white/15 flex items-center justify-center shrink-0">
                  <MessageCircle className="w-6 h-6 text-emerald-300" />
                </div>
                <div>
                  <h3 className="text-lg font-bold">{t.waCardTitle}</h3>
                  <p className="text-xs font-mono-ui text-emerald-200">{CONTACT_PHONE_DISPLAY}</p>
                </div>
              </div>
              <p className="text-sm text-white/80 leading-relaxed">{t.waCardBody}</p>
              <a
                href={getWhatsAppUrl(language)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackMetaEvent("Contact", { channel: "whatsapp_section" })}
                className="inline-block w-full"
              >
                <Button
                  size="lg"
                  className="w-full h-11 rounded-full bg-emerald-400 hover:bg-emerald-300 text-[#072F28] font-bold"
                >
                  <MessageCircle className="w-4 h-4 mr-2" />
                  {t.waButton}
                </Button>
              </a>
            </div>

            {/* Compact Contact Details */}
            <div className="rounded-3xl bg-card border border-border/90 p-6 shadow-soft space-y-4">
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                onClick={() => trackMetaEvent("Contact", { channel: "email" })}
                className="flex items-center gap-3.5 group"
              >
                <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs text-muted-foreground">{t.emailLabel}</div>
                  <div className="text-sm font-semibold text-foreground group-hover:text-primary transition-colors">
                    {CONTACT_EMAIL}
                  </div>
                </div>
              </a>

              <a
                href={`tel:+${CONTACT_PHONE_RAW}`}
                onClick={() => trackMetaEvent("Contact", { channel: "phone" })}
                className="flex items-center gap-3.5 group"
              >
                <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs text-muted-foreground">{t.phoneLabel}</div>
                  <div className="text-sm font-semibold text-foreground group-hover:text-primary transition-colors">
                    {CONTACT_PHONE_DISPLAY}
                  </div>
                </div>
              </a>

              <div className="flex items-center gap-3.5 pt-2 border-t border-border/70">
                <div className="w-10 h-10 rounded-xl bg-secondary text-foreground/70 flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs text-muted-foreground">{t.officeLabel}</div>
                  <div className="text-sm font-medium text-foreground">{t.officeLocation}</div>
                </div>
              </div>

              <div className="flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-secondary text-foreground/70 flex items-center justify-center shrink-0">
                  <Clock className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs text-muted-foreground">{t.scheduleLabel}</div>
                  <div className="text-sm font-medium text-foreground">{t.scheduleValue}</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Integrated Contact Form */}
          <div className="rounded-3xl bg-card border border-border/90 p-6 sm:p-8 shadow-soft">
            <div className="mb-6">
              <h3 className="text-xl font-bold text-foreground">{t.formTitle}</h3>
              <p className="text-sm text-muted-foreground mt-1">{t.formSubtitle}</p>
            </div>

            {state.succeeded ? (
              <div className="flex flex-col items-center justify-center text-center py-12 space-y-3">
                <div className="w-14 h-14 rounded-full bg-emerald-500/12 text-emerald-700 flex items-center justify-center">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h4 className="text-xl font-bold text-foreground">{t.successTitle}</h4>
                <p className="text-sm text-muted-foreground max-w-sm">{t.successBody}</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <input type="hidden" name="source" value="Reserbot Landing · Contact Form" />
                <input type="hidden" name="language" value={language} />

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <input
                      className={inputClass}
                      type="text"
                      name="name"
                      placeholder={t.name}
                      required
                    />
                    <ValidationError
                      field="name"
                      errors={state.errors}
                      className="text-xs text-destructive mt-1"
                    />
                  </div>
                  <div>
                    <input
                      className={inputClass}
                      type="text"
                      name="restaurant"
                      placeholder={t.restaurant}
                      required
                    />
                    <ValidationError
                      field="restaurant"
                      errors={state.errors}
                      className="text-xs text-destructive mt-1"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <input
                      className={inputClass}
                      type="email"
                      name="email"
                      placeholder={t.email}
                      required
                    />
                    <ValidationError
                      field="email"
                      errors={state.errors}
                      className="text-xs text-destructive mt-1"
                    />
                  </div>
                  <div>
                    <input
                      className={inputClass}
                      type="tel"
                      name="phone"
                      placeholder={t.phone}
                      required
                    />
                  </div>
                </div>

                <div>
                  <textarea
                    className={`${inputClass} min-h-[120px] resize-none`}
                    name="message"
                    placeholder={t.message}
                    required
                  />
                  <ValidationError
                    field="message"
                    errors={state.errors}
                    className="text-xs text-destructive mt-1"
                  />
                </div>

                {state.errors && state.errors.getFormErrors().length > 0 && (
                  <p className="text-xs text-destructive">{t.errorGeneric}</p>
                )}

                <Button
                  type="submit"
                  size="lg"
                  disabled={state.submitting}
                  className="w-full h-12 rounded-full bg-primary hover:bg-primary-dark text-primary-foreground font-semibold text-base shadow-soft"
                >
                  <Send className="w-4 h-4 mr-2" />
                  {state.submitting ? t.submitting : t.submit}
                </Button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
