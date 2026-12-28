import type { Locale } from "@/lib/i18n";

export const INQUIRY_TO = "iva.creolab@gmail.com";

export const inquiryStrings: Record<
  Locale,
  {
    title: string;
    name: string;
    email: string;
    phone: string;
    optional: string;
    service: string;
    services: [string, string][];
    message: string;
    consent: string;
    privacy: string;
    submit: string;
    sending: string;
    success: string;
    error: string;
    invalid: string;
  }
> = {
  hr: {
    title: "Pošaljite upit",
    name: "Ime i prezime",
    email: "Email",
    phone: "Telefon",
    optional: "neobavezno",
    service: "Usluga",
    services: [
      ["graficki", "Grafički dizajn"],
      ["web", "Web dizajn"],
      ["etikete", "Dizajn etiketa"],
      ["ostalo", "Ostalo"],
    ],
    message: "Poruka",
    consent: "Slažem se da CreoLab obradi moje podatke radi odgovora na upit.",
    privacy: "Politika privatnosti",
    submit: "Pošalji upit",
    sending: "Šaljem…",
    success: "Hvala! Upit je poslan — javit ćemo vam se uskoro.",
    error: "Slanje nije uspjelo. Pokušajte ponovno ili nam pišite na iva.creolab@gmail.com.",
    invalid: "Provjerite ime, email i poruku.",
  },
  en: {
    title: "Send an enquiry",
    name: "Full name",
    email: "Email",
    phone: "Phone",
    optional: "optional",
    service: "Service",
    services: [
      ["graficki", "Graphic design"],
      ["web", "Web design"],
      ["etikete", "Label design"],
      ["ostalo", "Other"],
    ],
    message: "Message",
    consent: "I agree that CreoLab processes my data to reply to my enquiry.",
    privacy: "Privacy Policy",
    submit: "Send enquiry",
    sending: "Sending…",
    success: "Thank you! Your enquiry has been sent — we'll get back to you soon.",
    error: "Sending failed. Please try again or write to iva.creolab@gmail.com.",
    invalid: "Please check your name, email and message.",
  },
  de: {
    title: "Anfrage senden",
    name: "Vor- und Nachname",
    email: "E-Mail",
    phone: "Telefon",
    optional: "optional",
    service: "Leistung",
    services: [
      ["graficki", "Grafikdesign"],
      ["web", "Webdesign"],
      ["etikete", "Etikettendesign"],
      ["ostalo", "Sonstiges"],
    ],
    message: "Nachricht",
    consent: "Ich bin einverstanden, dass CreoLab meine Daten zur Beantwortung meiner Anfrage verarbeitet.",
    privacy: "Datenschutzerklärung",
    submit: "Anfrage senden",
    sending: "Wird gesendet…",
    success: "Danke! Ihre Anfrage wurde gesendet — wir melden uns in Kürze.",
    error: "Senden fehlgeschlagen. Bitte erneut versuchen oder an iva.creolab@gmail.com schreiben.",
    invalid: "Bitte Name, E-Mail und Nachricht prüfen.",
  },
};
