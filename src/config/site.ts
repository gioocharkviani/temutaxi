export const site = {
  name: "TemuTaxi",
  domain: "temutaxi.ge",
  phone: { display: "598 16 07 16", href: "tel:+995598160716" },
  whatsapp: { display: "598 16 07 16", href: "https://wa.me/995598160716" },
  email: "info@temutaxi.ge",
  // The registered company, written the way each site language writes it.
  company: {
    name: { ka: "შპს ბასტეტ", en: "LLC Bastet", ru: "ООО «Бастет»" },
    id: "406571516",
    address: {
      ka: "დავით გურამიშვილის გამზ. 41, თბილისი 0178",
      en: "41 David Guramishvili Ave, Tbilisi 0178, Georgia",
      ru: "просп. Давида Гурамишвили, 41, Тбилиси 0178, Грузия",
    },
  },
  copyrightYear: 2026,
  services: ["Yandex Taxi", "Yandex Go", "Yandex Pro"],
  yandexPro: {
    ios: "https://apps.apple.com/app/yandex-pro/id1496904594",
    android:
      "https://play.google.com/store/apps/details?id=ru.yandex.taximeter",
  },
} as const;
