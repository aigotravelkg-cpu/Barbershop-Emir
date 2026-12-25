import type {
  LocalizedBarber,
  LocalizedReview,
  LocalizedService,
  ServiceCategoryKey,
} from './i18n';

export const STUDIO_IMAGES = {
  heroInterior: '/src/assets/images/hero_barbershop_interior_1797342384669.jpg',
  razorShave: '/src/assets/images/service_razor_shave_1797342386176.jpg',
  groomingTools: '/src/assets/images/atmosphere_grooming_tools_1797342386433.jpg',
};

export const STUDIO_INFO = {
  name: 'KÖL BARBER',
  phone: '+996 (555) 84-12-00',
  phoneRaw: '+996555841200',
  email: 'concierge@kolbarber.kg',
  instagramHandle: '@kol.barber.kg',
};

export const SERVICE_CATEGORY_KEYS: ServiceCategoryKey[] = [
  'all',
  'haircuts',
  'beard',
  'packages',
  'care',
];

export const SERVICES: LocalizedService[] = [
  {
    id: 'signature-cut',
    index: '01',
    categoryKey: 'haircuts',
    durationMin: 60,
    priceKgs: 1400,
    featured: true,
    title: {
      ky: 'Эркектер чач кырктыруусу',
      ru: 'Мужская стрижка',
      en: 'Signature Men’s Haircut',
    },
    categoryLabel: {
      ky: 'Чач кырктыруу',
      ru: 'Стрижки',
      en: 'Haircuts',
    },
    description: {
      ky: 'Чачтын өсүү багытына жараша форма тандоо, кайчы жана машинка менен иштөө, баш жуу, массаж жана матовый паста менен жасалгалоо.',
      ru: 'Подбор формы с учётом роста волос, работа ножницами и машинкой, мытьё головы, массаж и укладка матовой пастой.',
      en: 'Tailored consultation based on hair growth, precision scissor and clipper work, wash, scalp massage, and matte paste styling.',
    },
  },
  {
    id: 'scissor-cut',
    index: '02',
    categoryKey: 'haircuts',
    durationMin: 75,
    priceKgs: 1700,
    title: {
      ky: 'Кайчы менен узартылган кырктыруу',
      ru: 'Удлинённая стрижка ножницами',
      en: 'Full Scissor Cut (Medium & Long)',
    },
    categoryLabel: {
      ky: 'Чач кырктыруу',
      ru: 'Стрижки',
      en: 'Haircuts',
    },
    description: {
      ky: 'Орто жана узун чачтар үчүн жапон кайчысы менен табигый текстураны сактаган так архитектуралык кырктыруу.',
      ru: 'Точная архитектурная стрижка исключительно японскими ножницами для средних и длинных волос с естественной текстурой.',
      en: 'Architectural scissor-only cut using Japanese shears for medium and longer hair with natural movement and texture.',
    },
  },
  {
    id: 'skin-fade',
    index: '03',
    categoryKey: 'haircuts',
    durationMin: 45,
    priceKgs: 1200,
    title: {
      ky: 'Фейд жана контуринг',
      ru: 'Фейд и контуринг',
      en: 'Skin Fade & Line-Up',
    },
    categoryLabel: {
      ky: 'Чач кырктыруу',
      ru: 'Стрижки',
      en: 'Haircuts',
    },
    description: {
      ky: 'Нөлдөн башталган кынтыксыз өтүү, чыкыйды жана моюнду алмаштырылуучу миздүү устара менен тактоо.',
      ru: 'Безупречный плавный переход от нуля, оформление висков и шеи опасной бритвой со сменным лезвием.',
      en: 'Seamless zero-to-length fade paired with crisp temple and neckline detailing using a fresh straight-razor blade.',
    },
  },
  {
    id: 'beard-modeling',
    index: '04',
    categoryKey: 'beard',
    durationMin: 45,
    priceKgs: 1100,
    title: {
      ky: 'Сакалдын формасын келтирүү',
      ru: 'Моделирование бороды',
      en: 'Beard Sculpt & Conditioning',
    },
    categoryLabel: {
      ky: 'Сакал жана кыруу',
      ru: 'Борода и бритьё',
      en: 'Beard & Shave',
    },
    description: {
      ky: 'Сакалдын геометриясын түзүү, эвкалипт кошулган ысык сүлгү менен буулоо, устара менен четтөө жана май сүйкөө.',
      ru: 'Построение геометрии бороды, распаривание горячим полотенцем с эвкалиптом, окантовка опасной бритвой и питание маслом.',
      en: 'Structured beard shaping, eucalyptus hot towel steam, razor cheek-and-neck line-up, and organic conditioning oil.',
    },
  },
  {
    id: 'royal-shave',
    index: '05',
    categoryKey: 'beard',
    durationMin: 50,
    priceKgs: 1300,
    featured: true,
    title: {
      ky: 'Королдук кыруу',
      ru: 'Королевское бритьё',
      en: 'Royal Straight-Razor Shave',
    },
    categoryLabel: {
      ky: 'Сакал жана кыруу',
      ru: 'Борода и бритьё',
      en: 'Beard & Shave',
    },
    description: {
      ky: 'Ысык жана муздак компресс, коюу көбүк жана тынчтандыруучу бальзам менен үч баскычтуу салттуу кыруу.',
      ru: 'Трёхэтапное традиционное бритьё шаветкой с горячим и холодным компрессами, густой пеной и успокаивающим бальзамом.',
      en: 'Three-stage traditional shave with hot and chilled towel compresses, whipped lather, and soothing aftershave balm.',
    },
  },
  {
    id: 'kol-signature-ritual',
    index: '06',
    categoryKey: 'packages',
    durationMin: 105,
    priceKgs: 2300,
    featured: true,
    title: {
      ky: 'KÖL ритуалы: Чач кырктыруу + Сакал',
      ru: 'Ритуал KÖL: Стрижка + Борода',
      en: 'The KÖL Ritual: Cut + Beard',
    },
    categoryLabel: {
      ky: 'Комплекстер',
      ru: 'Комплексы',
      en: 'Packages',
    },
    description: {
      ky: 'Толук образ жаратуу: автордук кырктыруу, ысык сүлгү менен сакалды формага келтирүү жана каалоого жараша тонирлөө.',
      ru: 'Полный комплекс преображения: авторская стрижка, моделирование бороды с горячим полотенцем, тонирование или камуфляж по желанию.',
      en: 'Complete grooming session combining a signature haircut, hot-towel beard sculpting, and optional natural grey blending.',
    },
  },
  {
    id: 'father-son',
    index: '07',
    categoryKey: 'packages',
    durationMin: 90,
    priceKgs: 2200,
    title: {
      ky: 'Ата жана уул',
      ru: 'Отец и сын',
      en: 'Father & Son Session',
    },
    categoryLabel: {
      ky: 'Комплекстер',
      ru: 'Комплексы',
      en: 'Packages',
    },
    description: {
      ky: 'Жанаша креслолордо суусундуктар жана балдар кырктыруусуна кылдат мамиле менен биргелешкен визит.',
      ru: 'Совместный визит для двоих в соседних креслах с напитками и бережным подходом к детской стрижке.',
      en: 'Side-by-side chairs for two with complimentary drinks and a patient, tailored approach for younger guests.',
    },
  },
  {
    id: 'black-mask-detox',
    index: '08',
    categoryKey: 'care',
    durationMin: 35,
    priceKgs: 900,
    title: {
      ky: 'Бет терисине кам көрүү жана мом коррекциясы',
      ru: 'Уход за кожей лица и восковая коррекция',
      en: 'Charcoal Facial & Wax Detailing',
    },
    categoryLabel: {
      ky: 'Кам көрүү',
      ru: 'Уход',
      en: 'Skincare',
    },
    description: {
      ky: 'Тоо күнүнөн жана көл шамалынан кийин көмүр менен терең тазалоо, буу даярдоо жана жумшак мом менен тазалоо.',
      ru: 'Глубокое очищение углём после горного солнца и озёрного ветра, паровая подготовка и деликатное удаление воском.',
      en: 'Deep activated-charcoal cleanse after alpine sun and wind, steam prep, and gentle warm-wax detailing.',
    },
  },
  {
    id: 'beard-camouflage',
    index: '09',
    categoryKey: 'care',
    durationMin: 30,
    priceKgs: 1000,
    title: {
      ky: 'Ак чачты камуфляждоо (чач же сакал)',
      ru: 'Камуфляж седины (волосы или борода)',
      en: 'Natural Grey Blending (Hair or Beard)',
    },
    categoryLabel: {
      ky: 'Кам көрүү',
      ru: 'Уход',
      en: 'Skincare',
    },
    description: {
      ky: 'Аммиаксыз табигый түстөр менен өсүү чеги билинбеген жумшак табигый тонирлөө.',
      ru: 'Естественное тонирование без резкой границы отрастания на безаммиачной формуле натуральных оттенков.',
      en: 'Ammonia-free natural-tone blending that softens grey hair seamlessly without harsh regrowth lines.',
    },
  },
];

