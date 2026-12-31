import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { useLanguage, type Language } from "@/i18n/LanguageContext";

export type LegalDocId = "privacy" | "terms" | "notice";

interface LegalSection {
  title: string;
  body: string[];
}

interface LegalDoc {
  title: string;
  updated: string;
  intro: string;
  sections: LegalSection[];
}

interface LegalBundle {
  backLabel: string;
  updatedLabel: string;
  identityTitle: string;
  identityRows: { label: string; value: string }[];
  docs: Record<LegalDocId, LegalDoc>;
}

const UPDATED_DATE = "2026-12-31";

const CONTENT: Record<Language, LegalBundle> = {
  es: {
    backLabel: "Volver al inicio",
    updatedLabel: "Última actualización",
    identityTitle: "Datos identificativos del titular",
    identityRows: [
      { label: "Titular", value: "Neural Dynamics AI S.L. (NDXai)" },
      { label: "NIF", value: "B23958945" },
      { label: "Domicilio social y fiscal", value: "08519 Tavèrnoles, Barcelona, España" },
      { label: "Oficina", value: "Carrer Assemblea de Catalunya 9, 08500 Vic, Barcelona, España" },
      { label: "Correo electrónico", value: "info@ndxai.eu" },
      { label: "Teléfono", value: "+34 651 590 000" },
      { label: "Web corporativa", value: "https://ndxai.eu" },
    ],
    docs: {
      privacy: {
        title: "Política de privacidad",
        updated: UPDATED_DATE,
        intro:
          "Esta política explica cómo Neural Dynamics AI S.L. (NDXai) trata los datos personales recabados a través de infobot.ndxai.eu y en la prestación de la plataforma Reserbot para restaurantes.",
        sections: [
          {
            title: "1. Responsable y encargado del tratamiento",
            body: [
              "Respecto a los datos de visitantes, formularios de contacto y solicitudes de demo en infobot.ndxai.eu, el responsable del tratamiento es Neural Dynamics AI S.L.",
              "Cuando un restaurante utiliza Reserbot para gestionar reservas de sus clientes finales (por WhatsApp, teléfono o widget web), el restaurante es el responsable del tratamiento de los datos de sus comensales y Neural Dynamics AI S.L. actúa como encargado del tratamiento conforme al art. 28 del RGPD.",
            ],
          },
          {
            title: "2. Datos que tratamos y finalidades",
            body: [
              "Contacto y demos: nombre, nombre del restaurante, correo electrónico, teléfono y mensaje para responder consultas y preparar demos o propuestas comerciales.",
              "Gestión de reservas (por cuenta del restaurante): nombre, teléfono, fecha/hora, número de comensales, preferencias o notas de la reserva y comunicaciones asociadas por WhatsApp, teléfono o correo.",
              "Depósitos anti no-show: cuando el restaurante activa depósitos, el pago se procesa directamente a través de Stripe. Reserbot no almacena datos completos de tarjetas bancarias.",
            ],
          },
          {
            title: "3. Base jurídica",
            body: [
              "La ejecución de medidas precontractuales o del contrato (art. 6.1.b RGPD), el interés legítimo en atender consultas profesionales (art. 6.1.f RGPD), el cumplimiento de obligaciones legales (art. 6.1.c RGPD) y, en su caso, el consentimiento del interesado (art. 6.1.a RGPD).",
            ],
          },
          {
            title: "4. Proveedores y transferencias",
            body: [
              "No vendemos datos personales. Para operar el servicio utilizamos proveedores tecnológicos con garantías adecuadas: Amazon Web Services (infraestructura en la UE, eu-central-1), Twilio / Meta WhatsApp Business (mensajería y voz), Stripe (procesamiento de pagos) y proveedores de IA conversacional. Algunos proveedores pueden tratar datos fuera del EEE al amparo de cláusulas contractuales tipo o decisiones de adecuación.",
            ],
          },
          {
            title: "5. Conservación y derechos",
            body: [
              "Conservamos los datos durante el tiempo necesario para cumplir la finalidad para la que se recabaron y las obligaciones legales aplicables.",
              "Puedes ejercer tus derechos de acceso, rectificación, supresión, oposición, limitación y portabilidad escribiendo a info@ndxai.eu. También puedes reclamar ante la Agencia Española de Protección de Datos (www.aepd.es).",
            ],
          },
        ],
      },
      terms: {
        title: "Condiciones de uso",
        updated: UPDATED_DATE,
        intro:
          "Las presentes condiciones regulan el acceso a infobot.ndxai.eu y el uso general de la plataforma Reserbot desarrollada por Neural Dynamics AI S.L.",
        sections: [
          {
            title: "1. Objeto del servicio",
            body: [
              "Reserbot es una plataforma SaaS de gestión y automatización de reservas para restaurantes mediante WhatsApp, telefonía con IA, widget web y panel de control de sala.",
              "La información publicada en infobot.ndxai.eu tiene carácter informativo. Las condiciones económicas y de servicio concretas de cada restaurante se formalizan en su propuesta o suscripción.",
            ],
          },
          {
            title: "2. Comunicaciones por WhatsApp y voz",
            body: [
              "Los restaurantes que utilizan Reserbot deben contar con base legítima para comunicarse con sus clientes y respetar las políticas de WhatsApp Business y las solicitudes de baja (por ejemplo, respondiendo STOP o BAJA).",
            ],
          },
          {
            title: "3. Depósitos y cancelaciones",
            body: [
              "Cuando un restaurante solicita un depósito para confirmar una reserva, el cobro se realiza a través de la cuenta Stripe conectada del propio restaurante y se rige por la política de cancelación y reembolso comunicada antes del pago.",
            ],
          },
          {
            title: "4. Uso lícito y responsabilidad",
            body: [
              "El usuario se compromete a hacer un uso lícito del sitio web y de la plataforma. Neural Dynamics AI S.L. trabaja para mantener el servicio disponible y actualizado, sin garantizar la ausencia absoluta de interrupciones ajenas a su control (como incidencias de operadores de telecomunicaciones, Meta/WhatsApp o pasarelas de pago).",
            ],
          },
        ],
      },
      notice: {
        title: "Aviso legal",
        updated: UPDATED_DATE,
        intro:
          "En cumplimiento de la Ley 34/2002, de 11 de julio, de servicios de la sociedad de la información y de comercio electrónico (LSSI-CE), se facilitan los datos identificativos del titular de infobot.ndxai.eu.",
        sections: [
          {
            title: "Propiedad intelectual e industrial",
            body: [
              "Todos los contenidos, textos, diseños, logotipos, vídeos y código fuente de infobot.ndxai.eu y Reserbot pertenecen a Neural Dynamics AI S.L. o se utilizan con licencia. Queda prohibida su reproducción o uso comercial sin autorización previa.",
            ],
          },
          {
            title: "Enlaces a terceros",
            body: [
              "Este sitio web puede contener enlaces a sitios de terceros (como restaurantes clientes o proveedores). Neural Dynamics AI S.L. no asume responsabilidad sobre sus contenidos o políticas.",
            ],
          },
          {
            title: "Legislación aplicable",
            body: [
              "Este aviso legal se rige por la legislación española. Para cualquier controversia serán competentes los juzgados y tribunales que correspondan conforme a la normativa vigente.",
            ],
          },
        ],
      },
    },
  },
  ca: {
    backLabel: "Tornar a l'inici",
    updatedLabel: "Darrera actualització",
    identityTitle: "Dades identificatives del titular",
    identityRows: [
      { label: "Titular", value: "Neural Dynamics AI S.L. (NDXai)" },
      { label: "NIF", value: "B23958945" },
      { label: "Domicili social i fiscal", value: "08519 Tavèrnoles, Barcelona, Espanya" },
      { label: "Oficina", value: "Carrer Assemblea de Catalunya 9, 08500 Vic, Barcelona, Espanya" },
      { label: "Correu electrònic", value: "info@ndxai.eu" },
      { label: "Telèfon", value: "+34 651 590 000" },
      { label: "Web corporativa", value: "https://ndxai.eu" },
    ],
    docs: {
      privacy: {
        title: "Política de privacitat",
        updated: UPDATED_DATE,
        intro:
          "Aquesta política explica com Neural Dynamics AI S.L. (NDXai) tracta les dades personals recollides a través d'infobot.ndxai.eu i en la prestació de la plataforma Reserbot per a restaurants.",
        sections: [
          {
            title: "1. Responsable i encarregat del tractament",
            body: [
              "Pel que fa a les dades de visitants, formularis de contacte i sol·licituds de demo a infobot.ndxai.eu, el responsable del tractament és Neural Dynamics AI S.L.",
              "Quan un restaurant utilitza Reserbot per gestionar reserves dels seus clients finals (per WhatsApp, telèfon o widget web), el restaurant és el responsable del tractament de les dades dels seus comensals i Neural Dynamics AI S.L. actua com a encarregat del tractament segons l'art. 28 del RGPD.",
            ],
          },
          {
            title: "2. Dades que tractem i finalitats",
            body: [
              "Contacte i demos: nom, nom del restaurant, correu electrònic, telèfon i missatge per respondre consultes i preparar demos o propostes comercials.",
              "Gestió de reserves (per compte del restaurant): nom, telèfon, data/hora, nombre de comensals, preferències o notes de la reserva i comunicacions associades per WhatsApp, telèfon o correu.",
              "Dipòsits anti no-show: quan el restaurant activa dipòsits, el pagament es processa directament a través de Stripe. Reserbot no emmagatzema dades completes de targetes bancàries.",
            ],
          },
          {
            title: "3. Base jurídica",
            body: [
              "L'execució de mesures precontractuals o del contracte (art. 6.1.b RGPD), l'interès legítim a atendre consultes professionals (art. 6.1.f RGPD), el compliment d'obligacions legals (art. 6.1.c RGPD) i, si escau, el consentiment de la persona interessada (art. 6.1.a RGPD).",
            ],
          },
          {
            title: "4. Proveïdors i transferències",
            body: [
              "No venem dades personals. Per operar el servei fem servir proveïdors tecnològics amb garanties adequades: Amazon Web Services (infraestructura a la UE, eu-central-1), Twilio / Meta WhatsApp Business (missatgeria i veu), Stripe (processament de pagaments) i proveïdors d'IA conversacional. Alguns proveïdors poden tractar dades fora de l'EEE a l'empara de clàusules contractuals tipus o decisions d'adequació.",
            ],
          },
          {
            title: "5. Conservació i drets",
            body: [
              "Conservem les dades durant el temps necessari per complir la finalitat per a la qual es van recollir i les obligacions legals aplicables.",
              "Pots exercir els teus drets d'accés, rectificació, supressió, oposició, limitació i portabilitat escrivint a info@ndxai.eu. També pots presentar una reclamació davant l'Agència Espanyola de Protecció de Dades (www.aepd.es).",
            ],
          },
        ],
      },
      terms: {
        title: "Condicions d'ús",
        updated: UPDATED_DATE,
        intro:
          "Aquestes condicions regulen l'accés a infobot.ndxai.eu i l'ús general de la plataforma Reserbot desenvolupada per Neural Dynamics AI S.L.",
        sections: [
          {
            title: "1. Objecte del servei",
            body: [
              "Reserbot és una plataforma SaaS de gestió i automatització de reserves per a restaurants mitjançant WhatsApp, telefonia amb IA, widget web i panell de control de sala.",
              "La informació publicada a infobot.ndxai.eu té caràcter informatiu. Les condicions econòmiques i de servei concretes de cada restaurant es formalitzen a la seva proposta o subscripció.",
            ],
          },
          {
            title: "2. Comunicacions per WhatsApp i veu",
            body: [
              "Els restaurants que utilitzen Reserbot han de disposar de base legítima per comunicar-se amb els seus clients i respectar les polítiques de WhatsApp Business i les sol·licituds de baixa (per exemple, responent BAIXA o STOP).",
            ],
          },
          {
            title: "3. Dipòsits i cancel·lacions",
            body: [
              "Quan un restaurant sol·licita un dipòsit per confirmar una reserva, el cobrament es fa a través del compte Stripe connectat del mateix restaurant i es regeix per la política de cancel·lació i reemborsament comunicada abans del pagament.",
            ],
          },
          {
            title: "4. Ús lícit i responsabilitat",
            body: [
              "L'usuari es compromet a fer un ús lícit del web i de la plataforma. Neural Dynamics AI S.L. treballa per mantenir el servei disponible i actualitzat, sense garantir l'absència absoluta d'interrupcions alienes al seu control (com incidències d'operadors de telecomunicacions, Meta/WhatsApp o passarel·les de pagament).",
            ],
          },
        ],
      },
      notice: {
        title: "Avís legal",
        updated: UPDATED_DATE,
        intro:
          "En compliment de la Llei 34/2002, d'11 de juliol, de serveis de la societat de la informació i de comerç electrònic (LSSI-CE), s'informa de les dades identificatives del titular d'infobot.ndxai.eu.",
        sections: [
          {
            title: "Propietat intel·lectual i industrial",
            body: [
              "Tots els continguts, textos, dissenys, logotips, vídeos i codi font d'infobot.ndxai.eu i Reserbot pertanyen a Neural Dynamics AI S.L. o s'utilitzen amb llicència. Se'n prohibeix la reproducció o l'ús comercial sense autorització prèvia.",
            ],
          },
          {
            title: "Enllaços a tercers",
            body: [
              "Aquest web pot contenir enllaços a llocs de tercers (com restaurants clients o proveïdors). Neural Dynamics AI S.L. no es fa responsable dels seus continguts ni de les seves polítiques.",
            ],
          },
          {
            title: "Legislació aplicable",
            body: [
              "Aquest avís legal es regeix per la legislació espanyola. Per a qualsevol controvèrsia seran competents els jutjats i tribunals que corresponguin d'acord amb la normativa vigent.",
            ],
          },
        ],
      },
    },
  },
  en: {
    backLabel: "Back to home",
    updatedLabel: "Last updated",
    identityTitle: "Company information",
    identityRows: [
      { label: "Legal entity", value: "Neural Dynamics AI S.L. (NDXai)" },
      { label: "Tax ID (NIF)", value: "B23958945" },
      { label: "Registered & fiscal address", value: "08519 Tavèrnoles, Barcelona, Spain" },
      { label: "Office", value: "Carrer Assemblea de Catalunya 9, 08500 Vic, Barcelona, Spain" },
      { label: "Email", value: "info@ndxai.eu" },
      { label: "Phone", value: "+34 651 590 000" },
      { label: "Corporate website", value: "https://ndxai.eu" },
    ],
    docs: {
      privacy: {
        title: "Privacy Policy",
        updated: UPDATED_DATE,
        intro:
          "This policy explains how Neural Dynamics AI S.L. (NDXai) processes personal data collected via infobot.ndxai.eu and while providing the Reserbot restaurant reservation platform.",
        sections: [
          {
            title: "1. Data controller and processor",
            body: [
              "For website visitors, contact forms, and demo requests on infobot.ndxai.eu, the data controller is Neural Dynamics AI S.L.",
              "When a restaurant uses Reserbot to manage guest bookings (via WhatsApp, phone, or web widget), the restaurant is the data controller for its guests and Neural Dynamics AI S.L. acts as data processor under Article 28 GDPR.",
            ],
          },
          {
            title: "2. Data processed and purposes",
            body: [
              "Contact & demos: name, restaurant name, email, phone number, and message to answer inquiries and prepare demos or proposals.",
              "Reservation handling (on behalf of the restaurant): guest name, phone number, booking date/time, party size, notes, and related WhatsApp, voice, or email notifications.",
              "Anti no-show deposits: when enabled by the restaurant, payments are processed directly via Stripe. Reserbot does not store full payment card details.",
            ],
          },
          {
            title: "3. Legal basis",
            body: [
              "Pre-contractual or contractual necessity (Art. 6.1.b GDPR), legitimate interest in answering business inquiries (Art. 6.1.f GDPR), legal compliance (Art. 6.1.c GDPR), and consent where applicable (Art. 6.1.a GDPR).",
            ],
          },
          {
            title: "4. Subprocessors and transfers",
            body: [
              "We do not sell personal data. We rely on trusted providers including Amazon Web Services (EU eu-central-1), Twilio / Meta WhatsApp Business (messaging and voice), Stripe (payments), and conversational AI providers, subject to appropriate GDPR safeguards.",
            ],
          },
          {
            title: "5. Retention and rights",
            body: [
              "We retain personal data only as long as needed for the stated purposes and legal obligations.",
              "You may exercise your GDPR rights (access, rectification, erasure, objection, restriction, portability) by emailing info@ndxai.eu, and you may lodge a complaint with the Spanish Data Protection Agency (www.aepd.es).",
            ],
          },
        ],
      },
      terms: {
        title: "Terms of Use",
        updated: UPDATED_DATE,
        intro:
          "These terms govern access to infobot.ndxai.eu and general use of the Reserbot platform developed by Neural Dynamics AI S.L.",
        sections: [
          {
            title: "1. Service scope",
            body: [
              "Reserbot is a SaaS platform for restaurant reservation automation across WhatsApp, AI voice calls, web widget, and live table management.",
              "Content on infobot.ndxai.eu is informational; commercial terms for each restaurant are agreed separately in the corresponding proposal or subscription.",
            ],
          },
          {
            title: "2. WhatsApp and voice communications",
            body: [
              "Restaurants using Reserbot must have a lawful basis to contact guests and comply with WhatsApp Business policies and opt-out requests (e.g., replying STOP).",
            ],
          },
          {
            title: "3. Deposits and cancellations",
            body: [
              "When a restaurant requires a booking deposit, payment is processed through the restaurant's connected Stripe account and governed by the cancellation and refund policy shown prior to payment.",
            ],
          },
          {
            title: "4. Lawful use and liability",
            body: [
              "Users agree to use this website lawfully. Neural Dynamics AI S.L. strives to keep the service available and accurate, without guaranteeing uninterrupted operation against third-party outages (telecom carriers, Meta/WhatsApp, or payment gateways).",
            ],
          },
        ],
      },
      notice: {
        title: "Legal Notice",
        updated: UPDATED_DATE,
        intro:
          "In compliance with Spanish Law 34/2002 on Information Society Services and Electronic Commerce (LSSI-CE), the owner details of infobot.ndxai.eu are listed above.",
        sections: [
          {
            title: "Intellectual property",
            body: [
              "All text, design, logos, videos, and source code on infobot.ndxai.eu and Reserbot belong to Neural Dynamics AI S.L. or are used under licence. Commercial reproduction without prior authorization is prohibited.",
            ],
          },
          {
            title: "Third-party links",
            body: [
              "This website may link to third-party sites (such as client restaurants or providers). Neural Dynamics AI S.L. is not responsible for their content or policies.",
            ],
          },
          {
            title: "Governing law",
            body: [
              "This legal notice is governed by Spanish law.",
            ],
          },
        ],
      },
    },
  },
  it: {
    backLabel: "Torna alla home",
    updatedLabel: "Ultimo aggiornamento",
    identityTitle: "Dati del titolare",
    identityRows: [
      { label: "Titolare", value: "Neural Dynamics AI S.L. (NDXai)" },
      { label: "Codice fiscale / NIF", value: "B23958945" },
      { label: "Sede legale e fiscale", value: "08519 Tavèrnoles, Barcellona, Spagna" },
      { label: "Ufficio", value: "Carrer Assemblea de Catalunya 9, 08500 Vic, Barcellona, Spagna" },
      { label: "Email", value: "info@ndxai.eu" },
      { label: "Telefono", value: "+34 651 590 000" },
      { label: "Sito aziendale", value: "https://ndxai.eu" },
    ],
    docs: {
      privacy: {
        title: "Informativa sulla privacy",
        updated: UPDATED_DATE,
        intro:
          "Questa informativa spiega come Neural Dynamics AI S.L. (NDXai) tratta i dati personali raccolti tramite infobot.ndxai.eu e nell'ambito della piattaforma Reserbot per ristoranti.",
        sections: [
          {
            title: "1. Titolare e responsabile del trattamento",
            body: [
              "Per i dati raccolti tramite infobot.ndxai.eu (contatti e richieste demo), il titolare del trattamento è Neural Dynamics AI S.L.",
              "Quando un ristorante utilizza Reserbot per gestire le prenotazioni dei propri clienti (WhatsApp, telefono o widget web), il ristorante è titolare del trattamento e Neural Dynamics AI S.L. opera come responsabile del trattamento ai sensi dell'art. 28 GDPR.",
            ],
          },
          {
            title: "2. Dati trattati e finalità",
            body: [
              "Contatti e demo: nome, nome del ristorante, email, telefono e messaggio per rispondere alle richieste.",
              "Prenotazioni e depositi: dati necessari alla gestione della prenotazione per conto del ristorante. I depositi anti no-show sono elaborati direttamente da Stripe senza memorizzare i dati completi della carta.",
            ],
          },
          {
            title: "3. Fornitori e diritti",
            body: [
              "Utilizziamo fornitori qualificati tra cui Amazon Web Services (UE eu-central-1), Twilio / Meta WhatsApp Business e Stripe. Puoi esercitare i tuoi diritti GDPR scrivendo a info@ndxai.eu.",
            ],
          },
        ],
      },
      terms: {
        title: "Condizioni d'uso",
        updated: UPDATED_DATE,
        intro:
          "Le presenti condizioni regolano l'accesso a infobot.ndxai.eu e l'uso generale della piattaforma Reserbot di Neural Dynamics AI S.L.",
        sections: [
          {
            title: "1. Oggetto del servizio",
            body: [
              "Reserbot è una piattaforma SaaS per l'automazione delle prenotazioni dei ristoranti via WhatsApp, telefono con IA, widget web e gestione tavoli.",
            ],
          },
          {
            title: "2. Comunicazioni e depositi",
            body: [
              "I ristoranti sono tenuti a rispettare le normative WhatsApp Business e le richieste di disiscrizione. Gli eventuali depositi sono incassati tramite l'account Stripe del ristorante secondo la relativa politica di cancellazione.",
            ],
          },
        ],
      },
      notice: {
        title: "Note legali",
        updated: UPDATED_DATE,
        intro:
          "Ai sensi della legge spagnola 34/2002 (LSSI-CE), sono indicati i dati identificativi del titolare di infobot.ndxai.eu.",
        sections: [
          {
            title: "Proprietà intellettuale e legge applicabile",
            body: [
              "Contenuti, marchi, video e codice di infobot.ndxai.eu e Reserbot appartengono a Neural Dynamics AI S.L. Le presenti note legali sono regolate dalla legge spagnola.",
            ],
          },
        ],
      },
    },
  },
};

