import type { PluralForms } from "../plural";

const en = {
  meta: {
    title: "Register as a Yandex Taxi Driver in Georgia Online — TemuTaxi",
    description:
      "Register online as a taxi driver with Yandex Taxi, Yandex Go and Yandex Pro in Tbilisi, Batumi and across Georgia. Check your car and tariff.",
  },
  nav: {
    skip: "Skip to content",
    home: "Home",
    roles: "Who it’s for",
    benefits: "Why us",
    steps: "How it works",
    faq: "FAQ",
    contact: "Contact",
    register: "Register",
    tariffs: "Tariffs",
    rating: "Leaderboard",
    referral: "Referral link",
    download: "Download the app",
    menu: "Open menu",
    close: "Close menu",
    language: "Language",
    about: "About us",
    tbilisi: "Tbilisi",
    batumi: "Batumi",
  },
  hero: {
    badge: "Official Yandex partner in Georgia",
    title: "Register as a Yandex Taxi driver:",
    titleAccent: "start today",
    lead: "Fast online registration for taxi drivers in Yandex Taxi, Yandex Go and Yandex Pro — in Tbilisi, Batumi and across Georgia.",
    primary: "Start registration",
    secondary: "Talk to a manager",
    stats: [
      { value: "24/7", label: "Online application" },
      { value: "5", label: "Simple steps" },
      { value: "GE", label: "All of Georgia" },
      { value: "24/7", label: "Cash out" },
    ],
    card: {
      title: "Your application",
      status: "In progress",
      items: ["Application submitted", "Details checked", "Ready to work"],
      note: "We help at every stage — from the form to final approval.",
    },
  },
  services: { label: "Registration in" },
  roles: {
    label: "Who it’s for",
    title: "Become a taxi driver with an official partner",
    drivers: {
      tag: "For drivers",
      title: "Drive with Yandex Taxi & Yandex Go",
      body: "Submit your application online, complete verification and get support from our team.",
      points: [
        "Yandex Taxi, Yandex Go, Yandex Pro",
        "Tbilisi, Batumi and all of Georgia",
        "Smooth process with an official partner",
      ],
      cta: "Register as a driver",
    },
  },
  benefits: {
    label: "Why TemuTaxi",
    title: "Why people choose TemuTaxi",
    items: [
      {
        title: "Fully online",
        body: "Complete 5 simple steps from your smartphone or computer. You don't have to visit the office, but you're welcome at 41 David Guramishvili Ave if you prefer.",
      },
      {
        title: "Fast start",
        body: "Our manager checks your application and calls you back. With complete details, activating Yandex Pro and starting work is quick.",
        // TODO(owner): add the typical time, e.g. "same day", if true
      },
      {
        title: "Personal support",
        body: "Our office and WhatsApp manager help you through every step.",
      },
      {
        title: "All of Georgia",
        body: "We register drivers from Tbilisi, Batumi and any city in Georgia. You apply online, and our Tbilisi office and WhatsApp manager answer your questions.",
      },
      {
        title: "Bonuses & promos",
        body: "Get up-to-date information about bonuses and special offers.",
      },
      {
        title: "Official partner",
        body: "Work with an official Yandex partner you can rely on.",
      },
    ],
  },
  rating: {
    label: "Driver leaderboard",
    periodLabel: "Period",
    finished: "finished",
    countdown: {
      endsIn: "Time left until the leaderboard ends",
      startsIn: "Time left until the leaderboard starts",
      ended: "The leaderboard has ended — final results are shown.",
      days: "days",
      hours: "hours",
      minutes: "min",
      seconds: "sec",
    },
    rollingPeriod: {
      one: "Last {n} day",
      other: "Last {n} days",
    } as PluralForms,
    minOrdersLabel: "Minimum orders",
    updated: "Updated: {time}",
    orders: { one: "order", other: "orders" } as PluralForms,
    cta: "Join the park",
    details: "Full leaderboard and conditions",
    unavailable:
      "The leaderboard is temporarily unavailable. Please try again shortly.",
    empty: "There are no results for this period yet.",
    loading: "Loading the leaderboard",
    metaTitle: "Taxi Driver Leaderboard and Conditions — TemuTaxi",
    metaDescription:
      "The park's top drivers, the full leaderboard rules, and a search to find your own place.",
    topTitle: "Top {n}",
    searchTitle: "Find your place",
    searchLead:
      "Not in the top? Start typing your name or surname and your place and orders appear straight away.",
    searchLeadPhone:
      "Not in the top? Start typing your name, surname or full phone number and your place and orders appear straight away.",
    searchLabelPhone: "Name, surname or phone",
    searchPlaceholderPhone: "Name, surname or phone",
    searchPhoneShort: "Enter the full phone number: 9 digits.",
    searching: "Searching…",
    searchLabel: "Name or surname",
    searchPlaceholder: "Name or surname",
    searchButton: "Search",
    searchTooShort: "Enter at least {n} letters.",
    searchEmpty: "No driver with this name was found in the current period.",
    searchMore:
      "Showing the first {n} matches. Enter your full name to narrow them down.",
    place: "place",
    inTop: "In the top {n}",
    rulesTitle: "Rules and conditions",
  },
  steps: {
    label: "How it works",
    title: "Register online in 5 steps",
    items: [
      "Enter your personal and contact details",
      "Add your driving licence details",
      "Enter your car details",
      "Choose a tariff and send the application",
      "Wait for our manager’s call and start driving",
    ],
  },
  bonuses: {
    label: "Bonuses",
    title: "Bonuses and special offers",
    body: "TemuTaxi regularly shares bonuses, promotions and special offers with drivers. After registration our team will keep you up to date.",
    cta: "Ask about bonuses",
  },
  faq: {
    label: "FAQ",
    title: "Frequently asked questions",
    items: [
      {
        q: "What happens after I send the application?",
        a: "Our manager checks your details and calls you. If everything is complete and correct, we help you activate your Yandex Pro account and you can start taking orders.",
      },
      {
        q: "Can I register from my smartphone?",
        a: "Yes. The form works on any phone: in 5 steps you enter your personal details, driving licence, car and tariff. If anything is unclear, message us on WhatsApp: +995 598 16 07 16.",
      },
      {
        q: "Is TemuTaxi an official Yandex partner?",
        a: "Yes, TemuTaxi is an official Yandex partner in Georgia and helps drivers complete registration.",
      },
      {
        q: "Is registration available only in Batumi?",
        a: "No. We register drivers from Tbilisi, Batumi and any city in Georgia. You apply online, and our Tbilisi office and WhatsApp manager answer your questions.",
      },
      {
        q: "Can I register in Yandex Pro?",
        a: "Yes, TemuTaxi helps with registration in Yandex Pro, as well as Yandex Taxi and Yandex Go.",
      },
      {
        q: "Can a taxi drive in the bus lane?",
        a: "In Tbilisi, it depends on the taxi’s permit category. A Category A taxi can pick up and drop off passengers in the bus lane, and under a 2023 City Hall decision, a Category A car under 10 years old with a special sticker can also drive in it. A Category B taxi does not have this right. Registering with Yandex or TemuTaxi does not give the right to use the bus lane. Check the current conditions with Tbilisi City Hall: taxi.tbilisi.gov.ge.",
      },
      {
        q: "What is the fine for driving in a bus lane without the right?",
        a: "According to published information on the changes in force from 1 May 2026: driving in a bus lane is fined 100 GEL and 15 penalty points, or 150 GEL and 30 points for a repeat offence. Driving, stopping or parking in an oncoming bus lane is fined 200 GEL and 20 points, or 300 GEL and 30 points for a repeat offence. Amounts can change, so check official sources.",
      },
    ],
  },
  contact: {
    label: "Contact",
    title: "Have a question? We’re here to help",
    note: "We register drivers from Tbilisi, Batumi and any city in Georgia. You apply online, and our Tbilisi office and WhatsApp manager answer your questions.",
    office: "Office number",
    whatsapp: "WhatsApp manager",
    email: "Email",
  },
  cta: {
    title: "Start working with TemuTaxi",
    body: "Submit your application now — fast registration in Yandex Taxi, Yandex Go and Yandex Pro.",
    button: "Register now",
  },
  apps: {
    title: "Download Yandex Pro",
    body: "The driver app where you receive orders.",
    appStore: "Download on the",
    googlePlay: "Get it on",
  },
  promo: {
    close: "Close",
  },
  actionBar: {
    label: "Quick actions",
    register: "Register",
    call: "Call",
    callLabel: "Call us: +995 598 16 07 16",
    whatsapp: "WhatsApp",
    whatsappLabel: "Message us on WhatsApp (opens in a new tab)",
  },
  referral: {
    metaTitle: "Referral link for drivers — TemuTaxi",
    metaDescription: "Create a referral link and QR code and invite drivers to TemuTaxi.",
    label: "For drivers",
    title: "Invite a driver with your referral link",
    lead: "Enter the phone number you work with in our park and get a link and a QR code. Anyone who registers through them is marked in our system as your referral.",
    phoneLabel: "Your phone number",
    phoneHint: "The number you use in Yandex Pro in our park.",
    generate: "Create link",
    generating: "Checking…",
    invalid: "Enter a valid Georgian mobile number: 5XX XX XX XX.",
    notDriver: "This number was not found among our park's drivers. Check the number or contact us.",
    tooMany: "Too many attempts. Please try again in a few minutes.",
    failed: "The link could not be created. Please try again.",
    verified: "The number belongs to a driver of our park",
    notVerified: "Link created",
    linkLabel: "Your referral link",
    copy: "Copy",
    copied: "Copied",
    qrAlt: "QR code with the referral link",
    downloadQr: "Download QR code",
    share: "Share",
    shareText: "Register as a taxi driver with TemuTaxi through my link:",
    emptyResult: "Your link and QR code will appear here after you enter your number.",
    steps: [
      "Create the link or QR code and share it with a driver.",
      "The driver opens the link: your number is filled in on the registration form.",
      "The application is stored with us as your referral. This is not sent to Yandex.",
    ],
  },
  whereWeWork: {
    label: "Where we work",
    title: "Tbilisi, Batumi and all of Georgia",
    text: "TemuTaxi registers taxi drivers in Tbilisi, where our office is, and in Batumi. Drivers from Kutaisi, Rustavi or any other city in Georgia apply online in the same 5 steps. Read more about work in your city:",
    tbilisi: "Taxi driver job in Tbilisi",
    batumi: "Yandex Go driver in Batumi",
  },
  footer: {
    tagline: "Official Yandex partner in Georgia for taxi driver registration.",
    /** {company} is replaced with the company name and ID */
    disclaimer:
      "This website is operated by {company} and is not the official website of Yandex Go.",
    companyId: "ID",
    policy: "Privacy policy",
    rights: "All rights reserved.",
    madeBy: "Website by",
    navTitle: "Navigation",
    contactTitle: "Contact",
    citiesTitle: "Where we work",
  },
};

export type Dictionary = typeof en;
export default en;
