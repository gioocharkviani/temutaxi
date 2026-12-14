import type { PagesDictionary } from "./pages-en";

const pagesRu: PagesDictionary = {
  cta: {
    register: "Отправить заявку",
    call: "Позвонить",
    whatsapp: "WhatsApp",
  },
  contactBlock: {
    title: "Контакты TemuTaxi",
    company: "Компания",
    companyId: "ID",
    address: "Офис",
    phone: "Телефон",
    whatsapp: "WhatsApp",
    email: "Эл. почта",
  },
  contact: {
    meta: {
      title: "Контакты TemuTaxi — офис в Тбилиси, телефон и WhatsApp",
      description: "Офис TemuTaxi: пр. Давида Гурамишвили, 41, Тбилиси. Звоните или пишите в WhatsApp: +995 598 16 07 16.",
    },
    label: "Контакты",
    title: "Контакты TemuTaxi",
    // TODO(content): intro
    lead: "Телефон, WhatsApp и адрес офиса TemuTaxi.",
    mapTitle: "Офис TemuTaxi на карте",
    openMap: "Открыть в Google Maps",
    sections: [],
  },
  about: {
    meta: {
      title: "О компании TemuTaxi — партнёрский парк Яндекса в Грузии",
      description: "TemuTaxi (ООО «Бастет», ID 406571516) — партнёр Яндекса в Грузии. Регистрируем водителей в Яндекс Такси, Yandex Go и Яндекс Про.",
    },
    label: "О нас",
    title: "О компании TemuTaxi",
    // TODO(content): intro
    lead: "TemuTaxi — это ООО «Бастет», партнёр Яндекса в Грузии.",
    sections: [
      // TODO(content): what we do, office, languages, disclaimer
      { id: "what-we-do", title: "Чем мы занимаемся", body: ["Регистрируем водителей в Яндекс Такси, Yandex Go и Яндекс Про."] },
    ],
  },
  cities: {
    tbilisi: {
      meta: {
        title: "Работа водителем такси в Тбилиси — регистрация в Яндексе | TemuTaxi",
        description: "Регистрация водителем Яндекс Такси в Тбилиси с TemuTaxi. Офис: пр. Давида Гурамишвили, 41. Телефон и WhatsApp: +995 598 16 07 16.",
      },
      label: "Тбилиси",
      title: "Работа водителем такси в Тбилиси",
      // TODO(content): intro, permits, bus lanes and fines, how to register, tariffs, leaderboard
      lead: "Регистрация с TemuTaxi в Тбилиси.",
      sections: [],
    },
    batumi: {
      meta: {
        title: "Работа таксистом в Батуми — онлайн-регистрация | TemuTaxi",
        description: "Регистрация водителем Yandex Go в Батуми онлайн с TemuTaxi. Вопросы: телефон и WhatsApp +995 598 16 07 16.",
      },
      label: "Батуми",
      title: "Работа таксистом в Батуми",
      // TODO(content): intro, online registration, how to register, tariffs
      lead: "Регистрация с TemuTaxi из Батуми.",
      sections: [],
    },
  },
};

export default pagesRu;
