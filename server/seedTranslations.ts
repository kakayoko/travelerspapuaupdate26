import type {
  Article,
  ArticleCategory,
  Ebook,
  GalleryItem,
  LocaleCode,
  Service,
  ServiceCategory,
  TeamMember,
  TravelGuideStep,
  WebsiteSettings,
} from '../src/types';
import type { DatabaseSchema } from './db';

type NonIdLocale = Exclude<LocaleCode, 'id'>;

const SERVICE_CATEGORY_SEED: Record<number, Partial<Record<NonIdLocale, { name: string; description: string }>>> = {
  1: {
    en: {
      name: 'Homestays & Resorts',
      description: 'Beachfront and overwater stays run by indigenous Papuan hosts across the Dampier Strait.',
    },
    it: {
      name: 'Homestay e Resort',
      description: 'Alloggi sulla spiaggia e palafitte sull’acqua gestiti da famiglie locali papuane nello Stretto di Dampier.',
    },
    zh: {
      name: '海岛民宿与度假村',
      description: '位于丹皮尔海峡、由巴布亚原住民家庭及当地经营者管理的海滨与水上屋住宿。',
    },
    fr: {
      name: 'Homestays & Resorts',
      description: 'Hébergements sur la plage et sur pilotis gérés par des familles locales papoues dans le détroit de Dampier.',
    },
    ru: {
      name: 'Хоумстеи и курорты',
      description: 'Пляжные бунгало и дома на воде от коренных жителей Папуа в проливе Дампир.',
    },
  },
  2: {
    en: {
      name: 'Diving & Snorkeling',
      description: 'Verified dive centers and local snorkeling guides across Raja Ampat coral reefs.',
    },
    it: {
      name: 'Diving e Snorkeling',
      description: 'Centri sub verificati e guide locali per snorkeling nelle barriere coralline di Raja Ampat.',
    },
    zh: {
      name: '深潜与浮潜',
      description: '经过实地核实的潜水中心及四王群岛优质珊瑚礁当地浮潜向导服务。',
    },
    fr: {
      name: 'Plongée & Snorkeling',
      description: 'Centres de plongée vérifiés et guides locaux de snorkeling sur les récifs coralliens de Raja Ampat.',
    },
    ru: {
      name: 'Дайвинг и снорклинг',
      description: 'Проверенные дайв-центры и местные гиды для снорклинга на лучших рифах Раджа-Ампат.',
    },
  },
  3: {
    en: {
      name: 'Open & Private Trips',
      description: 'Boat excursions to Piaynemo, Wayag, Kabui Bay, and Sorong city routes.',
    },
    it: {
      name: 'Tour di Gruppo e Privati',
      description: 'Escursioni in barca a Piaynemo, Wayag, Baia di Kabui e itinerari nella città di Sorong.',
    },
    zh: {
      name: '拼团游与私人包船',
      description: '前往皮亚涅莫、瓦亚格、卡布伊湾及索龙市区的包船跳岛行程。',
    },
    fr: {
      name: 'Excursions Collectives & Privées',
      description: 'Excursions en bateau vers Piaynemo, Wayag, la baie de Kabui et la ville de Sorong.',
    },
    ru: {
      name: 'Групповые и частные туры',
      description: 'Лодочные туры в Пиайнемо, Ваяг, залив Кабуи и экскурсии по Соронгу.',
    },
  },
  4: {
    en: {
      name: 'Sorong–Waisai Ferry Tickets',
      description: 'Fast ferry ticket coordination between Sorong and Waisai with port assistance.',
    },
    it: {
      name: 'Biglietti Traghetto Sorong–Waisai',
      description: 'Coordinamento biglietti del traghetto veloce Sorong–Waisai con assistenza al porto.',
    },
    zh: {
      name: '索龙–瓦伊赛快艇船票',
      description: '索龙至瓦伊赛往返快艇官方船票协调预订，含码头接应协助。',
    },
    fr: {
      name: 'Billets Ferry Sorong–Waisai',
      description: 'Réservation coordonnée des billets de ferry rapide Sorong–Waisai avec assistance portuaire.',
    },
    ru: {
      name: 'Билеты на паром Соронг–Ваисаи',
      description: 'Оформление билетов на скоростной паром Соронг–Ваисаи с сопровождением в порту.',
    },
  },
  5: {
    en: {
      name: 'Land Transport (Waisai)',
      description: 'Local drivers and vehicles on Waigeo Island for port, airport transfers, and island tours.',
    },
    it: {
      name: 'Trasporto Terrestre (Waisai)',
      description: 'Auto e autisti locali sull’isola di Waigeo per trasferimenti porto, aeroporto ed escursioni.',
    },
    zh: {
      name: '瓦伊赛陆地交通',
      description: '卫吉岛当地车辆与司机，提供港口、机场接送及瓦伊赛陆地观光。',
    },
    fr: {
      name: 'Transport Terrestre (Waisai)',
      description: 'Véhicules et chauffeurs locaux sur l’île de Waigeo pour transferts port, aéroport et visites.',
    },
    ru: {
      name: 'Наземный транспорт (Ваисаи)',
      description: 'Автомобили с местными водителями на острове Вайгео для трансферов и поездок по острову.',
    },
  },
  6: {
    en: {
      name: 'Land Transport (Sorong)',
      description: 'Airport pickups from DEO Sorong to Sorong Harbor or city hotels.',
    },
    it: {
      name: 'Trasporto Terrestre (Sorong)',
      description: 'Trasferimenti dall’aeroporto DEO di Sorong al porto o agli hotel in città.',
    },
    zh: {
      name: '索龙陆地交通',
      description: '索龙 DEO 机场接机直达人民码头或索龙市区酒店。',
    },
    fr: {
      name: 'Transport Terrestre (Sorong)',
      description: 'Transferts depuis l’aéroport DEO de Sorong vers le port ou les hôtels en ville.',
    },
    ru: {
      name: 'Наземный транспорт (Соронг)',
      description: 'Встреча в аэропорту DEO Соронг и трансфер в порт или отель.',
    },
  },
  7: {
    en: {
      name: 'Merchandise & Souvenirs',
      description: 'Authentic Papuan Noken bags, wood carvings, highland coffee, and reef-safe travel gear.',
    },
    it: {
      name: 'Artigianato e Souvenir',
      description: 'Borse tradizionali Noken della Papua, sculture in legno, caffè degli altopiani e accessori eco-friendly.',
    },
    zh: {
      name: '特色手信与纪念品',
      description: '正宗巴布亚 Noken 编织包、木雕、巴布亚高山咖啡及珊瑚友好旅行用品。',
    },
    fr: {
      name: 'Artisanat & Souvenirs',
      description: 'Sacs Noken authentiques de Papouasie, sculptures sur bois, café des hauts plateaux et équipement écoresponsable.',
    },
    ru: {
      name: 'Сувениры и товары Папуа',
      description: 'Традиционные папуасские сумки Нокен, резьба по дереву, горный кофе и экотовары.',
    },
  },
  8: {
    en: {
      name: 'Speedboat Transport',
      description: 'Private speedboat charters and inter-island transfers across Sorong, Waisai, and Raja Ampat islands.',
    },
    it: {
      name: 'Trasporto in Motoscafo',
      description: 'Noleggio privato di motoscafi e trasferimenti tra isole da Sorong, Waisai e l’arcipelago di Raja Ampat.',
    },
    zh: {
      name: '快艇包船交通',
      description: '往返索龙、瓦伊赛及四王群岛各旅游村落的私人快艇接送与跳岛包船服务。',
    },
    fr: {
      name: 'Transport en Speedboat',
      description: 'Affrètement privé de hors-bord et transferts entre îles depuis Sorong, Waisai et tout Raja Ampat.',
    },
    ru: {
      name: 'Скоростной катер',
      description: 'Аренда скоростных катеров и межостровные трансферы из Соронга, Ваисаи и по всему архипелагу Раджа-Ампат.',
    },
  },
};

