import type { PageSection } from "./pages-en";
const registerEn = {
  meta: {
    title: "Taxi Driver Registration Online in Georgia — TemuTaxi",
    description: "Fill in the taxi driver application online: personal details, driving licence, car and tariff. Start driving with Yandex Go in Georgia.",
  },
  badge: "Taxi registration",
  title: "Register as a taxi driver",
  lead: "Fill in the form and our manager will contact you. No photos are needed at this stage.",
  sections: {
    personal: { title: "Your details", hint: "So that we can contact you." },
    licence: { title: "Driving licence", hint: "We need these to create your driver profile." },
    car: { title: "Your car", hint: "Start typing and choose from the suggestions. These details unlock the tariffs." },
    tariff: { title: "Tariff", hint: "Only tariffs that fit your car can be selected." },
  },
  fields: {
    "user-name": { label: "Full name", placeholder: "David Chikovani" },
    "user-phone": { label: "Phone number", placeholder: "+995 5XX XX XX XX" },
    city: { label: "City of work", placeholder: "Batumi" },
    "license-series": { label: "Licence series and number", placeholder: "AB123456" },
    "issue-date": { label: "Date of issue", placeholder: "15.03.2021" },
    "expiration-date": { label: "Expiry date", placeholder: "15.03.2031" },
    "car-make": { label: "Brand", placeholder: "Hyundai" },
    "car-model": { label: "Model", placeholder: "Elantra" },
    "car-year": { label: "Year of manufacture", placeholder: "2018" },
    "car-color": { label: "Colour", placeholder: "" },
    "vin-code": { label: "VIN code", placeholder: "1HGBH41JXMN109186" },
    "car-number": { label: "Plate number", placeholder: "AB-123-CD" },
    "referrer-phone": { label: "Referrer's phone number (optional)", placeholder: "+995 5XX XX XX XX" },
  },
  colors: {
    white: "White",
    black: "Black",
    gray: "Grey",
    blue: "Blue",
    lightBlue: "Light blue",
    red: "Red",
    brown: "Brown",
    beige: "Beige",
    yellow: "Yellow",
    orange: "Orange",
    green: "Green",
    purple: "Purple",
    pink: "Pink",
  },
  cities: ["Tbilisi", "Batumi", "Kutaisi", "Rustavi", "Gori", "Zugdidi", "Poti", "Telavi", "Mtskheta", "Khashuri"],
  tariff: {
    lockedTitle: "Enter your car to unlock the tariffs",
    /** {fields} is replaced */
    missing: "Still needed: {fields}",
    unknownTitle: "This car isn’t in our list yet",
    unknownBody: "You can still send the form. Our manager will check the car and tell you which tariffs fit it.",
    noneTitle: "This car doesn’t qualify for a tariff yet",
    noneBody: "You can still send the form. Our manager will contact you to discuss the options.",
    available: "Available",
    /** {year} is replaced */
    fromYear: "From {year}",
    notForModel: "Not for this model",
  },
  errors: {
    required: "Please fill in this field.",
    fullName: "Enter both your first name and last name.",
    phone: "Check the phone number, for example 5XX XX XX XX or +995 5XX XX XX XX.",
    date: "Enter a valid date in the format DD.MM.YYYY.",
    expiryOrder: "The expiry date must be after the date of issue.",
    /** {max} is replaced */
    year: "Enter a year between 1950 and {max}.",
    color: "Choose a colour from the list.",
    tariff: "Choose one of the available tariffs.",
    consent: "Please confirm your consent to continue.",
    referrerSelf: "The referrer's number must be different from yours.",
  },
  referralHint: "If someone referred you, enter their number. It is kept by us only and is not sent to Yandex.",
  consent: "I agree to the processing of my personal data for this registration.",
  consentLink: "Read the privacy policy",
  submit: "Send application",
  sending: "Sending…",
  sendError: "Your application could not be sent. Check your connection and try again, or message our manager.",
  messageManager: "Message the manager",
  yandexReply: "Yandex replied",
  savedWithUs: "Your application is saved with us and our manager can see it. You can send it again after correcting it.",
  yandexErrors: {
    licenseDuplicate: "A driver with this licence is already registered in Yandex, possibly with another park. Check the series and number, or message our manager: we will help you move to our park.",
    phoneDuplicate: "This phone number is already registered in Yandex to another driver. Enter a different number or message our manager.",
    duplicate: "This driver already exists in Yandex. Message our manager and we will help.",
    licenseInvalid: "Yandex did not accept the licence series and number. Check them and try again.",
    dateInvalid: "Yandex did not accept the licence dates. Check the issue and expiry dates.",
    phoneInvalid: "Yandex did not accept the phone number. Check it and try again.",
    nameInvalid: "Yandex did not accept the name. Write it as it appears on your licence.",
    tooMany: "Yandex is busy right now. Please try again in a minute.",
    other: "Yandex did not accept the application.",
  },
  summary: {
    title: "Your application",
    car: "Car",
    carEmpty: "Not entered yet",
    tariff: "Tariff",
    tariffEmpty: "Not chosen yet",
    help: "Need help? Write to us on WhatsApp.",
  },
  apps: {
    appStore: "Download on the",
    googlePlay: "Get it on",
  },
  success: {
    title: "Application received",
    body: "Thank you! Your application has been received. Our manager will contact you shortly about the next steps.",
    home: "Back to the home page",
    whatsappTitle: "Questions while you wait?",
    whatsappBody: "Message our manager on WhatsApp: +995 598 16 07 16.",
    whatsappButton: "Message on WhatsApp",
    appsTitle: "Next step: install Yandex Pro",
    appsBody: "You will receive orders in the Yandex Pro app. Install it now and sign in with the phone number from your application.",
  },
  /** Text below the form. Strings may hold [text](/path) links. */
  info: {
    sections: [
      {
        id: "documents",
        title: "What you need for Yandex Pro driver registration",
        body: [
          "Yandex Pro driver registration with TemuTaxi starts with the online form above. You don’t upload photos or scans at this stage: you type in your details, and our manager goes through them with you by phone.",
          "Have these at hand before you start:",
        ],
        // TODO(owner): any documents the manager asks for after the call (photos, car registration certificate, ID)
        list: [
          "Personal and contact details: your full name, a phone number you answer and the city you want to work in.",
          "Driving licence: its series and number, the date of issue and the expiry date.",
          "Car details: brand, model, year of manufacture, colour, VIN code and plate number.",
          "Tariff: you choose it in the last step, from the tariffs your car fits.",
          "The phone number of the person who referred you, if someone did. This field is optional, and the number stays with us: it is not sent to Yandex.",
        ],
      },
      {
        id: "steps",
        title: "Registration in 5 steps",
        body: ["The form is split into short steps, so it is as easy to fill in on a phone as on a computer."],
        ordered: true,
        list: [
          "Personal and contact details. Enter your name, phone number and city, so our manager knows how to reach you.",
          "Driving licence. Type in the series and number of your licence and its issue and expiry dates.",
          "Car details. Start typing the brand and model and pick from the suggestions, then add the year, colour, VIN code and plate number.",
          "Tariff and sending. The form shows which tariffs fit your car. Choose one, agree to the processing of your data for this registration and send the application.",
          "The manager’s call. Wait for our manager to call you, and once your details are confirmed you can start working.",
        ],
      },
      {
        id: "after",
        title: "What happens after you apply",
        body: [
          "Our manager checks your details and calls you. If everything is complete and correct, we help you activate your Yandex Pro account and you can start taking orders.",
          "Keep your phone nearby after sending the form. If your car isn’t in our list yet, you can still apply: the manager checks the car and tells you which tariffs it fits.",
        ],
      },
      {
        id: "cities",
        title: "Registration from any city in Georgia",
        body: [
          "We register drivers from Tbilisi, Batumi and any city in Georgia. You apply online, and our Tbilisi office and WhatsApp manager answer your questions.",
          "In the form you can choose Tbilisi, Batumi, Kutaisi, Rustavi, Gori, Zugdidi, Poti, Telavi, Mtskheta or Khashuri as your city of work. If you drive in the capital or on the coast, read more on the [Tbilisi](/cities/tbilisi) and [Batumi](/cities/batumi) pages.",
        ],
      },
      {
        id: "app",
        title: "The Yandex Pro app",
        body: [
          "Orders come through Yandex Pro, the driver app for Android and iPhone. You can install it in advance from [Google Play](https://play.google.com/store/apps/details?id=ru.yandex.taximeter) or the [App Store](https://apps.apple.com/app/yandex-pro/id1496904594), and we help you activate your account after the manager’s call.",
        ],
      },
      {
        id: "tariffs",
        title: "Which tariff can my car work in?",
        body: [
          "It depends on the car’s brand, model and year. Economy, Comfort, Comfort+, Electro, Minivan and Business each have their own requirements, and the final decision is made by Yandex Go. Check your car and see every requirement on the [tariffs page](/tariffs).",
        ],
      },
      {
        id: "questions",
        title: "Questions?",
        body: [
          "Call [+995 598 16 07 16](tel:+995598160716) or write to the same number on [WhatsApp](https://wa.me/995598160716): the manager will help with the form, your car or the tariffs.",
          "Our office is at 41 David Guramishvili Ave, Tbilisi. The address, map and all contact details are on the [contact page](/contact). Your details are used only for this registration; see the [privacy policy](/privacy).",
        ],
      },
    ] as PageSection[],
  },
};

export type RegisterDictionary = typeof registerEn;
export default registerEn;
