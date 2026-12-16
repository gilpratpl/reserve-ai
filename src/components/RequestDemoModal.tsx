import { useEffect } from "react";
import { useForm, ValidationError } from "@formspree/react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { useLanguage } from "@/i18n/LanguageContext";
import { CheckCircle2, ExternalLink } from "lucide-react";
import { FORMSPREE_FORM_ID, trackMetaEvent } from "@/lib/analytics";

interface RequestDemoModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  selectedPlan?: string;
  onOpenLiveDemo?: () => void;
}

const copy = {
  es: {
    title: "Solicita tu demo personalizada",
    description: "Cuéntanos sobre tu restaurante y te contactamos en menos de 24h.",
    planPrefix: "Plan seleccionado:",
    name: "Tu nombre",
    restaurant: "Nombre del restaurante",
    email: "Correo electrónico",
    phone: "Teléfono o WhatsApp",
    message: "¿Cuántas mesas tienes o qué te gustaría automatizar?",
    submit: "Enviar solicitud",
    submitting: "Enviando...",
    successTitle: "¡Solicitud recibida!",
    successBody: "Te contactaremos muy pronto. Mientras tanto, puedes explorar el entorno de prueba.",
    openDemoBtn: "Explorar demo interactiva",
    errorGeneric: "No se pudo enviar el formulario. Inténtalo de nuevo o escríbenos por WhatsApp.",
  },
  ca: {
    title: "Sol·licita la teva demo personalitzada",
    description: "Explica'ns el teu restaurant i et contactem en menys de 24h.",
    planPrefix: "Pla seleccionat:",
    name: "El teu nom",
    restaurant: "Nom del restaurant",
    email: "Correu electrònic",
    phone: "Telèfon o WhatsApp",
    message: "Quantes taules tens o què t'agradaria automatitzar?",
    submit: "Enviar sol·licitud",
    submitting: "Enviant...",
    successTitle: "Sol·licitud rebuda!",
    successBody: "Et contactarem ben aviat. Mentrestant, pots explorar l'entorn de prova.",
    openDemoBtn: "Explorar demo interactiva",
    errorGeneric: "No s'ha pogut enviar el formulari. Torna-ho a provar o escriu-nos per WhatsApp.",
  },
  en: {
    title: "Book your personalized demo",
    description: "Tell us about your restaurant and we'll get back to you within 24h.",
    planPrefix: "Selected plan:",
    name: "Your name",
    restaurant: "Restaurant name",
    email: "Email address",
    phone: "Phone or WhatsApp",
    message: "How many tables do you have or what would you like to automate?",
    submit: "Send request",
    submitting: "Sending...",
    successTitle: "Request received!",
    successBody: "We'll reach out shortly. In the meantime, feel free to explore the live sandbox.",
    openDemoBtn: "Explore live demo",
    errorGeneric: "Could not send your request. Please try again or reach us on WhatsApp.",
  },
  it: {
    title: "Richiedi la tua demo personalizzata",
    description: "Raccontaci del tuo ristorante e ti contatteremo entro 24h.",
    planPrefix: "Piano selezionato:",
    name: "Il tuo nome",
    restaurant: "Nome del ristorante",
    email: "Email",
    phone: "Telefono o WhatsApp",
    message: "Quanti tavoli hai o cosa vorresti automatizzare?",
    submit: "Invia richiesta",
    submitting: "Invio in corso...",
    successTitle: "Richiesta ricevuta!",
    successBody: "Ti contatteremo presto. Nel frattempo puoi esplorare la demo dal vivo.",
    openDemoBtn: "Esplora la demo live",
    errorGeneric: "Impossibile inviare il modulo. Riprova o scrivici su WhatsApp.",
  },
} as const;

const inputClass =
  "w-full rounded-xl border border-input bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-colors";

const RequestDemoModal = ({
  open,
  onOpenChange,
  selectedPlan,
  onOpenLiveDemo,
}: RequestDemoModalProps) => {
  const { language } = useLanguage();
  const t = copy[language];
  const [state, handleSubmit] = useForm(FORMSPREE_FORM_ID);

  useEffect(() => {
    if (state.succeeded) {
      trackMetaEvent("Lead", {
        content_name: selectedPlan || "Demo Modal",
        language,
      });
    }
  }, [state.succeeded, selectedPlan, language]);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md rounded-2xl">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold">{t.title}</DialogTitle>
          <DialogDescription className="text-sm sm:text-base">{t.description}</DialogDescription>
        </DialogHeader>

        {selectedPlan && !state.succeeded && (
          <div className="inline-flex items-center gap-1.5 text-xs font-medium bg-primary/10 text-primary px-3 py-1.5 rounded-full self-start">
            <span>{t.planPrefix}</span>
            <strong className="font-semibold">{selectedPlan}</strong>
          </div>
        )}

        {state.succeeded ? (
          <div className="flex flex-col items-center gap-4 py-6 text-center">
            <div className="w-14 h-14 rounded-full bg-emerald-500/12 text-emerald-700 flex items-center justify-center">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <div className="space-y-1.5">
              <h4 className="text-lg font-bold text-foreground">{t.successTitle}</h4>
              <p className="text-sm text-muted-foreground">{t.successBody}</p>
            </div>
            {onOpenLiveDemo && (
              <Button
                className="w-full rounded-full bg-primary hover:bg-primary-dark text-primary-foreground h-11 font-semibold"
                onClick={() => {
                  onOpenChange(false);
                  onOpenLiveDemo();
                }}
              >
                <ExternalLink className="w-4 h-4 mr-2" />
                {t.openDemoBtn}
              </Button>
            )}
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-3.5 pt-1">
            <input type="hidden" name="source" value="Reserbot Landing · Modal Demo" />
            <input type="hidden" name="plan" value={selectedPlan || "General"} />
            <input type="hidden" name="language" value={language} />

            <div>
              <input className={inputClass} type="text" name="name" placeholder={t.name} required />
              <ValidationError field="name" errors={state.errors} className="text-xs text-destructive mt-1" />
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

            <div className="grid sm:grid-cols-2 gap-3">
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
                <input className={inputClass} type="tel" name="phone" placeholder={t.phone} required />
              </div>
            </div>

            <div>
              <textarea
                className={`${inputClass} min-h-[84px] resize-none`}
                name="message"
                placeholder={t.message}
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
              disabled={state.submitting}
              className="w-full rounded-full bg-primary hover:bg-primary-dark text-primary-foreground h-11 text-sm font-semibold shadow-soft"
            >
              {state.submitting ? t.submitting : t.submit}
            </Button>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default RequestDemoModal;