const SERVICE_SEED: Record<number, NonNullable<Service['translations']>> = {
  1: {
    en: {
      name: 'Yenbeser Lagoon Overwater Homestay',
      category_name: 'Homestays & Resorts',
      location: 'Gam Island, Dampier Strait',
      short_description: 'Timber overwater bungalows in Yenbeser Village with direct house-reef access and 3 daily home-cooked meals.',
      full_description:
        'Located along the calm shore of Yenbeser Village on Gam Island, this homestay is run by a local Papuan family verified in person by our DAMPIER team. Rooms feature mosquito nets, clean bedding, evening-to-morning power outlets, and a private jetty for snorkeling right outside your bungalow.',
      price_label: 'IDR 650,000 / guest / night (3 meals included)',
      duration_label: 'Minimum 2 Nights (Check-in 14:00 WIT)',
      meeting_point: 'Waisai Harbor (35-minute boat pickup)',
      facilities: ['3 daily meals (fresh local menu)', 'Coffee, tea & refillable drinking water', 'Direct house-reef snorkeling jetty', 'Clean bathroom & mosquito net', 'Generator electricity 18:00–06:00 WIT'],
      itinerary: [
        'Day 1: Pickup at Waisai Harbor to Yenbeser Village & overwater bungalow check-in.',
        'Day 1 Evening: Relaxed house-reef snorkeling right off the jetty at sunset.',
        'Day 2 Morning: Home-cooked breakfast, Dampier Strait coral exploration & Bird-of-Paradise walk.',
        'Day 2 Afternoon: Warm lunch on the wooden pier, lagoon rest & photos in clear water.',
        'Day 3 Morning: Breakfast, check-out & boat transfer back to Waisai Harbor.',
      ],
      exclusions: [
        'Raja Ampat BLUD marine conservation card IDR 1,000,000',
        'Sorong–Waisai fast ferry tickets IDR 175,000',
      ],
      requirements: [
        'Valid passport or ID card (KTP) upon check-in',
        'Reef-safe sunscreen',
      ],
      additional_info: 'Around 35 minutes by boat from Waisai Harbor. Our team coordinates direct jetty pickup for arriving guests.',
      cancellation_policy: 'Full refund (minus bank transfer fee) for cancellations up to 14 days prior. Flexible rescheduling subject to room availability.',
    },
    it: {
      name: 'Yenbeser Lagoon Overwater Homestay',
      category_name: 'Homestay e Resort',
      location: 'Isola di Gam, Stretto di Dampier',
      short_description: 'Bungalow in legno sull’acqua nel villaggio di Yenbeser con accesso diretto al reef e 3 pasti al giorno.',
      full_description:
        'Situato lungo la costa tranquilla del villaggio di Yenbeser sull’isola di Gam, questo homestay è gestito da una famiglia locale verificata di persona dal team DAMPIER. Le camere dispongono di zanzariere, letti puliti, prese elettriche serali e pontile privato per fare snorkeling davanti alla camera.',
      price_label: '650.000 IDR / ospite / notte (3 pasti inclusi)',
      duration_label: 'Minimo 2 Notti (Check-in 14:00 WIT)',
      meeting_point: 'Porto di Waisai (trasferimento in barca 35 minuti)',
      itinerary: [
        'Giorno 1: Accoglienza al porto di Waisai, trasferimento a Yenbeser e check-in nel bungalow sull’acqua.',
        'Giorno 1 Sera: Snorkeling rilassante sul reef davanti all’alloggio al tramonto.',
        'Giorno 2 Mattina: Colazione locale, esplorazione coralli dello Stretto di Dampier e passeggiata naturalistica.',
        'Giorno 2 Pomeriggio: Pranzo caldo sul pontile in legno, relax e foto nella laguna cristallina.',
        'Giorno 3 Mattina: Colazione, check-out e rientro in barca al porto di Waisai.',
      ],
      facilities: ['3 pasti al giorno (cucina locale fresca)', 'Caffè, tè e acqua potabile illimitata', 'Pontile diretto per snorkeling sul reef', 'Bagno pulito e zanzariera', 'Elettricità con generatore 18:00–06:00 WIT'],
      exclusions: [
        'Carta di conservazione marina BLUD Raja Ampat 1.000.000 IDR',
        'Biglietti traghetto veloce Sorong–Waisai 175.000 IDR',
      ],
      requirements: [
        'Passaporto o documento d’identità valido al check-in',
        'Crema solare reef-safe',
      ],
      additional_info: 'Circa 35 minuti in barca dal porto di Waisai. Il nostro team organizza il trasferimento diretto dal molo.',
      cancellation_policy: 'Rimborso completo (al netto delle spese bancarie) fino a 14 giorni prima. Cambio date flessibile secondo disponibilità.',
    },
    zh: {
      name: '延贝塞尔泻湖水上民宿 (Yenbeser Lagoon Overwater Homestay)',
      category_name: '海岛民宿与度假村',
      location: '甘岛 · 丹皮尔海峡',
      short_description: '位于延贝塞尔村清澈海域的木质水上屋，门前直通珊瑚礁并含每日三餐。',
      full_description:
        '坐落于甘岛延贝塞尔村宁静海岸，由经 DAMPIER 团队实地核实的当地家庭经营。房间配备防蚊帐、整洁床品、夜间至清晨供电插座以及专供门口浮潜的私人木栈道。',
      price_label: 'IDR 650,000 / 人 / 晚（含每日三餐）',
      duration_label: '至少连住 2 晚（14:00 WIT 办理入住）',
      meeting_point: '瓦伊赛码头（船程接送约 35 分钟）',
      itinerary: [
        '第 1 天：瓦伊赛码头接船前往延贝塞尔村，入住水上木屋民宿。',
        '第 1 天傍晚：在民宿门前木栈道直接下水浮潜并欣赏海上日落。',
        '第 2 天上午：享用当地早餐，探索丹皮尔海峡珊瑚礁并清晨林间观天堂鸟。',
        '第 2 天下午：木栈道热食午餐、泻湖碧海拍照与休闲时光。',
        '第 3 天上午：早餐后退房，乘船送回瓦伊赛码头。',
      ],
      facilities: ['每日三餐（新鲜当地餐食）', '咖啡、茶与免费直饮水补给', '门前直通珊瑚礁浮潜栈道', '洁净卫浴与防蚊帐', '发电机供电 18:00–06:00 WIT'],
      exclusions: [
        '四王群岛 BLUD 海洋保育卡 IDR 1,000,000',
        '索龙–瓦伊赛快艇船票 IDR 175,000',
      ],
      requirements: [
        '办理入住时出示有效护照或身份证件',
        '珊瑚友好型防晒霜',
      ],
      additional_info: '距瓦伊赛码头乘船约 35 分钟，我们团队可为您协调码头接船服务。',
      cancellation_policy: '入住前 14 天取消可全额退款（扣除银行转账手续费）；可根据空房灵活改期。',
    },
    fr: {
      name: 'Yenbeser Lagoon Overwater Homestay',
      category_name: 'Homestays & Resorts',
      location: 'Île de Gam, Détroit de Dampier',
      short_description: 'Bungalows en bois sur pilotis à Yenbeser avec accès direct au récif et 3 repas par jour.',
      full_description:
        'Situé sur la côte paisible du village de Yenbeser à Gam, cet homestay est géré par une famille papoue vérifiée sur place par notre équipe DAMPIER. Chambres équipées de moustiquaires, literie propre, électricité en soirée et ponton privé pour le snorkeling.',
      price_label: '650 000 IDR / pers. / nuit (3 repas inclus)',
      duration_label: 'Minimum 2 Nuits (Check-in 14h00 WIT)',
      meeting_point: 'Port de Waisai (transfert bateau 35 minutes)',
      itinerary: [
        'Jour 1 : Prise en charge au port de Waisai vers le village de Yenbeser et installation sur pilotis.',
        'Jour 1 Soir : Snorkeling paisible devant le bungalow au coucher du soleil.',
        'Jour 2 Matin : Petit-déjeuner local, découverte des récifs du détroit de Dampier et observation des oiseaux.',
        'Jour 2 Après-midi : Déjeuner chaud sur le ponton, détente et baignade dans le lagon cristallin.',
        'Jour 3 Matin : Petit-déjeuner, départ et transfert retour en bateau vers le port de Waisai.',
      ],
      facilities: ['3 repas par jour (cuisine locale fraîche)', 'Café, thé et eau potable à volonté', 'Ponton privé sur le récif corallien', 'Salle d’eau propre et moustiquaire', 'Électricité par générateur 18h00–06h00 WIT'],
      exclusions: [
        'Carte de conservation marine BLUD Raja Ampat 1 000 000 IDR',
        'Billets ferry rapide Sorong–Waisai 175 000 IDR',
      ],
      requirements: [
        'Passeport ou pièce d’identité valide à l’arrivée',
        'Crème solaire respectueuse des coraux',
      ],
      additional_info: 'À environ 35 minutes en bateau du port de Waisai. Notre équipe coordonne le bateau de prise en charge.',
      cancellation_policy: 'Remboursement intégral (hors frais bancaires) jusqu’à J-14. Modification de dates flexible selon disponibilité.',
    },
    ru: {
      name: 'Бунгало на воде Yenbeser Lagoon Overwater Homestay',
      category_name: 'Хоумстеи и курорты',
      location: 'Остров Гам, пролив Дампир',
      short_description: 'Деревянные бунгало на воде в деревне Йенбесер с выходом на домашний риф и трёхразовым питанием.',
      full_description:
        'Расположен на спокойном побережье деревни Йенбесер (остров Гам) и управляется местной семьёй, проверенной командой DAMPIER. В номерах есть москитные сетки, чистое бельё, вечернее электричество и собственный пирс для снорклинга прямо у бунгало.',
      price_label: '650 000 IDR / гость / ночь (3-разовое питание включено)',
      duration_label: 'Минимум 2 ночи (заезд с 14:00 WIT)',
      meeting_point: 'Порт Ваисаи (трансфер на лодке 35 минут)',
      itinerary: [
        'День 1: Встреча в порту Ваисаи, лодка в деревню Йенбесер и заселение в бунгало на воде.',
        'День 1 Вечер: Снорклинг у домашнего рифа прямо с пирса на закате.',
        'День 2 Утро: Домашний завтрак, рифы пролива Дампир и наблюдение за райскими птицами.',
        'День 2 День: Тёплый обед на деревянном пирсе и отдых в прозрачной лагуне Йенбесер.',
        'День 3 Утро: Завтрак, выезд и обратный трансфер на лодке в порт Ваисаи.',
      ],
      facilities: ['3-разовое свежее местное питание', 'Кофе, чай и питьевая вода', 'Собственный пирс для снорклинга', 'Чистый санузел и москитная сетка', 'Генератор 18:00–06:00 WIT'],
      exclusions: [
        'Природоохранная карта BLUD Раджа-Ампат 1 000 000 IDR',
        'Билеты на скоростной паром Соронг–Ваисаи 175 000 IDR',
      ],
      requirements: [
        'Действующий паспорт или удостоверение личности при заезде',
        'Солнцезащитный крем, безопасный для кораллов',
      ],
      additional_info: 'Около 35 минут на лодке от порта Ваисаи. Наша команда организует встречу прямо у причала.',
      cancellation_policy: 'Полный возврат (за вычетом банковской комиссии) при отмене за 14 дней. Возможен перенос дат при наличии мест.',
    },
  },
  2: {
    en: {
      name: 'Dampier Strait Reef Diving & Manta Trip',
      category_name: 'Diving & Snorkeling',
      location: 'Kri & Mansuar Islands, Raja Ampat',
      short_description: '2-dive boat excursion to Cape Kri, Sardine Reef, and Manta Sandy with certified local dive guides.',
      full_description:
        'Explore the highest marine biodiversity on Earth with verified local dive centers on Kri and Mansuar. Dive boats carry tank racks, life jackets, first-aid kits, emergency oxygen, and serve a warm island lunch.',
      price_label: 'IDR 1,950,000 / diver (2 dives + boat)',
      itinerary: [
        '07:30 WIT: Gear check and safety briefing with certified local dive guide.',
        '08:15 WIT: First boat dive at Cape Kri or Sardine Reef.',
        '10:30 WIT: Surface interval on a sandy beach with warm tea and snacks.',
        '11:30 WIT: Second dive at Manta Sandy followed by hot island lunch.',
      ],
      facilities: ['2x guided boat dives', 'Tanks & weights included', 'Hot island lunch & drinking water', 'Experienced local dive guide', 'Full marine safety equipment'],
      additional_info: 'Minimum Open Water certification required. Full dive gear rental is available separately with transparent rates.',
      cancellation_policy: 'If weather or sea conditions are declared unsafe by the captain and harbor authority, dives are rescheduled or refunded.',
    },
    it: {
      name: 'Immersioni nel Reef di Dampier e Manta Trip',
      category_name: 'Diving e Snorkeling',
      location: 'Isole Kri e Mansuar, Raja Ampat',
      short_description: 'Escursione da 2 immersioni a Cape Kri, Sardine Reef e Manta Sandy con guide sub locali certificate.',
      full_description:
        'Esplora la più ricca biodiversità marina del pianeta con i centri diving locali partner a Kri e Mansuar. Barche attrezzate con portabombole, giubbotti salvagente, kit medico, ossigeno d’emergenza e pranzo caldo sull’isola.',
      price_label: '1.950.000 IDR / sub (2 immersioni + barca)',
      itinerary: [
        '07:30 WIT: Controllo attrezzatura e briefing di sicurezza con guida sub certificata.',
        '08:15 WIT: Prima immersione dalla barca a Cape Kri o Sardine Reef.',
        '10:30 WIT: Pausa su spiaggia bianca con tè caldo e snack.',
        '11:30 WIT: Seconda immersione a Manta Sandy e pranzo caldo sull’isola.',
      ],
      facilities: ['2 immersioni guidate dalla barca', 'Bombole e zavorre incluse', 'Pranzo e acqua potabile', 'Guida sub locale esperta', 'Dotazioni complete di sicurezza'],
      additional_info: 'Richiesto brevetto minimo Open Water. Noleggio attrezzatura completa disponibile con tariffa trasparente.',
      cancellation_policy: 'In caso di meteo o mare avverso dichiarato non sicuro dal capitano, l’uscita viene spostata o rimborsata.',
    },
    zh: {
      name: '丹皮尔海峡珊瑚礁潜水与魔鬼鱼之旅',
      category_name: '深潜与浮潜',
      location: '克里岛与曼苏阿尔岛 · 四王群岛',
      short_description: '持证当地潜导带领前往 Cape Kri、Sardine Reef 与 Manta Sandy 体验 2 次船潜。',
      full_description:
        '与克里岛及曼苏阿尔岛合作潜水中心一起探索地球上海洋生物多样性最丰富的海域。潜船配有气瓶架、救生衣、急救箱、应急氧气以及热食岛屿午餐。',
      price_label: 'IDR 1,950,000 / 潜水员（2 潜 + 潜船）',
      itinerary: [
        '07:30 WIT：检查潜水装备并由持证潜导进行安全简报。',
        '08:15 WIT：前往 Cape Kri 或 Sardine Reef 完成第一潜。',
        '10:30 WIT：登上白沙滩休息水面间隔，享用热茶与茶点。',
        '11:30 WIT：前往 Manta Sandy 进行第二潜并在海岛享用热食午餐。',
      ],
      facilities: ['2 次当地潜导船潜', '含气瓶与配重', '岛屿热食午餐与饮用水', '经验丰富的当地潜导', '全套海上安全急救装备'],
      additional_info: '需持有至少 Open Water 开放水域潜水证；如需租赁全套潜水装备可单独透明计费。',
      cancellation_policy: '若船长与海事部门判定海况或天气不安全，可改期或退费。',
    },
    fr: {
      name: 'Plongée Récif Détroit de Dampier & Raies Manta',
      category_name: 'Plongée & Snorkeling',
      location: 'Îles Kri & Mansuar, Raja Ampat',
      short_description: 'Sortie de 2 plongées à Cape Kri, Sardine Reef et Manta Sandy avec guides locaux certifiés.',
      full_description:
        'Découvrez la plus grande biodiversité marine au monde avec nos centres partenaires locaux à Kri et Mansuar. Bateaux équipés de porte-bouteilles, gilets, trousse de secours, oxygène d’urgence et déjeuner chaud sur l’île.',
      price_label: '1 950 000 IDR / plongeur (2 plongées + bateau)',
      itinerary: [
        '07h30 WIT : Vérification du matériel et briefing sécurité avec guide certifié.',
        '08h15 WIT : Première plongée bateau à Cape Kri ou Sardine Reef.',
        '10h30 WIT : Pause sur une plage de sable blanc avec boisson chaude.',
        '11h30 WIT : Seconde plongée à Manta Sandy suivie d’un déjeuner chaud sur l’île.',
      ],
      facilities: ['2 plongées encadrées en bateau', 'Bouteilles & plombs inclus', 'Déjeuner chaud & eau potable', 'Guide de plongée local expérimenté', 'Équipement complet de sécurité'],
      additional_info: 'Niveau minimum Open Water requis. Location d’équipement complet disponible séparément à tarif transparent.',
      cancellation_policy: 'Si la météo ou la mer est jugée dangereuse par le capitaine, report ou remboursement garanti.',
    },
    ru: {
      name: 'Дайвинг на рифах пролива Дампир и Манты',
      category_name: 'Дайвинг и снорклинг',
      location: 'Острова Кри и Мансуар, Раджа-Ампат',
      short_description: '2 погружения с лодки на Cape Kri, Sardine Reef и Manta Sandy с сертифицированным местным гидом.',
      full_description:
        'Откройте богатое морское биоразнообразие вместе с проверенными дайв-центрами на Кри и Мансуаре. Лодки оборудованы стойками для баллонов, жилетами, аптечкой, кислородом и горячим обедом на острове.',
      price_label: '1 950 000 IDR / дайвер (2 погружения + лодка)',
      itinerary: [
        '07:30 WIT: Проверка снаряжения и инструктаж по безопасности с гидом.',
        '08:15 WIT: Первое погружение с лодки на Cape Kri или Sardine Reef.',
        '10:30 WIT: Отдых на белом песчаном пляже, чай и лёгкие закуски.',
        '11:30 WIT: Второе погружение на Manta Sandy и горячий обед на острове.',
      ],
      facilities: ['2 погружения с гидом с лодки', 'Баллоны и грузы', 'Обед и питьевая вода', 'Опытный местный дайв-гид', 'Полный комплект средств безопасности'],
      additional_info: 'Требуется сертификат не ниже Open Water. Аренда полного комплекта снаряжения доступна отдельно.',
      cancellation_policy: 'При неблагоприятной погоде и запрете капитана выход переносится или возвращается оплата.',
    },
  },
  3: {
    en: {
      name: 'Piaynemo, Star Lagoon & Sandbank Private Boat',
      category_name: 'Open & Private Trips',
      location: 'Piaynemo & Sauwandarek, Raja Ampat',
      short_description: 'Full-day twin-engine speedboat charter to Piaynemo karst viewpoints and Sauwandarek Village.',
      full_description:
        'An iconic Raja Ampat day route paced comfortably without rushing. Depart early from Waisai or your Dampier Strait homestay to climb Piaynemo viewpoint and Telaga Bintang, swim with reef fish beneath Sauwandarek jetty, and stop at Pasir Timbul sandbank at low tide.',
      price_label: 'IDR 5,800,000 / boat (up to 8 guests)',
      itinerary: [
        '07:30 WIT: Morning departure from Waisai or your homestay jetty by twin-engine speedboat.',
        '09:30 WIT: Guided walk up Piaynemo karst viewpoint & Star Lagoon (Telaga Bintang).',
        '12:00 WIT: Lunch break & fish-filled snorkeling beneath Sauwandarek jetty.',
        '14:30 WIT: Low-tide photo stop at Pasir Timbul sandbank before afternoon return.',
      ],
      facilities: ['Twin-engine speedboat + fuel', 'Experienced local captain & crew', 'Life jackets for every guest', 'Cooler box & bottled water', 'Low-tide timing coordination for Pasir Timbul'],
      additional_info: 'Rate is charged per boat charter rather than per person, making it cost-effective for groups of 4–8 travelers.',
      cancellation_policy: 'Free date change up to 7 days prior. Weather-related cancellations receive priority rescheduling.',
    },
    it: {
      name: 'Barca Privata Piaynemo, Laguna Stella e Banco di Sabbia',
      category_name: 'Tour di Gruppo e Privati',
      location: 'Piaynemo e Sauwandarek, Raja Ampat',
      short_description: 'Giornata intera in motoscafo bimotore privato verso i belvedere carsici di Piaynemo e il villaggio di Sauwandarek.',
      full_description:
        'Itinerario iconico di Raja Ampat pensato con ritmi rilassati. Partenza al mattino da Waisai o dal tuo homestay nello Stretto di Dampier verso il punto panoramico di Piaynemo, Telaga Bintang, snorkeling al molo di Sauwandarek e sosta a Pasir Timbul con la bassa marea.',
      price_label: '5.800.000 IDR / barca (fino a 8 ospiti)',
      itinerary: [
        '07:30 WIT: Partenza da Waisai o dal tuo homestay con motoscafo bimotore privato.',
        '09:30 WIT: Salita panoramica ai belvedere carsici di Piaynemo e Telaga Bintang.',
        '12:00 WIT: Pausa pranzo e snorkeling ricco di pesci al molo di Sauwandarek.',
        '14:30 WIT: Sosta fotografica a Pasir Timbul con bassa marea e rientro pomeridiano.',
      ],
      facilities: ['Motoscafo bimotore + carburante', 'Capitano e equipaggio locale esperto', 'Giubbotti salvagente per tutti', 'Borsa frigo e acqua minerale', 'Coordinamento orari marea per Pasir Timbul'],
      additional_info: 'Il prezzo è inteso per intera imbarcazione, molto conveniente per gruppi da 4 a 8 persone.',
      cancellation_policy: 'Cambio data gratuito fino a 7 giorni prima. Riprogrammazione prioritaria in caso di maltempo.',
    },
    zh: {
      name: '皮亚涅莫、星形泻湖与白沙滩私人快艇包船',
      category_name: '拼团游与私人包船',
      location: '皮亚涅莫与绍万达雷克 · 四王群岛',
      short_description: '双引擎快艇全天私人包船，游览皮亚涅莫观景台、星形泻湖与绍万达雷克村。',
      full_description:
        '节奏舒适不赶路的四王群岛经典一日路线。清晨从瓦伊赛或丹皮尔海峡民宿出发，登上皮亚涅莫观景台、探访星形泻湖、在绍万达雷克木栈道下与鱼群共游，并在退潮时登陆白沙滩沙洲。',
      price_label: 'IDR 5,800,000 / 船（最多 8 位客人）',
      itinerary: [
        '07:30 WIT：从瓦伊赛或民宿栈道乘双引擎快艇出发。',
        '09:30 WIT：徒步登上皮亚涅莫喀斯特观景台与星形泻湖。',
        '12:00 WIT：午餐休息，随后在绍万达雷克栈道下浮潜观赏鱼群。',
        '14:30 WIT：退潮时停靠 Pasir Timbul 拖尾白沙滩拍照后返程。',
      ],
      facilities: ['双引擎快艇 + 燃油费', '经验丰富的当地船长与船员', '按人数配备救生衣', '冷藏箱与瓶装饮用水', '精准安排退潮时段登陆沙洲'],
      additional_info: '按整船计费而非按人头收费，非常适合 4–8 人小团体分摊费用。',
      cancellation_policy: '出发前 7 天可免费改期；如遇恶劣天气将优先安排改期。',
    },
    fr: {
      name: 'Bateau Privé Piaynemo, Lagon Étoile & Banc de Sable',
      category_name: 'Excursions Collectives & Privées',
      location: 'Piaynemo & Sauwandarek, Raja Ampat',
      short_description: 'Journée complète en hors-bord bimoteur privé vers les belvédères de Piaynemo et le village de Sauwandarek.',
      full_description:
        'Un circuit emblématique de Raja Ampat pensé pour profiter sans précipitation. Départ matinal depuis Waisai ou votre homestay vers le panorama de Piaynemo, Telaga Bintang, snorkeling au ponton de Sauwandarek et halte au banc de sable de Pasir Timbul à marée basse.',
      price_label: '5 800 000 IDR / bateau (jusqu’à 8 pers.)',
      itinerary: [
        '07h30 WIT : Départ de Waisai ou de votre homestay en hors-bord bimoteur.',
        '09h30 WIT : Montée panoramique au belvédère de Piaynemo et Lagon Étoile.',
        '12h00 WIT : Déjeuner et snorkeling poissonneux sous le ponton de Sauwandarek.',
        '14h30 WIT : Halte photo à Pasir Timbul à marée basse puis retour.',
      ],
      facilities: ['Hors-bord bimoteur + carburant', 'Capitaine et équipage locaux expérimentés', 'Gilets de sauvetage pour chaque passager', 'Glacière et eau minérale', 'Coordination de la marée pour Pasir Timbul'],
      additional_info: 'Tarif calculé par bateau et non par personne, très avantageux pour des groupes de 4 à 8 voyageurs.',
      cancellation_policy: 'Modification gratuite jusqu’à J-7. Report prioritaire en cas de mauvaise météo.',
    },
    ru: {
      name: 'Частный катер: Пиайнемо, Звёздная лагуна и Песчаная отмель',
      category_name: 'Групповые и частные туры',
      location: 'Пиайнемо и Саувандарек, Раджа-Ампат',
      short_description: 'Полнодневная аренда двухмоторного катера на смотровую площадку Пиайнемо и в деревню Саувандарек.',
      full_description:
        'Классический маршрут Раджа-Ампат в спокойном темпе. Утренний выезд из Ваисаи или вашего хоумстея к панораме Пиайнемо, озеру Телага Бинтанг, снорклинг у пирса Саувандарек и остановка на песчаной косе Пасир Тимбул во время отлива.',
      price_label: '5 800 000 IDR / лодка (до 8 человек)',
      itinerary: [
        '07:30 WIT: Выезд из Ваисаи или от причала хоумстея на двухмоторном катере.',
        '09:30 WIT: Подъём на смотровую площадку Пиайнемо и Звёздную лагуну.',
        '12:00 WIT: Обед и снорклинг среди рыб у пирса деревни Саувандарек.',
        '14:30 WIT: Фотоостановка на песчаной отмели Пасир Тимбул во время отлива и возвращение.',
      ],
      facilities: ['Двухмоторный катер и топливо', 'Опытный местный капитан и команда', 'Спасжилеты для всех гостей', 'Холодильник и питьевая вода', 'Учёт времени отлива для Пасир Тимбул'],
      additional_info: 'Оплата за лодку целиком, что особенно выгодно для компаний из 4–8 человек.',
      cancellation_policy: 'Бесплатный перенос даты за 7 дней. При плохой погоде приоритетный перенос.',
    },
  },
  4: {
    en: {
      name: 'Sorong–Waisai Fast Ferry Ticket Coordination',
      category_name: 'Sorong–Waisai Ferry Tickets',
      location: 'Sorong Harbor – Waisai Harbor',
      short_description: 'Official Economy or VIP ferry seats for 09:00 & 14:00 WIT sailings without port ticket queues.',
      full_description:
        'We secure official fast ferry seats (Bahari Express / Marina Express) between Sorong Harbor and Waisai Harbor, while guiding port levy payments and BLUD conservation card pickup.',
      price_label: 'From IDR 175,000 (Domestic Eco) · IDR 300,000 (VIP)',
      itinerary: [
        '08:00 WIT: Port coordinator meets guests at Sorong Rakyat Harbor with boarding passes.',
        '09:00 / 14:00 WIT: Fast ferry crossing from Sorong to Waisai (~2 hours).',
        'Arrival in Waisai: Direct coordination with your homestay boat or local driver.',
      ],
      facilities: ['Confirmed official ferry seats', 'Boarding pass handed by port crew', 'Guidance for Sorong BLUD card desk', 'Real-time updates on departure gates'],
      additional_info: 'Official rates: VIP IDR 300,000 · Foreign Economy IDR 200,000 · Non-local Indonesian IDR 175,000 · Raja Ampat ID IDR 125,000. Port levies: Sorong IDR 12,000 & Waisai IDR 5,000.',
      cancellation_policy: 'Subject to official Sorong–Waisai fast ferry operator terms.',
    },
    it: {
      name: 'Biglietti Traghetto Veloce Sorong–Waisai A/R',
      category_name: 'Biglietti Traghetto Sorong–Waisai',
      location: 'Porto di Sorong – Porto di Waisai',
      short_description: 'Prenotazione posti ufficiali Economy o VIP per le corse delle 09:00 e 14:00 WIT senza file allo sportello.',
      full_description:
        'Garantiamo posti ufficiali sui traghetti veloci (Bahari Express / Marina Express) tra il porto di Sorong e quello di Waisai, assistendo anche per le tasse portuali e la carta di conservazione BLUD.',
      price_label: 'Da 175.000 IDR (Economica) · 300.000 IDR (VIP)',
      itinerary: [
        '08:00 WIT: Il nostro staff accoglie gli ospiti al porto di Sorong con le carte d’imbarco.',
        '09:00 / 14:00 WIT: Traversata in traghetto veloce Sorong–Waisai (~2 ore).',
        'Arrivo a Waisai: Coordinamento diretto con barca dell’homestay o autista locale.',
      ],
      facilities: ['Posti ufficiali confermati', 'Consegna carta d’imbarco al porto', 'Assistenza per carta BLUD a Sorong', 'Aggiornamenti orari in tempo reale'],
      additional_info: 'Tariffe ufficiali: VIP 300.000 IDR · Stranieri Economy 200.000 IDR · Residenti ID 175.000 IDR. Tasse portuali: Sorong 12.000 IDR e Waisai 5.000 IDR.',
      cancellation_policy: 'Secondo regolamento ufficiale dell’operatore navale Sorong–Waisai.',
    },
    zh: {
      name: '索龙–瓦伊赛往返快艇船票协调预订',
      category_name: '索龙–瓦伊赛快艇船票',
      location: '索龙码头 – 瓦伊赛码头',
      short_description: '代办 09:00 与 14:00 WIT 航班官方经济舱或 VIP 船票，免去码头窗口排队。',
      full_description:
        '协助锁定 Bahari Express / Marina Express 索龙人民码头至瓦伊赛码头官方快艇座位，并指引办理港口费及 BLUD 海洋保育卡。',
      price_label: '经济舱 IDR 175,000 起 · VIP 舱 IDR 300,000',
      itinerary: [
        '08:00 WIT：码头团队在索龙人民码头与旅客会合并交付登船牌。',
        '09:00 / 14:00 WIT：搭乘高速客轮前往瓦伊赛（航程约 2 小时）。',
        '抵达瓦伊赛：现场衔接民宿接船或陆地车辆。',
      ],
      facilities: ['锁定官方实名船位', '码头工作人员现场交付登船牌', '协助指引办理索龙 BLUD 保育卡', '实时通报航班靠泊变化'],
      additional_info: '官方票价：VIP 300,000 IDR · 外籍经济舱 200,000 IDR · 印尼国民 175,000 IDR。港口费：索龙 12,000 IDR，瓦伊赛 5,000 IDR。',
      cancellation_policy: '遵循索龙–瓦伊赛快艇船运公司官方退改规定。',
    },
    fr: {
      name: 'Coordination Billets Ferry Rapide Sorong–Waisai A/R',
      category_name: 'Billets Ferry Sorong–Waisai',
      location: 'Port de Sorong – Port de Waisai',
      short_description: 'Places officielles Économique ou VIP pour les départs de 09h00 et 14h00 WIT sans file d’attente.',
      full_description:
        'Nous réservons vos places officielles à bord des ferries rapides (Bahari Express / Marina Express) entre Sorong et Waisai et vous guidons pour les taxes portuaires et la carte de conservation BLUD.',
      price_label: 'Dès 175 000 IDR (Éco) · 300 000 IDR (VIP)',
      itinerary: [
        '08h00 WIT : Accueil au port de Sorong et remise des cartes d’embarquement.',
        '09h00 / 14h00 WIT : Traversée rapide en ferry Sorong–Waisai (~2 heures).',
        'Arrivée à Waisai : Coordination directe avec le bateau de votre homestay ou chauffeur.',
      ],
      facilities: ['Sièges officiels confirmés', 'Remise de la carte d’embarquement au port', 'Accompagnement carte BLUD à Sorong', 'Suivi en direct des horaires d’embarquement'],
      additional_info: 'Tarifs officiels : VIP 300 000 IDR · Étrangers Éco 200 000 IDR · Indonésiens 175 000 IDR. Taxes portuaires : Sorong 12 000 IDR, Waisai 5 000 IDR.',
      cancellation_policy: 'Soumis aux conditions officielles de la compagnie maritime Sorong–Waisai.',
    },
    ru: {
      name: 'Бронирование билетов на скоростной паром Соронг–Ваисаи',
      category_name: 'Билеты на паром Соронг–Ваисаи',
      location: 'Порт Соронг – Порт Ваисаи',
      short_description: 'Официальные билеты Эконом и VIP на рейсы 09:00 и 14:00 WIT без очереди в кассу порта.',
      full_description:
        'Мы бронируем официальные места на скоростном пароме (Bahari Express / Marina Express) между Соронгом и Ваисаи и помогаем с портовыми сборами и получением карты BLUD.',
      price_label: 'От 175 000 IDR (Эконом) · 300 000 IDR (VIP)',
      itinerary: [
        '08:00 WIT: Координатор встречает гостей в порту Соронг и передаёт посадочные талоны.',
        '09:00 / 14:00 WIT: Переправа на скоростном пароме Соронг–Ваисаи (~2 часа).',
        'Прибытие в Ваисаи: Встреча с лодкой хоумстея или местным водителем.',
      ],
      facilities: ['Подтверждённые официальные места', 'Передача посадочного талона в порту', 'Помощь с оформлением карты BLUD', 'Актуальная информация о посадке'],
      additional_info: 'Официальные тарифы: VIP 300 000 IDR · Иностранцы Эконом 200 000 IDR · Граждане Индонезии 175 000 IDR. Сборы порта: Соронг 12 000 IDR, Ваисаи 5 000 IDR.',
      cancellation_policy: 'Согласно официальным правилам перевозчика Соронг–Ваисаи.',
    },
  },
  5: {
    en: {
      name: 'Waisai Car Charter & Airport / Harbor Transfer',
      category_name: 'Land Transport (Waisai)',
      location: 'Waisai, Waigeo Island',
      short_description: 'Transfers between Waisai Harbor, Marinda Airport, Kali Biru Warsambin, and supply stops in Waisai town.',
      full_description:
        'Clean air-conditioned MPV vehicles with indigenous Waigeo drivers who know road conditions, working ATMs, Telkomsel kiosks, and scenic land routes such as Kali Biru and Bird-of-Paradise viewing spots.',
      price_label: 'From IDR 250,000 (transfer) · IDR 750,000 (full day)',
      itinerary: [
        'Punctual pickup at Waisai Harbor or Marinda Airport upon arrival.',
        'Optional stop at working ATMs, Telkomsel kiosks, or supply shops in Waisai.',
        'Direct transfer to Kali Biru Warsambin, accommodation, or Waigeo sites.',
      ],
      facilities: ['Air-conditioned MPV for 4–6 guests', 'Experienced local Waigeo driver', 'Fuel included for Waisai town routes', 'Optional ATM & convenience store stops'],
      additional_info: 'Longer routes such as Kali Biru or Warsambin are priced clearly by distance prior to departure.',
      cancellation_policy: 'Free cancellation up to 24 hours before pickup.',
    },
    it: {
      name: 'Noleggio Auto e Trasferimenti Porto / Aeroporto Waisai',
      category_name: 'Trasporto Terrestre (Waisai)',
      location: 'Waisai, Isola di Waigeo',
      short_description: 'Trasferimenti tra porto di Waisai, aeroporto Marinda, Kali Biru Warsambin e soste rifornimento in città.',
      full_description:
        'Veicoli MPV climatizzati con autisti locali originari di Waigeo che conoscono perfettamente strade, bancomat attivi, punti Telkomsel e percorsi verso Kali Biru e i punti di osservazione degli uccelli del paradiso.',
      price_label: 'Da 250.000 IDR (transfer) · 750.000 IDR (giornata)',
      itinerary: [
        'Accoglienza puntuale al porto di Waisai o all’aeroporto Marinda all’arrivo.',
        'Sosta opzionale a bancomat, negozi Telkomsel o minimarket a Waisai.',
        'Trasferimento diretto verso Kali Biru Warsambin, alloggi o mete su Waigeo.',
      ],
      facilities: ['Auto MPV climatizzata per 4–6 ospiti', 'Autista locale esperto di Waigeo', 'Carburante incluso per tratte urbane', 'Sosta ATM e minimarket su richiesta'],
      additional_info: 'Per tratte lunghe come Kali Biru o Warsambin la tariffa viene comunicata con precisione prima della partenza.',
      cancellation_policy: 'Cancellazione gratuita fino a 24 ore prima del ritiro.',
    },
    zh: {
      name: '瓦伊赛包车及港口 / 机场接送',
      category_name: '瓦伊赛陆地交通',
      location: '卫吉岛 · 瓦伊赛',
      short_description: '提供瓦伊赛码头、马林达机场、Kali Biru 蓝河接送及瓦伊赛市区采购行程。',
      full_description:
        '整洁空调七座商务车配熟悉路况的卫吉岛当地司机，可顺路协助寻找可用 ATM、Telkomsel 电话卡网点及前往蓝河与天堂鸟观鸟点。',
      price_label: '单程接送 IDR 250,000 起 · 包天 IDR 750,000',
      itinerary: [
        '按时在瓦伊赛码头或马林达机场接驳抵达旅客。',
        '如有需要可顺路在瓦伊赛市区停靠 ATM、Telkomsel 或采购补给。',
        '直达 Kali Biru 蓝河、酒店民宿或卫吉岛观光景点。',
      ],
      facilities: ['空调商务车（可乘 4–6 位客人）', '熟悉路况的当地司机', '含瓦伊赛市区行程油费', '可顺路停靠 ATM 或超市采购'],
      additional_info: '前往 Kali Biru 或 Warsambin 等远途路线将按里程在出发前明码标价。',
      cancellation_policy: '接送前 24 小时可免费取消。',
    },
    fr: {
      name: 'Location Voiture & Transferts Port / Aéroport Waisai',
      category_name: 'Transport Terrestre (Waisai)',
      location: 'Waisai, Île de Waigeo',
      short_description: 'Transferts entre le port de Waisai, l’aéroport Marinda, Kali Biru Warsambin et arrêts ravitaillement.',
      full_description:
        'Monospaces climatisés avec chauffeurs originaires de Waigeo connaissant l’état des routes, les distributeurs fonctionnels, les boutiques Telkomsel et les sites de Kali Biru ou d’observation des oiseaux de paradis.',
      price_label: 'Dès 250 000 IDR (transfert) · 750 000 IDR (journée)',
      itinerary: [
        'Prise en charge ponctuelle au port de Waisai ou à l’aéroport Marinda.',
        'Arrêt optionnel aux distributeurs, boutiques Telkomsel ou commerces à Waisai.',
        'Trajet direct vers Kali Biru Warsambin, votre hébergement ou les sites de Waigeo.',
      ],
      facilities: ['Monospace climatisé 4–6 passagers', 'Chauffeur local expérimenté', 'Carburant inclus en zone urbaine', 'Arrêt distributeur / supérette sur demande'],
      additional_info: 'Les trajets plus longs comme Kali Biru sont tarifés clairement selon la distance avant le départ.',
      cancellation_policy: 'Annulation gratuite jusqu’à 24h avant la prise en charge.',
    },
    ru: {
      name: 'Аренда авто и трансфер в порту / аэропорту Ваисаи',
      category_name: 'Наземный транспорт (Ваисаи)',
      location: 'Ваисаи, остров Вайгео',
      short_description: 'Трансфер между портом Ваисаи, аэропортом Маринда, рекой Кали Биру и магазинами города.',
      full_description:
        'Комфортные минивэны с кондиционером и местными водителями Вайгео, знающими работающие банкоматы, точки Telkomsel и маршруты к Кали Биру и местам наблюдения за райскими птицами.',
      price_label: 'От 250 000 IDR (трансфер) · 750 000 IDR (полный день)',
      itinerary: [
        'Своевременная подача автомобиля в порт Ваисаи или аэропорт Маринда.',
        'По желанию остановка у банкомата, Telkomsel или в магазине в Ваисаи.',
        'Прямая доставка к реке Кали Биру, отелю или локациям на острове Вайгео.',
      ],
      facilities: ['Минивэн с кондиционером на 4–6 гостей', 'Опытный местный водитель', 'Топливо по городу включено', 'Остановка у банкомата и магазина'],
      additional_info: 'Для дальних маршрутов (Кали Биру, Варсамбин) цена рассчитывается заранее по расстоянию.',
      cancellation_policy: 'Бесплатная отмена за 24 часа до подачи автомобиля.',
    },
  },
  6: {
    en: {
      name: 'DEO Sorong Airport Pickup – Harbor & Hotel Transfer',
      category_name: 'Land Transport (Sorong)',
      location: 'Sorong City, Southwest Papua',
      short_description: 'Punctual airport pickups for 06:00 WIT arrivals so you catch the 09:00 WIT morning ferry to Waisai.',
      full_description:
        'Overnight flights from Jakarta or Makassar land early at Domine Eduard Osok (SOQ) Airport in Sorong. Our driver meets you at arrivals with a name sign, handles luggage, and drives straight to Sorong Harbor or your transit hotel.',
      price_label: 'IDR 200,000 / car (up to 4 passengers + luggage)',
      itinerary: [
        'Driver waits at Sorong DEO Airport arrivals gate holding a guest name sign.',
        'Luggage transfer straight to Sorong Harbor with directions to the official BLUD desk.',
        'Optional short Sorong breakfast or city stop prior to ferry departure.',
      ],
      facilities: ['Live flight arrival monitoring', 'Air-conditioned MPV vehicle', 'Punctual local Sorong driver', 'Guidance to Sorong Harbor BLUD desk'],
      additional_info: 'Short Sorong city tours (Tembok Berlin, Jembatan Puri market, or souvenir stops) are also available for afternoon departures.',
      cancellation_policy: 'Adjusts flexibly to airline flight delays.',
    },
    it: {
      name: 'Transfer Aeroporto DEO Sorong – Porto e Hotel',
      category_name: 'Trasporto Terrestre (Sorong)',
      location: 'Città di Sorong, Papua Sud-Occidentale',
      short_description: 'Accoglienza puntuale per i voli delle 06:00 WIT così da prendere con calma il traghetto delle 09:00 per Waisai.',
      full_description:
        'I voli notturni da Giacarta o Makassar arrivano all’alba all’aeroporto DEO di Sorong. Il nostro autista ti accoglie agli arrivi con cartello nominativo, ti aiuta con i bagagli e ti accompagna al porto o in hotel.',
      price_label: '200.000 IDR / auto (max 4 passeggeri + bagagli)',
      itinerary: [
        'L’autista attende agli arrivi dell’aeroporto DEO di Sorong con cartello nominativo.',
        'Trasferimento bagagli al porto di Sorong e supporto per sportello BLUD.',
        'Sosta opzionale per colazione o breve giro in città prima del traghetto.',
      ],
      facilities: ['Monitoraggio orario di atterraggio', 'Auto MPV climatizzata', 'Autista locale puntuale', 'Assistenza per sportello BLUD al porto'],
      additional_info: 'Disponibili anche brevi tour di Sorong (Tembok Berlin, mercato o negozi souvenir) per partenze pomeridiane.',
      cancellation_policy: 'Si adatta automaticamente a eventuali ritardi dei voli.',
    },
    zh: {
      name: '索龙 DEO 机场接机 – 码头与市区酒店送达',
      category_name: '索龙陆地交通',
      location: '西南巴布亚 · 索龙市',
      short_description: '准点接驳 06:00 WIT 落地航班，从容赶上 09:00 WIT 开往瓦伊赛的早班快艇。',
      full_description:
        '雅加达或望加锡夜班航班通常清晨抵达索龙 DEO 机场。我们的司机会举牌等候、协助搬运行李并直达索龙码头或中转酒店。',
      price_label: 'IDR 200,000 / 车（最多 4 名乘客及行李）',
      itinerary: [
        '司机举牌在索龙 DEO 机场到达出口准时迎接。',
        '协助搬运行李直达索龙人民码头并指引办理 BLUD 卡。',
        '开船前可选顺路享用早餐或索龙市区短停。',
      ],
      facilities: ['实时追踪航班抵达时间', '空调商务车接送', '准时可靠的索龙当地司机', '指引前往索龙码头 BLUD 窗口'],
      additional_info: '若回程为下午航班，也可加选索龙市区短途观光与伴手礼采购。',
      cancellation_policy: '如遇航班延误将自动顺延衔接等待。',
    },
    fr: {
      name: 'Accueil Aéroport DEO Sorong – Port & Hôtel',
      category_name: 'Transport Terrestre (Sorong)',
      location: 'Ville de Sorong, Papouasie du Sud-Ouest',
      short_description: 'Prise en charge ponctuelle pour les vols de 06h00 WIT afin d’embarquer sereinement sur le ferry de 09h00.',
      full_description:
        'Les vols de nuit depuis Jakarta ou Makassar atterrissent tôt à l’aéroport DEO de Sorong. Notre chauffeur vous attend avec une pancarte nominative et vous conduit directement au port ou à votre hôtel.',
      price_label: '200 000 IDR / voiture (jusqu’à 4 passagers + bagages)',
      itinerary: [
        'Le chauffeur vous attend aux arrivées de l’aéroport DEO de Sorong avec pancarte.',
        'Transfert des bagages au port de Sorong et orientation vers le guichet BLUD.',
        'Halte optionnelle petit-déjeuner ou découverte de Sorong avant l’embarquement.',
      ],
      facilities: ['Suivi de l’horaire du vol', 'Monospace climatisé', 'Chauffeur local ponctuel', 'Orientation vers le guichet BLUD du port'],
      additional_info: 'Des visites courtes de Sorong (Tembok Berlin, marché Jembatan Puri, souvenirs) sont également possibles avant un vol l’après-midi.',
      cancellation_policy: 'Horaires ajustés sans frais en cas de retard aérien.',
    },
    ru: {
      name: 'Встреча в аэропорту DEO Соронг — порт и отель',
      category_name: 'Наземный транспорт (Соронг)',
      location: 'Город Соронг, Юго-Западное Папуа',
      short_description: 'Точная встреча рейсов в 06:00 WIT, чтобы спокойно успеть на утренний паром в Ваисаи в 09:00 WIT.',
      full_description:
        'Ночные рейсы из Джакарты и Макассара прибывают в Соронг рано утром. Наш водитель встретит вас с табличкой на выходе, поможет с багажом и доставит прямо в порт или отель.',
      price_label: '200 000 IDR / машина (до 4 пассажиров с багажом)',
      itinerary: [
        'Водитель встречает вас у выхода из терминала аэропорта DEO Соронг с табличкой.',
        'Доставка багажа в Народный порт Соронг и сопровождение к кассе BLUD.',
        'По желанию короткая остановка на завтрак или обзор города перед паромом.',
      ],
      facilities: ['Отслеживание времени прилёта', 'Минивэн с кондиционером', 'Пунктуальный местный водитель', 'Помощь в ориентировании у кассы BLUD в порту'],
      additional_info: 'Доступны короткие обзорные поездки по Соронгу перед вечерним вылетом.',
      cancellation_policy: 'Время подачи корректируется при задержке рейса.',
    },
  },
  7: {
    en: {
      name: 'Authentic Papuan Noken & Highland Coffee Gift Set',
      category_name: 'Merchandise & Souvenirs',
      location: 'Sorong & Waisai, Southwest Papua',
      short_description: 'Hand-woven Noken bags crafted by Papuan mothers paired with medium-roast Papuan Arabica coffee beans.',
      full_description:
        'Every purchase directly supports local artisans in Sorong and Raja Ampat. Includes one traditional hand-woven Noken bag, 250g of medium-roast Papuan Arabica coffee, and a Dampier Strait map sticker.',
      price_label: 'IDR 350,000 / complete set',
      itinerary: [
        'Select your preferred Noken weave and Papuan Arabica highland coffee set.',
        'Eco-friendly protective packaging with Sorong/Waisai delivery or shipping.',
      ],
      facilities: ['Hand-woven Papuan Noken bag', '250g Papuan Arabica coffee', 'Eco-friendly travel packaging', 'Pickup in Sorong or shipping available'],
      additional_info: 'Each Noken weave pattern is one of a kind as every piece is crafted by hand.',
      cancellation_policy: 'Orders can be cancelled anytime prior to dispatch.',
    },
    it: {
      name: 'Set Regalo Noken Originale e Caffè Arabica della Papua',
      category_name: 'Artigianato e Souvenir',
      location: 'Sorong e Waisai, Papua Sud-Occidentale',
      short_description: 'Borse intrecciate a mano dalle artigiane papuane con caffè Arabica degli altopiani della Papua.',
      full_description:
        'Ogni acquisto sostiene direttamente le artigiane locali di Sorong e Raja Ampat. Il set include una borsa Noken tradizionale intrecciata a mano, 250 g di caffè Arabica tostatura media e adesivo mappa dello Stretto di Dampier.',
      price_label: '350.000 IDR / set completo',
      itinerary: [
        'Scelta del motivo Noken e preparazione del caffè Arabica della Papua.',
        'Confezionamento ecologico e consegna a Sorong/Waisai o spedizione.',
      ],
      facilities: ['Noken intrecciato a mano da artigiane locali', 'Caffè Arabica della Papua 250 g', 'Confezione ecologica', 'Ritiro a Sorong o spedizione'],
      additional_info: 'Ogni motivo del Noken è unico perché realizzato interamente a mano.',
      cancellation_policy: 'Gli ordini non ancora spediti possono essere annullati in qualsiasi momento.',
    },
    zh: {
      name: '正宗巴布亚 Noken 手工编织包与高山咖啡礼盒',
      category_name: '特色手信与纪念品',
      location: '索龙与瓦伊赛 · 西南巴布亚',
      short_description: '由巴布亚当地妈妈手工编织的 Noken 传统包搭配中度烘焙高山阿拉比卡咖啡豆。',
      full_description:
        '每一份购买都直接支持索龙和四王群岛的当地手工艺人。套装包含一只传统手工 Noken 编织包、250 克巴布亚高山阿拉比卡咖啡及丹皮尔海峡地图贴纸。',
      price_label: 'IDR 350,000 / 全套礼盒',
      itinerary: [
        '挑选心仪的巴布亚手工编织 Noken 包与高山阿拉比卡咖啡套装。',
        '环保礼盒包装后送达索龙/瓦伊赛酒店或安排快递发货。',
      ],
      facilities: ['当地手艺人纯手工编织 Noken 包', '250g 巴布亚阿拉比卡咖啡', '环保便携包装袋', '支持索龙自提或快递寄送'],
      additional_info: '每件 Noken 均由手工独立编织，纹理独一无二。',
      cancellation_policy: '发货前可随时取消订单。',
    },
    fr: {
      name: 'Coffret Noken Authentique & Café des Hauts Plateaux de Papouasie',
      category_name: 'Artisanat & Souvenirs',
      location: 'Sorong & Waisai, Papouasie du Sud-Ouest',
      short_description: 'Sac Noken tressé à la main par les artisanes papoues accompagné de café Arabica de Papouasie.',
      full_description:
        'Chaque achat soutient directement les artisanes locales de Sorong et Raja Ampat. Le coffret comprend un sac Noken tressé à la main, 250 g de café Arabica torréfaction moyenne et un autocollant carte du détroit de Dampier.',
      price_label: '350 000 IDR / coffret complet',
      itinerary: [
        'Sélection du modèle de Noken artisanal et du café Arabica de Papouasie.',
        'Emballage écologique et remise à Sorong/Waisai ou expédition.',
      ],
      facilities: ['Sac Noken tressé à la main', 'Café Arabica de Papouasie 250 g', 'Emballage écoresponsable', 'Retrait à Sorong ou expédition'],
      additional_info: 'Chaque motif de Noken est unique car réalisé entièrement à la main.',
      cancellation_policy: 'Commande annulable sans frais avant expédition.',
    },
    ru: {
      name: 'Подарочный набор: папуасский Нокен и горный кофе',
      category_name: 'Сувениры и товары Папуа',
      location: 'Соронг и Ваисаи, Юго-Западное Папуа',
      short_description: 'Традиционная плетёная сумка Нокен ручной работы и папуасский горный кофе Арабика.',
      full_description:
        'Каждая покупка напрямую поддерживает мастериц Соронга и Раджа-Ампат. В набор входит плетёный Нокен, 250 г кофе Арабика средней обжарки и наклейка с картой пролива Дампир.',
      price_label: '350 000 IDR / полный набор',
      itinerary: [
        'Выбор аутентичного плетения Нокена и горного папуасского кофе Арабика.',
        'Экологичная упаковка и доставка по Соронгу/Ваисаи или отправка.',
      ],
      facilities: ['Сумка Нокен ручного плетения', 'Папуасский кофе Арабика 250 г', 'Экологичная упаковка', 'Самовывоз в Соронге или доставка'],
      additional_info: 'Каждый узор Нокена уникален благодаря ручной работе.',
      cancellation_policy: 'Заказ можно отменить в любой момент до отправки.',
    },
  },
  8: {
    en: {
      name: 'Raja Ampat Inter-Island Speedboat Charter & Transfer',
      category_name: 'Speedboat Transport',
      location: 'Sorong, Waisai & Raja Ampat Islands',
      short_description: 'Fast private speedboat charter and island-to-island transfer directly from Sorong or Waisai Harbor to your homestay or resort.',
      full_description:
        'Need flexible crossing outside public ferry hours or direct island transfers across the Dampier Strait, Kabui Bay, or Misool? We arrange well-maintained twin-engine speedboats with experienced local Papuan captains, safety life jackets, and direct drop-off at your homestay or resort jetty.',
      price_label: 'From IDR 2,500,000 / trip (6–10 passengers)',
      itinerary: [
        'Coordinate harbor docking or flight arrival timing at Sorong / Waisai Harbor.',
        'Luggage loading onto twin-engine speedboat and safety life-jacket briefing.',
        'Direct island transfer straight to your homestay or resort jetty in Raja Ampat.',
      ],
      facilities: [
        'Well-maintained twin-engine speedboat',
        'Experienced local Raja Ampat captain & crew',
        'Life jackets for every passenger',
        'Fuel included for agreed route',
        'Direct jetty pickup coordination from Waisai / Sorong',
      ],
      additional_info:
        'Rates vary transparently by distance and engine capacity (2x40 HP, 2x85 HP, or 2x150 HP) confirmed upfront before departure.',
      cancellation_policy:
        'Free rescheduling if sea or weather conditions are deemed unsafe by the captain and harbor master.',
    },
    it: {
      name: 'Charter e Transfer in Motoscafo tra le Isole di Raja Ampat',
      category_name: 'Trasporto in Motoscafo',
      location: 'Sorong, Waisai e Isole di Raja Ampat',
      short_description: 'Servizio rapido di noleggio motoscafo e transfer privato dal porto di Sorong o Waisai direttamente al pontile del tuo alloggio.',
      full_description:
        'Cerchi una traversata flessibile fuori dagli orari dei traghetti di linea o un transfer diretto nello Stretto di Dampier, Kabui o Misool? Mettiamo a disposizione motoscafi bimotore controllati con capitani locali esperti, giubbotti salvagente e attracco diretto al molo del tuo homestay o resort.',
      price_label: 'Da 2.500.000 IDR / tratta (6–10 passeggeri)',
      itinerary: [
        'Coordinamento orario di attracco o arrivo al porto di Sorong / Waisai.',
        'Imbarco bagagli sul motoscafo bimotore e briefing sicurezza con giubbotti.',
        'Trasferimento diretto fino al pontile del tuo homestay o resort a Raja Ampat.',
      ],
      facilities: [
        'Motoscafo bimotore regolarmente revisionato',
        'Capitano ed equipaggio locali di Raja Ampat',
        'Giubbotti salvagente per tutti gli ospiti',
        'Carburante incluso per la rotta concordata',
        'Coordinamento imbarco diretto dai porti di Waisai / Sorong',
      ],
      additional_info:
        'La tariffa varia in base alla distanza e alla motorizzazione (2x40 CV, 2x85 CV o 2x150 CV) ed è confermata prima della partenza.',
      cancellation_policy:
        'Cambio data gratuito se le condizioni meteo o del mare non sono sicure secondo capitano e capitaneria.',
    },
    zh: {
      name: '四王群岛跨岛快艇包船与直达接送服务',
      category_name: '快艇包船交通',
      location: '索龙、瓦伊赛及四王群岛海域',
      short_description: '从索龙或瓦伊赛码头直达海岛民宿与度假村码头的快速私人快艇接送与跨岛包船服务。',
      full_description:
        '需要避开常规轮渡时间灵活出海，或前往丹皮尔海峡、卡布伊湾及米苏尔岛吗？我们提供定期保养的双引擎快艇，配备经验丰富的四王群岛本地船长、足额救生衣，并直接停靠您入住的民宿或度假村木栈道。',
      price_label: 'IDR 2,500,000 起 / 航程（可乘 6–10 人）',
      itinerary: [
        '协调索龙或瓦伊赛码头的靠泊与接船时间。',
        '行李装载至双引擎快艇，船长进行救生衣安全说明。',
        '直达四王群岛您预订的民宿或度假村私人木栈道。',
      ],
      facilities: [
        '保养良好的双引擎快艇',
        '经验丰富的四王群岛本地船长与船员',
        '按实际乘客人数配备救生衣',
        '费用已含约定航线燃油',
        '瓦伊赛 / 索龙码头直接接驳对接',
      ],
      additional_info:
        '费用根据航程距离与发动机马力（2x40 HP、2x85 HP 或 2x150 HP）提前透明报价。',
      cancellation_policy:
        '如船长及港务局判定海况或天气不适航，可免费改期。',
    },
    fr: {
      name: 'Location & Transfert Speedboat Inter-Îles à Raja Ampat',
      category_name: 'Transport en Speedboat',
      location: 'Sorong, Waisai & Archipel de Raja Ampat',
      short_description: 'Affrètement rapide de hors-bord privé et transfert direct depuis le port de Sorong ou Waisai jusqu’au ponton de votre hébergement.',
      full_description:
        'Besoin d’une traversée flexible hors horaires de ferry ou d’un transfert direct dans le détroit de Dampier, à Kabui ou vers Misool ? Nous organisons des hors-bords bimoteurs entretenus avec capitaines locaux expérimentés, gilets de sauvetage et débarquement direct à votre homestay ou resort.',
      price_label: 'À partir de 2 500 000 IDR / trajet (6–10 passagers)',
      itinerary: [
        'Coordination des horaires d’accostage ou d’arrivée au port de Sorong / Waisai.',
        'Embarquement des bagages sur le hors-bord bimoteur et briefing sécurité.',
        'Transfert direct jusqu’au ponton de votre homestay ou resort à Raja Ampat.',
      ],
      facilities: [
        'Hors-bord bimoteur régulièrement entretenu',
        'Capitaine et équipage locaux de Raja Ampat',
        'Gilets de sauvetage pour chaque passager',
        'Carburant inclus pour l’itinéraire convenu',
        'Prise en charge directe au port de Waisai / Sorong',
      ],
      additional_info:
        'Tarif transparent selon la distance et la motorisation (2x40 CV, 2x85 CV ou 2x150 CV), confirmé avant le départ.',
      cancellation_policy:
        'Report gratuit si les conditions maritimes ou météo sont jugées dangereuses par le capitaine.',
    },
    ru: {
      name: 'Аренда и межостровной трансфер на скоростном катере в Раджа-Ампат',
      category_name: 'Скоростной катер',
      location: 'Соронг, Ваисаи и острова Раджа-Ампат',
      short_description: 'Быстрая частная переправа и межостровной трансфер на скоростном катере из портов Соронг и Ваисаи прямо к причалу вашего отеля.',
      full_description:
        'Нужен гибкий выезд вне расписания паромов или прямой трансфер по проливу Дампир, заливу Кабуи или на Мисоол? Мы предоставляем надёжные двухмоторные катера с опытными местными капитанами, спасательными жилетами и высадкой прямо на пирсе вашего хоумстея или курорта.',
      price_label: 'От 2 500 000 IDR / рейс (6–10 пассажиров)',
      itinerary: [
        'Согласование времени прибытия и швартовки в порту Соронг / Ваисаи.',
        'Погрузка багажа на двухмоторный катер и инструктаж по спасжилетам.',
        'Прямая доставка к причалу вашего хоумстея или курорта в Раджа-Ампат.',
      ],
      facilities: [
        'Надёжный двухмоторный скоростной катер',
        'Опытный местный капитан и команда Раджа-Ампат',
        'Спасательные жилеты по количеству гостей',
        'Топливо по согласованному маршруту включено',
        'Прямая встреча на причале в Ваисаи / Соронге',
      ],
      additional_info:
        'Стоимость зависит от расстояния и мощности двигателей (2x40, 2x85 или 2x150 л.с.) и согласовывается заранее.',
      cancellation_policy:
        'Бесплатный перенос даты, если капитан и портовая служба сочтут погоду и волнение небезопасными.',
    },
  },
};