const LegalPage = ({ docId }: { docId: LegalDocId }) => {
  const { language } = useLanguage();
  const bundle = CONTENT[language];
  const doc = bundle.docs[docId];

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [docId]);

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <Navigation />

      <main className="flex-1 pt-28 pb-20">
        <article className="container mx-auto max-w-3xl">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-primary transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{bundle.backLabel}</span>
          </Link>

          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground mb-3">
            {doc.title}
          </h1>
          <p className="text-xs font-mono-ui text-muted-foreground mb-6">
            {bundle.updatedLabel}: <time dateTime={doc.updated}>{doc.updated}</time>
          </p>
          <p className="text-base text-muted-foreground leading-relaxed mb-10">{doc.intro}</p>

          <section className="mb-10">
            <h2 className="text-lg font-bold text-foreground mb-3">{bundle.identityTitle}</h2>
            <dl className="rounded-2xl border border-border/80 bg-card/60 divide-y divide-border/70 overflow-hidden">
              {bundle.identityRows.map((row) => (
                <div
                  key={row.label}
                  className="grid sm:grid-cols-[220px_1fr] gap-1 sm:gap-4 px-5 py-3.5 text-sm"
                >
                  <dt className="font-semibold text-muted-foreground">{row.label}</dt>
                  <dd className="text-foreground">{row.value}</dd>
                </div>
              ))}
            </dl>
          </section>

          <div className="space-y-8">
            {doc.sections.map((section) => (
              <section key={section.title} className="space-y-3">
                <h2 className="text-xl font-bold text-foreground">{section.title}</h2>
                {section.body.map((para) => (
                  <p key={para} className="text-sm sm:text-base text-foreground/90 leading-relaxed">
                    {para}
                  </p>
                ))}
              </section>
            ))}
          </div>
        </article>
      </main>

      <Footer />
    </div>
  );
};

export default LegalPage;
