export type Language = 'ky' | 'ru' | 'en';

export const LANGUAGE_OPTIONS: { code: Language; label: string; shortLabel: string }[] = [
  { code: 'ky', label: 'Кыргызча', shortLabel: 'KY' },
  { code: 'ru', label: 'Русский', shortLabel: 'RU' },
  { code: 'en', label: 'English', shortLabel: 'EN' },
];

export type ServiceCategoryKey = 'all' | 'haircuts' | 'beard' | 'packages' | 'care';

export interface LocalizedService {
  id: string;
  index: string;
  categoryKey: Exclude<ServiceCategoryKey, 'all'>;
  durationMin: number;
  priceKgs: number;
  featured?: boolean;
  title: Record<Language, string>;
  categoryLabel: Record<Language, string>;
  description: Record<Language, string>;
}

export interface LocalizedBarber {
  id: string;
  experienceYears: number;
  image: string;
  availableSlots: string[];
  name: Record<Language, string>;
  role: Record<Language, string>;
  specialty: Record<Language, string>;
  bio: Record<Language, string>;
}

export interface LocalizedReview {
  id: string;
  author: Record<Language, string>;
  origin: Record<Language, string>;
  service: Record<Language, string>;
  quote: Record<Language, string>;
  visitDate: Record<Language, string>;
}

export interface TranslationBundle {
  metaTitle: string;
  nav: {
    services: string;
    masters: string;
    atmosphere: string;
    contacts: string;
    book: string;
    ariaMain: string;
    ariaMobile: string;
    openMenu: string;
    closeMenu: string;
  };
  hero: {
    locationLine: string;
    headline: string;
    subtitle: string;
    ctaPrimary: string;
    ctaSecondary: string;
    imageAlt: string;
    languageLabel: string;
    facts: { label: string; value: string }[];
  };
  services: {
    kicker: string;
    heading: string;
    tabListAria: string;
    categories: Record<ServiceCategoryKey, string>;
    selectButton: string;
    currency: string;
    minUnit: string;
    featuredKicker: string;
    featuredTitle: string;
    featuredDescription: string;
    featuredMeta: string;
    featuredCta: string;
    featuredAlt: string;
  };
  barbers: {
    kicker: string;
    heading: string;
    subtext: string;
    yearsLabel: (years: number) => string;
    todaySlots: string;
    chooseButton: string;
  };
  atmosphere: {
    kicker: string;
    heading: string;
    toolsAlt: string;
    standards: { index: string; title: string; text: string }[];
    reviewsKicker: string;
    reviewsHeading: string;
    reviewsSummary: string;
  };
  contacts: {
    savedKicker: string;
    savedHeading: string;
    bookAnother: string;
    masterLabel: string;
    codeLabel: string;
    cancelBooking: string;
    kicker: string;
    heading: string;
    subtext: string;
    addressLabel: string;
    addressValue: string;
    hoursLabel: string;
    hoursValue: string;
    phoneLabel: string;
    instagramLabel: string;
    bookOnline: string;
    copyAddress: string;
    addressCopied: string;
    mapTitle: string;
    mapCity: string;
    mapModeAria: string;
    mapRoadmap: string;
    mapSatellite: string;
    mapIframeTitle: string;
    landmarkPrefix: string;
    landmarkValue: string;
    openInGoogleMaps: string;
    mapQuery: string;
    hlCode: string;
  };
  booking: {
    modalTitleConfirm: string;
    modalTitleDefault: string;
    closeAria: string;
    locationHeader: string;
    confirmedLead: (name: string) => string;
    confirmedSub: (phone: string) => string;
    codeField: string;
    serviceField: string;
    barberField: string;
    dateTimeField: string;
    priceField: string;
    createAnother: string;
    done: string;
    stepService: string;
    stepBarber: string;
    anyBarberTitle: string;
    anyBarberSub: string;
    firstAvailableSuffix: string;
    stepDate: string;
    stepTime: string;
    nameLabel: string;
    namePlaceholder: string;
    phoneLabel: string;
    errorName: string;
    errorPhone: string;
    errorPast: string;
    errorSend: (phone: string) => string;
    errorCancel: (phone: string) => string;
    sending: string;
    totalLabel: string;
    confirmButton: string;
    todayPrefix: string;
    tomorrowPrefix: string;
    weekdays: string[];
    months: string[];
  };
  footer: {
    locationHours: string;
    navAria: string;
    copyright: string;
  };
  chat: {
    triggerLabel: string;
    title: string;
    subtitle: string;
    closeAria: string;
    resetAria: string;
    welcomeMessage: string;
    suggestions: string[];
    inputPlaceholder: string;
    sendAria: string;
    bookCta: string;
    thinkingLabel: string;
    errorFallback: string;
  };
}