const EBOOK_SEED: Record<number, NonNullable<Ebook['translations']>> = {
  1: {
    en: {
      title: 'Dampier Strait & Raja Ampat Pocket Guide 2026',
      subtitle: 'Offline-ready pocket guide, readable without signal.',
      description:
        'Island by island across the Dampier Strait, DAMPIER Maps, official tariffs, and ready-to-use itineraries written by our Waisai field team.',
      cta_label: 'Order via Admin WhatsApp',
    },
    it: {
      title: 'Guida Tascabile Stretto di Dampier e Raja Ampat 2026',
      subtitle: 'Guida tascabile consultabile anche senza segnale.',
      description:
        'Isola per isola nello Stretto di Dampier, mappe DAMPIER Maps, tariffe ufficiali e itinerari pronti scritti dal nostro team a Waisai.',
      cta_label: 'Ordina via WhatsApp Admin',
    },
    zh: {
      title: '2026 丹皮尔海峡与四王群岛口袋指南',
      subtitle: '无手机信号也可离线轻松阅读的随身攻略。',
      description:
        '由瓦伊赛实地团队编写，涵盖丹皮尔海峡各岛屿介绍、DAMPIER 地图、官方收费明细与可直接套用的行程规划。',
      cta_label: '通过管理员 WhatsApp 订购',
    },
    fr: {
      title: 'Guide de Poche Détroit de Dampier & Raja Ampat 2026',
      subtitle: 'Guide de poche consultable hors ligne, même sans réseau.',
      description:
        'Île par île dans le détroit de Dampier, cartes DAMPIER Maps, tarifs officiels et itinéraires prêts à l’emploi rédigés par notre équipe à Waisai.',
      cta_label: 'Commander via WhatsApp Admin',
    },
    ru: {
      title: 'Карманный путеводитель по проливу Дампир и Раджа-Ампат 2026',
      subtitle: 'Удобный гид, читаемый полностью офлайн без сети.',
      description:
        'Остров за островом в проливе Дампир, карты DAMPIER Maps, официальные тарифы и готовые маршруты от нашей команды в Ваисаи.',
      cta_label: 'Заказать в WhatsApp админа',
    },
  },
  2: {
    en: {
      title: 'Harbor Map, Ferry Schedule & Sasi Standard Checklist',
      subtitle: 'Quick reference from Sorong Airport to the outer islands.',
      description:
        'Includes jetty coordinates, Sasi customary marine guidelines, reef-safe packing checklist, and cash budgeting notes.',
      cta_label: 'Order via Admin WhatsApp',
    },
    it: {
      title: 'Mappa Porti, Orari Traghetti e Checklist Sasi Standard',
      subtitle: 'Riferimento rapido dall’aeroporto di Sorong alle isole.',
      description:
        'Coordinate dei pontili, regole tradizionali Sasi nei villaggi di Raja Ampat, lista attrezzatura eco-friendly e stima contanti.',
      cta_label: 'Ordina via WhatsApp Admin',
    },
    zh: {
      title: '码头地图、船班时刻表与 Sasi 生态守则清单',
      subtitle: '从索龙机场一路登岛的随身速查手册。',
      description:
        '收录各码头坐标、四王群岛村庄传统 Sasi 护海规范、不伤珊瑚防晒与行前清单，以及现金预算说明。',
      cta_label: '通过管理员 WhatsApp 订购',
    },
    fr: {
      title: 'Carte des Ports, Horaires Ferry & Checklist Sasi Standard',
      subtitle: 'Mémo rapide de l’aéroport de Sorong jusqu’aux îles.',
      description:
        'Coordonnées des pontons, règles coutumières Sasi dans les villages, liste d’équipement respectueux des coraux et budget en espèces.',
      cta_label: 'Commander via WhatsApp Admin',
    },
    ru: {
      title: 'Карта причалов, расписание паромов и чек-лист Sasi Standard',
      subtitle: 'Краткий справочник от аэропорта Соронга до островов.',
      description:
        'Координаты пирсов, традиции морской охраны Саси в деревнях, список безопасного для рифов снаряжения и расчёт наличных.',
      cta_label: 'Заказать в WhatsApp админа',
    },
  },
};

