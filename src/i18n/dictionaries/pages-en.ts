// Text of the contact, about and city pages. Body strings may hold links written as [text](/path):
// a path that starts with "/" gets the page's language in front of it; https:// links open in a new tab.

/** `list` is shown after the paragraphs; `ordered` numbers it (for steps). */
export type PageSection = { id: string; title: string; body: string[]; list?: string[]; ordered?: boolean };

export type ContentPage = {
  meta: { title: string; description: string };
  label: string;
  title: string;
  lead: string;
  sections: PageSection[];
};

const pagesEn = {
  cta: {
    register: "Apply now",
    call: "Call",
    whatsapp: "WhatsApp",
  },
  contactBlock: {
    title: "Contact TemuTaxi",
    company: "Company",
    companyId: "ID",
    address: "Office",
    phone: "Phone",
    whatsapp: "WhatsApp",
    email: "Email",
  },
  contact: {
    meta: {
      title: "Contact TemuTaxi — Tbilisi office, phone and WhatsApp",
      description: "TemuTaxi office at 41 David Guramishvili Ave, Tbilisi. Call or message us on WhatsApp: +995 598 16 07 16.",
    },
    label: "Contact",
    title: "Contact TemuTaxi",
    // TODO(content): intro
    lead: "Phone, WhatsApp and the office address of TemuTaxi.",
    mapTitle: "TemuTaxi office on the map",
    openMap: "Open in Google Maps",
    sections: [],
  },
  about: {
    meta: {
      title: "About TemuTaxi — Yandex partner park in Georgia",
      description: "TemuTaxi (LLC Bastet, ID 406571516) is a Yandex partner in Georgia that registers taxi drivers for Yandex Taxi, Yandex Go and Yandex Pro.",
    },
    label: "About us",
    title: "About TemuTaxi",
    // TODO(content): intro
    lead: "TemuTaxi is LLC Bastet, a Yandex partner in Georgia.",
    sections: [
      // TODO(content): what we do, office, languages, disclaimer
      { id: "what-we-do", title: "What we do", body: ["We register drivers for Yandex Taxi, Yandex Go and Yandex Pro."] },
    ],
  },
  cities: {
    tbilisi: {
      meta: {
        title: "Taxi driver job in Tbilisi — Yandex registration | TemuTaxi",
        description: "Register as a Yandex Taxi driver in Tbilisi with TemuTaxi. Office at 41 David Guramishvili Ave. Call or WhatsApp +995 598 16 07 16.",
      },
      label: "Tbilisi",
      title: "Taxi driver job in Tbilisi",
      // TODO(content): intro, permits, bus lanes and fines, how to register, tariffs, leaderboard
      lead: "Register with TemuTaxi in Tbilisi.",
      sections: [],
    },
    batumi: {
      meta: {
        title: "Yandex Go driver in Batumi — online registration | TemuTaxi",
        description: "Register as a Yandex Go driver in Batumi online with TemuTaxi. Questions: call or WhatsApp +995 598 16 07 16.",
      },
      label: "Batumi",
      title: "Yandex Go driver in Batumi",
      // TODO(content): intro, online registration, how to register, tariffs
      lead: "Register with TemuTaxi from Batumi.",
      sections: [],
    },
  } satisfies Record<"tbilisi" | "batumi", ContentPage>,
};

export type PagesDictionary = Omit<typeof pagesEn, "contact" | "about" | "cities"> & {
  contact: ContentPage & { mapTitle: string; openMap: string };
  about: ContentPage;
  cities: Record<"tbilisi" | "batumi", ContentPage>;
};

export default pagesEn satisfies PagesDictionary;