export const TRANSLATIONS: Record<Language, TranslationBundle> = {
  ky: {
    metaTitle: 'KÖL Barber — Чолпон-Атадагы премиум барбершоп',
    nav: {
      services: 'Кызматтар',
      masters: 'Чеберлер',
      atmosphere: 'Атмосфера',
      contacts: 'Байланыш',
      book: 'Жазылуу',
      ariaMain: 'Негизги навигация',
      ariaMobile: 'Мобилдик меню',
      openMenu: 'Менюну ачуу',
      closeMenu: 'Менюну жабуу',
    },
    hero: {
      locationLine: 'Чолпон-Ата · Совет көч., 114 · Ысык-Көл',
      headline: 'Ысык-Көл жээгиндеги эркектер чачтарач өнөрү',
      subtitle:
        'Чолпон-Атанын борборундагы жабык эркектер груминг-клубу. Кайчы менен так иштөө, ысык сүлгү менен королдук кыруу жана убактыңызды баалаган тынч атмосфера.',
      ctaPrimary: 'Чеберге жазылуу',
      ctaSecondary: 'Баалар жана кызматтар',
      imageAlt:
        'Чолпон-Атадагы KÖL Barber премиум барбершопунун интерьери: кара жаңгак жыгачы, табигый таш, жез күзгүлөр жана булгаары креслолор',
      languageLabel: 'Тилди тандоо',
      facts: [
        { label: 'Жайгашкан жери', value: 'Чолпон-Ата, Совет көч., 114' },
        { label: 'Иш убактысы', value: 'Күн сайын, 10:00 – 21:00' },
        { label: 'Ар бир конокко сый', value: 'Эспрессо жана ысык сүлгү' },
        { label: 'Шаймандар жана кам көрүү', value: 'Жапон болоту жана Lock Stock' },
      ],
    },
    services: {
      kicker: 'Груминг менюсу',
      heading: 'Кызматтар жана так баалар',
      tabListAria: 'Кызмат категориялары',
      categories: {
        all: 'Баары',
        haircuts: 'Чач кырктыруу',
        beard: 'Сакал жана кыруу',
        packages: 'Комплекстер',
        care: 'Кам көрүү',
      },
      selectButton: 'Тандоо',
      currency: 'сом',
      minUnit: 'мүн',
      featuredKicker: 'Фирмалык процедура',
      featuredTitle: 'Королдук кыруу жана ысык компресс',
      featuredDescription:
        'Эвкалипт кошулган жылуу сүлгүлөрдү алмаштыруу, жез идиште коюу көбүк даярдоо жана алмаштырылуучу жапон миздүү устара менен кыруудан турган үч баскычтуу ритуал. Тоо шамалынан кийин терини сергитет.',
      featuredMeta: '50 мүн · 3 баскыч',
      featuredCta: 'Ритуалга жазылуу',
      featuredAlt: 'KÖL Barber барбершопунда ысык сүлгү менен королдук кыруу ритуалы',
    },
    barbers: {
      kicker: 'Клубдун командасы',
      heading: 'Ишенимге татыган чеберлер',
      subtext:
        'Ар бир барбер өз багыты боюнча адистешкен жана шашпастан алдын ала жазылуу боюнча гана кабыл алат.',
      yearsLabel: (years) => `${years} жыл тажрыйба`,
      todaySlots: 'Бүгүнкү бош убакыттар',
      chooseButton: 'Чеберди тандоо',
    },
    atmosphere: {
      kicker: 'Атмосфера жана стандарттар',
      heading: 'Биринчи мүнөттөн сезилген деталдар',
      toolsAlt: 'Кара базальт ташындагы жапон кайчысы, мүйүз тарак, машинка жана сакал майы',
      standards: [
        {
          index: '01',
          title: 'Медициналык деңгээлдеги стерилдүүлүк',
          text: 'Бардык шаймандарды автоклавда үч баскычтуу тазалоо, устаралар үчүн бир жолку миздер жана жеке пеньюарлар.',
        },
        {
          index: '02',
          title: 'Ысык-Көлдүн климатына ылайык кам көрүү',
          text: 'Тоо күнүнөн жана кургак шамалдан чачты жана терини коргогон табигый кератини бар майлар менен бальзамдар колдонулат.',
        },
        {
          index: '03',
          title: 'Тынч ыргак жана жеке ыңгайлуулук',
          text: 'Кенен залда болгону үч кресло, жумшак жарык, жаңы демделген кофе же чөп чай жана эч кандай кезек күтүүсүз тейлөө.',
        },
      ],
      reviewsKicker: 'Туруктуу коноктордун пикирлери',
      reviewsHeading: 'Жээктин тургундары жана коноктору арасындагы кадыр-барк',
      reviewsSummary: '5тен 4.9 · 2026-жылдын сезонунда 240+ визит',
    },
    contacts: {
      savedKicker: 'Бул браузердеги жазылууларыңыз',
      savedHeading: 'KÖL Barber клубуна алдыдагы визиттер',
      bookAnother: 'Дагы жазылуу',
      masterLabel: 'Чебер',
      codeLabel: 'Бронь коду',
      cancelBooking: 'Жазылууну жокко чыгаруу',
      kicker: 'Клубга келүү',
      heading: 'Сизди Чолпон-Атанын борборунда күтөбүз',
      subtext:
        'Имараттын маңдайында жеке унаа токтотуучу жай, Ысык-Көлдүн борбордук жээгинен жөө беш мүнөттүк жол.',
      addressLabel: 'Дарек',
      addressValue: 'Чолпон-Ата ш., Совет көч., 114',
      hoursLabel: 'Иш убактысы',
      hoursValue: 'Күн сайын, 10:00 – 21:00',
      phoneLabel: 'Телефон жана WhatsApp',
      instagramLabel: 'Instagram',
      bookOnline: 'Онлайн жазылуу',
      copyAddress: 'Даректи көчүрүү',
      addressCopied: 'Дарек көчүрүлдү',
      mapTitle: 'Жол картасы · Чолпон-Ата',
      mapCity: 'Чолпон-Ата',
      mapModeAria: 'Карта режими',
      mapRoadmap: 'Схема',
      mapSatellite: 'Спутник',
      mapIframeTitle: 'Google Карта: KÖL Barber барбершопу, Чолпон-Ата ш., Совет көч., 114',
      landmarkPrefix: 'Багыт:',
      landmarkValue: 'Ысык-Көл жээги · борбордук сейил бактан 400 м',
      openInGoogleMaps: 'Google Картадан ачуу',
      mapQuery: 'улица Советская 114, Чолпон-Ата, Кыргызстан',
      hlCode: 'ky',
    },
    booking: {
      modalTitleConfirm: 'Жазылуу ырасталды',
      modalTitleDefault: 'KÖL Barber онлайн жазылуу',
      closeAria: 'Жазылуу терезесин жабуу',
      locationHeader: 'Чолпон-Ата · Совет көч., 114',
      confirmedLead: (name) => `Сизди күтөбүз, ${name}`,
      confirmedSub: (phone) =>
        `Бронь сакталды. Администратор визиттен 2 саат мурун ${phone} номерине эскертме жөнөтөт.`,
      codeField: 'Бронь номери',
      serviceField: 'Кызмат',
      barberField: 'Чебер',
      dateTimeField: 'Күнү жана убактысы',
      priceField: 'Баасы',
      createAnother: 'Дагы жазылуу түзүү',
      done: 'Даяр',
      stepService: '01. Кызмат',
      stepBarber: '02. Чебер',
      anyBarberTitle: 'Каалаган бош чебер',
      anyBarberSub: 'Убактыңызга ылайык адис тандайбыз',
      firstAvailableSuffix: '(биринчи бош)',
      stepDate: '03. Визит күнү',
      stepTime: '04. Убактысы',
      nameLabel: 'Атыңыз',
      namePlaceholder: 'Мисалы, Нурлан',
      phoneLabel: 'Байланыш телефону',
      errorName: 'Сураныч, атыңызды жазыңыз (кеминде 2 тамга).',
      errorPhone: 'Визитти ырастоо үчүн туура телефон номерин жазыңыз.',
      errorPast: 'Бул убакыт өтүп кетти. Башка убакытты тандаңыз.',
      errorSend: (phone) => `Жазылуу жөнөтүлгөн жок. Кайра аракет кылыңыз же бизге чалыңыз: ${phone}.`,
      errorCancel: (phone) => `Жазылууну жокко чыгаруу мүмкүн болбоду. Бизге чалыңыз: ${phone}.`,
      sending: 'Жөнөтүлүүдө…',
      totalLabel: 'Клубда төлөнүүчү сумма',
      confirmButton: 'Жазылууну ырастоо',
      todayPrefix: 'Бүгүн',
      tomorrowPrefix: 'Эртең',
      weekdays: ['Жк', 'Дш', 'Шш', 'Шр', 'Бш', 'Жм', 'Иш'],
      months: ['янв', 'фев', 'мар', 'апр', 'май', 'июн', 'июл', 'авг', 'сен', 'окт', 'ноя', 'дек'],
    },
    footer: {
      locationHours: 'Чолпон-Ата ш., Совет көч., 114 · Күн сайын, 10:00 – 21:00',
      navAria: 'Төмөнкү навигация',
      copyright: '© 2026 KÖL BARBER. Чолпон-Ата, Ысык-Көл.',
    },
    chat: {
      triggerLabel: 'Кеңешчи',
      title: 'KÖL Консьержи',
      subtitle: 'Стиль, чебер жана кызмат тандоо',
      closeAria: 'Чатты жабуу',
      resetAria: 'Маекти жаңылоо',
      welcomeMessage:
        'Саламатсызбы! Мен KÖL Barber онлайн-консьержимин. Чач кырктыруу же сакал формасын тандоого, чебер сунуштоого жана Чолпон-Атадагы кызматтар тууралуу айтып берүүгө даярмын.',
      suggestions: [
        'Чач кырктыруу боюнча сунуш',
        'KÖL ритуалы канча турат?',
        'Кайсы чеберди тандасам болот?',
      ],
      inputPlaceholder: 'Сурооңузду жазыңыз...',
      sendAria: 'Жөнөтүү',
      bookCta: 'Жазылуу',
      thinkingLabel: 'Жооп даярдалууда...',
      errorFallback: 'Кечиресиз, азыр жооп алуу мүмкүн болбой жатат. Кайра аракет кылып көрүңүз.',
    },
  },
  ru: {
    metaTitle: 'KÖL Barber — Премиум барбершоп в Чолпон-Ате',
    nav: {
      services: 'Услуги',
      masters: 'Мастера',
      atmosphere: 'Атмосфера',
      contacts: 'Контакты',
      book: 'Записаться',
      ariaMain: 'Основная навигация',
      ariaMobile: 'Мобильное меню',
      openMenu: 'Открыть меню',
      closeMenu: 'Закрыть меню',
    },
    hero: {
      locationLine: 'Чолпон-Ата · ул. Советская, 114 · Иссык-Куль',
      headline: 'Искусство мужской стрижки на берегу Иссык-Куля',
      subtitle:
        'Закрытый мужской груминг-клуб в центре Чолпон-Аты. Точная работа ножницами, королевское бритьё с распариванием и тихая атмосфера, где ценят ваше время.',
      ctaPrimary: 'Записаться к мастеру',
      ctaSecondary: 'Прайс и услуги',
      imageAlt:
        'Интерьер премиум барбершопа KÖL Barber в Чолпон-Ате: тёмный орех, натуральный камень, латунные зеркала и кожаные кресла',
      languageLabel: 'Выбор языка',
      facts: [
        { label: 'Локация', value: 'Чолпон-Ата, ул. Советская, 114' },
        { label: 'График работы', value: 'Ежедневно, 10:00 – 21:00' },
        { label: 'Комплимент каждому гостю', value: 'Эспрессо и горячее полотенце' },
        { label: 'Инструменты и уход', value: 'Японская сталь и косметика Lock Stock' },
      ],
    },
    services: {
      kicker: 'Меню груминга',
      heading: 'Услуги и прозрачный прайс',
      tabListAria: 'Категории услуг',
      categories: {
        all: 'Все',
        haircuts: 'Стрижки',
        beard: 'Борода и бритьё',
        packages: 'Комплексы',
        care: 'Уход',
      },
      selectButton: 'Выбрать',
      currency: 'сом',
      minUnit: 'мин',
      featuredKicker: 'Фирменная процедура',
      featuredTitle: 'Королевское бритьё и горячий компресс',
      featuredDescription:
        'Трёхступенчатый ритуал со сменой тёплых эвкалиптовых полотенец, взбиванием густой пены в латунной чаше и бритьём опасной бритвой со сменным японским лезвием. Идеально снимает усталость после дороги и горного ветра.',
      featuredMeta: '50 мин · 3 этапа',
      featuredCta: 'Записаться на ритуал',
      featuredAlt:
        'Традиционное королевское бритьё с горячим полотенцем и помазком из барсучьего ворса в KÖL Barber',
    },
    barbers: {
      kicker: 'Команда клуба',
      heading: 'Мастера, которым доверяют',
      subtext:
        'Каждый барбер работает в собственной специализации и ведёт приём строго по предварительной записи без спешки.',
      yearsLabel: (years) => `${years} лет опыта`,
      todaySlots: 'Ближайшее время сегодня',
      chooseButton: 'Выбрать мастера',
    },
    atmosphere: {
      kicker: 'Атмосфера и стандарты',
      heading: 'Детали, которые ощущаются с первой минуты',
      toolsAlt: 'Японские ножницы, роговой гребень, машинка и масло для бороды на тёмном базальтовом камне',
      standards: [
        {
          index: '01',
          title: 'Стерильность медицинского уровня',
          text: 'Трехэтапная обработка всех инструментов в автоклаве, одноразовые лезвия для опасных бритв и индивидуальные пеньюары.',
        },
        {
          index: '02',
          title: 'Косметика под климат Иссык-Куля',
          text: 'Используем питательные бальзамы и масла с натуральным кератином, защищающие волосы и кожу от горного солнца и сухого ветра.',
        },
        {
          index: '03',
          title: 'Спокойный ритм и личный комфорт',
          text: 'Всего три кресла на просторный зал, мягкий свет, свежесваренный кофе или травяной чай и никаких случайных очередей.',
        },
      ],
      reviewsKicker: 'Отзывы постоянных гостей',
      reviewsHeading: 'Репутация среди жителей и гостей побережья',
      reviewsSummary: '4.9 из 5 · 240+ визитов за сезон 2026',
    },
    contacts: {
      savedKicker: 'Ваши записи в этом браузере',
      savedHeading: 'Предстоящие визиты в KÖL Barber',
      bookAnother: 'Записать ещё визит',
      masterLabel: 'Мастер',
      codeLabel: 'Код брони',
      cancelBooking: 'Отменить запись',
      kicker: 'Визит в клуб',
      heading: 'Ждём вас в центре Чолпон-Аты',
      subtext:
        'Собственная парковка у фасада здания, пять минут пешком от центральной набережной озера Иссык-Куль.',
      addressLabel: 'Адрес',
      addressValue: 'г. Чолпон-Ата, ул. Советская, 114',
      hoursLabel: 'Часы работы',
      hoursValue: 'Ежедневно, 10:00 – 21:00',
      phoneLabel: 'Телефон и WhatsApp',
      instagramLabel: 'Instagram',
      bookOnline: 'Записаться онлайн',
      copyAddress: 'Скопировать адрес',
      addressCopied: 'Адрес скопирован',
      mapTitle: 'Карта проезда · Чолпон-Ата',
      mapCity: 'Чолпон-Ата',
      mapModeAria: 'Режим карты',
      mapRoadmap: 'Схема',
      mapSatellite: 'Спутник',
      mapIframeTitle: 'Карта Google Maps: барбершоп KÖL Barber, г. Чолпон-Ата, ул. Советская, 114',
      landmarkPrefix: 'Ориентир:',
      landmarkValue: 'Побережье Иссык-Куля · 400 м от центральной набережной',
      openInGoogleMaps: 'Открыть в Google Картах',
      mapQuery: 'улица Советская 114, Чолпон-Ата, Кыргызстан',
      hlCode: 'ru',
    },
    booking: {
      modalTitleConfirm: 'Запись подтверждена',
      modalTitleDefault: 'Онлайн-запись в KÖL Barber',
      closeAria: 'Закрыть окно записи',
      locationHeader: 'Чолпон-Ата · ул. Советская, 114',
      confirmedLead: (name) => `Ждём вас, ${name}`,
      confirmedSub: (phone) =>
        `Бронь сохранена. Администратор отправит SMS-напоминание за 2 часа до начала визита на номер ${phone}.`,
      codeField: 'Номер брони',
      serviceField: 'Услуга',
      barberField: 'Мастер',
      dateTimeField: 'Дата и время',
      priceField: 'Стоимость',
      createAnother: 'Создать ещё запись',
      done: 'Готово',
      stepService: '01. Услуга',
      stepBarber: '02. Мастер',
      anyBarberTitle: 'Любой свободный мастер',
      anyBarberSub: 'Подберём специалиста под ваше время',
      firstAvailableSuffix: '(первый свободный)',
      stepDate: '03. Дата визита',
      stepTime: '04. Время',
      nameLabel: 'Ваше имя',
      namePlaceholder: 'Например, Нурлан',
      phoneLabel: 'Телефон для связи',
      errorName: 'Пожалуйста, укажите ваше имя (минимум 2 символа).',
      errorPhone: 'Введите корректный номер телефона для подтверждения визита.',
      errorPast: 'Это время уже прошло. Выберите другое.',
      errorSend: (phone) => `Не удалось отправить запись. Попробуйте ещё раз или позвоните нам: ${phone}.`,
      errorCancel: (phone) => `Не удалось отменить запись. Позвоните нам: ${phone}.`,
      sending: 'Отправляем…',
      totalLabel: 'Итого к оплате в клубе',
      confirmButton: 'Подтвердить запись',
      todayPrefix: 'Сегодня',
      tomorrowPrefix: 'Завтра',
      weekdays: ['Вс', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб'],
      months: ['янв', 'фев', 'мар', 'апр', 'мая', 'июн', 'июл', 'авг', 'сен', 'окт', 'ноя', 'дек'],
    },
    footer: {
      locationHours: 'г. Чолпон-Ата, ул. Советская, 114 · Ежедневно, 10:00 – 21:00',
      navAria: 'Навигация в подвале',
      copyright: '© 2026 KÖL BARBER. Чолпон-Ата, Иссык-Куль.',
    },
    chat: {
      triggerLabel: 'Консьерж',
      title: 'Консьерж KÖL',
      subtitle: 'Подбор стрижки, мастера и консультация',
      closeAria: 'Закрыть чат',
      resetAria: 'Начать новый диалог',
      welcomeMessage:
        'Здравствуйте! Я виртуальный консьерж KÖL Barber. Помогу подобрать стрижку под тип волос, выбрать мастера и расскажу о ритуалах и ценах в Чолпон-Ате.',
      suggestions: [
        'Подобрать стрижку и мастера',
        'Сколько стоит Ритуал KÖL?',
        'Как вас найти в Чолпон-Ате?',
      ],
      inputPlaceholder: 'Задайте вопрос консьержу...',
      sendAria: 'Отправить сообщение',
      bookCta: 'Записаться',
      thinkingLabel: 'Консьерж печатает...',
      errorFallback: 'Не удалось получить ответ. Пожалуйста, попробуйте ещё раз.',
    },
  },
  en: {
    metaTitle: 'KÖL Barber — Luxury Barbershop in Cholpon-Ata',
    nav: {
      services: 'Services',
      masters: 'Barbers',
      atmosphere: 'Atmosphere',
      contacts: 'Contact',
      book: 'Book Now',
      ariaMain: 'Main navigation',
      ariaMobile: 'Mobile navigation',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
    },
    hero: {
      locationLine: 'Cholpon-Ata · 114 Sovetskaya St · Issyk-Kul',
      headline: 'The craft of men’s grooming on the shore of Issyk-Kul',
      subtitle:
        'A private men’s grooming club in the heart of Cholpon-Ata. Precision scissor work, hot-towel straight-razor shaves, and an unhurried sanctuary built around your schedule.',
      ctaPrimary: 'Book an Appointment',
      ctaSecondary: 'Services & Pricing',
      imageAlt:
        'KÖL Barber luxury interior in Cholpon-Ata featuring dark walnut wood, matte basalt walls, brass mirrors, and leather chairs',
      languageLabel: 'Select language',
      facts: [
        { label: 'Location', value: 'Cholpon-Ata, 114 Sovetskaya St' },
        { label: 'Opening Hours', value: 'Daily, 10:00 – 21:00' },
        { label: 'Complimentary Ritual', value: 'Espresso & hot eucalyptus towel' },
        { label: 'Craft & Care', value: 'Japanese steel & Lock Stock grooming' },
      ],
    },
    services: {
      kicker: 'Grooming Menu',
      heading: 'Services & Transparent Pricing',
      tabListAria: 'Service categories',
      categories: {
        all: 'All',
        haircuts: 'Haircuts',
        beard: 'Beard & Shave',
        packages: 'Packages',
        care: 'Skincare',
      },
      selectButton: 'Select',
      currency: 'KGS',
      minUnit: 'min',
      featuredKicker: 'Signature Ritual',
      featuredTitle: 'Royal Shave & Hot Towel Compress',
      featuredDescription:
        'A three-stage traditional shave featuring steamed eucalyptus towels, rich lather whipped in a brass bowl, and a straight razor fitted with fresh Japanese blades. Restores skin after mountain sun and lake breeze.',
      featuredMeta: '50 min · 3 stages',
      featuredCta: 'Book This Ritual',
      featuredAlt: 'Traditional hot towel straight-razor shave ritual at KÖL Barber',
    },
    barbers: {
      kicker: 'The Team',
      heading: 'Barbers You Can Trust',
      subtext:
        'Every barber specializes in a distinct craft and takes appointments strictly by reservation without rushing.',
      yearsLabel: (years) => `${years} yrs experience`,
      todaySlots: 'Next available today',
      chooseButton: 'Choose Barber',
    },
    atmosphere: {
      kicker: 'Atmosphere & Standards',
      heading: 'Details felt from the very first minute',
      toolsAlt: 'Japanese barber shears, horn comb, matte clippers, and beard oil on honed basalt stone',
      standards: [
        {
          index: '01',
          title: 'Hospital-grade sterilization',
          text: 'Three-stage autoclave sanitization for every tool, single-use straight-razor blades, and fresh individual capes for every guest.',
        },
        {
          index: '02',
          title: 'Formulated for the Issyk-Kul climate',
          text: 'Nourishing keratin oils and balms that shield hair and skin from high-altitude sun and dry alpine wind.',
        },
        {
          index: '03',
          title: 'Calm pace and personal privacy',
          text: 'Only three chairs in a spacious lounge, warm tungsten lighting, freshly pulled espresso or herbal tea, and zero walk-in queues.',
        },
      ],
      reviewsKicker: 'Guest Impressions',
      reviewsHeading: 'Trusted by locals and lakeside travelers',
      reviewsSummary: '4.9 of 5 · 240+ appointments in 2026',
    },
    contacts: {
      savedKicker: 'Your saved appointments in this browser',
      savedHeading: 'Upcoming Visits at KÖL Barber',
      bookAnother: 'Book Another',
      masterLabel: 'Barber',
      codeLabel: 'Ref',
      cancelBooking: 'Cancel booking',
      kicker: 'Visit the Club',
      heading: 'Find us in central Cholpon-Ata',
      subtext:
        'Dedicated guest parking right outside the entrance, five minutes on foot from the Lake Issyk-Kul promenade.',
      addressLabel: 'Address',
      addressValue: 'Cholpon-Ata, 114 Sovetskaya St',
      hoursLabel: 'Hours',
      hoursValue: 'Daily, 10:00 – 21:00',
      phoneLabel: 'Phone & WhatsApp',
      instagramLabel: 'Instagram',
      bookOnline: 'Book Online',
      copyAddress: 'Copy Address',
      addressCopied: 'Address Copied',
      mapTitle: 'Directions · Cholpon-Ata',
      mapCity: 'Cholpon-Ata',
      mapModeAria: 'Map view mode',
      mapRoadmap: 'Map',
      mapSatellite: 'Satellite',
      mapIframeTitle: 'Google Maps: KÖL Barber, Cholpon-Ata, 114 Sovetskaya Street',
      landmarkPrefix: 'Landmark:',
      landmarkValue: 'Issyk-Kul shore · 400 m from the central promenade',
      openInGoogleMaps: 'Open in Google Maps',
      mapQuery: '114 Sovetskaya Street, Cholpon-Ata, Kyrgyzstan',
      hlCode: 'en',
    },
    booking: {
      modalTitleConfirm: 'Appointment Confirmed',
      modalTitleDefault: 'Book Online at KÖL Barber',
      closeAria: 'Close booking dialog',
      locationHeader: 'Cholpon-Ata · 114 Sovetskaya St',
      confirmedLead: (name) => `We look forward to seeing you, ${name}`,
      confirmedSub: (phone) =>
        `Your reservation is saved. Our concierge will send an SMS reminder 2 hours before your visit to ${phone}.`,
      codeField: 'Booking Code',
      serviceField: 'Service',
      barberField: 'Barber',
      dateTimeField: 'Date & Time',
      priceField: 'Price',
      createAnother: 'Book Another Visit',
      done: 'Done',
      stepService: '01. Service',
      stepBarber: '02. Barber',
      anyBarberTitle: 'First available barber',
      anyBarberSub: 'We will match a specialist to your slot',
      firstAvailableSuffix: '(first available)',
      stepDate: '03. Date',
      stepTime: '04. Time',
      nameLabel: 'Your Name',
      namePlaceholder: 'e.g., Nurlan',
      phoneLabel: 'Phone Number',
      errorName: 'Please enter your name (at least 2 characters).',
      errorPhone: 'Please enter a valid phone number to confirm your appointment.',
      errorPast: 'This time has already passed. Please choose another.',
      errorSend: (phone) => `We could not send your booking. Please try again or call us: ${phone}.`,
      errorCancel: (phone) => `We could not cancel your booking. Please call us: ${phone}.`,
      sending: 'Sending…',
      totalLabel: 'Due at the barbershop',
      confirmButton: 'Confirm Appointment',
      todayPrefix: 'Today',
      tomorrowPrefix: 'Tomorrow',
      weekdays: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
      months: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    },
    footer: {
      locationHours: 'Cholpon-Ata, 114 Sovetskaya St · Daily, 10:00 – 21:00',
      navAria: 'Footer navigation',
      copyright: '© 2026 KÖL BARBER. Cholpon-Ata, Issyk-Kul.',
    },
    chat: {
      triggerLabel: 'Concierge',
      title: 'KÖL Concierge',
      subtitle: 'Style advice, barbers & pricing',
      closeAria: 'Close chat',
      resetAria: 'Reset conversation',
      welcomeMessage:
        'Welcome to KÖL Barber in Cholpon-Ata. Ask me about haircut recommendations, beard rituals, barber specialties, or pricing.',
      suggestions: [
        'Recommend a barber for my hair',
        'What is included in The KÖL Ritual?',
        'Where are you located in Cholpon-Ata?',
      ],
      inputPlaceholder: 'Ask our concierge...',
      sendAria: 'Send message',
      bookCta: 'Book Now',
      thinkingLabel: 'Typing...',
      errorFallback: 'Unable to reach the concierge right now. Please try again.',
    },
  },
};