const GUIDE_SEED: Record<number, NonNullable<TravelGuideStep['translations']>> = {
  1: {
    en: {
      title: 'CASH AND ATMS',
      summary: 'ATMs exist only in Sorong and Waisai; withdraw cash before crossing to the islands.',
      content:
        'ATMs are only available in Sorong and Waisai. Everything in island villages is paid in cash. Bookings through DAMPIER are settled in advance by card or transfer, so you only need cash for snacks and souvenirs. There are no ATMs on the islands, and Waisai ATMs frequently run empty.',
      details: [
        { label: 'Last ATM Locations', value: 'Sorong City & Waisai Town' },
        { label: 'Village Payments', value: 'Cash Indonesian Rupiah (IDR)' },
      ],
    },
    it: {
      title: 'CONTANTI E BANCOMAT',
      summary: 'Gli sportelli ATM esistono solo a Sorong e Waisai; preleva contanti prima dell’imbarco.',
      content:
        'I bancomat si trovano solo a Sorong e Waisai. Nei villaggi sulle isole tutto si paga in contanti. Le prenotazioni tramite DAMPIER si pagano in anticipo con carta o bonifico, quindi ti servono contanti solo per extra e souvenir. Sulle isole non ci sono ATM e quelli di Waisai si esauriscono spesso.',
      details: [
        { label: 'Ultimi Sportelli ATM', value: 'Città di Sorong e Waisai' },
        { label: 'Pagamenti nei Villaggi', value: 'Contanti in Rupie (IDR)' },
      ],
    },
    zh: {
      title: '现金与 ATM 取款',
      summary: '仅索龙和瓦伊赛设有 ATM 机；登岛渡海前请务必提前备好现金。',
      content:
        '整个地区只有索龙市区和瓦伊赛镇上有 ATM 取款机，岛上村落所有消费均使用现金。在 DAMPIER 预订的住宿与行程可提前转账或刷卡结算，随身现金主要用于零食与当地手信。外岛没有 ATM，且瓦伊赛的 ATM 也经常缺钞。',
      details: [
        { label: '最后可取款地点', value: '索龙市区与瓦伊赛镇' },
        { label: '岛上村落支付', value: '印尼盾现金 (IDR)' },
      ],
    },
    fr: {
      title: 'ESPÈCES ET DISTRIBUTEURS',
      summary: 'Les distributeurs n’existent qu’à Sorong et Waisai ; retirez du liquide avant la traversée.',
      content:
        'Il n’y a des distributeurs qu’à Sorong et Waisai. Dans les villages des îles, tout se règle en espèces. Les réservations DAMPIER sont réglées à l’avance par carte ou virement : il suffit d’emporter du liquide pour les extras et souvenirs. Aucun distributeur n’existe sur les îles.',
      details: [
        { label: 'Derniers Distributeurs', value: 'Ville de Sorong & Waisai' },
        { label: 'Paiements dans les Villages', value: 'Espèces en Roupie (IDR)' },
      ],
    },
    ru: {
      title: 'НАЛИЧНЫЕ И БАНКОМАТЫ',
      summary: 'Банкоматы есть только в Соронге и Ваисаи — снимите наличные до переправы на острова.',
      content:
        'Банкоматы расположены только в Соронге и Ваисаи. В островных деревнях принимают только наличные. Бронирования через DAMPIER оплачиваются заранее картой или переводом, поэтому наличные понадобятся лишь на сувениры и мелочи. На островах банкоматов нет.',
      details: [
        { label: 'Последние банкоматы', value: 'Соронг и Ваисаи' },
        { label: 'Оплата в деревнях', value: 'Наличные индонезийские рупии (IDR)' },
      ],
    },
  },
  2: {
    en: {
      title: 'MOBILE NETWORK',
      summary: 'Get a Telkomsel SIM or eSIM before sailing out to the islands.',
      content:
        'Only Telkomsel has reliable coverage across Raja Ampat. Arrange your Telkomsel SIM card or eSIM before boarding the boat and download offline maps beforehand.',
      details: [
        { label: 'Reliable Carrier', value: 'Telkomsel (SIM / eSIM)' },
        { label: 'Preparation Tip', value: 'Download offline maps & PDF guides prior to departure' },
      ],
    },
    it: {
      title: 'RETE MOBILE',
      summary: 'Attiva una SIM o eSIM Telkomsel prima di salpare verso le isole.',
      content:
        'Solo Telkomsel offre copertura affidabile a Raja Ampat. Procura una scheda SIM o eSIM prima dell’imbarco e scarica le mappe offline in anticipo.',
      details: [
        { label: 'Operatore Consigliato', value: 'Telkomsel (SIM / eSIM)' },
        { label: 'Consiglio Pratico', value: 'Scarica mappe offline e guida PDF prima di partire' },
      ],
    },
    zh: {
      title: '手机信号与网络',
      summary: '出海前请务必办理 Telkomsel 电话卡或 eSIM 卡。',
      content:
        '在四王群岛只有 Telkomsel 运营商信号相对稳定。建议登船前办理好 Telkomsel SIM 卡或 eSIM，并提前下载好离线地图与旅行必备应用。',
      details: [
        { label: '推荐运营商', value: 'Telkomsel (SIM / eSIM)' },
        { label: '行前建议', value: '出发前下载离线地图与 PDF 口袋指南' },
      ],
    },
    fr: {
      title: 'RÉSEAU MOBILE',
      summary: 'Procurez-vous une carte SIM ou eSIM Telkomsel avant d’embarquer pour les îles.',
      content:
        'Seul Telkomsel offre une couverture fiable à Raja Ampat. Préparez votre carte SIM ou eSIM avant de monter sur le bateau et téléchargez vos cartes hors ligne.',
      details: [
        { label: 'Opérateur Fiable', value: 'Telkomsel (SIM / eSIM)' },
        { label: 'Conseil Pratique', value: 'Télécharger cartes hors ligne et guides PDF avant le départ' },
      ],
    },
    ru: {
      title: 'МОБИЛЬНАЯ СВЯЗЬ',
      summary: 'Купите SIM-карту или eSIM Telkomsel до отплытия на острова.',
      content:
        'В Раджа-Ампат стабильно работает только оператор Telkomsel. Оформите SIM или eSIM до переправы и заранее скачайте офлайн-карты.',
      details: [
        { label: 'Надёжный оператор', value: 'Telkomsel (SIM / eSIM)' },
        { label: 'Совет перед выездом', value: 'Скачайте офлайн-карты и PDF-гид заранее' },
      ],
    },
  },
  3: {
    en: {
      title: 'FLIGHTS AND FERRIES',
      summary: 'Sorong–Waisai fast ferry schedule, official VIP & Economy fares, and port levies.',
      content:
        'Flights from Jakarta to Sorong usually depart overnight and land around 06:00 WIT. Aim to exit the airport by 08:00 at the latest to catch the morning ferry to Waisai. The fast ferry crossing takes roughly two hours.',
      details: [
        { label: 'Sorong to Waisai', value: '09:00 WIT and 14:00 WIT' },
        { label: 'Waisai to Sorong', value: '09:00 WIT and 14:00 WIT' },
        { label: 'VIP Ticket', value: 'IDR 300,000' },
        { label: 'Foreign Economy', value: 'IDR 200,000' },
        { label: 'Domestic Outside Raja Ampat', value: 'IDR 175,000' },
        { label: 'Raja Ampat Resident ID', value: 'IDR 125,000' },
        { label: 'Sorong Port Levy', value: 'IDR 12,000' },
        { label: 'Waisai Port Levy', value: 'IDR 5,000' },
      ],
    },
    it: {
      title: 'VOLI E TRAGHETTI',
      summary: 'Orari del traghetto veloce Sorong–Waisai, tariffe ufficiali VIP ed Economy e tasse portuali.',
      content:
        'I voli da Giacarta a Sorong partono generalmente di notte e atterrano verso le 06:00 WIT. Cerca di uscire dall’aeroporto entro le 08:00 per prendere il traghetto del mattino per Waisai (circa due ore di navigazione).',
      details: [
        { label: 'Sorong verso Waisai', value: '09:00 WIT e 14:00 WIT' },
        { label: 'Waisai verso Sorong', value: '09:00 WIT e 14:00 WIT' },
        { label: 'Biglietto VIP', value: '300.000 IDR' },
        { label: 'Stranieri Economy', value: '200.000 IDR' },
        { label: 'Residenti Indonesia', value: '175.000 IDR' },
        { label: 'Residenti Raja Ampat', value: '125.000 IDR' },
        { label: 'Tassa Porto Sorong', value: '12.000 IDR' },
        { label: 'Tassa Porto Waisai', value: '5.000 IDR' },
      ],
    },
    zh: {
      title: '航班与快艇船班',
      summary: '索龙–瓦伊赛快艇每日班次、VIP 与经济舱官方票价及港口费说明。',
      content:
        '雅加达飞往索龙多为红眼航班，约清晨 06:00 WIT 落地。请尽量在 08:00 前离开机场前往码头，以便赶上 09:00 前往瓦伊赛的早班快艇。航程约两小时。',
      details: [
        { label: '索龙 → 瓦伊赛', value: '09:00 WIT 与 14:00 WIT' },
        { label: '瓦伊赛 → 索龙', value: '09:00 WIT 与 14:00 WIT' },
        { label: 'VIP 船票', value: 'IDR 300,000' },
        { label: '外籍经济舱', value: 'IDR 200,000' },
        { label: '印尼其他地区国民', value: 'IDR 175,000' },
        { label: '四王群岛本地居民', value: 'IDR 125,000' },
        { label: '索龙港口税', value: 'IDR 12,000' },
        { label: '瓦伊赛港口税', value: 'IDR 5,000' },
      ],
    },
    fr: {
      title: 'VOLS ET FERRIES',
      summary: 'Horaires du ferry rapide Sorong–Waisai, tarifs officiels VIP & Économique et taxes portuaires.',
      content:
        'Les vols depuis Jakarta arrivent généralement à Sorong vers 06h00 WIT. Prévoyez de quitter l’aéroport au plus tard à 08h00 pour embarquer sur le ferry du matin vers Waisai (environ deux heures de traversée).',
      details: [
        { label: 'Sorong vers Waisai', value: '09h00 WIT et 14h00 WIT' },
        { label: 'Waisai vers Sorong', value: '09h00 WIT et 14h00 WIT' },
        { label: 'Billet VIP', value: '300 000 IDR' },
        { label: 'Étrangers Économique', value: '200 000 IDR' },
        { label: 'Indonésiens hors Raja Ampat', value: '175 000 IDR' },
        { label: 'Résidents Raja Ampat', value: '125 000 IDR' },
        { label: 'Taxe Port de Sorong', value: '12 000 IDR' },
        { label: 'Taxe Port de Waisai', value: '5 000 IDR' },
      ],
    },
    ru: {
      title: 'ПЕРЕЛЁТЫ И ПАРОМЫ',
      summary: 'Расписание скоростного парома Соронг–Ваисаи, официальные тарифы VIP/Эконом и портовые сборы.',
      content:
        'Ночные рейсы из Джакарты прилетают в Соронг около 06:00 WIT. Постарайтесь выехать из аэропорта не позднее 08:00, чтобы успеть на утренний паром в Ваисаи (в пути около 2 часов).',
      details: [
        { label: 'Соронг → Ваисаи', value: '09:00 WIT и 14:00 WIT' },
        { label: 'Ваисаи → Соронг', value: '09:00 WIT и 14:00 WIT' },
        { label: 'Билет VIP', value: '300 000 IDR' },
        { label: 'Иностранцы Эконом', value: '200 000 IDR' },
        { label: 'Граждане Индонезии', value: '175 000 IDR' },
        { label: 'Жители Раджа-Ампат', value: '125 000 IDR' },
        { label: 'Сбор порта Соронг', value: '12 000 IDR' },
        { label: 'Сбор порта Ваисаи', value: '5 000 IDR' },
      ],
    },
  },
  4: {
    en: {
      title: 'TOURISM CONSERVATION LEVY',
      summary: 'Regional tourism levy is registered and paid online at sipari-rajaampat.id before arrival.',
      content:
        'The regional tourism fee is IDR 1,000,000 (~€51) per international visitor and IDR 300,000 for Indonesian citizens. Children under 12 are free. Register and pay online at sipari-rajaampat.id prior to arrival.',
      details: [
        { label: 'International Visitors', value: 'IDR 1,000,000 / person' },
        { label: 'Indonesian Citizens', value: 'IDR 300,000 / person' },
        { label: 'Children under 12', value: 'Free of charge' },
        { label: 'Official Portal', value: 'sipari-rajaampat.id' },
      ],
    },
    it: {
      title: 'TASSA TURISTICA REGIONALE',
      summary: 'Il contributo turistico va registrato e pagato online su sipari-rajaampat.id prima dell’arrivo.',
      content:
        'La tassa turistica ammonta a 1.000.000 IDR (circa 51 €) per i visitatori internazionali e 300.000 IDR per i cittadini indonesiani. I minori di 12 anni non pagano. Registrati online su sipari-rajaampat.id prima di arrivare.',
      details: [
        { label: 'Visitatori Internazionali', value: '1.000.000 IDR / persona' },
        { label: 'Cittadini Indonesiani', value: '300.000 IDR / persona' },
        { label: 'Minori di 12 anni', value: 'Gratuito' },
        { label: 'Portale Ufficiale', value: 'sipari-rajaampat.id' },
      ],
    },
    zh: {
      title: '旅游保育规费',
      summary: '地方旅游规费请在抵达前于官方门户 sipari-rajaampat.id 在线登记缴纳。',
      content:
        '外籍游客旅游规费为每人 IDR 1,000,000（约 €51），印尼国民为 IDR 300,000，12 岁以下儿童免费。请在出发抵达前通过 sipari-rajaampat.id 线上完成登记缴费。',
      details: [
        { label: '外籍游客', value: 'IDR 1,000,000 / 人' },
        { label: '印尼公民', value: 'IDR 300,000 / 人' },
        { label: '12 岁以下儿童', value: '免费' },
        { label: '官方门户网站', value: 'sipari-rajaampat.id' },
      ],
    },
    fr: {
      title: 'REDEVANCE TOURISTIQUE',
      summary: 'La taxe touristique régionale se règle en ligne sur sipari-rajaampat.id avant votre arrivée.',
      content:
        'La redevance touristique est de 1 000 000 IDR (env. 51 €) par visiteur étranger et 300 000 IDR pour les citoyens indonésiens. Gratuit pour les moins de 12 ans. Inscription et paiement sur sipari-rajaampat.id avant le voyage.',
      details: [
        { label: 'Visiteurs Étrangers', value: '1 000 000 IDR / pers.' },
        { label: 'Citoyens Indonésiens', value: '300 000 IDR / pers.' },
        { label: 'Moins de 12 ans', value: 'Gratuit' },
        { label: 'Portail Officiel', value: 'sipari-rajaampat.id' },
      ],
    },
    ru: {
      title: 'ТУРИСТИЧЕСКИЙ СБОР',
      summary: 'Региональный туристический сбор оплачивается онлайн на sipari-rajaampat.id до прилёта.',
      content:
        'Размер туристического сбора составляет 1 000 000 IDR (~51 €) для иностранных туристов и 300 000 IDR для граждан Индонезии. Детям до 12 лет — бесплатно. Оплата онлайн на sipari-rajaampat.id до поездки.',
      details: [
        { label: 'Иностранные туристы', value: '1 000 000 IDR / чел.' },
        { label: 'Граждане Индонезии', value: '300 000 IDR / чел.' },
        { label: 'Дети до 12 лет', value: 'Бесплатно' },
        { label: 'Официальный портал', value: 'sipari-rajaampat.id' },
      ],
    },
  },
};

