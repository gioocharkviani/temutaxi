import type { PagesDictionary } from "./pages-en";

const pagesKa: PagesDictionary = {
  cta: {
    register: "განაცხადის გაგზავნა",
    call: "დარეკვა",
    whatsapp: "WhatsApp",
  },
  contactBlock: {
    title: "TemuTaxi-ს კონტაქტი",
    company: "კომპანია",
    companyId: "ს/კ",
    address: "ოფისი",
    phone: "ტელეფონი",
    whatsapp: "WhatsApp",
    email: "ელფოსტა",
  },
  contact: {
    meta: {
      title: "კონტაქტი — TemuTaxi-ს ოფისი თბილისში, ტელეფონი და WhatsApp",
      description: "TemuTaxi-ს ოფისი: დავით გურამიშვილის გამზ. 41, თბილისი. დაგვირეკეთ ან მოგვწერეთ WhatsApp-ზე: +995 598 16 07 16.",
    },
    label: "კონტაქტი",
    title: "TemuTaxi-ს კონტაქტი",
    // TODO(content): intro
    lead: "TemuTaxi-ს ტელეფონი, WhatsApp და ოფისის მისამართი.",
    mapTitle: "TemuTaxi-ს ოფისი რუკაზე",
    openMap: "Google Maps-ში გახსნა",
    sections: [],
  },
  about: {
    meta: {
      title: "ჩვენ შესახებ — TemuTaxi, Yandex-ის პარტნიორი პარკი საქართველოში",
      description: "TemuTaxi (შპს ბასტეტ, ს/კ 406571516) Yandex-ის პარტნიორია საქართველოში და მძღოლებს არეგისტრირებს Yandex Taxi-ში, Yandex Go-სა და Yandex Pro-ში.",
    },
    label: "ჩვენ შესახებ",
    title: "TemuTaxi-ს შესახებ",
    // TODO(content): intro
    lead: "TemuTaxi არის შპს ბასტეტი, Yandex-ის პარტნიორი საქართველოში.",
    sections: [
      // TODO(content): what we do, office, languages, disclaimer
      { id: "what-we-do", title: "რას ვაკეთებთ", body: ["მძღოლებს ვარეგისტრირებთ Yandex Taxi-ში, Yandex Go-სა და Yandex Pro-ში."] },
    ],
  },
  cities: {
    tbilisi: {
      meta: {
        title: "ტაქსის მძღოლად მუშაობა თბილისში — რეგისტრაცია Yandex-ში | TemuTaxi",
        description: "გაიარეთ რეგისტრაცია Yandex Taxi-ს მძღოლად თბილისში TemuTaxi-სთან. ოფისი: დ. გურამიშვილის გამზ. 41. ტელეფონი და WhatsApp: +995 598 16 07 16.",
      },
      label: "თბილისი",
      title: "ტაქსის მძღოლად მუშაობა თბილისში",
      // TODO(content): intro, permits, bus lanes and fines, how to register, tariffs, leaderboard
      lead: "გაიარეთ რეგისტრაცია TemuTaxi-სთან თბილისში.",
      sections: [],
    },
    batumi: {
      meta: {
        title: "ტაქსის მძღოლად მუშაობა ბათუმში — ონლაინ რეგისტრაცია | TemuTaxi",
        description: "გაიარეთ Yandex Go-ს მძღოლად რეგისტრაცია ბათუმიდან ონლაინ, TemuTaxi-სთან. კითხვები: ტელეფონი და WhatsApp +995 598 16 07 16.",
      },
      label: "ბათუმი",
      title: "ტაქსის მძღოლად მუშაობა ბათუმში",
      // TODO(content): intro, online registration, how to register, tariffs
      lead: "გაიარეთ რეგისტრაცია TemuTaxi-სთან ბათუმიდან.",
      sections: [],
    },
  },
};

export default pagesKa;
