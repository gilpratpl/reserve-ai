import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { ExternalLink, User, Lock, Copy } from "lucide-react";
import { toast } from "sonner";
import { useLanguage } from "@/i18n/LanguageContext";

interface DemoModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const DEMO_URL = "https://reserbot.ndxai.eu";
const DEMO_EMAIL = "test@ndxai.eu";
const DEMO_PASSWORD = "test123456";

const DemoModal = ({ open, onOpenChange }: DemoModalProps) => {
  const { language } = useLanguage();

  const copy = {
    es: {
      title: "Prueba Reserbot en vivo",
      description:
        "Accede al entorno de prueba y explora el calendario, el plano de mesas y la configuración.",
      credentialsLabel: "Credenciales de acceso",
      userLabel: "Usuario",
      passwordLabel: "Contraseña",
      copyUserToast: "Usuario",
      copyPasswordToast: "Contraseña",
      cta: "Abrir entorno demo",
      note: "Se abrirá en una nueva pestaña. Usa las credenciales de arriba para iniciar sesión.",
    },
    en: {
      title: "Try Reserbot live",
      description:
        "Open our sandbox environment and explore the schedule, floor plan, and settings.",
      credentialsLabel: "Access credentials",
      userLabel: "User",
      passwordLabel: "Password",
      copyUserToast: "User",
      copyPasswordToast: "Password",
      cta: "Open demo environment",
      note: "Opens in a new tab. Use the credentials above to sign in.",
    },
    ca: {
      title: "Prova Reserbot en viu",
      description:
        "Accedeix a l'entorn de prova i explora l'horari, el plànol de taules i la configuració.",
      credentialsLabel: "Credencials d'accés",
      userLabel: "Usuari",
      passwordLabel: "Contrasenya",
      copyUserToast: "Usuari",
      copyPasswordToast: "Contrasenya",
      cta: "Obrir entorn demo",
      note: "S'obrirà en una pestanya nova. Utilitza les credencials de dalt per iniciar sessió.",
    },
    it: {
      title: "Prova Reserbot dal vivo",
      description:
        "Accedi all'ambiente di prova ed esplora orario, mappa tavoli e configurazione.",
      credentialsLabel: "Credenziali di accesso",
      userLabel: "Utente",
      passwordLabel: "Password",
      copyUserToast: "Utente",
      copyPasswordToast: "Password",
      cta: "Apri ambiente demo",
      note: "Si aprirà in una nuova scheda. Usa le credenziali qui sopra per accedere.",
    },
  } as const;

  const t = copy[language];

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    const messageByLang = {
      es: `${label} copiado al portapapeles`,
      en: `${label} copied to clipboard`,
      ca: `${label} copiat al porta-retalls`,
      it: `${label} copiato negli appunti`,
    } as const;
    toast.success(messageByLang[language]);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[460px] rounded-2xl">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold">{t.title}</DialogTitle>
          <DialogDescription className="text-sm sm:text-base">{t.description}</DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-2">
          <div className="p-4 rounded-2xl bg-background border border-border/80 space-y-3">
            <p className="text-[11px] font-mono-ui font-semibold text-muted-foreground uppercase tracking-wider">
              {t.credentialsLabel}
            </p>

            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                <User className="w-4 h-4 text-primary" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs text-muted-foreground">{t.userLabel}</p>
                <p className="font-mono-ui text-sm font-medium truncate">{DEMO_EMAIL}</p>
              </div>
              <Button
                variant="ghost"
                size="icon"
                className="shrink-0 h-8 w-8"
                onClick={() => copyToClipboard(DEMO_EMAIL, t.copyUserToast)}
              >
                <Copy className="w-3.5 h-3.5" />
              </Button>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                <Lock className="w-4 h-4 text-primary" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs text-muted-foreground">{t.passwordLabel}</p>
                <p className="font-mono-ui text-sm font-medium">{DEMO_PASSWORD}</p>
              </div>
              <Button
                variant="ghost"
                size="icon"
                className="shrink-0 h-8 w-8"
                onClick={() => copyToClipboard(DEMO_PASSWORD, t.copyPasswordToast)}
              >
                <Copy className="w-3.5 h-3.5" />
              </Button>
            </div>
          </div>

          <Button
            className="w-full rounded-full bg-primary hover:bg-primary-dark text-primary-foreground h-11 text-sm font-semibold shadow-soft"
            onClick={() => window.open(DEMO_URL, "_blank", "noopener,noreferrer")}
          >
            <ExternalLink className="w-4 h-4 mr-2" />
            {t.cta}
          </Button>

          <p className="text-xs text-center text-muted-foreground">{t.note}</p>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default DemoModal;