const ARTICLE_CATEGORY_SEED: Record<number, NonNullable<ArticleCategory['translations']>> = {
  1: {
    en: { name: 'Travel Guides' },
    it: { name: 'Guide di Viaggio' },
    zh: { name: '出行指南' },
    fr: { name: 'Guides de Voyage' },
    ru: { name: 'Путеводители' },
  },
  2: {
    en: { name: 'Field Dispatches' },
    it: { name: 'Dal Campo' },
    zh: { name: '实地资讯' },
    fr: { name: 'Carnets de Terrain' },
    ru: { name: 'Новости с островов' },
  },
  3: {
    en: { name: 'Conservation & Culture' },
    it: { name: 'Conservazione e Cultura' },
    zh: { name: '生态保护与文化' },
    fr: { name: 'Conservation & Culture' },
    ru: { name: 'Охрана природы и культура' },
  },
};

const ARTICLE_SEED: Record<number, NonNullable<Article['translations']>> = {
  1: {
    en: {
      title: 'Understanding Raja Ampat’s Two Official Visitor Fees Without Confusion at the Harbor',
      category_name: 'Travel Guides',
      excerpt: 'Many travelers wonder if fees are charged twice at Sorong and Waisai. Here is the difference between the Sipari levy and the BLUD conservation card.',
      content: `<p>Upon arriving at Sorong or Waisai Harbor, international and domestic visitors frequently ask about the difference between the regional tourism levy and the marine conservation entry card (BLUD).</p>
<h3>1. Regional Tourism Levy (Sipari)</h3>
<p>Managed by the local government through the official portal <strong>sipari-rajaampat.id</strong>. Payment can be completed online before you fly into Sorong.</p>
<h3>2. Marine Conservation Park Card (BLUD)</h3>
<p>This physical lanyard card is issued by UPTD BLUD Kawasan Konservasi Perairan Raja Ampat at Sorong Harbor or Waisai office to fund sea patrols and reef protection.</p>
<p>Through Travelerspapua, both components are itemized transparently from the start so there are zero surprise costs at the jetty.</p>`,
      tags: ['Tourism Levy', 'BLUD Card', 'Sorong Harbor'],
    },
    it: {
      title: 'Capire le Due Tasse Ufficiali di Raja Ampat Senza Confusione al Porto',
      category_name: 'Guide di Viaggio',
      excerpt: 'Molti viaggiatori pensano ci sia un doppio pagamento tra Sorong e Waisai. Ecco la differenza tra tassa Sipari e carta BLUD.',
      content: `<p>All’arrivo al porto di Sorong o Waisai, molti ospiti chiedono la differenza tra la tassa turistica regionale e la carta d’ingresso all’area marina protetta (BLUD).</p>
<h3>1. Tassa Turistica Regionale (Sipari)</h3>
<p>Gestita dal governo locale tramite il portale ufficiale <strong>sipari-rajaampat.id</strong>. Il pagamento può essere effettuato online prima del volo per Sorong.</p>
<h3>2. Carta di Conservazione Marina (BLUD)</h3>
<p>Questa tessera fisica viene rilasciata dall’ente BLUD di Raja Ampat allo sportello del porto di Sorong o a Waisai per sostenere il pattugliamento e la tutela della barriera corallina.</p>
<p>Con Travelerspapua entrambe le voci sono indicate chiaramente fin dall’inizio senza sorprese al molo.</p>`,
      tags: ['Tassa Turistica', 'Carta BLUD', 'Porto di Sorong'],
    },
    zh: {
      title: '一次看懂四王群岛两项官方收费：码头不花冤枉钱',
      category_name: '出行指南',
      excerpt: '许多游客抵达索龙和瓦伊赛时误以为需要重复缴费。本文为您讲清 Sipari 旅游税与 BLUD 保育卡的区别。',
      content: `<p>抵达索龙或瓦伊赛码头时，海内外游客常常疑惑地方旅游规费与海洋保护区门票卡（BLUD）究竟有什么区别。</p>
<h3>1. 地方旅游规费（Sipari）</h3>
<p>由四王群岛地方政府通过官网 <strong>sipari-rajaampat.id</strong> 管理，您可在飞往索龙前在线完成缴费登记。</p>
<h3>2. 海洋保护区保育卡（BLUD）</h3>
<p>这张挂绳实体卡由海洋保护区管理机构在索龙码头窗口或瓦伊赛办公室发放，用于海域巡逻与珊瑚生态修复。</p>
<p>通过 Travelerspapua，这两项官方费用自始至终都会透明列出，绝不会在码头临时增加隐性开支。</p>`,
      tags: ['旅游规费', 'BLUD 卡', '索龙码头'],
    },
    fr: {
      title: 'Comprendre les Deux Taxes Officielles de Raja Ampat Sans Confusion au Port',
      category_name: 'Guides de Voyage',
      excerpt: 'De nombreux voyageurs pensent payer deux fois entre Sorong et Waisai. Voici la différence entre la taxe Sipari et la carte BLUD.',
      content: `<p>En arrivant au port de Sorong ou de Waisai, les voyageurs demandent souvent la différence entre la redevance touristique régionale et la carte d’accès à la zone marine protégée (BLUD).</p>
<h3>1. Redevance Touristique Régionale (Sipari)</h3>
<p>Gérée par le gouvernement local via le portail officiel <strong>sipari-rajaampat.id</strong>, elle peut être réglée en ligne avant votre vol pour Sorong.</p>
<h3>2. Carte de Conservation Marine (BLUD)</h3>
<p>Cette carte physique est délivrée au guichet BLUD du port de Sorong ou à Waisai afin de financer les patrouilles marines et la préservation des récifs.</p>
<p>Avec Travelerspapua, ces deux postes sont présentés séparément dès le départ pour éviter toute surprise à l’embarcadère.</p>`,
      tags: ['Taxe Touristique', 'Carte BLUD', 'Port de Sorong'],
    },
    ru: {
      title: 'Как разобраться в двух официальных сборах Раджа-Ампат без путаницы в порту',
      category_name: 'Путеводители',
      excerpt: 'Многие туристы путают региональный сбор Sipari и природоохранную карту BLUD. Объясняем разницу и порядок оплаты.',
      content: `<p>По прибытии в порт Соронга или Ваисаи туристы часто спрашивают о разнице между региональным туристическим сбором и картой морского заповедника (BLUD).</p>
<h3>1. Региональный туристический сбор (Sipari)</h3>
<p>Администрируется местными властями через официальный портал <strong>sipari-rajaampat.id</strong>. Оплатить можно онлайн ещё до вылета в Соронг.</p>
<h3>2. Карта морского заповедника (BLUD)</h3>
<p>Пластиковая карта на ленте выдаётся службой BLUD в кассе порта Соронга или в офисе Ваисаи и идёт на патрулирование моря и защиту кораллов.</p>
<p>В Travelerspapua оба сбора указаны отдельно и прозрачно с самого начала планирования.</p>`,
      tags: ['Сборы', 'Карта BLUD', 'Порт Соронг'],
    },
  },
  2: {
    en: {
      title: 'Discovering the Sasi Standard: How Indigenous Custom Protects Dampier Strait Reefs',
      category_name: 'Conservation & Culture',
      excerpt: 'Across Raja Ampat villages, hospitality standards work hand in hand with traditional Sasi marine stewardship.',
      content: `<p>Whenever the DAMPIER team visits homestays in Yenbeser, Sawinggrai, or Arborek, we inspect far more than clean bedrooms and freshwater supply.</p>
<p>We also sit with local hosts to review <strong>Sasi</strong>—a traditional seasonal closure protecting specific marine life so reef ecosystems recover naturally.</p>
<p>Booking directly with verified local hosts keeps core revenue inside the village and strengthens family-led hospitality across Papua.</p>`,
      tags: ['Sasi Standard', 'Conservation', 'Local Partners'],
    },
    it: {
      title: 'Conoscere lo Standard Sasi: Come la Tradizione Locale Protegge i Reef di Dampier',
      category_name: 'Conservazione e Cultura',
      excerpt: 'Nei villaggi di Raja Ampat l’ospitalità cammina insieme alla legge tradizionale Sasi per tutelare pesci e coralli.',
      content: `<p>Ogni volta che il team DAMPIER visita gli homestay a Yenbeser, Sawinggrai o Arborek, non controlla soltanto la pulizia delle stanze e l’acqua dolce.</p>
<p>Parliamo direttamente con i proprietari della pratica del <strong>Sasi</strong>: il divieto tradizionale temporaneo di prelievo marino per permettere alla barriera corallina di rigenerarsi naturalmente.</p>
<p>Prenotando tramite partner locali verificati, il valore economico resta nel villaggio a sostegno delle famiglie papuane.</p>`,
      tags: ['Sasi', 'Conservazione', 'Partner Locali'],
    },
    zh: {
      title: '走进 Sasi 标准：当地传统习俗如何守护丹皮尔海峡珊瑚礁',
      category_name: '生态保护与文化',
      excerpt: '在四王群岛各个村落，待客标准与守护鱼群和珊瑚的传统 Sasi 护海习俗密不可分。',
      content: `<p>每次 DAMPIER 团队实地探访延贝塞尔、萨温格莱或阿博雷克村的民宿时，我们不仅检查客房整洁度和淡水供应。</p>
<p>我们还会与当地经营者深入交流 <strong>Sasi</strong> 传统——一项定期禁止捕捞特定海洋生物的习俗，让珊瑚礁生态系统得以自然休养生息。</p>
<p>直接向经过认证的当地商户预订，能让主要收入留在村庄，支持巴布亚家庭的可持续发展。</p>`,
      tags: ['Sasi 标准', '海洋保育', '当地伙伴'],
    },
    fr: {
      title: 'Découvrir le Standard Sasi : Comment la Coutume Locale Protège les Récifs de Dampier',
      category_name: 'Conservation & Culture',
      excerpt: 'Dans les villages de Raja Ampat, l’hospitalité va de pair avec la tradition coutumière Sasi qui protège la faune marine.',
      content: `<p>Chaque fois que notre équipe DAMPIER visite un homestay à Yenbeser, Sawinggrai ou Arborek, nous ne vérifions pas uniquement la propreté des chambres et l’eau douce.</p>
<p>Nous échangeons aussi avec les hôtes sur le <strong>Sasi</strong>, une interdiction coutumière temporaire de prélèvement permettant aux récifs de se régénérer naturellement.</p>
<p>En réservant auprès de partenaires locaux vérifiés, les revenus restent dans les villages papous.</p>`,
      tags: ['Sasi', 'Conservation', 'Partenaires Locaux'],
    },
    ru: {
      title: 'Стандарт Саси: как местные традиции берегут коралловые рифы пролива Дампир',
      category_name: 'Охрана природы и культура',
      excerpt: 'В деревнях Раджа-Ампат стандарты гостеприимства сочетаются с древней традицией Саси, защищающей море и кораллы.',
      content: `<p>Посещая хоумстеи в Йенбесере, Савинграе или Арбореке, команда DAMPIER проверяет не только чистоту комнат и запас пресной воды.</p>
<p>Мы также обсуждаем с хозяевами традицию <strong>Саси</strong> — временный общинный запрет на добычу морских видов для естественного восстановления рифов.</p>
<p>Бронирование напрямую у проверенных местных хозяев оставляет основной доход в семьях Папуа.</p>`,
      tags: ['Саси', 'Экология', 'Местные партнёры'],
    },
  },
  3: {
    en: {
      title: 'Night Flight Timing to Sorong So You Never Miss the 09:00 WIT Morning Ferry',
      category_name: 'Field Dispatches',
      excerpt: 'Practical timing from baggage claim at DEO Sorong Airport to Sorong Harbor on busy travel days.',
      content: `<p>Most direct overnight flights from Jakarta and Makassar touch down at Domine Eduard Osok (SOQ) Airport in Sorong around 06:00 WIT.</p>
<p>The window between 06:30 and 08:00 WIT is crucial. Arrange airport pickup, fast ferry seats, and Rupiah cash before 08:00 so check-in for the 09:00 WIT sailing to Waisai stays relaxed.</p>`,
      tags: ['Sorong Airport', 'Fast Ferry', 'Waisai'],
    },
    it: {
      title: 'Strategia Volo Notturno per Sorong per Non Perdere il Traghetto delle 09:00 WIT',
      category_name: 'Dal Campo',
      excerpt: 'Tempi consigliati tra ritiro bagagli all’aeroporto DEO di Sorong e imbarco al porto nei giorni di maggior affluenza.',
      content: `<p>La maggior parte dei voli diretti da Giacarta o Makassar atterra all’aeroporto DEO di Sorong intorno alle 06:00 WIT.</p>
<p>La fascia tra le 06:30 e le 08:00 WIT è decisiva: prenota in anticipo il transfer, i biglietti del traghetto veloce e prepara i contanti prima delle 08:00 per imbarcarti con calma alle 09:00.</p>`,
      tags: ['Aeroporto Sorong', 'Traghetto Veloce', 'Waisai'],
    },
    zh: {
      title: '夜班飞索龙衔接近港攻略：轻松赶上 09:00 WIT 早班快艇',
      category_name: '实地资讯',
      excerpt: '从索龙 DEO 机场取行李到前往人民码头登船的时间规划与旺季避堵建议。',
      content: `<p>从雅加达或望加锡直飞索龙的多数航班会在清晨 06:00 WIT 左右降落索龙 DEO 机场。</p>
<p>06:30 至 08:00 WIT 之间非常关键：请提前安排好机场接驳车、09:00 快艇船票并备齐印尼盾现金，便可在 08:00 前从容抵达码头办理登船。</p>`,
      tags: ['索龙机场', '快艇船班', '瓦伊赛'],
    },
    fr: {
      title: 'Planifier Votre Vol de Nuit vers Sorong Pour Ne Pas Manquer le Ferry de 09h00 WIT',
      category_name: 'Carnets de Terrain',
      excerpt: 'Gestion du timing entre la sortie de l’aéroport DEO de Sorong et l’embarquement au port les jours de forte affluence.',
      content: `<p>La majorité des vols directs depuis Jakarta ou Makassar atterrissent à l’aéroport DEO de Sorong vers 06h00 WIT.</p>
<p>Le créneau entre 06h30 et 08h00 WIT est décisif : préparez à l’avance votre chauffeur, vos billets de ferry et votre retrait d’espèces pour embarquer sereinement à 09h00 WIT.</p>`,
      tags: ['Aéroport Sorong', 'Ferry Rapide', 'Waisai'],
    },
    ru: {
      title: 'Как рассчитать ночной перелёт в Соронг, чтобы успеть на паром 09:00 WIT',
      category_name: 'Новости с островов',
      excerpt: 'Тайминг получения багажа в аэропорту DEO Соронг и переезда в порт перед утренним рейсом в Ваисаи.',
      content: `<p>Большинство прямых ночных рейсов из Джакарты и Макассара прилетают в аэропорт Соронга около 06:00 WIT.</p>
<p>Окно с 06:30 до 08:00 WIT является решающим: заранее закажите трансфер, билеты на паром и подготовьте наличные до 08:00, чтобы спокойно пройти посадку к 09:00 WIT.</p>`,
      tags: ['Аэропорт Соронг', 'Скоростной паром', 'Ваисаи'],
    },
  },
};

