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

const TBILISI_GOV = "https://taxi.tbilisi.gov.ge";
const YANDEX_PRO_ANDROID = "https://play.google.com/store/apps/details?id=ru.yandex.taximeter";
const YANDEX_PRO_IOS = "https://apps.apple.com/app/yandex-pro/id1496904594";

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
    lead: "Questions about registration, your car or the tariffs? Call us, write on WhatsApp or come to our office in Tbilisi. One number works for both calls and WhatsApp: +995 598 16 07 16.",
    mapTitle: "TemuTaxi office on the map",
    openMap: "Open in Google Maps",
    sections: [
      {
        id: "visit",
        title: "Visiting the office",
        body: [
          "You don’t have to come to the office to register: the whole application is [online](/register). If you’d rather talk in person, our office is at 41 David Guramishvili Ave, Tbilisi 0178.",
          "The fastest way to get an answer is a call or a WhatsApp message. Tell the manager your name and, if you have already applied, the phone number you used in the form.",
        ],
      },
    ],
  },
  about: {
    meta: {
      title: "About TemuTaxi — Yandex partner park in Georgia",
      description: "TemuTaxi (LLC Bastet, ID 406571516) is a Yandex partner in Georgia that registers taxi drivers for Yandex Taxi, Yandex Go and Yandex Pro.",
    },
    label: "About us",
    title: "About TemuTaxi",
    lead: "TemuTaxi is the brand of LLC Bastet (ID 406571516), an official Yandex partner park in Georgia. We help drivers register for Yandex Taxi, Yandex Go and Yandex Pro and start working.",
    sections: [
      {
        id: "what-we-do",
        title: "What we do",
        body: [
          "Our job is to take a driver from the application to the first order. The driver fills in a short [online form](/register); our manager checks the details, calls back and helps activate the Yandex Pro account.",
          "We register drivers from Tbilisi, Batumi and any city in Georgia, and explain which tariff a car fits: Economy, Comfort, Comfort+, Electro, Minivan or Business. The final decision on the tariff is made by Yandex Go.",
        ],
      },
      {
        id: "company",
        title: "Company details",
        body: [],
        list: [
          "Legal name: LLC Bastet",
          "Identification number: 406571516",
          "Office: 41 David Guramishvili Ave, Tbilisi 0178, Georgia",
          "Phone and WhatsApp: +995 598 16 07 16",
        ],
      },
      {
        id: "languages",
        title: "Languages",
        body: ["You can read this website and get help in Georgian, Russian and English."],
      },
      {
        id: "disclaimer",
        title: "Not the official Yandex Go website",
        body: [
          "TemuTaxi is a partner park. This website is operated by LLC Bastet and is not the official website of Yandex Go. Yandex Taxi, Yandex Go and Yandex Pro are Yandex brands.",
        ],
      },
    ],
  },
  cities: {
    tbilisi: {
      meta: {
        title: "Taxi driver job in Tbilisi — Yandex registration | TemuTaxi",
        description: "Register as a Yandex Taxi driver in Tbilisi with TemuTaxi. Office at 41 David Guramishvili Ave. Call or WhatsApp +995 598 16 07 16.",
      },
      label: "Tbilisi",
      title: "Taxi driver job in Tbilisi: register with Yandex",
      lead: "Looking for a taxi driver job in Tbilisi? TemuTaxi registers drivers for Yandex Taxi, Yandex Go and Yandex Pro, and our office is right here in the city, at 41 David Guramishvili Ave.",
      // TODO(owner): airport rules, busy areas and local tips for Tbilisi drivers, if you want them on this page
      sections: [
        {
          id: "register",
          title: "Register with TemuTaxi in Tbilisi",
          body: [
            "TemuTaxi (LLC Bastet) is an official Yandex partner park. We help drivers in Tbilisi register, activate their Yandex Pro account and start taking orders. You apply online in 5 steps, from your phone or computer, and a manager calls you back to check the details.",
            "You don’t have to come to the office, but if you prefer to ask in person, you’re welcome at 41 David Guramishvili Ave. You can get help in Georgian, Russian or English.",
          ],
        },
        {
          id: "permits",
          title: "Taxi permits in Tbilisi: Category A and Category B",
          body: [
            "Taxis in Tbilisi work with a permit of Category A or Category B, and the category decides what the car may do in the bus lane:",
          ],
          // TODO(owner): say here if TemuTaxi helps drivers with the permit
          list: [
            "Category A: the taxi can pick up and drop off passengers in the bus lane. Under a 2023 City Hall decision, a Category A car under 10 years old with a special sticker can also drive in it.",
            "Category B: the taxi does not have this right.",
            `Registering with Yandex or TemuTaxi does not give the right to use the bus lane. Check the current conditions with Tbilisi City Hall at [taxi.tbilisi.gov.ge](${TBILISI_GOV}).`,
          ],
        },
        {
          id: "bus-lanes",
          title: "Bus lanes and fines",
          body: [
            "According to published information on the changes in force from 1 May 2026, these fines apply. Amounts can change, so check official sources before you rely on them.",
          ],
          list: [
            "Driving in a bus lane without the right: 100 GEL and 15 penalty points; for a repeat offence, 150 GEL and 30 points.",
            "Driving, stopping or parking in an oncoming bus lane: 200 GEL and 20 points; for a repeat offence, 300 GEL and 30 points.",
          ],
        },
        {
          id: "how",
          title: "How to register as a driver in Tbilisi",
          body: ["Open the [registration form](/register?city=tbilisi): Tbilisi is already selected as your city of work. Then:"],
          ordered: true,
          list: [
            "Enter your name and phone number.",
            "Type in your driving licence details.",
            "Add your car: brand, model, year, colour, VIN code and plate number.",
            "Choose a tariff your car fits and send the application.",
            "Wait for the manager’s call, then start working.",
          ],
        },
        {
          id: "tariffs",
          title: "Which tariff fits your car",
          body: [
            "The tariffs include Economy, Comfort, Comfort+, Electro, Minivan and Business. Which ones your car fits depends on its brand, model and year, and the final decision is made by Yandex Go. Check your car on the [tariffs page](/tariffs) before you apply.",
          ],
        },
        {
          id: "support",
          title: "What the manager helps with",
          body: [
            "After you apply, the manager goes through the form with you by phone. If a detail is missing, or your car isn’t in our list yet, you can still send the application: the manager checks the car and tells you which tariffs it fits. Then we help you activate your Yandex Pro account.",
            "If something in the form is unclear, call or write on WhatsApp at +995 598 16 07 16 before you send it.",
          ],
        },
        {
          id: "app",
          title: "Orders through Yandex Pro",
          body: [
            `In Tbilisi, as everywhere in Georgia, orders come through Yandex Pro, the driver app for Android and iPhone. You can install it in advance from [Google Play](${YANDEX_PRO_ANDROID}) or the [App Store](${YANDEX_PRO_IOS}).`,
          ],
        },
        {
          id: "referral",
          title: "Invite a friend",
          body: ["Already driving with TemuTaxi and know someone who wants to drive too? Create your [referral link](/referral) and send it to them: your number is filled in on their form."],
        },
        {
          id: "leaderboard",
          title: "Driver leaderboard",
          body: ["TemuTaxi keeps a [leaderboard](/leaderboard) of its drivers by completed orders. The current period and its conditions are on that page."],
        },
      ],
    },
    batumi: {
      meta: {
        title: "Yandex Go driver in Batumi — online registration | TemuTaxi",
        description: "Register as a Yandex Go driver in Batumi online with TemuTaxi. Questions: call or WhatsApp +995 598 16 07 16.",
      },
      label: "Batumi",
      title: "Yandex Go driver in Batumi: register online",
      lead: "Want to work as a Yandex Go driver in Batumi? With TemuTaxi you register from Batumi online: the application takes 5 short steps, and a manager calls you back.",
      // TODO(owner): is there an office or meeting point in Batumi? Seasonality and local rules for Batumi drivers.
      sections: [
        {
          id: "online",
          title: "Registration from Batumi, fully online",
          body: [
            "TemuTaxi is an official Yandex partner park with its office in Tbilisi. Drivers in Batumi don’t need to travel: the form works on a phone, and questions are answered by phone or on WhatsApp at +995 598 16 07 16.",
            "When you open the [form from this page](/register?city=batumi), Batumi is already chosen as your city of work.",
          ],
        },
        {
          id: "prepare",
          title: "What to prepare",
          body: ["No photos are needed at this stage. Keep these at hand:"],
          list: [
            "your driving licence: series and number, issue and expiry dates;",
            "your car’s brand, model, year, colour, VIN code and plate number;",
            "a phone number you answer: the manager will call you on it.",
          ],
        },
        {
          id: "after",
          title: "After you send the application",
          body: [
            "The manager checks your details and calls you. If everything is complete and correct, we help you activate your Yandex Pro account, and you can take orders in Batumi through the app.",
          ],
        },
        {
          id: "app",
          title: "Yandex Pro on your phone",
          body: [
            `Orders come through Yandex Pro, the driver app for Android and iPhone. Install it from [Google Play](${YANDEX_PRO_ANDROID}) or the [App Store](${YANDEX_PRO_IOS}) while you wait for the call.`,
          ],
        },
        {
          id: "tariffs",
          title: "Check your car first",
          body: [
            "Not every car fits every tariff: it depends on the brand, model and year, and Yandex Go makes the final decision. See the requirements on the [tariffs page](/tariffs).",
          ],
        },
      ],
    },
  } satisfies Record<"tbilisi" | "batumi", ContentPage>,
};

export type PagesDictionary = Omit<typeof pagesEn, "contact" | "about" | "cities"> & {
  contact: ContentPage & { mapTitle: string; openMap: string };
  about: ContentPage;
  cities: Record<"tbilisi" | "batumi", ContentPage>;
};

export default pagesEn satisfies PagesDictionary;