export const BARBERS: LocalizedBarber[] = [
  {
    id: 'azamat',
    experienceYears: 9,
    image: '/src/assets/images/barber_portrait_azamat_1797342386733.jpg',
    availableSlots: ['10:30', '12:00', '14:30', '16:30', '18:00', '19:30'],
    name: {
      ky: 'Азамат Токтогулов',
      ru: 'Азамат Токтогулов',
      en: 'Azamat Toktogulov',
    },
    role: {
      ky: 'Башкы барбер жана негиздөөчү',
      ru: 'Шеф-барбер и основатель',
      en: 'Head Barber & Founder',
    },
    specialty: {
      ky: 'Классикалык формалар · Сакал архитектурасы',
      ru: 'Классические силуэты · Архитектура бороды',
      en: 'Classic Silhouettes · Beard Architecture',
    },
    bio: {
      ky: 'Алматыда жана Стамбулда билим алган. Күн сайын татаал жасалгалоону талап кылбаган так классикалык формалар боюнча адис.',
      ru: 'Прошёл обучение в Алматы и Стамбуле. Специализируется на строгих мужских формах, которые держат линию без сложной ежедневной укладки.',
      en: 'Trained in Almaty and Istanbul. Specializes in sharp classic shapes that hold their structure cleanly with minimal daily styling.',
    },
  },
  {
    id: 'timur',
    experienceYears: 6,
    image: '/src/assets/images/barber_portrait_timur_1797342384531.jpg',
    availableSlots: ['11:00', '13:00', '15:00', '17:00', '18:30', '20:00'],
    name: {
      ky: 'Тимур Исаков',
      ru: 'Тимур Исаков',
      en: 'Timur Isakov',
    },
    role: {
      ky: 'Улук чебер',
      ru: 'Старший мастер',
      en: 'Senior Barber',
    },
    specialty: {
      ky: 'Кайчы менен кырктыруу · Узартылган формалар',
      ru: 'Стрижка ножницами · Удлинённые формы',
      en: 'Scissor Work · Medium & Long Styles',
    },
    bio: {
      ky: 'Калың жана тармал чачтар менен кылдат иштөө, бет түзүлүшүнө жараша текстура тандоо жана тоо климатына ылайык кеңеш берүү.',
      ru: 'Тонкая работа с плотными и вьющимися волосами, подбор текстуры под форму лица и персональные рекомендации по уходу в горном климате.',
      en: 'Precision work with dense and textured hair, tailoring proportion to facial geometry and offering alpine haircare guidance.',
    },
  },
  {
    id: 'daniyar',
    experienceYears: 7,
    image: '/src/assets/images/barber_portrait_daniyar_1797342387629.jpg',
    availableSlots: ['10:00', '11:30', '13:30', '15:30', '17:30', '19:00'],
    name: {
      ky: 'Данияр Садыков',
      ru: 'Данияр Садыков',
      en: 'Daniyar Sadykov',
    },
    role: {
      ky: 'Топ-барбер',
      ru: 'Топ-барбер',
      en: 'Master Barber',
    },
    specialty: {
      ky: 'Таза фейд · Королдук кыруу',
      ru: 'Чистый фейд · Королевское бритьё',
      en: 'Seamless Fades · Royal Shaves',
    },
    bio: {
      ky: 'Так графика жана устара менен салттуу кыруу чебери. Эртең мененки кыска визитти тынч эс алуу ритуалына айлантат.',
      ru: 'Мастер детальной графики и традиционного бритья опасной бритвой. Превращает быстрый утренний визит в спокойный ритуал восстановления.',
      en: 'Specialist in clean fades and traditional straight-razor shaves, turning a morning appointment into a calm restorative ritual.',
    },
  },
];