const TEAM_SEED: Record<number, NonNullable<TeamMember['translations']>> = {
  1: {
    en: {
      role_title: 'Partner & Sasi Standard Coordinator (Waisai)',
      bio: 'Mentors local homestay hosts and boat captains across the Dampier Strait on guest standards, official rate transparency, and rapid field support.',
    },
    it: {
      role_title: 'Coordinatore Partner e Standard Sasi (Waisai)',
      bio: 'Affianca i proprietari di homestay e i capitani locali nello Stretto di Dampier per standard di accoglienza, tariffe ufficiali e assistenza rapida sul campo.',
    },
    zh: {
      role_title: '合作伙伴与 Sasi 标准协调员（瓦伊赛）',
      bio: '驻瓦伊赛指导丹皮尔海峡民宿主与船长落实接待规范、官方价格透明与现场快速协调。',
    },
    fr: {
      role_title: 'Coordinateur Partenaires & Standard Sasi (Waisai)',
      bio: 'Accompagne les hôtes de homestays et capitaines du détroit de Dampier sur l’accueil des voyageurs, la transparence tarifaire et la coordination locale.',
    },
    ru: {
      role_title: 'Координатор партнёров и стандарта Sasi (Ваисаи)',
      bio: 'Помогает владельцам хоумстеев и капитанам пролива Дампир поддерживать стандарты сервиса, прозрачные тарифы и оперативную связь на месте.',
    },
  },
  2: {
    en: {
      role_title: 'Port & Land Transport Operations (Sorong)',
      bio: 'Coordinates DEO Sorong airport pickups, Sorong–Waisai fast ferry tickets, and operational administration training for local Papuan partners.',
    },
    it: {
      role_title: 'Operazioni Porto e Trasporti (Sorong)',
      bio: 'Coordina i trasferimenti dall’aeroporto DEO di Sorong, i biglietti del traghetto Sorong–Waisai e il supporto gestionale ai partner papuani.',
    },
    zh: {
      role_title: '港口与陆运协调负责人（索龙）',
      bio: '负责索龙 DEO 机场接机、索龙–瓦伊赛快艇船票协调及当地巴布亚合作伙伴运营辅导。',
    },
    fr: {
      role_title: 'Opérations Portuaires & Transports (Sorong)',
      bio: 'Organise les accueils à l’aéroport DEO de Sorong, les billets de ferry Sorong–Waisai et l’accompagnement administratif des partenaires papous.',
    },
    ru: {
      role_title: 'Координатор порта и транспорта (Соронг)',
      bio: 'Отвечает за встречу в аэропорту DEO Соронг, билеты на паром Соронг–Ваисаи и административную поддержку местных партнёров Папуа.',
    },
  },
  3: {
    en: {
      role_title: 'Field Documentation & DAMPIER Guide Editor',
      bio: 'Captures real photos of guest rooms and jetties, builds island-by-island Dampier Strait maps, and keeps official tariffs up to date.',
    },
    it: {
      role_title: 'Documentazione sul Campo e Guida DAMPIER',
      bio: 'Fotografa dal vivo camere e pontili, cura la mappatura isola per isola dello Stretto di Dampier e aggiorna le tariffe ufficiali.',
    },
    zh: {
      role_title: '实地影像记录与 DAMPIER 指南编辑',
      bio: '实地拍摄民宿客房与码头现状，绘制丹皮尔海峡各岛屿地图并持续更新官方费用信息。',
    },
    fr: {
      role_title: 'Documentation Terrain & Guide DAMPIER',
      bio: 'Réalise les photos réelles des chambres et pontons, élabore les cartes du détroit de Dampier et actualise les tarifs officiels.',
    },
    ru: {
      role_title: 'Полевая съёмка и редактор гида DAMPIER',
      bio: 'Снимает реальные фото номеров и причалов, составляет карты островов пролива Дампир и обновляет официальные тарифы.',
    },
  },
};

const GALLERY_SEED: Record<number, NonNullable<GalleryItem['translations']>> = {
  1: {
    en: {
      title: 'Piaynemo Karst Viewpoint at Dawn',
      location: 'Piaynemo, Raja Ampat',
      caption: 'Field documentation by the DAMPIER team under clear morning skies above Piaynemo.',
    },
    it: {
      title: 'Isole Carsiche di Piaynemo all’Alba',
      location: 'Piaynemo, Raja Ampat',
      caption: 'Documentazione sul campo del team DAMPIER con cielo terso sul belvedere di Piaynemo.',
    },
    zh: {
      title: '皮亚涅莫清晨喀斯特群岛全景',
      location: '皮亚涅莫 · 四王群岛',
      caption: 'DAMPIER 实地团队在晴朗清晨于皮亚涅莫观景台拍摄的真实影像。',
    },
    fr: {
      title: 'Îlots Karstiques de Piaynemo au Lever du Jour',
      location: 'Piaynemo, Raja Ampat',
      caption: 'Photographie de terrain prise par l’équipe DAMPIER par temps clair au belvédère de Piaynemo.',
    },
    ru: {
      title: 'Карстовые острова Пиайнемо на рассвете',
      location: 'Пиайнемо, Раджа-Ампат',
      caption: 'Полевая съёмка команды DAMPIER ясным утром на смотровой площадке Пиайнемо.',
    },
  },
  2: {
    en: {
      title: 'Overwater Bungalows in the Dampier Strait',
      location: 'Gam Island, Raja Ampat',
      caption: 'Direct on-site inspection of timber jetties and guest room cleanliness at partner homestays.',
    },
    it: {
      title: 'Bungalow sull’Acqua nello Stretto di Dampier',
      location: 'Isola di Gam, Raja Ampat',
      caption: 'Ispezione diretta dei pontili in legno e della pulizia delle camere negli homestay partner.',
    },
    zh: {
      title: '丹皮尔海峡水上木屋民宿',
      location: '甘岛 · 四王群岛',
      caption: '现场核查合作民宿木质栈道与客房洁净状况的实地记录。',
    },
    fr: {
      title: 'Bungalows sur Pilotis dans le Détroit de Dampier',
      location: 'Île de Gam, Raja Ampat',
      caption: 'Inspection sur place des pontons en bois et de la propreté des chambres partenaires.',
    },
    ru: {
      title: 'Бунгало на воде в проливе Дампир',
      location: 'Остров Гам, Раджа-Ампат',
      caption: 'Непосредственная проверка деревянных пирсов и чистоты комнат в партнёрских хоумстеях.',
    },
  },
  3: {
    en: {
      title: 'Thriving Shallow Coral Reefs at Cape Kri',
      location: 'Kri Island, Raja Ampat',
      caption: 'Vibrant shallow reef life accessible during both snorkeling and scuba diving excursions.',
    },
    it: {
      title: 'Barriera Corallina Sana a Cape Kri',
      location: 'Isola di Kri, Raja Ampat',
      caption: 'Straordinaria biodiversità corallina visibile sia facendo snorkeling sia in immersione.',
    },
    zh: {
      title: '克里角生机勃勃的浅海珊瑚礁',
      location: '克里岛 · 四王群岛',
      caption: '无论是浮潜还是深潜都能近距离欣赏的丰富浅海珊瑚生态。',
    },
    fr: {
      title: 'Récifs Coralliens Préservés à Cape Kri',
      location: 'Île de Kri, Raja Ampat',
      caption: 'Biodiversité exceptionnelle à faible profondeur accessible en snorkeling comme en plongée.',
    },
    ru: {
      title: 'Живые коралловые рифы мыса Кри',
      location: 'Остров Кри, Раджа-Ампат',
      caption: 'Богатый мелководный риф, доступный как для снорклинга, так и для дайвинга.',
    },
  },
  4: {
    en: {
      title: 'Sorong–Waisai Sea Crossing',
      location: 'Dampier Strait',
      caption: 'Regular ±2-hour fast ferry crossing linking Sorong City Harbor with Waisai Harbor.',
    },
    it: {
      title: 'Traversata Sorong–Waisai',
      location: 'Stretto di Dampier',
      caption: 'Collegamento regolare in traghetto veloce di circa 2 ore tra il porto di Sorong e Waisai.',
    },
    zh: {
      title: '索龙–瓦伊赛海上快艇航线',
      location: '丹皮尔海峡',
      caption: '从索龙市区码头驶往瓦伊赛码头、航程约 2 小时的日常快艇班线。',
    },
    fr: {
      title: 'Traversée Maritime Sorong–Waisai',
      location: 'Détroit de Dampier',
      caption: 'Liaison régulière en ferry rapide d’environ 2 heures entre le port de Sorong et celui de Waisai.',
    },
    ru: {
      title: 'Переправа Соронг–Ваисаи',
      location: 'Пролив Дампир',
      caption: 'Регулярный двухчасовой рейс скоростного парома между портами Соронг и Ваисаи.',
    },
  },
};