export const REVIEWS: LocalizedReview[] = [
  {
    id: 'rev-1',
    author: {
      ky: 'Эрлан Жумабаев',
      ru: 'Эрлан Джумабаев',
      en: 'Erlan Dzhumabaev',
    },
    origin: {
      ky: 'Чолпон-Ата · яхта пристанынын ээси',
      ru: 'Чолпон-Ата · владелец яхтенного причала',
      en: 'Cholpon-Ata · Marina Owner',
    },
    service: {
      ky: 'KÖL ритуалы: Чач кырктыруу + Сакал',
      ru: 'Ритуал KÖL: Стрижка + Борода',
      en: 'The KÖL Ritual: Cut + Beard',
    },
    quote: {
      ky: 'Мурун чач кырктыруу үчүн Бишкекке барууга туура келчү. KÖL клубундагы креслолордун, стерилдүүлүктүн жана тынч тейлөөнүн деңгээли бул маселени толук чечти — Азаматка ар үч жумада келем.',
      ru: 'Раньше приходилось ездить на стрижку в Бишкек. В KÖL уровень кресел, стерильности и спокойного сервиса сразу снял этот вопрос — хожу к Азамату каждые три недели.',
      en: 'I used to drive to Bishkek just for a proper cut. KÖL’s chairs, hygiene standards, and calm atmosphere solved that immediately — I book with Azamat every three weeks.',
    },
    visitDate: {
      ky: 'Ноябрь 2026',
      ru: 'Ноябрь 2026',
      en: 'November 2026',
    },
  },
  {
    id: 'rev-2',
    author: {
      ky: 'Максат Асанов',
      ru: 'Максат Асанов',
      en: 'Maksat Asanov',
    },
    origin: {
      ky: 'Бишкек · архитектор',
      ru: 'Бишкек · архитектор',
      en: 'Bishkek · Architect',
    },
    service: {
      ky: 'Кайчы менен узартылган кырктыруу',
      ru: 'Удлинённая стрижка ножницами',
      en: 'Full Scissor Cut',
    },
    quote: {
      ky: 'Ысык-Көлгө дем алыш күндөрү келип, ишкер жолугушуунун алдында Тимурга жазылдым. Кайчы менен мыкты иштелди — форма бир ай бою тыкан сакталды.',
      ru: 'Останавливался на Иссык-Куле на выходные, записался к Тимуру перед деловым ужином. Отличная работа исключительно ножницами — форма держалась аккуратно целый месяц.',
      en: 'Stayed at Issyk-Kul for the weekend and booked Timur before a client dinner. Outstanding scissor-only work — the cut held its shape effortlessly for a full month.',
    },
    visitDate: {
      ky: 'Октябрь 2026',
      ru: 'Октябрь 2026',
      en: 'October 2026',
    },
  },
  {
    id: 'rev-3',
    author: {
      ky: 'Руслан Кенешов',
      ru: 'Руслан Кенешов',
      en: 'Ruslan Keneshov',
    },
    origin: {
      ky: 'Алматы · жээк коногу',
      ru: 'Алматы · гость побережья',
      en: 'Almaty · Lakeside Guest',
    },
    service: {
      ky: 'Королдук кыруу',
      ru: 'Королевское бритьё',
      en: 'Royal Straight-Razor Shave',
    },
    quote: {
      ky: 'Ашуудан өткөн жолдон кийин ысык сүлгү, эвкалипт жыты жана жаңы эспрессо бул жерде каалаган спадан артык иштейт. Шашпаган чыныгы эркектер клубу.',
      ru: 'После дороги через перевал горячее полотенце, аромат эвкалипта и свежий эспрессо здесь работают лучше любого спа. Настоящий мужской клуб без суеты.',
      en: 'After the mountain drive over the pass, the steamed eucalyptus towel and fresh espresso beat any spa. A genuine men’s club with zero rush.',
    },
    visitDate: {
      ky: 'Сентябрь 2026',
      ru: 'Сентябрь 2026',
      en: 'September 2026',
    },
  },
];