const SETTINGS_SEED: NonNullable<WebsiteSettings['translations']> = {
  en: {
    address: 'Sorong & Waisai, Raja Ampat, Southwest Papua, Indonesia',
    operating_hours: 'Monday – Saturday, 08:00 – 18:00 WIT (WhatsApp reply < 2h during business hours)',
    footer_description:
      'Connecting travelers directly with verified homestay, resort, dive center, boat, and local transport owners in Raja Ampat & Southwest Papua.',
    footer_copyright: '© 2026 Travelerspapua. All rights reserved.',
    privacy_policy:
      'Booking details (name, email, WhatsApp number, and travel itinerary) are used solely to verify availability with our local partners in Raja Ampat & Sorong. We never sell or share your personal information outside trip coordination.',
    terms_conditions:
      'Booking requests on Travelerspapua remain Awaiting Confirmation until our Waisai/Sorong field team verifies live island availability with the local host. Ferry fares and conservation levies follow official local rates.',
    youtube_titles: {
      v1: 'Heading to Dampier Strait: From Sorong Airport to Waisai Harbor',
      v2: 'Inside Yenbeser Village Homestay & Our Sasi Standard',
      v3: 'Complete Field Guide: Piaynemo, Sauwandarek & Pasir Timbul',
    },
  },
  it: {
    address: 'Sorong e Waisai, Raja Ampat, Papua Sud-Occidentale, Indonesia',
    operating_hours: 'Lunedì – Sabato, 08:00 – 18:00 WIT (Risposta WhatsApp < 2 ore in orario lavorativo)',
    footer_description:
      'Ponte diretto tra viaggiatori e proprietari locali di homestay, resort, centri sub, barche e trasporti a Raja Ampat e Papua Sud-Occidentale.',
    footer_copyright: '© 2026 Travelerspapua. Tutti i diritti riservati.',
    privacy_policy:
      'I dati della prenotazione (nome, email, numero WhatsApp e dettagli del viaggio) vengono utilizzati esclusivamente per verificare la disponibilità con i nostri partner locali a Raja Ampat e Sorong.',
    terms_conditions:
      'Le richieste di prenotazione su Travelerspapua restano in attesa di conferma finché il nostro team di Waisai/Sorong non verifica direttamente la disponibilità con l’operatore locale.',
    youtube_titles: {
      v1: 'Verso lo Stretto di Dampier: dall’Aeroporto di Sorong al Porto di Waisai',
      v2: 'Visita Diretta agli Homestay di Yenbeser e Standard Sasi',
      v3: 'Guida Completa a Piaynemo, Sauwandarek e Pasir Timbul',
    },
  },
  zh: {
    address: '印度尼西亚西南巴布亚省 · 索龙与四王群岛瓦伊赛',
    operating_hours: '周一至周六 08:00 – 18:00 WIT（工作时段 WhatsApp 2 小时内回复）',
    footer_description:
      '直接连接旅客与四王群岛及西南巴布亚本地民宿、度假村、潜水中心、包船及陆地交通经营者的实地服务平台。',
    footer_copyright: '© 2026 Travelerspapua. 保留所有权利。',
    privacy_policy:
      '您的预订信息（姓名、电子邮箱、WhatsApp 号码及行程详情）仅用于向我们在四王群岛与索龙的本地合作方核实空房与船期，绝不对外出售或泄露。',
    terms_conditions:
      '在 Travelerspapua 提交的预订申请在瓦伊赛/索龙现场团队与当地商家核实确认前均为“等待确认”状态。快艇票价及保育规费严格执行官方标准。',
    youtube_titles: {
      v1: '前往丹皮尔海峡：从索龙机场到瓦伊赛码头全记录',
      v2: '实地探访延贝塞尔村水上民宿与 Sasi 生态标准',
      v3: '皮亚涅莫、绍万达雷克与白沙滩完整实地攻略',
    },
  },
  fr: {
    address: 'Sorong & Waisai, Raja Ampat, Papouasie du Sud-Ouest, Indonésie',
    operating_hours: 'Lundi – Samedi, 08h00 – 18h00 WIT (Réponse WhatsApp < 2h en horaires ouvrés)',
    footer_description:
      'Intermédiaire transparent entre voyageurs et propriétaires locaux d’homestays, resorts, centres de plongée, bateaux et transports à Raja Ampat.',
    footer_copyright: '© 2026 Travelerspapua. Tous droits réservés.',
    privacy_policy:
      'Vos données de réservation (nom, e-mail, WhatsApp et itinéraire) servent uniquement à confirmer les disponibilités auprès de nos partenaires locaux à Raja Ampat et Sorong.',
    terms_conditions:
      'Toute demande de réservation sur Travelerspapua demeure En attente de confirmation tant que notre équipe à Waisai/Sorong n’a pas vérifié la disponibilité réelle auprès de l’hôte.',
    youtube_titles: {
      v1: 'Cap sur le Détroit de Dampier : de l’Aéroport de Sorong au Port de Waisai',
      v2: 'En Immersion au Village de Yenbeser & le Standard Sasi',
      v3: 'Guide Complet de Piaynemo, Sauwandarek & Pasir Timbul',
    },
  },
  ru: {
    address: 'Соронг и Ваисаи, Раджа-Ампат, Юго-Западное Папуа, Индонезия',
    operating_hours: 'Пн – Сб, 08:00 – 18:00 WIT (Ответ в WhatsApp < 2 ч в рабочее время)',
    footer_description:
      'Прямой мост между путешественниками и местными владельцами хоумстеев, курортов, дайв-центров, катеров и транспорта на Раджа-Ампат.',
    footer_copyright: '© 2026 Travelerspapua. Все права защищены.',
    privacy_policy:
      'Данные бронирования (имя, e-mail, номер WhatsApp и детали поездки) используются исключительно для подтверждения мест у местных партнёров в Раджа-Ампат и Соронге.',
    terms_conditions:
      'Запрос на бронирование имеет статус «Ожидает подтверждения» до тех пор, пока команда в Ваисаи/Соронге не проверит наличие мест у хозяина.',
    youtube_titles: {
      v1: 'Путь в пролив Дампир: от аэропорта Соронга до порта Ваисаи',
      v2: 'Обзор хоумстея в деревне Йенбесер и стандарт Саси',
      v3: 'Полный гид по Пиайнемо, Саувандареку и Пасир Тимбул',
    },
  },
};

function mergeTranslationMap<T extends Record<string, unknown>>(
  existing: Partial<Record<LocaleCode, T>> | undefined,
  seed: Partial<Record<NonIdLocale, T>> | undefined
): Partial<Record<LocaleCode, T>> | undefined {
  if (!seed) return existing;
  const next: Partial<Record<LocaleCode, T>> = { ...(existing || {}) };
  for (const loc of Object.keys(seed) as NonIdLocale[]) {
    const seedEntry = seed[loc];
    if (!seedEntry) continue;
    const prevEntry = next[loc];
    if (!prevEntry) {
      next[loc] = seedEntry;
    } else {
      const merged = { ...seedEntry } as Record<string, unknown>;
      const prevRecord = prevEntry as Record<string, unknown>;
      const seedRecord = seedEntry as Record<string, unknown>;
      for (const key of Object.keys(prevRecord)) {
        const val = prevRecord[key];
        if (Array.isArray(val)) {
          if (val.length > 0) merged[key] = val;
        } else if (typeof val === 'string') {
          if (val.trim()) merged[key] = val;
        } else if (val !== undefined && val !== null) {
          merged[key] = val;
        }
      }
      if (
        Array.isArray(seedRecord.itinerary) &&
        (!Array.isArray(prevRecord.itinerary) || prevRecord.itinerary.length === 0)
      ) {
        merged.itinerary = seedRecord.itinerary;
      }
      next[loc] = merged as T;
    }
  }
  return next;
}

export function applySeedTranslations(db: DatabaseSchema): void {
  db.service_categories = db.service_categories.map((cat) => {
    const seed = cat.slug === 'transportasi-speedboat' ? SERVICE_CATEGORY_SEED[8] : SERVICE_CATEGORY_SEED[cat.id];
    return {
      ...cat,
      translations: mergeTranslationMap(cat.translations, seed),
    };
  });

  db.services = db.services.map((srv) => {
    const seed = srv.slug === 'transportasi-speedboat-raja-ampat' ? SERVICE_SEED[8] : SERVICE_SEED[srv.id];
    return {
      ...srv,
      translations: mergeTranslationMap(srv.translations, seed),
    };
  });

  db.ebooks = db.ebooks.map((eb) => ({
    ...eb,
    translations: mergeTranslationMap(eb.translations, EBOOK_SEED[eb.id]),
  }));

  db.travel_guides = db.travel_guides.map((g) => ({
    ...g,
    translations: mergeTranslationMap(g.translations, GUIDE_SEED[g.id]),
  }));

  db.article_categories = db.article_categories.map((cat) => ({
    ...cat,
    translations: mergeTranslationMap(cat.translations, ARTICLE_CATEGORY_SEED[cat.id]),
  }));

  db.articles = db.articles.map((art) => ({
    ...art,
    translations: mergeTranslationMap(art.translations, ARTICLE_SEED[art.id]),
  }));

  db.team_members = db.team_members.map((m) => ({
    ...m,
    translations: mergeTranslationMap(m.translations, TEAM_SEED[m.id]),
  }));

  db.galleries = db.galleries.map((g) => ({
    ...g,
    translations: mergeTranslationMap(g.translations, GALLERY_SEED[g.id]),
  }));

  db.website_settings = {
    ...db.website_settings,
    translations: mergeTranslationMap(db.website_settings.translations, SETTINGS_SEED),
  };
}
