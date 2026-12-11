var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

// server.ts
var import_express = __toESM(require("express"), 1);
var import_node_fs3 = __toESM(require("node:fs"), 1);
var import_node_path3 = __toESM(require("node:path"), 1);
var import_node_crypto2 = __toESM(require("node:crypto"), 1);

// server/db.ts
var import_node_fs = __toESM(require("node:fs"), 1);
var import_node_path = __toESM(require("node:path"), 1);
var import_node_crypto = __toESM(require("node:crypto"), 1);

// server/seedTranslations.ts
var SERVICE_CATEGORY_SEED = {
  1: {
    en: {
      name: "Homestays & Resorts",
      description: "Beachfront and overwater stays run by indigenous Papuan hosts across the Dampier Strait."
    },
    it: {
      name: "Homestay e Resort",
      description: "Alloggi sulla spiaggia e palafitte sull\u2019acqua gestiti da famiglie locali papuane nello Stretto di Dampier."
    },
    zh: {
      name: "\u6D77\u5C9B\u6C11\u5BBF\u4E0E\u5EA6\u5047\u6751",
      description: "\u4F4D\u4E8E\u4E39\u76AE\u5C14\u6D77\u5CE1\u3001\u7531\u5DF4\u5E03\u4E9A\u539F\u4F4F\u6C11\u5BB6\u5EAD\u53CA\u5F53\u5730\u7ECF\u8425\u8005\u7BA1\u7406\u7684\u6D77\u6EE8\u4E0E\u6C34\u4E0A\u5C4B\u4F4F\u5BBF\u3002"
    },
    fr: {
      name: "Homestays & Resorts",
      description: "H\xE9bergements sur la plage et sur pilotis g\xE9r\xE9s par des familles locales papoues dans le d\xE9troit de Dampier."
    },
    ru: {
      name: "\u0425\u043E\u0443\u043C\u0441\u0442\u0435\u0438 \u0438 \u043A\u0443\u0440\u043E\u0440\u0442\u044B",
      description: "\u041F\u043B\u044F\u0436\u043D\u044B\u0435 \u0431\u0443\u043D\u0433\u0430\u043B\u043E \u0438 \u0434\u043E\u043C\u0430 \u043D\u0430 \u0432\u043E\u0434\u0435 \u043E\u0442 \u043A\u043E\u0440\u0435\u043D\u043D\u044B\u0445 \u0436\u0438\u0442\u0435\u043B\u0435\u0439 \u041F\u0430\u043F\u0443\u0430 \u0432 \u043F\u0440\u043E\u043B\u0438\u0432\u0435 \u0414\u0430\u043C\u043F\u0438\u0440."
    }
  },
  2: {
    en: {
      name: "Diving & Snorkeling",
      description: "Verified dive centers and local snorkeling guides across Raja Ampat coral reefs."
    },
    it: {
      name: "Diving e Snorkeling",
      description: "Centri sub verificati e guide locali per snorkeling nelle barriere coralline di Raja Ampat."
    },
    zh: {
      name: "\u6DF1\u6F5C\u4E0E\u6D6E\u6F5C",
      description: "\u7ECF\u8FC7\u5B9E\u5730\u6838\u5B9E\u7684\u6F5C\u6C34\u4E2D\u5FC3\u53CA\u56DB\u738B\u7FA4\u5C9B\u4F18\u8D28\u73CA\u745A\u7901\u5F53\u5730\u6D6E\u6F5C\u5411\u5BFC\u670D\u52A1\u3002"
    },
    fr: {
      name: "Plong\xE9e & Snorkeling",
      description: "Centres de plong\xE9e v\xE9rifi\xE9s et guides locaux de snorkeling sur les r\xE9cifs coralliens de Raja Ampat."
    },
    ru: {
      name: "\u0414\u0430\u0439\u0432\u0438\u043D\u0433 \u0438 \u0441\u043D\u043E\u0440\u043A\u043B\u0438\u043D\u0433",
      description: "\u041F\u0440\u043E\u0432\u0435\u0440\u0435\u043D\u043D\u044B\u0435 \u0434\u0430\u0439\u0432-\u0446\u0435\u043D\u0442\u0440\u044B \u0438 \u043C\u0435\u0441\u0442\u043D\u044B\u0435 \u0433\u0438\u0434\u044B \u0434\u043B\u044F \u0441\u043D\u043E\u0440\u043A\u043B\u0438\u043D\u0433\u0430 \u043D\u0430 \u043B\u0443\u0447\u0448\u0438\u0445 \u0440\u0438\u0444\u0430\u0445 \u0420\u0430\u0434\u0436\u0430-\u0410\u043C\u043F\u0430\u0442."
    }
  },
  3: {
    en: {
      name: "Open & Private Trips",
      description: "Boat excursions to Piaynemo, Wayag, Kabui Bay, and Sorong city routes."
    },
    it: {
      name: "Tour di Gruppo e Privati",
      description: "Escursioni in barca a Piaynemo, Wayag, Baia di Kabui e itinerari nella citt\xE0 di Sorong."
    },
    zh: {
      name: "\u62FC\u56E2\u6E38\u4E0E\u79C1\u4EBA\u5305\u8239",
      description: "\u524D\u5F80\u76AE\u4E9A\u6D85\u83AB\u3001\u74E6\u4E9A\u683C\u3001\u5361\u5E03\u4F0A\u6E7E\u53CA\u7D22\u9F99\u5E02\u533A\u7684\u5305\u8239\u8DF3\u5C9B\u884C\u7A0B\u3002"
    },
    fr: {
      name: "Excursions Collectives & Priv\xE9es",
      description: "Excursions en bateau vers Piaynemo, Wayag, la baie de Kabui et la ville de Sorong."
    },
    ru: {
      name: "\u0413\u0440\u0443\u043F\u043F\u043E\u0432\u044B\u0435 \u0438 \u0447\u0430\u0441\u0442\u043D\u044B\u0435 \u0442\u0443\u0440\u044B",
      description: "\u041B\u043E\u0434\u043E\u0447\u043D\u044B\u0435 \u0442\u0443\u0440\u044B \u0432 \u041F\u0438\u0430\u0439\u043D\u0435\u043C\u043E, \u0412\u0430\u044F\u0433, \u0437\u0430\u043B\u0438\u0432 \u041A\u0430\u0431\u0443\u0438 \u0438 \u044D\u043A\u0441\u043A\u0443\u0440\u0441\u0438\u0438 \u043F\u043E \u0421\u043E\u0440\u043E\u043D\u0433\u0443."
    }
  },
  4: {
    en: {
      name: "Sorong\u2013Waisai Ferry Tickets",
      description: "Fast ferry ticket coordination between Sorong and Waisai with port assistance."
    },
    it: {
      name: "Biglietti Traghetto Sorong\u2013Waisai",
      description: "Coordinamento biglietti del traghetto veloce Sorong\u2013Waisai con assistenza al porto."
    },
    zh: {
      name: "\u7D22\u9F99\u2013\u74E6\u4F0A\u8D5B\u5FEB\u8247\u8239\u7968",
      description: "\u7D22\u9F99\u81F3\u74E6\u4F0A\u8D5B\u5F80\u8FD4\u5FEB\u8247\u5B98\u65B9\u8239\u7968\u534F\u8C03\u9884\u8BA2\uFF0C\u542B\u7801\u5934\u63A5\u5E94\u534F\u52A9\u3002"
    },
    fr: {
      name: "Billets Ferry Sorong\u2013Waisai",
      description: "R\xE9servation coordonn\xE9e des billets de ferry rapide Sorong\u2013Waisai avec assistance portuaire."
    },
    ru: {
      name: "\u0411\u0438\u043B\u0435\u0442\u044B \u043D\u0430 \u043F\u0430\u0440\u043E\u043C \u0421\u043E\u0440\u043E\u043D\u0433\u2013\u0412\u0430\u0438\u0441\u0430\u0438",
      description: "\u041E\u0444\u043E\u0440\u043C\u043B\u0435\u043D\u0438\u0435 \u0431\u0438\u043B\u0435\u0442\u043E\u0432 \u043D\u0430 \u0441\u043A\u043E\u0440\u043E\u0441\u0442\u043D\u043E\u0439 \u043F\u0430\u0440\u043E\u043C \u0421\u043E\u0440\u043E\u043D\u0433\u2013\u0412\u0430\u0438\u0441\u0430\u0438 \u0441 \u0441\u043E\u043F\u0440\u043E\u0432\u043E\u0436\u0434\u0435\u043D\u0438\u0435\u043C \u0432 \u043F\u043E\u0440\u0442\u0443."
    }
  },
  5: {
    en: {
      name: "Land Transport (Waisai)",
      description: "Local drivers and vehicles on Waigeo Island for port, airport transfers, and island tours."
    },
    it: {
      name: "Trasporto Terrestre (Waisai)",
      description: "Auto e autisti locali sull\u2019isola di Waigeo per trasferimenti porto, aeroporto ed escursioni."
    },
    zh: {
      name: "\u74E6\u4F0A\u8D5B\u9646\u5730\u4EA4\u901A",
      description: "\u536B\u5409\u5C9B\u5F53\u5730\u8F66\u8F86\u4E0E\u53F8\u673A\uFF0C\u63D0\u4F9B\u6E2F\u53E3\u3001\u673A\u573A\u63A5\u9001\u53CA\u74E6\u4F0A\u8D5B\u9646\u5730\u89C2\u5149\u3002"
    },
    fr: {
      name: "Transport Terrestre (Waisai)",
      description: "V\xE9hicules et chauffeurs locaux sur l\u2019\xEEle de Waigeo pour transferts port, a\xE9roport et visites."
    },
    ru: {
      name: "\u041D\u0430\u0437\u0435\u043C\u043D\u044B\u0439 \u0442\u0440\u0430\u043D\u0441\u043F\u043E\u0440\u0442 (\u0412\u0430\u0438\u0441\u0430\u0438)",
      description: "\u0410\u0432\u0442\u043E\u043C\u043E\u0431\u0438\u043B\u0438 \u0441 \u043C\u0435\u0441\u0442\u043D\u044B\u043C\u0438 \u0432\u043E\u0434\u0438\u0442\u0435\u043B\u044F\u043C\u0438 \u043D\u0430 \u043E\u0441\u0442\u0440\u043E\u0432\u0435 \u0412\u0430\u0439\u0433\u0435\u043E \u0434\u043B\u044F \u0442\u0440\u0430\u043D\u0441\u0444\u0435\u0440\u043E\u0432 \u0438 \u043F\u043E\u0435\u0437\u0434\u043E\u043A \u043F\u043E \u043E\u0441\u0442\u0440\u043E\u0432\u0443."
    }
  },
  6: {
    en: {
      name: "Land Transport (Sorong)",
      description: "Airport pickups from DEO Sorong to Sorong Harbor or city hotels."
    },
    it: {
      name: "Trasporto Terrestre (Sorong)",
      description: "Trasferimenti dall\u2019aeroporto DEO di Sorong al porto o agli hotel in citt\xE0."
    },
    zh: {
      name: "\u7D22\u9F99\u9646\u5730\u4EA4\u901A",
      description: "\u7D22\u9F99 DEO \u673A\u573A\u63A5\u673A\u76F4\u8FBE\u4EBA\u6C11\u7801\u5934\u6216\u7D22\u9F99\u5E02\u533A\u9152\u5E97\u3002"
    },
    fr: {
      name: "Transport Terrestre (Sorong)",
      description: "Transferts depuis l\u2019a\xE9roport DEO de Sorong vers le port ou les h\xF4tels en ville."
    },
    ru: {
      name: "\u041D\u0430\u0437\u0435\u043C\u043D\u044B\u0439 \u0442\u0440\u0430\u043D\u0441\u043F\u043E\u0440\u0442 (\u0421\u043E\u0440\u043E\u043D\u0433)",
      description: "\u0412\u0441\u0442\u0440\u0435\u0447\u0430 \u0432 \u0430\u044D\u0440\u043E\u043F\u043E\u0440\u0442\u0443 DEO \u0421\u043E\u0440\u043E\u043D\u0433 \u0438 \u0442\u0440\u0430\u043D\u0441\u0444\u0435\u0440 \u0432 \u043F\u043E\u0440\u0442 \u0438\u043B\u0438 \u043E\u0442\u0435\u043B\u044C."
    }
  },
  7: {
    en: {
      name: "Merchandise & Souvenirs",
      description: "Authentic Papuan Noken bags, wood carvings, highland coffee, and reef-safe travel gear."
    },
    it: {
      name: "Artigianato e Souvenir",
      description: "Borse tradizionali Noken della Papua, sculture in legno, caff\xE8 degli altopiani e accessori eco-friendly."
    },
    zh: {
      name: "\u7279\u8272\u624B\u4FE1\u4E0E\u7EAA\u5FF5\u54C1",
      description: "\u6B63\u5B97\u5DF4\u5E03\u4E9A Noken \u7F16\u7EC7\u5305\u3001\u6728\u96D5\u3001\u5DF4\u5E03\u4E9A\u9AD8\u5C71\u5496\u5561\u53CA\u73CA\u745A\u53CB\u597D\u65C5\u884C\u7528\u54C1\u3002"
    },
    fr: {
      name: "Artisanat & Souvenirs",
      description: "Sacs Noken authentiques de Papouasie, sculptures sur bois, caf\xE9 des hauts plateaux et \xE9quipement \xE9coresponsable."
    },
    ru: {
      name: "\u0421\u0443\u0432\u0435\u043D\u0438\u0440\u044B \u0438 \u0442\u043E\u0432\u0430\u0440\u044B \u041F\u0430\u043F\u0443\u0430",
      description: "\u0422\u0440\u0430\u0434\u0438\u0446\u0438\u043E\u043D\u043D\u044B\u0435 \u043F\u0430\u043F\u0443\u0430\u0441\u0441\u043A\u0438\u0435 \u0441\u0443\u043C\u043A\u0438 \u041D\u043E\u043A\u0435\u043D, \u0440\u0435\u0437\u044C\u0431\u0430 \u043F\u043E \u0434\u0435\u0440\u0435\u0432\u0443, \u0433\u043E\u0440\u043D\u044B\u0439 \u043A\u043E\u0444\u0435 \u0438 \u044D\u043A\u043E\u0442\u043E\u0432\u0430\u0440\u044B."
    }
  },
  8: {
    en: {
      name: "Speedboat Transport",
      description: "Private speedboat charters and inter-island transfers across Sorong, Waisai, and Raja Ampat islands."
    },
    it: {
      name: "Trasporto in Motoscafo",
      description: "Noleggio privato di motoscafi e trasferimenti tra isole da Sorong, Waisai e l\u2019arcipelago di Raja Ampat."
    },
    zh: {
      name: "\u5FEB\u8247\u5305\u8239\u4EA4\u901A",
      description: "\u5F80\u8FD4\u7D22\u9F99\u3001\u74E6\u4F0A\u8D5B\u53CA\u56DB\u738B\u7FA4\u5C9B\u5404\u65C5\u6E38\u6751\u843D\u7684\u79C1\u4EBA\u5FEB\u8247\u63A5\u9001\u4E0E\u8DF3\u5C9B\u5305\u8239\u670D\u52A1\u3002"
    },
    fr: {
      name: "Transport en Speedboat",
      description: "Affr\xE8tement priv\xE9 de hors-bord et transferts entre \xEEles depuis Sorong, Waisai et tout Raja Ampat."
    },
    ru: {
      name: "\u0421\u043A\u043E\u0440\u043E\u0441\u0442\u043D\u043E\u0439 \u043A\u0430\u0442\u0435\u0440",
      description: "\u0410\u0440\u0435\u043D\u0434\u0430 \u0441\u043A\u043E\u0440\u043E\u0441\u0442\u043D\u044B\u0445 \u043A\u0430\u0442\u0435\u0440\u043E\u0432 \u0438 \u043C\u0435\u0436\u043E\u0441\u0442\u0440\u043E\u0432\u043D\u044B\u0435 \u0442\u0440\u0430\u043D\u0441\u0444\u0435\u0440\u044B \u0438\u0437 \u0421\u043E\u0440\u043E\u043D\u0433\u0430, \u0412\u0430\u0438\u0441\u0430\u0438 \u0438 \u043F\u043E \u0432\u0441\u0435\u043C\u0443 \u0430\u0440\u0445\u0438\u043F\u0435\u043B\u0430\u0433\u0443 \u0420\u0430\u0434\u0436\u0430-\u0410\u043C\u043F\u0430\u0442."
    }
  }
};
var SERVICE_SEED = {
  1: {
    en: {
      name: "Yenbeser Lagoon Overwater Homestay",
      category_name: "Homestays & Resorts",
      location: "Gam Island, Dampier Strait",
      short_description: "Timber overwater bungalows in Yenbeser Village with direct house-reef access and 3 daily home-cooked meals.",
      full_description: "Located along the calm shore of Yenbeser Village on Gam Island, this homestay is run by a local Papuan family verified in person by our DAMPIER team. Rooms feature mosquito nets, clean bedding, evening-to-morning power outlets, and a private jetty for snorkeling right outside your bungalow.",
      price_label: "IDR 650,000 / guest / night (3 meals included)",
      duration_label: "Minimum 2 Nights (Check-in 14:00 WIT)",
      meeting_point: "Waisai Harbor (35-minute boat pickup)",
      facilities: ["3 daily meals (fresh local menu)", "Coffee, tea & refillable drinking water", "Direct house-reef snorkeling jetty", "Clean bathroom & mosquito net", "Generator electricity 18:00\u201306:00 WIT"],
      itinerary: [
        "Day 1: Pickup at Waisai Harbor to Yenbeser Village & overwater bungalow check-in.",
        "Day 1 Evening: Relaxed house-reef snorkeling right off the jetty at sunset.",
        "Day 2 Morning: Home-cooked breakfast, Dampier Strait coral exploration & Bird-of-Paradise walk.",
        "Day 2 Afternoon: Warm lunch on the wooden pier, lagoon rest & photos in clear water.",
        "Day 3 Morning: Breakfast, check-out & boat transfer back to Waisai Harbor."
      ],
      exclusions: [
        "Raja Ampat BLUD marine conservation card IDR 1,000,000",
        "Sorong\u2013Waisai fast ferry tickets IDR 175,000"
      ],
      requirements: [
        "Valid passport or ID card (KTP) upon check-in",
        "Reef-safe sunscreen"
      ],
      additional_info: "Around 35 minutes by boat from Waisai Harbor. Our team coordinates direct jetty pickup for arriving guests.",
      cancellation_policy: "Full refund (minus bank transfer fee) for cancellations up to 14 days prior. Flexible rescheduling subject to room availability."
    },
    it: {
      name: "Yenbeser Lagoon Overwater Homestay",
      category_name: "Homestay e Resort",
      location: "Isola di Gam, Stretto di Dampier",
      short_description: "Bungalow in legno sull\u2019acqua nel villaggio di Yenbeser con accesso diretto al reef e 3 pasti al giorno.",
      full_description: "Situato lungo la costa tranquilla del villaggio di Yenbeser sull\u2019isola di Gam, questo homestay \xE8 gestito da una famiglia locale verificata di persona dal team DAMPIER. Le camere dispongono di zanzariere, letti puliti, prese elettriche serali e pontile privato per fare snorkeling davanti alla camera.",
      price_label: "650.000 IDR / ospite / notte (3 pasti inclusi)",
      duration_label: "Minimo 2 Notti (Check-in 14:00 WIT)",
      meeting_point: "Porto di Waisai (trasferimento in barca 35 minuti)",
      itinerary: [
        "Giorno 1: Accoglienza al porto di Waisai, trasferimento a Yenbeser e check-in nel bungalow sull\u2019acqua.",
        "Giorno 1 Sera: Snorkeling rilassante sul reef davanti all\u2019alloggio al tramonto.",
        "Giorno 2 Mattina: Colazione locale, esplorazione coralli dello Stretto di Dampier e passeggiata naturalistica.",
        "Giorno 2 Pomeriggio: Pranzo caldo sul pontile in legno, relax e foto nella laguna cristallina.",
        "Giorno 3 Mattina: Colazione, check-out e rientro in barca al porto di Waisai."
      ],
      facilities: ["3 pasti al giorno (cucina locale fresca)", "Caff\xE8, t\xE8 e acqua potabile illimitata", "Pontile diretto per snorkeling sul reef", "Bagno pulito e zanzariera", "Elettricit\xE0 con generatore 18:00\u201306:00 WIT"],
      exclusions: [
        "Carta di conservazione marina BLUD Raja Ampat 1.000.000 IDR",
        "Biglietti traghetto veloce Sorong\u2013Waisai 175.000 IDR"
      ],
      requirements: [
        "Passaporto o documento d\u2019identit\xE0 valido al check-in",
        "Crema solare reef-safe"
      ],
      additional_info: "Circa 35 minuti in barca dal porto di Waisai. Il nostro team organizza il trasferimento diretto dal molo.",
      cancellation_policy: "Rimborso completo (al netto delle spese bancarie) fino a 14 giorni prima. Cambio date flessibile secondo disponibilit\xE0."
    },
    zh: {
      name: "\u5EF6\u8D1D\u585E\u5C14\u6CFB\u6E56\u6C34\u4E0A\u6C11\u5BBF (Yenbeser Lagoon Overwater Homestay)",
      category_name: "\u6D77\u5C9B\u6C11\u5BBF\u4E0E\u5EA6\u5047\u6751",
      location: "\u7518\u5C9B \xB7 \u4E39\u76AE\u5C14\u6D77\u5CE1",
      short_description: "\u4F4D\u4E8E\u5EF6\u8D1D\u585E\u5C14\u6751\u6E05\u6F88\u6D77\u57DF\u7684\u6728\u8D28\u6C34\u4E0A\u5C4B\uFF0C\u95E8\u524D\u76F4\u901A\u73CA\u745A\u7901\u5E76\u542B\u6BCF\u65E5\u4E09\u9910\u3002",
      full_description: "\u5750\u843D\u4E8E\u7518\u5C9B\u5EF6\u8D1D\u585E\u5C14\u6751\u5B81\u9759\u6D77\u5CB8\uFF0C\u7531\u7ECF DAMPIER \u56E2\u961F\u5B9E\u5730\u6838\u5B9E\u7684\u5F53\u5730\u5BB6\u5EAD\u7ECF\u8425\u3002\u623F\u95F4\u914D\u5907\u9632\u868A\u5E10\u3001\u6574\u6D01\u5E8A\u54C1\u3001\u591C\u95F4\u81F3\u6E05\u6668\u4F9B\u7535\u63D2\u5EA7\u4EE5\u53CA\u4E13\u4F9B\u95E8\u53E3\u6D6E\u6F5C\u7684\u79C1\u4EBA\u6728\u6808\u9053\u3002",
      price_label: "IDR 650,000 / \u4EBA / \u665A\uFF08\u542B\u6BCF\u65E5\u4E09\u9910\uFF09",
      duration_label: "\u81F3\u5C11\u8FDE\u4F4F 2 \u665A\uFF0814:00 WIT \u529E\u7406\u5165\u4F4F\uFF09",
      meeting_point: "\u74E6\u4F0A\u8D5B\u7801\u5934\uFF08\u8239\u7A0B\u63A5\u9001\u7EA6 35 \u5206\u949F\uFF09",
      itinerary: [
        "\u7B2C 1 \u5929\uFF1A\u74E6\u4F0A\u8D5B\u7801\u5934\u63A5\u8239\u524D\u5F80\u5EF6\u8D1D\u585E\u5C14\u6751\uFF0C\u5165\u4F4F\u6C34\u4E0A\u6728\u5C4B\u6C11\u5BBF\u3002",
        "\u7B2C 1 \u5929\u508D\u665A\uFF1A\u5728\u6C11\u5BBF\u95E8\u524D\u6728\u6808\u9053\u76F4\u63A5\u4E0B\u6C34\u6D6E\u6F5C\u5E76\u6B23\u8D4F\u6D77\u4E0A\u65E5\u843D\u3002",
        "\u7B2C 2 \u5929\u4E0A\u5348\uFF1A\u4EAB\u7528\u5F53\u5730\u65E9\u9910\uFF0C\u63A2\u7D22\u4E39\u76AE\u5C14\u6D77\u5CE1\u73CA\u745A\u7901\u5E76\u6E05\u6668\u6797\u95F4\u89C2\u5929\u5802\u9E1F\u3002",
        "\u7B2C 2 \u5929\u4E0B\u5348\uFF1A\u6728\u6808\u9053\u70ED\u98DF\u5348\u9910\u3001\u6CFB\u6E56\u78A7\u6D77\u62CD\u7167\u4E0E\u4F11\u95F2\u65F6\u5149\u3002",
        "\u7B2C 3 \u5929\u4E0A\u5348\uFF1A\u65E9\u9910\u540E\u9000\u623F\uFF0C\u4E58\u8239\u9001\u56DE\u74E6\u4F0A\u8D5B\u7801\u5934\u3002"
      ],
      facilities: ["\u6BCF\u65E5\u4E09\u9910\uFF08\u65B0\u9C9C\u5F53\u5730\u9910\u98DF\uFF09", "\u5496\u5561\u3001\u8336\u4E0E\u514D\u8D39\u76F4\u996E\u6C34\u8865\u7ED9", "\u95E8\u524D\u76F4\u901A\u73CA\u745A\u7901\u6D6E\u6F5C\u6808\u9053", "\u6D01\u51C0\u536B\u6D74\u4E0E\u9632\u868A\u5E10", "\u53D1\u7535\u673A\u4F9B\u7535 18:00\u201306:00 WIT"],
      exclusions: [
        "\u56DB\u738B\u7FA4\u5C9B BLUD \u6D77\u6D0B\u4FDD\u80B2\u5361 IDR 1,000,000",
        "\u7D22\u9F99\u2013\u74E6\u4F0A\u8D5B\u5FEB\u8247\u8239\u7968 IDR 175,000"
      ],
      requirements: [
        "\u529E\u7406\u5165\u4F4F\u65F6\u51FA\u793A\u6709\u6548\u62A4\u7167\u6216\u8EAB\u4EFD\u8BC1\u4EF6",
        "\u73CA\u745A\u53CB\u597D\u578B\u9632\u6652\u971C"
      ],
      additional_info: "\u8DDD\u74E6\u4F0A\u8D5B\u7801\u5934\u4E58\u8239\u7EA6 35 \u5206\u949F\uFF0C\u6211\u4EEC\u56E2\u961F\u53EF\u4E3A\u60A8\u534F\u8C03\u7801\u5934\u63A5\u8239\u670D\u52A1\u3002",
      cancellation_policy: "\u5165\u4F4F\u524D 14 \u5929\u53D6\u6D88\u53EF\u5168\u989D\u9000\u6B3E\uFF08\u6263\u9664\u94F6\u884C\u8F6C\u8D26\u624B\u7EED\u8D39\uFF09\uFF1B\u53EF\u6839\u636E\u7A7A\u623F\u7075\u6D3B\u6539\u671F\u3002"
    },
    fr: {
      name: "Yenbeser Lagoon Overwater Homestay",
      category_name: "Homestays & Resorts",
      location: "\xCEle de Gam, D\xE9troit de Dampier",
      short_description: "Bungalows en bois sur pilotis \xE0 Yenbeser avec acc\xE8s direct au r\xE9cif et 3 repas par jour.",
      full_description: "Situ\xE9 sur la c\xF4te paisible du village de Yenbeser \xE0 Gam, cet homestay est g\xE9r\xE9 par une famille papoue v\xE9rifi\xE9e sur place par notre \xE9quipe DAMPIER. Chambres \xE9quip\xE9es de moustiquaires, literie propre, \xE9lectricit\xE9 en soir\xE9e et ponton priv\xE9 pour le snorkeling.",
      price_label: "650 000 IDR / pers. / nuit (3 repas inclus)",
      duration_label: "Minimum 2 Nuits (Check-in 14h00 WIT)",
      meeting_point: "Port de Waisai (transfert bateau 35 minutes)",
      itinerary: [
        "Jour 1 : Prise en charge au port de Waisai vers le village de Yenbeser et installation sur pilotis.",
        "Jour 1 Soir : Snorkeling paisible devant le bungalow au coucher du soleil.",
        "Jour 2 Matin : Petit-d\xE9jeuner local, d\xE9couverte des r\xE9cifs du d\xE9troit de Dampier et observation des oiseaux.",
        "Jour 2 Apr\xE8s-midi : D\xE9jeuner chaud sur le ponton, d\xE9tente et baignade dans le lagon cristallin.",
        "Jour 3 Matin : Petit-d\xE9jeuner, d\xE9part et transfert retour en bateau vers le port de Waisai."
      ],
      facilities: ["3 repas par jour (cuisine locale fra\xEEche)", "Caf\xE9, th\xE9 et eau potable \xE0 volont\xE9", "Ponton priv\xE9 sur le r\xE9cif corallien", "Salle d\u2019eau propre et moustiquaire", "\xC9lectricit\xE9 par g\xE9n\xE9rateur 18h00\u201306h00 WIT"],
      exclusions: [
        "Carte de conservation marine BLUD Raja Ampat 1 000 000 IDR",
        "Billets ferry rapide Sorong\u2013Waisai 175 000 IDR"
      ],
      requirements: [
        "Passeport ou pi\xE8ce d\u2019identit\xE9 valide \xE0 l\u2019arriv\xE9e",
        "Cr\xE8me solaire respectueuse des coraux"
      ],
      additional_info: "\xC0 environ 35 minutes en bateau du port de Waisai. Notre \xE9quipe coordonne le bateau de prise en charge.",
      cancellation_policy: "Remboursement int\xE9gral (hors frais bancaires) jusqu\u2019\xE0 J-14. Modification de dates flexible selon disponibilit\xE9."
    },
    ru: {
      name: "\u0411\u0443\u043D\u0433\u0430\u043B\u043E \u043D\u0430 \u0432\u043E\u0434\u0435 Yenbeser Lagoon Overwater Homestay",
      category_name: "\u0425\u043E\u0443\u043C\u0441\u0442\u0435\u0438 \u0438 \u043A\u0443\u0440\u043E\u0440\u0442\u044B",
      location: "\u041E\u0441\u0442\u0440\u043E\u0432 \u0413\u0430\u043C, \u043F\u0440\u043E\u043B\u0438\u0432 \u0414\u0430\u043C\u043F\u0438\u0440",
      short_description: "\u0414\u0435\u0440\u0435\u0432\u044F\u043D\u043D\u044B\u0435 \u0431\u0443\u043D\u0433\u0430\u043B\u043E \u043D\u0430 \u0432\u043E\u0434\u0435 \u0432 \u0434\u0435\u0440\u0435\u0432\u043D\u0435 \u0419\u0435\u043D\u0431\u0435\u0441\u0435\u0440 \u0441 \u0432\u044B\u0445\u043E\u0434\u043E\u043C \u043D\u0430 \u0434\u043E\u043C\u0430\u0448\u043D\u0438\u0439 \u0440\u0438\u0444 \u0438 \u0442\u0440\u0451\u0445\u0440\u0430\u0437\u043E\u0432\u044B\u043C \u043F\u0438\u0442\u0430\u043D\u0438\u0435\u043C.",
      full_description: "\u0420\u0430\u0441\u043F\u043E\u043B\u043E\u0436\u0435\u043D \u043D\u0430 \u0441\u043F\u043E\u043A\u043E\u0439\u043D\u043E\u043C \u043F\u043E\u0431\u0435\u0440\u0435\u0436\u044C\u0435 \u0434\u0435\u0440\u0435\u0432\u043D\u0438 \u0419\u0435\u043D\u0431\u0435\u0441\u0435\u0440 (\u043E\u0441\u0442\u0440\u043E\u0432 \u0413\u0430\u043C) \u0438 \u0443\u043F\u0440\u0430\u0432\u043B\u044F\u0435\u0442\u0441\u044F \u043C\u0435\u0441\u0442\u043D\u043E\u0439 \u0441\u0435\u043C\u044C\u0451\u0439, \u043F\u0440\u043E\u0432\u0435\u0440\u0435\u043D\u043D\u043E\u0439 \u043A\u043E\u043C\u0430\u043D\u0434\u043E\u0439 DAMPIER. \u0412 \u043D\u043E\u043C\u0435\u0440\u0430\u0445 \u0435\u0441\u0442\u044C \u043C\u043E\u0441\u043A\u0438\u0442\u043D\u044B\u0435 \u0441\u0435\u0442\u043A\u0438, \u0447\u0438\u0441\u0442\u043E\u0435 \u0431\u0435\u043B\u044C\u0451, \u0432\u0435\u0447\u0435\u0440\u043D\u0435\u0435 \u044D\u043B\u0435\u043A\u0442\u0440\u0438\u0447\u0435\u0441\u0442\u0432\u043E \u0438 \u0441\u043E\u0431\u0441\u0442\u0432\u0435\u043D\u043D\u044B\u0439 \u043F\u0438\u0440\u0441 \u0434\u043B\u044F \u0441\u043D\u043E\u0440\u043A\u043B\u0438\u043D\u0433\u0430 \u043F\u0440\u044F\u043C\u043E \u0443 \u0431\u0443\u043D\u0433\u0430\u043B\u043E.",
      price_label: "650 000 IDR / \u0433\u043E\u0441\u0442\u044C / \u043D\u043E\u0447\u044C (3-\u0440\u0430\u0437\u043E\u0432\u043E\u0435 \u043F\u0438\u0442\u0430\u043D\u0438\u0435 \u0432\u043A\u043B\u044E\u0447\u0435\u043D\u043E)",
      duration_label: "\u041C\u0438\u043D\u0438\u043C\u0443\u043C 2 \u043D\u043E\u0447\u0438 (\u0437\u0430\u0435\u0437\u0434 \u0441 14:00 WIT)",
      meeting_point: "\u041F\u043E\u0440\u0442 \u0412\u0430\u0438\u0441\u0430\u0438 (\u0442\u0440\u0430\u043D\u0441\u0444\u0435\u0440 \u043D\u0430 \u043B\u043E\u0434\u043A\u0435 35 \u043C\u0438\u043D\u0443\u0442)",
      itinerary: [
        "\u0414\u0435\u043D\u044C 1: \u0412\u0441\u0442\u0440\u0435\u0447\u0430 \u0432 \u043F\u043E\u0440\u0442\u0443 \u0412\u0430\u0438\u0441\u0430\u0438, \u043B\u043E\u0434\u043A\u0430 \u0432 \u0434\u0435\u0440\u0435\u0432\u043D\u044E \u0419\u0435\u043D\u0431\u0435\u0441\u0435\u0440 \u0438 \u0437\u0430\u0441\u0435\u043B\u0435\u043D\u0438\u0435 \u0432 \u0431\u0443\u043D\u0433\u0430\u043B\u043E \u043D\u0430 \u0432\u043E\u0434\u0435.",
        "\u0414\u0435\u043D\u044C 1 \u0412\u0435\u0447\u0435\u0440: \u0421\u043D\u043E\u0440\u043A\u043B\u0438\u043D\u0433 \u0443 \u0434\u043E\u043C\u0430\u0448\u043D\u0435\u0433\u043E \u0440\u0438\u0444\u0430 \u043F\u0440\u044F\u043C\u043E \u0441 \u043F\u0438\u0440\u0441\u0430 \u043D\u0430 \u0437\u0430\u043A\u0430\u0442\u0435.",
        "\u0414\u0435\u043D\u044C 2 \u0423\u0442\u0440\u043E: \u0414\u043E\u043C\u0430\u0448\u043D\u0438\u0439 \u0437\u0430\u0432\u0442\u0440\u0430\u043A, \u0440\u0438\u0444\u044B \u043F\u0440\u043E\u043B\u0438\u0432\u0430 \u0414\u0430\u043C\u043F\u0438\u0440 \u0438 \u043D\u0430\u0431\u043B\u044E\u0434\u0435\u043D\u0438\u0435 \u0437\u0430 \u0440\u0430\u0439\u0441\u043A\u0438\u043C\u0438 \u043F\u0442\u0438\u0446\u0430\u043C\u0438.",
        "\u0414\u0435\u043D\u044C 2 \u0414\u0435\u043D\u044C: \u0422\u0451\u043F\u043B\u044B\u0439 \u043E\u0431\u0435\u0434 \u043D\u0430 \u0434\u0435\u0440\u0435\u0432\u044F\u043D\u043D\u043E\u043C \u043F\u0438\u0440\u0441\u0435 \u0438 \u043E\u0442\u0434\u044B\u0445 \u0432 \u043F\u0440\u043E\u0437\u0440\u0430\u0447\u043D\u043E\u0439 \u043B\u0430\u0433\u0443\u043D\u0435 \u0419\u0435\u043D\u0431\u0435\u0441\u0435\u0440.",
        "\u0414\u0435\u043D\u044C 3 \u0423\u0442\u0440\u043E: \u0417\u0430\u0432\u0442\u0440\u0430\u043A, \u0432\u044B\u0435\u0437\u0434 \u0438 \u043E\u0431\u0440\u0430\u0442\u043D\u044B\u0439 \u0442\u0440\u0430\u043D\u0441\u0444\u0435\u0440 \u043D\u0430 \u043B\u043E\u0434\u043A\u0435 \u0432 \u043F\u043E\u0440\u0442 \u0412\u0430\u0438\u0441\u0430\u0438."
      ],
      facilities: ["3-\u0440\u0430\u0437\u043E\u0432\u043E\u0435 \u0441\u0432\u0435\u0436\u0435\u0435 \u043C\u0435\u0441\u0442\u043D\u043E\u0435 \u043F\u0438\u0442\u0430\u043D\u0438\u0435", "\u041A\u043E\u0444\u0435, \u0447\u0430\u0439 \u0438 \u043F\u0438\u0442\u044C\u0435\u0432\u0430\u044F \u0432\u043E\u0434\u0430", "\u0421\u043E\u0431\u0441\u0442\u0432\u0435\u043D\u043D\u044B\u0439 \u043F\u0438\u0440\u0441 \u0434\u043B\u044F \u0441\u043D\u043E\u0440\u043A\u043B\u0438\u043D\u0433\u0430", "\u0427\u0438\u0441\u0442\u044B\u0439 \u0441\u0430\u043D\u0443\u0437\u0435\u043B \u0438 \u043C\u043E\u0441\u043A\u0438\u0442\u043D\u0430\u044F \u0441\u0435\u0442\u043A\u0430", "\u0413\u0435\u043D\u0435\u0440\u0430\u0442\u043E\u0440 18:00\u201306:00 WIT"],
      exclusions: [
        "\u041F\u0440\u0438\u0440\u043E\u0434\u043E\u043E\u0445\u0440\u0430\u043D\u043D\u0430\u044F \u043A\u0430\u0440\u0442\u0430 BLUD \u0420\u0430\u0434\u0436\u0430-\u0410\u043C\u043F\u0430\u0442 1 000 000 IDR",
        "\u0411\u0438\u043B\u0435\u0442\u044B \u043D\u0430 \u0441\u043A\u043E\u0440\u043E\u0441\u0442\u043D\u043E\u0439 \u043F\u0430\u0440\u043E\u043C \u0421\u043E\u0440\u043E\u043D\u0433\u2013\u0412\u0430\u0438\u0441\u0430\u0438 175 000 IDR"
      ],
      requirements: [
        "\u0414\u0435\u0439\u0441\u0442\u0432\u0443\u044E\u0449\u0438\u0439 \u043F\u0430\u0441\u043F\u043E\u0440\u0442 \u0438\u043B\u0438 \u0443\u0434\u043E\u0441\u0442\u043E\u0432\u0435\u0440\u0435\u043D\u0438\u0435 \u043B\u0438\u0447\u043D\u043E\u0441\u0442\u0438 \u043F\u0440\u0438 \u0437\u0430\u0435\u0437\u0434\u0435",
        "\u0421\u043E\u043B\u043D\u0446\u0435\u0437\u0430\u0449\u0438\u0442\u043D\u044B\u0439 \u043A\u0440\u0435\u043C, \u0431\u0435\u0437\u043E\u043F\u0430\u0441\u043D\u044B\u0439 \u0434\u043B\u044F \u043A\u043E\u0440\u0430\u043B\u043B\u043E\u0432"
      ],
      additional_info: "\u041E\u043A\u043E\u043B\u043E 35 \u043C\u0438\u043D\u0443\u0442 \u043D\u0430 \u043B\u043E\u0434\u043A\u0435 \u043E\u0442 \u043F\u043E\u0440\u0442\u0430 \u0412\u0430\u0438\u0441\u0430\u0438. \u041D\u0430\u0448\u0430 \u043A\u043E\u043C\u0430\u043D\u0434\u0430 \u043E\u0440\u0433\u0430\u043D\u0438\u0437\u0443\u0435\u0442 \u0432\u0441\u0442\u0440\u0435\u0447\u0443 \u043F\u0440\u044F\u043C\u043E \u0443 \u043F\u0440\u0438\u0447\u0430\u043B\u0430.",
      cancellation_policy: "\u041F\u043E\u043B\u043D\u044B\u0439 \u0432\u043E\u0437\u0432\u0440\u0430\u0442 (\u0437\u0430 \u0432\u044B\u0447\u0435\u0442\u043E\u043C \u0431\u0430\u043D\u043A\u043E\u0432\u0441\u043A\u043E\u0439 \u043A\u043E\u043C\u0438\u0441\u0441\u0438\u0438) \u043F\u0440\u0438 \u043E\u0442\u043C\u0435\u043D\u0435 \u0437\u0430 14 \u0434\u043D\u0435\u0439. \u0412\u043E\u0437\u043C\u043E\u0436\u0435\u043D \u043F\u0435\u0440\u0435\u043D\u043E\u0441 \u0434\u0430\u0442 \u043F\u0440\u0438 \u043D\u0430\u043B\u0438\u0447\u0438\u0438 \u043C\u0435\u0441\u0442."
    }
  },
  2: {
    en: {
      name: "Dampier Strait Reef Diving & Manta Trip",
      category_name: "Diving & Snorkeling",
      location: "Kri & Mansuar Islands, Raja Ampat",
      short_description: "2-dive boat excursion to Cape Kri, Sardine Reef, and Manta Sandy with certified local dive guides.",
      full_description: "Explore the highest marine biodiversity on Earth with verified local dive centers on Kri and Mansuar. Dive boats carry tank racks, life jackets, first-aid kits, emergency oxygen, and serve a warm island lunch.",
      price_label: "IDR 1,950,000 / diver (2 dives + boat)",
      itinerary: [
        "07:30 WIT: Gear check and safety briefing with certified local dive guide.",
        "08:15 WIT: First boat dive at Cape Kri or Sardine Reef.",
        "10:30 WIT: Surface interval on a sandy beach with warm tea and snacks.",
        "11:30 WIT: Second dive at Manta Sandy followed by hot island lunch."
      ],
      facilities: ["2x guided boat dives", "Tanks & weights included", "Hot island lunch & drinking water", "Experienced local dive guide", "Full marine safety equipment"],
      additional_info: "Minimum Open Water certification required. Full dive gear rental is available separately with transparent rates.",
      cancellation_policy: "If weather or sea conditions are declared unsafe by the captain and harbor authority, dives are rescheduled or refunded."
    },
    it: {
      name: "Immersioni nel Reef di Dampier e Manta Trip",
      category_name: "Diving e Snorkeling",
      location: "Isole Kri e Mansuar, Raja Ampat",
      short_description: "Escursione da 2 immersioni a Cape Kri, Sardine Reef e Manta Sandy con guide sub locali certificate.",
      full_description: "Esplora la pi\xF9 ricca biodiversit\xE0 marina del pianeta con i centri diving locali partner a Kri e Mansuar. Barche attrezzate con portabombole, giubbotti salvagente, kit medico, ossigeno d\u2019emergenza e pranzo caldo sull\u2019isola.",
      price_label: "1.950.000 IDR / sub (2 immersioni + barca)",
      itinerary: [
        "07:30 WIT: Controllo attrezzatura e briefing di sicurezza con guida sub certificata.",
        "08:15 WIT: Prima immersione dalla barca a Cape Kri o Sardine Reef.",
        "10:30 WIT: Pausa su spiaggia bianca con t\xE8 caldo e snack.",
        "11:30 WIT: Seconda immersione a Manta Sandy e pranzo caldo sull\u2019isola."
      ],
      facilities: ["2 immersioni guidate dalla barca", "Bombole e zavorre incluse", "Pranzo e acqua potabile", "Guida sub locale esperta", "Dotazioni complete di sicurezza"],
      additional_info: "Richiesto brevetto minimo Open Water. Noleggio attrezzatura completa disponibile con tariffa trasparente.",
      cancellation_policy: "In caso di meteo o mare avverso dichiarato non sicuro dal capitano, l\u2019uscita viene spostata o rimborsata."
    },
    zh: {
      name: "\u4E39\u76AE\u5C14\u6D77\u5CE1\u73CA\u745A\u7901\u6F5C\u6C34\u4E0E\u9B54\u9B3C\u9C7C\u4E4B\u65C5",
      category_name: "\u6DF1\u6F5C\u4E0E\u6D6E\u6F5C",
      location: "\u514B\u91CC\u5C9B\u4E0E\u66FC\u82CF\u963F\u5C14\u5C9B \xB7 \u56DB\u738B\u7FA4\u5C9B",
      short_description: "\u6301\u8BC1\u5F53\u5730\u6F5C\u5BFC\u5E26\u9886\u524D\u5F80 Cape Kri\u3001Sardine Reef \u4E0E Manta Sandy \u4F53\u9A8C 2 \u6B21\u8239\u6F5C\u3002",
      full_description: "\u4E0E\u514B\u91CC\u5C9B\u53CA\u66FC\u82CF\u963F\u5C14\u5C9B\u5408\u4F5C\u6F5C\u6C34\u4E2D\u5FC3\u4E00\u8D77\u63A2\u7D22\u5730\u7403\u4E0A\u6D77\u6D0B\u751F\u7269\u591A\u6837\u6027\u6700\u4E30\u5BCC\u7684\u6D77\u57DF\u3002\u6F5C\u8239\u914D\u6709\u6C14\u74F6\u67B6\u3001\u6551\u751F\u8863\u3001\u6025\u6551\u7BB1\u3001\u5E94\u6025\u6C27\u6C14\u4EE5\u53CA\u70ED\u98DF\u5C9B\u5C7F\u5348\u9910\u3002",
      price_label: "IDR 1,950,000 / \u6F5C\u6C34\u5458\uFF082 \u6F5C + \u6F5C\u8239\uFF09",
      itinerary: [
        "07:30 WIT\uFF1A\u68C0\u67E5\u6F5C\u6C34\u88C5\u5907\u5E76\u7531\u6301\u8BC1\u6F5C\u5BFC\u8FDB\u884C\u5B89\u5168\u7B80\u62A5\u3002",
        "08:15 WIT\uFF1A\u524D\u5F80 Cape Kri \u6216 Sardine Reef \u5B8C\u6210\u7B2C\u4E00\u6F5C\u3002",
        "10:30 WIT\uFF1A\u767B\u4E0A\u767D\u6C99\u6EE9\u4F11\u606F\u6C34\u9762\u95F4\u9694\uFF0C\u4EAB\u7528\u70ED\u8336\u4E0E\u8336\u70B9\u3002",
        "11:30 WIT\uFF1A\u524D\u5F80 Manta Sandy \u8FDB\u884C\u7B2C\u4E8C\u6F5C\u5E76\u5728\u6D77\u5C9B\u4EAB\u7528\u70ED\u98DF\u5348\u9910\u3002"
      ],
      facilities: ["2 \u6B21\u5F53\u5730\u6F5C\u5BFC\u8239\u6F5C", "\u542B\u6C14\u74F6\u4E0E\u914D\u91CD", "\u5C9B\u5C7F\u70ED\u98DF\u5348\u9910\u4E0E\u996E\u7528\u6C34", "\u7ECF\u9A8C\u4E30\u5BCC\u7684\u5F53\u5730\u6F5C\u5BFC", "\u5168\u5957\u6D77\u4E0A\u5B89\u5168\u6025\u6551\u88C5\u5907"],
      additional_info: "\u9700\u6301\u6709\u81F3\u5C11 Open Water \u5F00\u653E\u6C34\u57DF\u6F5C\u6C34\u8BC1\uFF1B\u5982\u9700\u79DF\u8D41\u5168\u5957\u6F5C\u6C34\u88C5\u5907\u53EF\u5355\u72EC\u900F\u660E\u8BA1\u8D39\u3002",
      cancellation_policy: "\u82E5\u8239\u957F\u4E0E\u6D77\u4E8B\u90E8\u95E8\u5224\u5B9A\u6D77\u51B5\u6216\u5929\u6C14\u4E0D\u5B89\u5168\uFF0C\u53EF\u6539\u671F\u6216\u9000\u8D39\u3002"
    },
    fr: {
      name: "Plong\xE9e R\xE9cif D\xE9troit de Dampier & Raies Manta",
      category_name: "Plong\xE9e & Snorkeling",
      location: "\xCEles Kri & Mansuar, Raja Ampat",
      short_description: "Sortie de 2 plong\xE9es \xE0 Cape Kri, Sardine Reef et Manta Sandy avec guides locaux certifi\xE9s.",
      full_description: "D\xE9couvrez la plus grande biodiversit\xE9 marine au monde avec nos centres partenaires locaux \xE0 Kri et Mansuar. Bateaux \xE9quip\xE9s de porte-bouteilles, gilets, trousse de secours, oxyg\xE8ne d\u2019urgence et d\xE9jeuner chaud sur l\u2019\xEEle.",
      price_label: "1 950 000 IDR / plongeur (2 plong\xE9es + bateau)",
      itinerary: [
        "07h30 WIT : V\xE9rification du mat\xE9riel et briefing s\xE9curit\xE9 avec guide certifi\xE9.",
        "08h15 WIT : Premi\xE8re plong\xE9e bateau \xE0 Cape Kri ou Sardine Reef.",
        "10h30 WIT : Pause sur une plage de sable blanc avec boisson chaude.",
        "11h30 WIT : Seconde plong\xE9e \xE0 Manta Sandy suivie d\u2019un d\xE9jeuner chaud sur l\u2019\xEEle."
      ],
      facilities: ["2 plong\xE9es encadr\xE9es en bateau", "Bouteilles & plombs inclus", "D\xE9jeuner chaud & eau potable", "Guide de plong\xE9e local exp\xE9riment\xE9", "\xC9quipement complet de s\xE9curit\xE9"],
      additional_info: "Niveau minimum Open Water requis. Location d\u2019\xE9quipement complet disponible s\xE9par\xE9ment \xE0 tarif transparent.",
      cancellation_policy: "Si la m\xE9t\xE9o ou la mer est jug\xE9e dangereuse par le capitaine, report ou remboursement garanti."
    },
    ru: {
      name: "\u0414\u0430\u0439\u0432\u0438\u043D\u0433 \u043D\u0430 \u0440\u0438\u0444\u0430\u0445 \u043F\u0440\u043E\u043B\u0438\u0432\u0430 \u0414\u0430\u043C\u043F\u0438\u0440 \u0438 \u041C\u0430\u043D\u0442\u044B",
      category_name: "\u0414\u0430\u0439\u0432\u0438\u043D\u0433 \u0438 \u0441\u043D\u043E\u0440\u043A\u043B\u0438\u043D\u0433",
      location: "\u041E\u0441\u0442\u0440\u043E\u0432\u0430 \u041A\u0440\u0438 \u0438 \u041C\u0430\u043D\u0441\u0443\u0430\u0440, \u0420\u0430\u0434\u0436\u0430-\u0410\u043C\u043F\u0430\u0442",
      short_description: "2 \u043F\u043E\u0433\u0440\u0443\u0436\u0435\u043D\u0438\u044F \u0441 \u043B\u043E\u0434\u043A\u0438 \u043D\u0430 Cape Kri, Sardine Reef \u0438 Manta Sandy \u0441 \u0441\u0435\u0440\u0442\u0438\u0444\u0438\u0446\u0438\u0440\u043E\u0432\u0430\u043D\u043D\u044B\u043C \u043C\u0435\u0441\u0442\u043D\u044B\u043C \u0433\u0438\u0434\u043E\u043C.",
      full_description: "\u041E\u0442\u043A\u0440\u043E\u0439\u0442\u0435 \u0431\u043E\u0433\u0430\u0442\u043E\u0435 \u043C\u043E\u0440\u0441\u043A\u043E\u0435 \u0431\u0438\u043E\u0440\u0430\u0437\u043D\u043E\u043E\u0431\u0440\u0430\u0437\u0438\u0435 \u0432\u043C\u0435\u0441\u0442\u0435 \u0441 \u043F\u0440\u043E\u0432\u0435\u0440\u0435\u043D\u043D\u044B\u043C\u0438 \u0434\u0430\u0439\u0432-\u0446\u0435\u043D\u0442\u0440\u0430\u043C\u0438 \u043D\u0430 \u041A\u0440\u0438 \u0438 \u041C\u0430\u043D\u0441\u0443\u0430\u0440\u0435. \u041B\u043E\u0434\u043A\u0438 \u043E\u0431\u043E\u0440\u0443\u0434\u043E\u0432\u0430\u043D\u044B \u0441\u0442\u043E\u0439\u043A\u0430\u043C\u0438 \u0434\u043B\u044F \u0431\u0430\u043B\u043B\u043E\u043D\u043E\u0432, \u0436\u0438\u043B\u0435\u0442\u0430\u043C\u0438, \u0430\u043F\u0442\u0435\u0447\u043A\u043E\u0439, \u043A\u0438\u0441\u043B\u043E\u0440\u043E\u0434\u043E\u043C \u0438 \u0433\u043E\u0440\u044F\u0447\u0438\u043C \u043E\u0431\u0435\u0434\u043E\u043C \u043D\u0430 \u043E\u0441\u0442\u0440\u043E\u0432\u0435.",
      price_label: "1 950 000 IDR / \u0434\u0430\u0439\u0432\u0435\u0440 (2 \u043F\u043E\u0433\u0440\u0443\u0436\u0435\u043D\u0438\u044F + \u043B\u043E\u0434\u043A\u0430)",
      itinerary: [
        "07:30 WIT: \u041F\u0440\u043E\u0432\u0435\u0440\u043A\u0430 \u0441\u043D\u0430\u0440\u044F\u0436\u0435\u043D\u0438\u044F \u0438 \u0438\u043D\u0441\u0442\u0440\u0443\u043A\u0442\u0430\u0436 \u043F\u043E \u0431\u0435\u0437\u043E\u043F\u0430\u0441\u043D\u043E\u0441\u0442\u0438 \u0441 \u0433\u0438\u0434\u043E\u043C.",
        "08:15 WIT: \u041F\u0435\u0440\u0432\u043E\u0435 \u043F\u043E\u0433\u0440\u0443\u0436\u0435\u043D\u0438\u0435 \u0441 \u043B\u043E\u0434\u043A\u0438 \u043D\u0430 Cape Kri \u0438\u043B\u0438 Sardine Reef.",
        "10:30 WIT: \u041E\u0442\u0434\u044B\u0445 \u043D\u0430 \u0431\u0435\u043B\u043E\u043C \u043F\u0435\u0441\u0447\u0430\u043D\u043E\u043C \u043F\u043B\u044F\u0436\u0435, \u0447\u0430\u0439 \u0438 \u043B\u0451\u0433\u043A\u0438\u0435 \u0437\u0430\u043A\u0443\u0441\u043A\u0438.",
        "11:30 WIT: \u0412\u0442\u043E\u0440\u043E\u0435 \u043F\u043E\u0433\u0440\u0443\u0436\u0435\u043D\u0438\u0435 \u043D\u0430 Manta Sandy \u0438 \u0433\u043E\u0440\u044F\u0447\u0438\u0439 \u043E\u0431\u0435\u0434 \u043D\u0430 \u043E\u0441\u0442\u0440\u043E\u0432\u0435."
      ],
      facilities: ["2 \u043F\u043E\u0433\u0440\u0443\u0436\u0435\u043D\u0438\u044F \u0441 \u0433\u0438\u0434\u043E\u043C \u0441 \u043B\u043E\u0434\u043A\u0438", "\u0411\u0430\u043B\u043B\u043E\u043D\u044B \u0438 \u0433\u0440\u0443\u0437\u044B", "\u041E\u0431\u0435\u0434 \u0438 \u043F\u0438\u0442\u044C\u0435\u0432\u0430\u044F \u0432\u043E\u0434\u0430", "\u041E\u043F\u044B\u0442\u043D\u044B\u0439 \u043C\u0435\u0441\u0442\u043D\u044B\u0439 \u0434\u0430\u0439\u0432-\u0433\u0438\u0434", "\u041F\u043E\u043B\u043D\u044B\u0439 \u043A\u043E\u043C\u043F\u043B\u0435\u043A\u0442 \u0441\u0440\u0435\u0434\u0441\u0442\u0432 \u0431\u0435\u0437\u043E\u043F\u0430\u0441\u043D\u043E\u0441\u0442\u0438"],
      additional_info: "\u0422\u0440\u0435\u0431\u0443\u0435\u0442\u0441\u044F \u0441\u0435\u0440\u0442\u0438\u0444\u0438\u043A\u0430\u0442 \u043D\u0435 \u043D\u0438\u0436\u0435 Open Water. \u0410\u0440\u0435\u043D\u0434\u0430 \u043F\u043E\u043B\u043D\u043E\u0433\u043E \u043A\u043E\u043C\u043F\u043B\u0435\u043A\u0442\u0430 \u0441\u043D\u0430\u0440\u044F\u0436\u0435\u043D\u0438\u044F \u0434\u043E\u0441\u0442\u0443\u043F\u043D\u0430 \u043E\u0442\u0434\u0435\u043B\u044C\u043D\u043E.",
      cancellation_policy: "\u041F\u0440\u0438 \u043D\u0435\u0431\u043B\u0430\u0433\u043E\u043F\u0440\u0438\u044F\u0442\u043D\u043E\u0439 \u043F\u043E\u0433\u043E\u0434\u0435 \u0438 \u0437\u0430\u043F\u0440\u0435\u0442\u0435 \u043A\u0430\u043F\u0438\u0442\u0430\u043D\u0430 \u0432\u044B\u0445\u043E\u0434 \u043F\u0435\u0440\u0435\u043D\u043E\u0441\u0438\u0442\u0441\u044F \u0438\u043B\u0438 \u0432\u043E\u0437\u0432\u0440\u0430\u0449\u0430\u0435\u0442\u0441\u044F \u043E\u043F\u043B\u0430\u0442\u0430."
    }
  },
  3: {
    en: {
      name: "Piaynemo, Star Lagoon & Sandbank Private Boat",
      category_name: "Open & Private Trips",
      location: "Piaynemo & Sauwandarek, Raja Ampat",
      short_description: "Full-day twin-engine speedboat charter to Piaynemo karst viewpoints and Sauwandarek Village.",
      full_description: "An iconic Raja Ampat day route paced comfortably without rushing. Depart early from Waisai or your Dampier Strait homestay to climb Piaynemo viewpoint and Telaga Bintang, swim with reef fish beneath Sauwandarek jetty, and stop at Pasir Timbul sandbank at low tide.",
      price_label: "IDR 5,800,000 / boat (up to 8 guests)",
      itinerary: [
        "07:30 WIT: Morning departure from Waisai or your homestay jetty by twin-engine speedboat.",
        "09:30 WIT: Guided walk up Piaynemo karst viewpoint & Star Lagoon (Telaga Bintang).",
        "12:00 WIT: Lunch break & fish-filled snorkeling beneath Sauwandarek jetty.",
        "14:30 WIT: Low-tide photo stop at Pasir Timbul sandbank before afternoon return."
      ],
      facilities: ["Twin-engine speedboat + fuel", "Experienced local captain & crew", "Life jackets for every guest", "Cooler box & bottled water", "Low-tide timing coordination for Pasir Timbul"],
      additional_info: "Rate is charged per boat charter rather than per person, making it cost-effective for groups of 4\u20138 travelers.",
      cancellation_policy: "Free date change up to 7 days prior. Weather-related cancellations receive priority rescheduling."
    },
    it: {
      name: "Barca Privata Piaynemo, Laguna Stella e Banco di Sabbia",
      category_name: "Tour di Gruppo e Privati",
      location: "Piaynemo e Sauwandarek, Raja Ampat",
      short_description: "Giornata intera in motoscafo bimotore privato verso i belvedere carsici di Piaynemo e il villaggio di Sauwandarek.",
      full_description: "Itinerario iconico di Raja Ampat pensato con ritmi rilassati. Partenza al mattino da Waisai o dal tuo homestay nello Stretto di Dampier verso il punto panoramico di Piaynemo, Telaga Bintang, snorkeling al molo di Sauwandarek e sosta a Pasir Timbul con la bassa marea.",
      price_label: "5.800.000 IDR / barca (fino a 8 ospiti)",
      itinerary: [
        "07:30 WIT: Partenza da Waisai o dal tuo homestay con motoscafo bimotore privato.",
        "09:30 WIT: Salita panoramica ai belvedere carsici di Piaynemo e Telaga Bintang.",
        "12:00 WIT: Pausa pranzo e snorkeling ricco di pesci al molo di Sauwandarek.",
        "14:30 WIT: Sosta fotografica a Pasir Timbul con bassa marea e rientro pomeridiano."
      ],
      facilities: ["Motoscafo bimotore + carburante", "Capitano e equipaggio locale esperto", "Giubbotti salvagente per tutti", "Borsa frigo e acqua minerale", "Coordinamento orari marea per Pasir Timbul"],
      additional_info: "Il prezzo \xE8 inteso per intera imbarcazione, molto conveniente per gruppi da 4 a 8 persone.",
      cancellation_policy: "Cambio data gratuito fino a 7 giorni prima. Riprogrammazione prioritaria in caso di maltempo."
    },
    zh: {
      name: "\u76AE\u4E9A\u6D85\u83AB\u3001\u661F\u5F62\u6CFB\u6E56\u4E0E\u767D\u6C99\u6EE9\u79C1\u4EBA\u5FEB\u8247\u5305\u8239",
      category_name: "\u62FC\u56E2\u6E38\u4E0E\u79C1\u4EBA\u5305\u8239",
      location: "\u76AE\u4E9A\u6D85\u83AB\u4E0E\u7ECD\u4E07\u8FBE\u96F7\u514B \xB7 \u56DB\u738B\u7FA4\u5C9B",
      short_description: "\u53CC\u5F15\u64CE\u5FEB\u8247\u5168\u5929\u79C1\u4EBA\u5305\u8239\uFF0C\u6E38\u89C8\u76AE\u4E9A\u6D85\u83AB\u89C2\u666F\u53F0\u3001\u661F\u5F62\u6CFB\u6E56\u4E0E\u7ECD\u4E07\u8FBE\u96F7\u514B\u6751\u3002",
      full_description: "\u8282\u594F\u8212\u9002\u4E0D\u8D76\u8DEF\u7684\u56DB\u738B\u7FA4\u5C9B\u7ECF\u5178\u4E00\u65E5\u8DEF\u7EBF\u3002\u6E05\u6668\u4ECE\u74E6\u4F0A\u8D5B\u6216\u4E39\u76AE\u5C14\u6D77\u5CE1\u6C11\u5BBF\u51FA\u53D1\uFF0C\u767B\u4E0A\u76AE\u4E9A\u6D85\u83AB\u89C2\u666F\u53F0\u3001\u63A2\u8BBF\u661F\u5F62\u6CFB\u6E56\u3001\u5728\u7ECD\u4E07\u8FBE\u96F7\u514B\u6728\u6808\u9053\u4E0B\u4E0E\u9C7C\u7FA4\u5171\u6E38\uFF0C\u5E76\u5728\u9000\u6F6E\u65F6\u767B\u9646\u767D\u6C99\u6EE9\u6C99\u6D32\u3002",
      price_label: "IDR 5,800,000 / \u8239\uFF08\u6700\u591A 8 \u4F4D\u5BA2\u4EBA\uFF09",
      itinerary: [
        "07:30 WIT\uFF1A\u4ECE\u74E6\u4F0A\u8D5B\u6216\u6C11\u5BBF\u6808\u9053\u4E58\u53CC\u5F15\u64CE\u5FEB\u8247\u51FA\u53D1\u3002",
        "09:30 WIT\uFF1A\u5F92\u6B65\u767B\u4E0A\u76AE\u4E9A\u6D85\u83AB\u5580\u65AF\u7279\u89C2\u666F\u53F0\u4E0E\u661F\u5F62\u6CFB\u6E56\u3002",
        "12:00 WIT\uFF1A\u5348\u9910\u4F11\u606F\uFF0C\u968F\u540E\u5728\u7ECD\u4E07\u8FBE\u96F7\u514B\u6808\u9053\u4E0B\u6D6E\u6F5C\u89C2\u8D4F\u9C7C\u7FA4\u3002",
        "14:30 WIT\uFF1A\u9000\u6F6E\u65F6\u505C\u9760 Pasir Timbul \u62D6\u5C3E\u767D\u6C99\u6EE9\u62CD\u7167\u540E\u8FD4\u7A0B\u3002"
      ],
      facilities: ["\u53CC\u5F15\u64CE\u5FEB\u8247 + \u71C3\u6CB9\u8D39", "\u7ECF\u9A8C\u4E30\u5BCC\u7684\u5F53\u5730\u8239\u957F\u4E0E\u8239\u5458", "\u6309\u4EBA\u6570\u914D\u5907\u6551\u751F\u8863", "\u51B7\u85CF\u7BB1\u4E0E\u74F6\u88C5\u996E\u7528\u6C34", "\u7CBE\u51C6\u5B89\u6392\u9000\u6F6E\u65F6\u6BB5\u767B\u9646\u6C99\u6D32"],
      additional_info: "\u6309\u6574\u8239\u8BA1\u8D39\u800C\u975E\u6309\u4EBA\u5934\u6536\u8D39\uFF0C\u975E\u5E38\u9002\u5408 4\u20138 \u4EBA\u5C0F\u56E2\u4F53\u5206\u644A\u8D39\u7528\u3002",
      cancellation_policy: "\u51FA\u53D1\u524D 7 \u5929\u53EF\u514D\u8D39\u6539\u671F\uFF1B\u5982\u9047\u6076\u52A3\u5929\u6C14\u5C06\u4F18\u5148\u5B89\u6392\u6539\u671F\u3002"
    },
    fr: {
      name: "Bateau Priv\xE9 Piaynemo, Lagon \xC9toile & Banc de Sable",
      category_name: "Excursions Collectives & Priv\xE9es",
      location: "Piaynemo & Sauwandarek, Raja Ampat",
      short_description: "Journ\xE9e compl\xE8te en hors-bord bimoteur priv\xE9 vers les belv\xE9d\xE8res de Piaynemo et le village de Sauwandarek.",
      full_description: "Un circuit embl\xE9matique de Raja Ampat pens\xE9 pour profiter sans pr\xE9cipitation. D\xE9part matinal depuis Waisai ou votre homestay vers le panorama de Piaynemo, Telaga Bintang, snorkeling au ponton de Sauwandarek et halte au banc de sable de Pasir Timbul \xE0 mar\xE9e basse.",
      price_label: "5 800 000 IDR / bateau (jusqu\u2019\xE0 8 pers.)",
      itinerary: [
        "07h30 WIT : D\xE9part de Waisai ou de votre homestay en hors-bord bimoteur.",
        "09h30 WIT : Mont\xE9e panoramique au belv\xE9d\xE8re de Piaynemo et Lagon \xC9toile.",
        "12h00 WIT : D\xE9jeuner et snorkeling poissonneux sous le ponton de Sauwandarek.",
        "14h30 WIT : Halte photo \xE0 Pasir Timbul \xE0 mar\xE9e basse puis retour."
      ],
      facilities: ["Hors-bord bimoteur + carburant", "Capitaine et \xE9quipage locaux exp\xE9riment\xE9s", "Gilets de sauvetage pour chaque passager", "Glaci\xE8re et eau min\xE9rale", "Coordination de la mar\xE9e pour Pasir Timbul"],
      additional_info: "Tarif calcul\xE9 par bateau et non par personne, tr\xE8s avantageux pour des groupes de 4 \xE0 8 voyageurs.",
      cancellation_policy: "Modification gratuite jusqu\u2019\xE0 J-7. Report prioritaire en cas de mauvaise m\xE9t\xE9o."
    },
    ru: {
      name: "\u0427\u0430\u0441\u0442\u043D\u044B\u0439 \u043A\u0430\u0442\u0435\u0440: \u041F\u0438\u0430\u0439\u043D\u0435\u043C\u043E, \u0417\u0432\u0451\u0437\u0434\u043D\u0430\u044F \u043B\u0430\u0433\u0443\u043D\u0430 \u0438 \u041F\u0435\u0441\u0447\u0430\u043D\u0430\u044F \u043E\u0442\u043C\u0435\u043B\u044C",
      category_name: "\u0413\u0440\u0443\u043F\u043F\u043E\u0432\u044B\u0435 \u0438 \u0447\u0430\u0441\u0442\u043D\u044B\u0435 \u0442\u0443\u0440\u044B",
      location: "\u041F\u0438\u0430\u0439\u043D\u0435\u043C\u043E \u0438 \u0421\u0430\u0443\u0432\u0430\u043D\u0434\u0430\u0440\u0435\u043A, \u0420\u0430\u0434\u0436\u0430-\u0410\u043C\u043F\u0430\u0442",
      short_description: "\u041F\u043E\u043B\u043D\u043E\u0434\u043D\u0435\u0432\u043D\u0430\u044F \u0430\u0440\u0435\u043D\u0434\u0430 \u0434\u0432\u0443\u0445\u043C\u043E\u0442\u043E\u0440\u043D\u043E\u0433\u043E \u043A\u0430\u0442\u0435\u0440\u0430 \u043D\u0430 \u0441\u043C\u043E\u0442\u0440\u043E\u0432\u0443\u044E \u043F\u043B\u043E\u0449\u0430\u0434\u043A\u0443 \u041F\u0438\u0430\u0439\u043D\u0435\u043C\u043E \u0438 \u0432 \u0434\u0435\u0440\u0435\u0432\u043D\u044E \u0421\u0430\u0443\u0432\u0430\u043D\u0434\u0430\u0440\u0435\u043A.",
      full_description: "\u041A\u043B\u0430\u0441\u0441\u0438\u0447\u0435\u0441\u043A\u0438\u0439 \u043C\u0430\u0440\u0448\u0440\u0443\u0442 \u0420\u0430\u0434\u0436\u0430-\u0410\u043C\u043F\u0430\u0442 \u0432 \u0441\u043F\u043E\u043A\u043E\u0439\u043D\u043E\u043C \u0442\u0435\u043C\u043F\u0435. \u0423\u0442\u0440\u0435\u043D\u043D\u0438\u0439 \u0432\u044B\u0435\u0437\u0434 \u0438\u0437 \u0412\u0430\u0438\u0441\u0430\u0438 \u0438\u043B\u0438 \u0432\u0430\u0448\u0435\u0433\u043E \u0445\u043E\u0443\u043C\u0441\u0442\u0435\u044F \u043A \u043F\u0430\u043D\u043E\u0440\u0430\u043C\u0435 \u041F\u0438\u0430\u0439\u043D\u0435\u043C\u043E, \u043E\u0437\u0435\u0440\u0443 \u0422\u0435\u043B\u0430\u0433\u0430 \u0411\u0438\u043D\u0442\u0430\u043D\u0433, \u0441\u043D\u043E\u0440\u043A\u043B\u0438\u043D\u0433 \u0443 \u043F\u0438\u0440\u0441\u0430 \u0421\u0430\u0443\u0432\u0430\u043D\u0434\u0430\u0440\u0435\u043A \u0438 \u043E\u0441\u0442\u0430\u043D\u043E\u0432\u043A\u0430 \u043D\u0430 \u043F\u0435\u0441\u0447\u0430\u043D\u043E\u0439 \u043A\u043E\u0441\u0435 \u041F\u0430\u0441\u0438\u0440 \u0422\u0438\u043C\u0431\u0443\u043B \u0432\u043E \u0432\u0440\u0435\u043C\u044F \u043E\u0442\u043B\u0438\u0432\u0430.",
      price_label: "5 800 000 IDR / \u043B\u043E\u0434\u043A\u0430 (\u0434\u043E 8 \u0447\u0435\u043B\u043E\u0432\u0435\u043A)",
      itinerary: [
        "07:30 WIT: \u0412\u044B\u0435\u0437\u0434 \u0438\u0437 \u0412\u0430\u0438\u0441\u0430\u0438 \u0438\u043B\u0438 \u043E\u0442 \u043F\u0440\u0438\u0447\u0430\u043B\u0430 \u0445\u043E\u0443\u043C\u0441\u0442\u0435\u044F \u043D\u0430 \u0434\u0432\u0443\u0445\u043C\u043E\u0442\u043E\u0440\u043D\u043E\u043C \u043A\u0430\u0442\u0435\u0440\u0435.",
        "09:30 WIT: \u041F\u043E\u0434\u044A\u0451\u043C \u043D\u0430 \u0441\u043C\u043E\u0442\u0440\u043E\u0432\u0443\u044E \u043F\u043B\u043E\u0449\u0430\u0434\u043A\u0443 \u041F\u0438\u0430\u0439\u043D\u0435\u043C\u043E \u0438 \u0417\u0432\u0451\u0437\u0434\u043D\u0443\u044E \u043B\u0430\u0433\u0443\u043D\u0443.",
        "12:00 WIT: \u041E\u0431\u0435\u0434 \u0438 \u0441\u043D\u043E\u0440\u043A\u043B\u0438\u043D\u0433 \u0441\u0440\u0435\u0434\u0438 \u0440\u044B\u0431 \u0443 \u043F\u0438\u0440\u0441\u0430 \u0434\u0435\u0440\u0435\u0432\u043D\u0438 \u0421\u0430\u0443\u0432\u0430\u043D\u0434\u0430\u0440\u0435\u043A.",
        "14:30 WIT: \u0424\u043E\u0442\u043E\u043E\u0441\u0442\u0430\u043D\u043E\u0432\u043A\u0430 \u043D\u0430 \u043F\u0435\u0441\u0447\u0430\u043D\u043E\u0439 \u043E\u0442\u043C\u0435\u043B\u0438 \u041F\u0430\u0441\u0438\u0440 \u0422\u0438\u043C\u0431\u0443\u043B \u0432\u043E \u0432\u0440\u0435\u043C\u044F \u043E\u0442\u043B\u0438\u0432\u0430 \u0438 \u0432\u043E\u0437\u0432\u0440\u0430\u0449\u0435\u043D\u0438\u0435."
      ],
      facilities: ["\u0414\u0432\u0443\u0445\u043C\u043E\u0442\u043E\u0440\u043D\u044B\u0439 \u043A\u0430\u0442\u0435\u0440 \u0438 \u0442\u043E\u043F\u043B\u0438\u0432\u043E", "\u041E\u043F\u044B\u0442\u043D\u044B\u0439 \u043C\u0435\u0441\u0442\u043D\u044B\u0439 \u043A\u0430\u043F\u0438\u0442\u0430\u043D \u0438 \u043A\u043E\u043C\u0430\u043D\u0434\u0430", "\u0421\u043F\u0430\u0441\u0436\u0438\u043B\u0435\u0442\u044B \u0434\u043B\u044F \u0432\u0441\u0435\u0445 \u0433\u043E\u0441\u0442\u0435\u0439", "\u0425\u043E\u043B\u043E\u0434\u0438\u043B\u044C\u043D\u0438\u043A \u0438 \u043F\u0438\u0442\u044C\u0435\u0432\u0430\u044F \u0432\u043E\u0434\u0430", "\u0423\u0447\u0451\u0442 \u0432\u0440\u0435\u043C\u0435\u043D\u0438 \u043E\u0442\u043B\u0438\u0432\u0430 \u0434\u043B\u044F \u041F\u0430\u0441\u0438\u0440 \u0422\u0438\u043C\u0431\u0443\u043B"],
      additional_info: "\u041E\u043F\u043B\u0430\u0442\u0430 \u0437\u0430 \u043B\u043E\u0434\u043A\u0443 \u0446\u0435\u043B\u0438\u043A\u043E\u043C, \u0447\u0442\u043E \u043E\u0441\u043E\u0431\u0435\u043D\u043D\u043E \u0432\u044B\u0433\u043E\u0434\u043D\u043E \u0434\u043B\u044F \u043A\u043E\u043C\u043F\u0430\u043D\u0438\u0439 \u0438\u0437 4\u20138 \u0447\u0435\u043B\u043E\u0432\u0435\u043A.",
      cancellation_policy: "\u0411\u0435\u0441\u043F\u043B\u0430\u0442\u043D\u044B\u0439 \u043F\u0435\u0440\u0435\u043D\u043E\u0441 \u0434\u0430\u0442\u044B \u0437\u0430 7 \u0434\u043D\u0435\u0439. \u041F\u0440\u0438 \u043F\u043B\u043E\u0445\u043E\u0439 \u043F\u043E\u0433\u043E\u0434\u0435 \u043F\u0440\u0438\u043E\u0440\u0438\u0442\u0435\u0442\u043D\u044B\u0439 \u043F\u0435\u0440\u0435\u043D\u043E\u0441."
    }
  },
  4: {
    en: {
      name: "Sorong\u2013Waisai Fast Ferry Ticket Coordination",
      category_name: "Sorong\u2013Waisai Ferry Tickets",
      location: "Sorong Harbor \u2013 Waisai Harbor",
      short_description: "Official Economy or VIP ferry seats for 09:00 & 14:00 WIT sailings without port ticket queues.",
      full_description: "We secure official fast ferry seats (Bahari Express / Marina Express) between Sorong Harbor and Waisai Harbor, while guiding port levy payments and BLUD conservation card pickup.",
      price_label: "From IDR 175,000 (Domestic Eco) \xB7 IDR 300,000 (VIP)",
      itinerary: [
        "08:00 WIT: Port coordinator meets guests at Sorong Rakyat Harbor with boarding passes.",
        "09:00 / 14:00 WIT: Fast ferry crossing from Sorong to Waisai (~2 hours).",
        "Arrival in Waisai: Direct coordination with your homestay boat or local driver."
      ],
      facilities: ["Confirmed official ferry seats", "Boarding pass handed by port crew", "Guidance for Sorong BLUD card desk", "Real-time updates on departure gates"],
      additional_info: "Official rates: VIP IDR 300,000 \xB7 Foreign Economy IDR 200,000 \xB7 Non-local Indonesian IDR 175,000 \xB7 Raja Ampat ID IDR 125,000. Port levies: Sorong IDR 12,000 & Waisai IDR 5,000.",
      cancellation_policy: "Subject to official Sorong\u2013Waisai fast ferry operator terms."
    },
    it: {
      name: "Biglietti Traghetto Veloce Sorong\u2013Waisai A/R",
      category_name: "Biglietti Traghetto Sorong\u2013Waisai",
      location: "Porto di Sorong \u2013 Porto di Waisai",
      short_description: "Prenotazione posti ufficiali Economy o VIP per le corse delle 09:00 e 14:00 WIT senza file allo sportello.",
      full_description: "Garantiamo posti ufficiali sui traghetti veloci (Bahari Express / Marina Express) tra il porto di Sorong e quello di Waisai, assistendo anche per le tasse portuali e la carta di conservazione BLUD.",
      price_label: "Da 175.000 IDR (Economica) \xB7 300.000 IDR (VIP)",
      itinerary: [
        "08:00 WIT: Il nostro staff accoglie gli ospiti al porto di Sorong con le carte d\u2019imbarco.",
        "09:00 / 14:00 WIT: Traversata in traghetto veloce Sorong\u2013Waisai (~2 ore).",
        "Arrivo a Waisai: Coordinamento diretto con barca dell\u2019homestay o autista locale."
      ],
      facilities: ["Posti ufficiali confermati", "Consegna carta d\u2019imbarco al porto", "Assistenza per carta BLUD a Sorong", "Aggiornamenti orari in tempo reale"],
      additional_info: "Tariffe ufficiali: VIP 300.000 IDR \xB7 Stranieri Economy 200.000 IDR \xB7 Residenti ID 175.000 IDR. Tasse portuali: Sorong 12.000 IDR e Waisai 5.000 IDR.",
      cancellation_policy: "Secondo regolamento ufficiale dell\u2019operatore navale Sorong\u2013Waisai."
    },
    zh: {
      name: "\u7D22\u9F99\u2013\u74E6\u4F0A\u8D5B\u5F80\u8FD4\u5FEB\u8247\u8239\u7968\u534F\u8C03\u9884\u8BA2",
      category_name: "\u7D22\u9F99\u2013\u74E6\u4F0A\u8D5B\u5FEB\u8247\u8239\u7968",
      location: "\u7D22\u9F99\u7801\u5934 \u2013 \u74E6\u4F0A\u8D5B\u7801\u5934",
      short_description: "\u4EE3\u529E 09:00 \u4E0E 14:00 WIT \u822A\u73ED\u5B98\u65B9\u7ECF\u6D4E\u8231\u6216 VIP \u8239\u7968\uFF0C\u514D\u53BB\u7801\u5934\u7A97\u53E3\u6392\u961F\u3002",
      full_description: "\u534F\u52A9\u9501\u5B9A Bahari Express / Marina Express \u7D22\u9F99\u4EBA\u6C11\u7801\u5934\u81F3\u74E6\u4F0A\u8D5B\u7801\u5934\u5B98\u65B9\u5FEB\u8247\u5EA7\u4F4D\uFF0C\u5E76\u6307\u5F15\u529E\u7406\u6E2F\u53E3\u8D39\u53CA BLUD \u6D77\u6D0B\u4FDD\u80B2\u5361\u3002",
      price_label: "\u7ECF\u6D4E\u8231 IDR 175,000 \u8D77 \xB7 VIP \u8231 IDR 300,000",
      itinerary: [
        "08:00 WIT\uFF1A\u7801\u5934\u56E2\u961F\u5728\u7D22\u9F99\u4EBA\u6C11\u7801\u5934\u4E0E\u65C5\u5BA2\u4F1A\u5408\u5E76\u4EA4\u4ED8\u767B\u8239\u724C\u3002",
        "09:00 / 14:00 WIT\uFF1A\u642D\u4E58\u9AD8\u901F\u5BA2\u8F6E\u524D\u5F80\u74E6\u4F0A\u8D5B\uFF08\u822A\u7A0B\u7EA6 2 \u5C0F\u65F6\uFF09\u3002",
        "\u62B5\u8FBE\u74E6\u4F0A\u8D5B\uFF1A\u73B0\u573A\u8854\u63A5\u6C11\u5BBF\u63A5\u8239\u6216\u9646\u5730\u8F66\u8F86\u3002"
      ],
      facilities: ["\u9501\u5B9A\u5B98\u65B9\u5B9E\u540D\u8239\u4F4D", "\u7801\u5934\u5DE5\u4F5C\u4EBA\u5458\u73B0\u573A\u4EA4\u4ED8\u767B\u8239\u724C", "\u534F\u52A9\u6307\u5F15\u529E\u7406\u7D22\u9F99 BLUD \u4FDD\u80B2\u5361", "\u5B9E\u65F6\u901A\u62A5\u822A\u73ED\u9760\u6CCA\u53D8\u5316"],
      additional_info: "\u5B98\u65B9\u7968\u4EF7\uFF1AVIP 300,000 IDR \xB7 \u5916\u7C4D\u7ECF\u6D4E\u8231 200,000 IDR \xB7 \u5370\u5C3C\u56FD\u6C11 175,000 IDR\u3002\u6E2F\u53E3\u8D39\uFF1A\u7D22\u9F99 12,000 IDR\uFF0C\u74E6\u4F0A\u8D5B 5,000 IDR\u3002",
      cancellation_policy: "\u9075\u5FAA\u7D22\u9F99\u2013\u74E6\u4F0A\u8D5B\u5FEB\u8247\u8239\u8FD0\u516C\u53F8\u5B98\u65B9\u9000\u6539\u89C4\u5B9A\u3002"
    },
    fr: {
      name: "Coordination Billets Ferry Rapide Sorong\u2013Waisai A/R",
      category_name: "Billets Ferry Sorong\u2013Waisai",
      location: "Port de Sorong \u2013 Port de Waisai",
      short_description: "Places officielles \xC9conomique ou VIP pour les d\xE9parts de 09h00 et 14h00 WIT sans file d\u2019attente.",
      full_description: "Nous r\xE9servons vos places officielles \xE0 bord des ferries rapides (Bahari Express / Marina Express) entre Sorong et Waisai et vous guidons pour les taxes portuaires et la carte de conservation BLUD.",
      price_label: "D\xE8s 175 000 IDR (\xC9co) \xB7 300 000 IDR (VIP)",
      itinerary: [
        "08h00 WIT : Accueil au port de Sorong et remise des cartes d\u2019embarquement.",
        "09h00 / 14h00 WIT : Travers\xE9e rapide en ferry Sorong\u2013Waisai (~2 heures).",
        "Arriv\xE9e \xE0 Waisai : Coordination directe avec le bateau de votre homestay ou chauffeur."
      ],
      facilities: ["Si\xE8ges officiels confirm\xE9s", "Remise de la carte d\u2019embarquement au port", "Accompagnement carte BLUD \xE0 Sorong", "Suivi en direct des horaires d\u2019embarquement"],
      additional_info: "Tarifs officiels : VIP 300 000 IDR \xB7 \xC9trangers \xC9co 200 000 IDR \xB7 Indon\xE9siens 175 000 IDR. Taxes portuaires : Sorong 12 000 IDR, Waisai 5 000 IDR.",
      cancellation_policy: "Soumis aux conditions officielles de la compagnie maritime Sorong\u2013Waisai."
    },
    ru: {
      name: "\u0411\u0440\u043E\u043D\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u0435 \u0431\u0438\u043B\u0435\u0442\u043E\u0432 \u043D\u0430 \u0441\u043A\u043E\u0440\u043E\u0441\u0442\u043D\u043E\u0439 \u043F\u0430\u0440\u043E\u043C \u0421\u043E\u0440\u043E\u043D\u0433\u2013\u0412\u0430\u0438\u0441\u0430\u0438",
      category_name: "\u0411\u0438\u043B\u0435\u0442\u044B \u043D\u0430 \u043F\u0430\u0440\u043E\u043C \u0421\u043E\u0440\u043E\u043D\u0433\u2013\u0412\u0430\u0438\u0441\u0430\u0438",
      location: "\u041F\u043E\u0440\u0442 \u0421\u043E\u0440\u043E\u043D\u0433 \u2013 \u041F\u043E\u0440\u0442 \u0412\u0430\u0438\u0441\u0430\u0438",
      short_description: "\u041E\u0444\u0438\u0446\u0438\u0430\u043B\u044C\u043D\u044B\u0435 \u0431\u0438\u043B\u0435\u0442\u044B \u042D\u043A\u043E\u043D\u043E\u043C \u0438 VIP \u043D\u0430 \u0440\u0435\u0439\u0441\u044B 09:00 \u0438 14:00 WIT \u0431\u0435\u0437 \u043E\u0447\u0435\u0440\u0435\u0434\u0438 \u0432 \u043A\u0430\u0441\u0441\u0443 \u043F\u043E\u0440\u0442\u0430.",
      full_description: "\u041C\u044B \u0431\u0440\u043E\u043D\u0438\u0440\u0443\u0435\u043C \u043E\u0444\u0438\u0446\u0438\u0430\u043B\u044C\u043D\u044B\u0435 \u043C\u0435\u0441\u0442\u0430 \u043D\u0430 \u0441\u043A\u043E\u0440\u043E\u0441\u0442\u043D\u043E\u043C \u043F\u0430\u0440\u043E\u043C\u0435 (Bahari Express / Marina Express) \u043C\u0435\u0436\u0434\u0443 \u0421\u043E\u0440\u043E\u043D\u0433\u043E\u043C \u0438 \u0412\u0430\u0438\u0441\u0430\u0438 \u0438 \u043F\u043E\u043C\u043E\u0433\u0430\u0435\u043C \u0441 \u043F\u043E\u0440\u0442\u043E\u0432\u044B\u043C\u0438 \u0441\u0431\u043E\u0440\u0430\u043C\u0438 \u0438 \u043F\u043E\u043B\u0443\u0447\u0435\u043D\u0438\u0435\u043C \u043A\u0430\u0440\u0442\u044B BLUD.",
      price_label: "\u041E\u0442 175 000 IDR (\u042D\u043A\u043E\u043D\u043E\u043C) \xB7 300 000 IDR (VIP)",
      itinerary: [
        "08:00 WIT: \u041A\u043E\u043E\u0440\u0434\u0438\u043D\u0430\u0442\u043E\u0440 \u0432\u0441\u0442\u0440\u0435\u0447\u0430\u0435\u0442 \u0433\u043E\u0441\u0442\u0435\u0439 \u0432 \u043F\u043E\u0440\u0442\u0443 \u0421\u043E\u0440\u043E\u043D\u0433 \u0438 \u043F\u0435\u0440\u0435\u0434\u0430\u0451\u0442 \u043F\u043E\u0441\u0430\u0434\u043E\u0447\u043D\u044B\u0435 \u0442\u0430\u043B\u043E\u043D\u044B.",
        "09:00 / 14:00 WIT: \u041F\u0435\u0440\u0435\u043F\u0440\u0430\u0432\u0430 \u043D\u0430 \u0441\u043A\u043E\u0440\u043E\u0441\u0442\u043D\u043E\u043C \u043F\u0430\u0440\u043E\u043C\u0435 \u0421\u043E\u0440\u043E\u043D\u0433\u2013\u0412\u0430\u0438\u0441\u0430\u0438 (~2 \u0447\u0430\u0441\u0430).",
        "\u041F\u0440\u0438\u0431\u044B\u0442\u0438\u0435 \u0432 \u0412\u0430\u0438\u0441\u0430\u0438: \u0412\u0441\u0442\u0440\u0435\u0447\u0430 \u0441 \u043B\u043E\u0434\u043A\u043E\u0439 \u0445\u043E\u0443\u043C\u0441\u0442\u0435\u044F \u0438\u043B\u0438 \u043C\u0435\u0441\u0442\u043D\u044B\u043C \u0432\u043E\u0434\u0438\u0442\u0435\u043B\u0435\u043C."
      ],
      facilities: ["\u041F\u043E\u0434\u0442\u0432\u0435\u0440\u0436\u0434\u0451\u043D\u043D\u044B\u0435 \u043E\u0444\u0438\u0446\u0438\u0430\u043B\u044C\u043D\u044B\u0435 \u043C\u0435\u0441\u0442\u0430", "\u041F\u0435\u0440\u0435\u0434\u0430\u0447\u0430 \u043F\u043E\u0441\u0430\u0434\u043E\u0447\u043D\u043E\u0433\u043E \u0442\u0430\u043B\u043E\u043D\u0430 \u0432 \u043F\u043E\u0440\u0442\u0443", "\u041F\u043E\u043C\u043E\u0449\u044C \u0441 \u043E\u0444\u043E\u0440\u043C\u043B\u0435\u043D\u0438\u0435\u043C \u043A\u0430\u0440\u0442\u044B BLUD", "\u0410\u043A\u0442\u0443\u0430\u043B\u044C\u043D\u0430\u044F \u0438\u043D\u0444\u043E\u0440\u043C\u0430\u0446\u0438\u044F \u043E \u043F\u043E\u0441\u0430\u0434\u043A\u0435"],
      additional_info: "\u041E\u0444\u0438\u0446\u0438\u0430\u043B\u044C\u043D\u044B\u0435 \u0442\u0430\u0440\u0438\u0444\u044B: VIP 300 000 IDR \xB7 \u0418\u043D\u043E\u0441\u0442\u0440\u0430\u043D\u0446\u044B \u042D\u043A\u043E\u043D\u043E\u043C 200 000 IDR \xB7 \u0413\u0440\u0430\u0436\u0434\u0430\u043D\u0435 \u0418\u043D\u0434\u043E\u043D\u0435\u0437\u0438\u0438 175 000 IDR. \u0421\u0431\u043E\u0440\u044B \u043F\u043E\u0440\u0442\u0430: \u0421\u043E\u0440\u043E\u043D\u0433 12 000 IDR, \u0412\u0430\u0438\u0441\u0430\u0438 5 000 IDR.",
      cancellation_policy: "\u0421\u043E\u0433\u043B\u0430\u0441\u043D\u043E \u043E\u0444\u0438\u0446\u0438\u0430\u043B\u044C\u043D\u044B\u043C \u043F\u0440\u0430\u0432\u0438\u043B\u0430\u043C \u043F\u0435\u0440\u0435\u0432\u043E\u0437\u0447\u0438\u043A\u0430 \u0421\u043E\u0440\u043E\u043D\u0433\u2013\u0412\u0430\u0438\u0441\u0430\u0438."
    }
  },
  5: {
    en: {
      name: "Waisai Car Charter & Airport / Harbor Transfer",
      category_name: "Land Transport (Waisai)",
      location: "Waisai, Waigeo Island",
      short_description: "Transfers between Waisai Harbor, Marinda Airport, Kali Biru Warsambin, and supply stops in Waisai town.",
      full_description: "Clean air-conditioned MPV vehicles with indigenous Waigeo drivers who know road conditions, working ATMs, Telkomsel kiosks, and scenic land routes such as Kali Biru and Bird-of-Paradise viewing spots.",
      price_label: "From IDR 250,000 (transfer) \xB7 IDR 750,000 (full day)",
      itinerary: [
        "Punctual pickup at Waisai Harbor or Marinda Airport upon arrival.",
        "Optional stop at working ATMs, Telkomsel kiosks, or supply shops in Waisai.",
        "Direct transfer to Kali Biru Warsambin, accommodation, or Waigeo sites."
      ],
      facilities: ["Air-conditioned MPV for 4\u20136 guests", "Experienced local Waigeo driver", "Fuel included for Waisai town routes", "Optional ATM & convenience store stops"],
      additional_info: "Longer routes such as Kali Biru or Warsambin are priced clearly by distance prior to departure.",
      cancellation_policy: "Free cancellation up to 24 hours before pickup."
    },
    it: {
      name: "Noleggio Auto e Trasferimenti Porto / Aeroporto Waisai",
      category_name: "Trasporto Terrestre (Waisai)",
      location: "Waisai, Isola di Waigeo",
      short_description: "Trasferimenti tra porto di Waisai, aeroporto Marinda, Kali Biru Warsambin e soste rifornimento in citt\xE0.",
      full_description: "Veicoli MPV climatizzati con autisti locali originari di Waigeo che conoscono perfettamente strade, bancomat attivi, punti Telkomsel e percorsi verso Kali Biru e i punti di osservazione degli uccelli del paradiso.",
      price_label: "Da 250.000 IDR (transfer) \xB7 750.000 IDR (giornata)",
      itinerary: [
        "Accoglienza puntuale al porto di Waisai o all\u2019aeroporto Marinda all\u2019arrivo.",
        "Sosta opzionale a bancomat, negozi Telkomsel o minimarket a Waisai.",
        "Trasferimento diretto verso Kali Biru Warsambin, alloggi o mete su Waigeo."
      ],
      facilities: ["Auto MPV climatizzata per 4\u20136 ospiti", "Autista locale esperto di Waigeo", "Carburante incluso per tratte urbane", "Sosta ATM e minimarket su richiesta"],
      additional_info: "Per tratte lunghe come Kali Biru o Warsambin la tariffa viene comunicata con precisione prima della partenza.",
      cancellation_policy: "Cancellazione gratuita fino a 24 ore prima del ritiro."
    },
    zh: {
      name: "\u74E6\u4F0A\u8D5B\u5305\u8F66\u53CA\u6E2F\u53E3 / \u673A\u573A\u63A5\u9001",
      category_name: "\u74E6\u4F0A\u8D5B\u9646\u5730\u4EA4\u901A",
      location: "\u536B\u5409\u5C9B \xB7 \u74E6\u4F0A\u8D5B",
      short_description: "\u63D0\u4F9B\u74E6\u4F0A\u8D5B\u7801\u5934\u3001\u9A6C\u6797\u8FBE\u673A\u573A\u3001Kali Biru \u84DD\u6CB3\u63A5\u9001\u53CA\u74E6\u4F0A\u8D5B\u5E02\u533A\u91C7\u8D2D\u884C\u7A0B\u3002",
      full_description: "\u6574\u6D01\u7A7A\u8C03\u4E03\u5EA7\u5546\u52A1\u8F66\u914D\u719F\u6089\u8DEF\u51B5\u7684\u536B\u5409\u5C9B\u5F53\u5730\u53F8\u673A\uFF0C\u53EF\u987A\u8DEF\u534F\u52A9\u5BFB\u627E\u53EF\u7528 ATM\u3001Telkomsel \u7535\u8BDD\u5361\u7F51\u70B9\u53CA\u524D\u5F80\u84DD\u6CB3\u4E0E\u5929\u5802\u9E1F\u89C2\u9E1F\u70B9\u3002",
      price_label: "\u5355\u7A0B\u63A5\u9001 IDR 250,000 \u8D77 \xB7 \u5305\u5929 IDR 750,000",
      itinerary: [
        "\u6309\u65F6\u5728\u74E6\u4F0A\u8D5B\u7801\u5934\u6216\u9A6C\u6797\u8FBE\u673A\u573A\u63A5\u9A73\u62B5\u8FBE\u65C5\u5BA2\u3002",
        "\u5982\u6709\u9700\u8981\u53EF\u987A\u8DEF\u5728\u74E6\u4F0A\u8D5B\u5E02\u533A\u505C\u9760 ATM\u3001Telkomsel \u6216\u91C7\u8D2D\u8865\u7ED9\u3002",
        "\u76F4\u8FBE Kali Biru \u84DD\u6CB3\u3001\u9152\u5E97\u6C11\u5BBF\u6216\u536B\u5409\u5C9B\u89C2\u5149\u666F\u70B9\u3002"
      ],
      facilities: ["\u7A7A\u8C03\u5546\u52A1\u8F66\uFF08\u53EF\u4E58 4\u20136 \u4F4D\u5BA2\u4EBA\uFF09", "\u719F\u6089\u8DEF\u51B5\u7684\u5F53\u5730\u53F8\u673A", "\u542B\u74E6\u4F0A\u8D5B\u5E02\u533A\u884C\u7A0B\u6CB9\u8D39", "\u53EF\u987A\u8DEF\u505C\u9760 ATM \u6216\u8D85\u5E02\u91C7\u8D2D"],
      additional_info: "\u524D\u5F80 Kali Biru \u6216 Warsambin \u7B49\u8FDC\u9014\u8DEF\u7EBF\u5C06\u6309\u91CC\u7A0B\u5728\u51FA\u53D1\u524D\u660E\u7801\u6807\u4EF7\u3002",
      cancellation_policy: "\u63A5\u9001\u524D 24 \u5C0F\u65F6\u53EF\u514D\u8D39\u53D6\u6D88\u3002"
    },
    fr: {
      name: "Location Voiture & Transferts Port / A\xE9roport Waisai",
      category_name: "Transport Terrestre (Waisai)",
      location: "Waisai, \xCEle de Waigeo",
      short_description: "Transferts entre le port de Waisai, l\u2019a\xE9roport Marinda, Kali Biru Warsambin et arr\xEAts ravitaillement.",
      full_description: "Monospaces climatis\xE9s avec chauffeurs originaires de Waigeo connaissant l\u2019\xE9tat des routes, les distributeurs fonctionnels, les boutiques Telkomsel et les sites de Kali Biru ou d\u2019observation des oiseaux de paradis.",
      price_label: "D\xE8s 250 000 IDR (transfert) \xB7 750 000 IDR (journ\xE9e)",
      itinerary: [
        "Prise en charge ponctuelle au port de Waisai ou \xE0 l\u2019a\xE9roport Marinda.",
        "Arr\xEAt optionnel aux distributeurs, boutiques Telkomsel ou commerces \xE0 Waisai.",
        "Trajet direct vers Kali Biru Warsambin, votre h\xE9bergement ou les sites de Waigeo."
      ],
      facilities: ["Monospace climatis\xE9 4\u20136 passagers", "Chauffeur local exp\xE9riment\xE9", "Carburant inclus en zone urbaine", "Arr\xEAt distributeur / sup\xE9rette sur demande"],
      additional_info: "Les trajets plus longs comme Kali Biru sont tarif\xE9s clairement selon la distance avant le d\xE9part.",
      cancellation_policy: "Annulation gratuite jusqu\u2019\xE0 24h avant la prise en charge."
    },
    ru: {
      name: "\u0410\u0440\u0435\u043D\u0434\u0430 \u0430\u0432\u0442\u043E \u0438 \u0442\u0440\u0430\u043D\u0441\u0444\u0435\u0440 \u0432 \u043F\u043E\u0440\u0442\u0443 / \u0430\u044D\u0440\u043E\u043F\u043E\u0440\u0442\u0443 \u0412\u0430\u0438\u0441\u0430\u0438",
      category_name: "\u041D\u0430\u0437\u0435\u043C\u043D\u044B\u0439 \u0442\u0440\u0430\u043D\u0441\u043F\u043E\u0440\u0442 (\u0412\u0430\u0438\u0441\u0430\u0438)",
      location: "\u0412\u0430\u0438\u0441\u0430\u0438, \u043E\u0441\u0442\u0440\u043E\u0432 \u0412\u0430\u0439\u0433\u0435\u043E",
      short_description: "\u0422\u0440\u0430\u043D\u0441\u0444\u0435\u0440 \u043C\u0435\u0436\u0434\u0443 \u043F\u043E\u0440\u0442\u043E\u043C \u0412\u0430\u0438\u0441\u0430\u0438, \u0430\u044D\u0440\u043E\u043F\u043E\u0440\u0442\u043E\u043C \u041C\u0430\u0440\u0438\u043D\u0434\u0430, \u0440\u0435\u043A\u043E\u0439 \u041A\u0430\u043B\u0438 \u0411\u0438\u0440\u0443 \u0438 \u043C\u0430\u0433\u0430\u0437\u0438\u043D\u0430\u043C\u0438 \u0433\u043E\u0440\u043E\u0434\u0430.",
      full_description: "\u041A\u043E\u043C\u0444\u043E\u0440\u0442\u043D\u044B\u0435 \u043C\u0438\u043D\u0438\u0432\u044D\u043D\u044B \u0441 \u043A\u043E\u043D\u0434\u0438\u0446\u0438\u043E\u043D\u0435\u0440\u043E\u043C \u0438 \u043C\u0435\u0441\u0442\u043D\u044B\u043C\u0438 \u0432\u043E\u0434\u0438\u0442\u0435\u043B\u044F\u043C\u0438 \u0412\u0430\u0439\u0433\u0435\u043E, \u0437\u043D\u0430\u044E\u0449\u0438\u043C\u0438 \u0440\u0430\u0431\u043E\u0442\u0430\u044E\u0449\u0438\u0435 \u0431\u0430\u043D\u043A\u043E\u043C\u0430\u0442\u044B, \u0442\u043E\u0447\u043A\u0438 Telkomsel \u0438 \u043C\u0430\u0440\u0448\u0440\u0443\u0442\u044B \u043A \u041A\u0430\u043B\u0438 \u0411\u0438\u0440\u0443 \u0438 \u043C\u0435\u0441\u0442\u0430\u043C \u043D\u0430\u0431\u043B\u044E\u0434\u0435\u043D\u0438\u044F \u0437\u0430 \u0440\u0430\u0439\u0441\u043A\u0438\u043C\u0438 \u043F\u0442\u0438\u0446\u0430\u043C\u0438.",
      price_label: "\u041E\u0442 250 000 IDR (\u0442\u0440\u0430\u043D\u0441\u0444\u0435\u0440) \xB7 750 000 IDR (\u043F\u043E\u043B\u043D\u044B\u0439 \u0434\u0435\u043D\u044C)",
      itinerary: [
        "\u0421\u0432\u043E\u0435\u0432\u0440\u0435\u043C\u0435\u043D\u043D\u0430\u044F \u043F\u043E\u0434\u0430\u0447\u0430 \u0430\u0432\u0442\u043E\u043C\u043E\u0431\u0438\u043B\u044F \u0432 \u043F\u043E\u0440\u0442 \u0412\u0430\u0438\u0441\u0430\u0438 \u0438\u043B\u0438 \u0430\u044D\u0440\u043E\u043F\u043E\u0440\u0442 \u041C\u0430\u0440\u0438\u043D\u0434\u0430.",
        "\u041F\u043E \u0436\u0435\u043B\u0430\u043D\u0438\u044E \u043E\u0441\u0442\u0430\u043D\u043E\u0432\u043A\u0430 \u0443 \u0431\u0430\u043D\u043A\u043E\u043C\u0430\u0442\u0430, Telkomsel \u0438\u043B\u0438 \u0432 \u043C\u0430\u0433\u0430\u0437\u0438\u043D\u0435 \u0432 \u0412\u0430\u0438\u0441\u0430\u0438.",
        "\u041F\u0440\u044F\u043C\u0430\u044F \u0434\u043E\u0441\u0442\u0430\u0432\u043A\u0430 \u043A \u0440\u0435\u043A\u0435 \u041A\u0430\u043B\u0438 \u0411\u0438\u0440\u0443, \u043E\u0442\u0435\u043B\u044E \u0438\u043B\u0438 \u043B\u043E\u043A\u0430\u0446\u0438\u044F\u043C \u043D\u0430 \u043E\u0441\u0442\u0440\u043E\u0432\u0435 \u0412\u0430\u0439\u0433\u0435\u043E."
      ],
      facilities: ["\u041C\u0438\u043D\u0438\u0432\u044D\u043D \u0441 \u043A\u043E\u043D\u0434\u0438\u0446\u0438\u043E\u043D\u0435\u0440\u043E\u043C \u043D\u0430 4\u20136 \u0433\u043E\u0441\u0442\u0435\u0439", "\u041E\u043F\u044B\u0442\u043D\u044B\u0439 \u043C\u0435\u0441\u0442\u043D\u044B\u0439 \u0432\u043E\u0434\u0438\u0442\u0435\u043B\u044C", "\u0422\u043E\u043F\u043B\u0438\u0432\u043E \u043F\u043E \u0433\u043E\u0440\u043E\u0434\u0443 \u0432\u043A\u043B\u044E\u0447\u0435\u043D\u043E", "\u041E\u0441\u0442\u0430\u043D\u043E\u0432\u043A\u0430 \u0443 \u0431\u0430\u043D\u043A\u043E\u043C\u0430\u0442\u0430 \u0438 \u043C\u0430\u0433\u0430\u0437\u0438\u043D\u0430"],
      additional_info: "\u0414\u043B\u044F \u0434\u0430\u043B\u044C\u043D\u0438\u0445 \u043C\u0430\u0440\u0448\u0440\u0443\u0442\u043E\u0432 (\u041A\u0430\u043B\u0438 \u0411\u0438\u0440\u0443, \u0412\u0430\u0440\u0441\u0430\u043C\u0431\u0438\u043D) \u0446\u0435\u043D\u0430 \u0440\u0430\u0441\u0441\u0447\u0438\u0442\u044B\u0432\u0430\u0435\u0442\u0441\u044F \u0437\u0430\u0440\u0430\u043D\u0435\u0435 \u043F\u043E \u0440\u0430\u0441\u0441\u0442\u043E\u044F\u043D\u0438\u044E.",
      cancellation_policy: "\u0411\u0435\u0441\u043F\u043B\u0430\u0442\u043D\u0430\u044F \u043E\u0442\u043C\u0435\u043D\u0430 \u0437\u0430 24 \u0447\u0430\u0441\u0430 \u0434\u043E \u043F\u043E\u0434\u0430\u0447\u0438 \u0430\u0432\u0442\u043E\u043C\u043E\u0431\u0438\u043B\u044F."
    }
  },
  6: {
    en: {
      name: "DEO Sorong Airport Pickup \u2013 Harbor & Hotel Transfer",
      category_name: "Land Transport (Sorong)",
      location: "Sorong City, Southwest Papua",
      short_description: "Punctual airport pickups for 06:00 WIT arrivals so you catch the 09:00 WIT morning ferry to Waisai.",
      full_description: "Overnight flights from Jakarta or Makassar land early at Domine Eduard Osok (SOQ) Airport in Sorong. Our driver meets you at arrivals with a name sign, handles luggage, and drives straight to Sorong Harbor or your transit hotel.",
      price_label: "IDR 200,000 / car (up to 4 passengers + luggage)",
      itinerary: [
        "Driver waits at Sorong DEO Airport arrivals gate holding a guest name sign.",
        "Luggage transfer straight to Sorong Harbor with directions to the official BLUD desk.",
        "Optional short Sorong breakfast or city stop prior to ferry departure."
      ],
      facilities: ["Live flight arrival monitoring", "Air-conditioned MPV vehicle", "Punctual local Sorong driver", "Guidance to Sorong Harbor BLUD desk"],
      additional_info: "Short Sorong city tours (Tembok Berlin, Jembatan Puri market, or souvenir stops) are also available for afternoon departures.",
      cancellation_policy: "Adjusts flexibly to airline flight delays."
    },
    it: {
      name: "Transfer Aeroporto DEO Sorong \u2013 Porto e Hotel",
      category_name: "Trasporto Terrestre (Sorong)",
      location: "Citt\xE0 di Sorong, Papua Sud-Occidentale",
      short_description: "Accoglienza puntuale per i voli delle 06:00 WIT cos\xEC da prendere con calma il traghetto delle 09:00 per Waisai.",
      full_description: "I voli notturni da Giacarta o Makassar arrivano all\u2019alba all\u2019aeroporto DEO di Sorong. Il nostro autista ti accoglie agli arrivi con cartello nominativo, ti aiuta con i bagagli e ti accompagna al porto o in hotel.",
      price_label: "200.000 IDR / auto (max 4 passeggeri + bagagli)",
      itinerary: [
        "L\u2019autista attende agli arrivi dell\u2019aeroporto DEO di Sorong con cartello nominativo.",
        "Trasferimento bagagli al porto di Sorong e supporto per sportello BLUD.",
        "Sosta opzionale per colazione o breve giro in citt\xE0 prima del traghetto."
      ],
      facilities: ["Monitoraggio orario di atterraggio", "Auto MPV climatizzata", "Autista locale puntuale", "Assistenza per sportello BLUD al porto"],
      additional_info: "Disponibili anche brevi tour di Sorong (Tembok Berlin, mercato o negozi souvenir) per partenze pomeridiane.",
      cancellation_policy: "Si adatta automaticamente a eventuali ritardi dei voli."
    },
    zh: {
      name: "\u7D22\u9F99 DEO \u673A\u573A\u63A5\u673A \u2013 \u7801\u5934\u4E0E\u5E02\u533A\u9152\u5E97\u9001\u8FBE",
      category_name: "\u7D22\u9F99\u9646\u5730\u4EA4\u901A",
      location: "\u897F\u5357\u5DF4\u5E03\u4E9A \xB7 \u7D22\u9F99\u5E02",
      short_description: "\u51C6\u70B9\u63A5\u9A73 06:00 WIT \u843D\u5730\u822A\u73ED\uFF0C\u4ECE\u5BB9\u8D76\u4E0A 09:00 WIT \u5F00\u5F80\u74E6\u4F0A\u8D5B\u7684\u65E9\u73ED\u5FEB\u8247\u3002",
      full_description: "\u96C5\u52A0\u8FBE\u6216\u671B\u52A0\u9521\u591C\u73ED\u822A\u73ED\u901A\u5E38\u6E05\u6668\u62B5\u8FBE\u7D22\u9F99 DEO \u673A\u573A\u3002\u6211\u4EEC\u7684\u53F8\u673A\u4F1A\u4E3E\u724C\u7B49\u5019\u3001\u534F\u52A9\u642C\u8FD0\u884C\u674E\u5E76\u76F4\u8FBE\u7D22\u9F99\u7801\u5934\u6216\u4E2D\u8F6C\u9152\u5E97\u3002",
      price_label: "IDR 200,000 / \u8F66\uFF08\u6700\u591A 4 \u540D\u4E58\u5BA2\u53CA\u884C\u674E\uFF09",
      itinerary: [
        "\u53F8\u673A\u4E3E\u724C\u5728\u7D22\u9F99 DEO \u673A\u573A\u5230\u8FBE\u51FA\u53E3\u51C6\u65F6\u8FCE\u63A5\u3002",
        "\u534F\u52A9\u642C\u8FD0\u884C\u674E\u76F4\u8FBE\u7D22\u9F99\u4EBA\u6C11\u7801\u5934\u5E76\u6307\u5F15\u529E\u7406 BLUD \u5361\u3002",
        "\u5F00\u8239\u524D\u53EF\u9009\u987A\u8DEF\u4EAB\u7528\u65E9\u9910\u6216\u7D22\u9F99\u5E02\u533A\u77ED\u505C\u3002"
      ],
      facilities: ["\u5B9E\u65F6\u8FFD\u8E2A\u822A\u73ED\u62B5\u8FBE\u65F6\u95F4", "\u7A7A\u8C03\u5546\u52A1\u8F66\u63A5\u9001", "\u51C6\u65F6\u53EF\u9760\u7684\u7D22\u9F99\u5F53\u5730\u53F8\u673A", "\u6307\u5F15\u524D\u5F80\u7D22\u9F99\u7801\u5934 BLUD \u7A97\u53E3"],
      additional_info: "\u82E5\u56DE\u7A0B\u4E3A\u4E0B\u5348\u822A\u73ED\uFF0C\u4E5F\u53EF\u52A0\u9009\u7D22\u9F99\u5E02\u533A\u77ED\u9014\u89C2\u5149\u4E0E\u4F34\u624B\u793C\u91C7\u8D2D\u3002",
      cancellation_policy: "\u5982\u9047\u822A\u73ED\u5EF6\u8BEF\u5C06\u81EA\u52A8\u987A\u5EF6\u8854\u63A5\u7B49\u5F85\u3002"
    },
    fr: {
      name: "Accueil A\xE9roport DEO Sorong \u2013 Port & H\xF4tel",
      category_name: "Transport Terrestre (Sorong)",
      location: "Ville de Sorong, Papouasie du Sud-Ouest",
      short_description: "Prise en charge ponctuelle pour les vols de 06h00 WIT afin d\u2019embarquer sereinement sur le ferry de 09h00.",
      full_description: "Les vols de nuit depuis Jakarta ou Makassar atterrissent t\xF4t \xE0 l\u2019a\xE9roport DEO de Sorong. Notre chauffeur vous attend avec une pancarte nominative et vous conduit directement au port ou \xE0 votre h\xF4tel.",
      price_label: "200 000 IDR / voiture (jusqu\u2019\xE0 4 passagers + bagages)",
      itinerary: [
        "Le chauffeur vous attend aux arriv\xE9es de l\u2019a\xE9roport DEO de Sorong avec pancarte.",
        "Transfert des bagages au port de Sorong et orientation vers le guichet BLUD.",
        "Halte optionnelle petit-d\xE9jeuner ou d\xE9couverte de Sorong avant l\u2019embarquement."
      ],
      facilities: ["Suivi de l\u2019horaire du vol", "Monospace climatis\xE9", "Chauffeur local ponctuel", "Orientation vers le guichet BLUD du port"],
      additional_info: "Des visites courtes de Sorong (Tembok Berlin, march\xE9 Jembatan Puri, souvenirs) sont \xE9galement possibles avant un vol l\u2019apr\xE8s-midi.",
      cancellation_policy: "Horaires ajust\xE9s sans frais en cas de retard a\xE9rien."
    },
    ru: {
      name: "\u0412\u0441\u0442\u0440\u0435\u0447\u0430 \u0432 \u0430\u044D\u0440\u043E\u043F\u043E\u0440\u0442\u0443 DEO \u0421\u043E\u0440\u043E\u043D\u0433 \u2014 \u043F\u043E\u0440\u0442 \u0438 \u043E\u0442\u0435\u043B\u044C",
      category_name: "\u041D\u0430\u0437\u0435\u043C\u043D\u044B\u0439 \u0442\u0440\u0430\u043D\u0441\u043F\u043E\u0440\u0442 (\u0421\u043E\u0440\u043E\u043D\u0433)",
      location: "\u0413\u043E\u0440\u043E\u0434 \u0421\u043E\u0440\u043E\u043D\u0433, \u042E\u0433\u043E-\u0417\u0430\u043F\u0430\u0434\u043D\u043E\u0435 \u041F\u0430\u043F\u0443\u0430",
      short_description: "\u0422\u043E\u0447\u043D\u0430\u044F \u0432\u0441\u0442\u0440\u0435\u0447\u0430 \u0440\u0435\u0439\u0441\u043E\u0432 \u0432 06:00 WIT, \u0447\u0442\u043E\u0431\u044B \u0441\u043F\u043E\u043A\u043E\u0439\u043D\u043E \u0443\u0441\u043F\u0435\u0442\u044C \u043D\u0430 \u0443\u0442\u0440\u0435\u043D\u043D\u0438\u0439 \u043F\u0430\u0440\u043E\u043C \u0432 \u0412\u0430\u0438\u0441\u0430\u0438 \u0432 09:00 WIT.",
      full_description: "\u041D\u043E\u0447\u043D\u044B\u0435 \u0440\u0435\u0439\u0441\u044B \u0438\u0437 \u0414\u0436\u0430\u043A\u0430\u0440\u0442\u044B \u0438 \u041C\u0430\u043A\u0430\u0441\u0441\u0430\u0440\u0430 \u043F\u0440\u0438\u0431\u044B\u0432\u0430\u044E\u0442 \u0432 \u0421\u043E\u0440\u043E\u043D\u0433 \u0440\u0430\u043D\u043E \u0443\u0442\u0440\u043E\u043C. \u041D\u0430\u0448 \u0432\u043E\u0434\u0438\u0442\u0435\u043B\u044C \u0432\u0441\u0442\u0440\u0435\u0442\u0438\u0442 \u0432\u0430\u0441 \u0441 \u0442\u0430\u0431\u043B\u0438\u0447\u043A\u043E\u0439 \u043D\u0430 \u0432\u044B\u0445\u043E\u0434\u0435, \u043F\u043E\u043C\u043E\u0436\u0435\u0442 \u0441 \u0431\u0430\u0433\u0430\u0436\u043E\u043C \u0438 \u0434\u043E\u0441\u0442\u0430\u0432\u0438\u0442 \u043F\u0440\u044F\u043C\u043E \u0432 \u043F\u043E\u0440\u0442 \u0438\u043B\u0438 \u043E\u0442\u0435\u043B\u044C.",
      price_label: "200 000 IDR / \u043C\u0430\u0448\u0438\u043D\u0430 (\u0434\u043E 4 \u043F\u0430\u0441\u0441\u0430\u0436\u0438\u0440\u043E\u0432 \u0441 \u0431\u0430\u0433\u0430\u0436\u043E\u043C)",
      itinerary: [
        "\u0412\u043E\u0434\u0438\u0442\u0435\u043B\u044C \u0432\u0441\u0442\u0440\u0435\u0447\u0430\u0435\u0442 \u0432\u0430\u0441 \u0443 \u0432\u044B\u0445\u043E\u0434\u0430 \u0438\u0437 \u0442\u0435\u0440\u043C\u0438\u043D\u0430\u043B\u0430 \u0430\u044D\u0440\u043E\u043F\u043E\u0440\u0442\u0430 DEO \u0421\u043E\u0440\u043E\u043D\u0433 \u0441 \u0442\u0430\u0431\u043B\u0438\u0447\u043A\u043E\u0439.",
        "\u0414\u043E\u0441\u0442\u0430\u0432\u043A\u0430 \u0431\u0430\u0433\u0430\u0436\u0430 \u0432 \u041D\u0430\u0440\u043E\u0434\u043D\u044B\u0439 \u043F\u043E\u0440\u0442 \u0421\u043E\u0440\u043E\u043D\u0433 \u0438 \u0441\u043E\u043F\u0440\u043E\u0432\u043E\u0436\u0434\u0435\u043D\u0438\u0435 \u043A \u043A\u0430\u0441\u0441\u0435 BLUD.",
        "\u041F\u043E \u0436\u0435\u043B\u0430\u043D\u0438\u044E \u043A\u043E\u0440\u043E\u0442\u043A\u0430\u044F \u043E\u0441\u0442\u0430\u043D\u043E\u0432\u043A\u0430 \u043D\u0430 \u0437\u0430\u0432\u0442\u0440\u0430\u043A \u0438\u043B\u0438 \u043E\u0431\u0437\u043E\u0440 \u0433\u043E\u0440\u043E\u0434\u0430 \u043F\u0435\u0440\u0435\u0434 \u043F\u0430\u0440\u043E\u043C\u043E\u043C."
      ],
      facilities: ["\u041E\u0442\u0441\u043B\u0435\u0436\u0438\u0432\u0430\u043D\u0438\u0435 \u0432\u0440\u0435\u043C\u0435\u043D\u0438 \u043F\u0440\u0438\u043B\u0451\u0442\u0430", "\u041C\u0438\u043D\u0438\u0432\u044D\u043D \u0441 \u043A\u043E\u043D\u0434\u0438\u0446\u0438\u043E\u043D\u0435\u0440\u043E\u043C", "\u041F\u0443\u043D\u043A\u0442\u0443\u0430\u043B\u044C\u043D\u044B\u0439 \u043C\u0435\u0441\u0442\u043D\u044B\u0439 \u0432\u043E\u0434\u0438\u0442\u0435\u043B\u044C", "\u041F\u043E\u043C\u043E\u0449\u044C \u0432 \u043E\u0440\u0438\u0435\u043D\u0442\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u0438 \u0443 \u043A\u0430\u0441\u0441\u044B BLUD \u0432 \u043F\u043E\u0440\u0442\u0443"],
      additional_info: "\u0414\u043E\u0441\u0442\u0443\u043F\u043D\u044B \u043A\u043E\u0440\u043E\u0442\u043A\u0438\u0435 \u043E\u0431\u0437\u043E\u0440\u043D\u044B\u0435 \u043F\u043E\u0435\u0437\u0434\u043A\u0438 \u043F\u043E \u0421\u043E\u0440\u043E\u043D\u0433\u0443 \u043F\u0435\u0440\u0435\u0434 \u0432\u0435\u0447\u0435\u0440\u043D\u0438\u043C \u0432\u044B\u043B\u0435\u0442\u043E\u043C.",
      cancellation_policy: "\u0412\u0440\u0435\u043C\u044F \u043F\u043E\u0434\u0430\u0447\u0438 \u043A\u043E\u0440\u0440\u0435\u043A\u0442\u0438\u0440\u0443\u0435\u0442\u0441\u044F \u043F\u0440\u0438 \u0437\u0430\u0434\u0435\u0440\u0436\u043A\u0435 \u0440\u0435\u0439\u0441\u0430."
    }
  },
  7: {
    en: {
      name: "Authentic Papuan Noken & Highland Coffee Gift Set",
      category_name: "Merchandise & Souvenirs",
      location: "Sorong & Waisai, Southwest Papua",
      short_description: "Hand-woven Noken bags crafted by Papuan mothers paired with medium-roast Papuan Arabica coffee beans.",
      full_description: "Every purchase directly supports local artisans in Sorong and Raja Ampat. Includes one traditional hand-woven Noken bag, 250g of medium-roast Papuan Arabica coffee, and a Dampier Strait map sticker.",
      price_label: "IDR 350,000 / complete set",
      itinerary: [
        "Select your preferred Noken weave and Papuan Arabica highland coffee set.",
        "Eco-friendly protective packaging with Sorong/Waisai delivery or shipping."
      ],
      facilities: ["Hand-woven Papuan Noken bag", "250g Papuan Arabica coffee", "Eco-friendly travel packaging", "Pickup in Sorong or shipping available"],
      additional_info: "Each Noken weave pattern is one of a kind as every piece is crafted by hand.",
      cancellation_policy: "Orders can be cancelled anytime prior to dispatch."
    },
    it: {
      name: "Set Regalo Noken Originale e Caff\xE8 Arabica della Papua",
      category_name: "Artigianato e Souvenir",
      location: "Sorong e Waisai, Papua Sud-Occidentale",
      short_description: "Borse intrecciate a mano dalle artigiane papuane con caff\xE8 Arabica degli altopiani della Papua.",
      full_description: "Ogni acquisto sostiene direttamente le artigiane locali di Sorong e Raja Ampat. Il set include una borsa Noken tradizionale intrecciata a mano, 250 g di caff\xE8 Arabica tostatura media e adesivo mappa dello Stretto di Dampier.",
      price_label: "350.000 IDR / set completo",
      itinerary: [
        "Scelta del motivo Noken e preparazione del caff\xE8 Arabica della Papua.",
        "Confezionamento ecologico e consegna a Sorong/Waisai o spedizione."
      ],
      facilities: ["Noken intrecciato a mano da artigiane locali", "Caff\xE8 Arabica della Papua 250 g", "Confezione ecologica", "Ritiro a Sorong o spedizione"],
      additional_info: "Ogni motivo del Noken \xE8 unico perch\xE9 realizzato interamente a mano.",
      cancellation_policy: "Gli ordini non ancora spediti possono essere annullati in qualsiasi momento."
    },
    zh: {
      name: "\u6B63\u5B97\u5DF4\u5E03\u4E9A Noken \u624B\u5DE5\u7F16\u7EC7\u5305\u4E0E\u9AD8\u5C71\u5496\u5561\u793C\u76D2",
      category_name: "\u7279\u8272\u624B\u4FE1\u4E0E\u7EAA\u5FF5\u54C1",
      location: "\u7D22\u9F99\u4E0E\u74E6\u4F0A\u8D5B \xB7 \u897F\u5357\u5DF4\u5E03\u4E9A",
      short_description: "\u7531\u5DF4\u5E03\u4E9A\u5F53\u5730\u5988\u5988\u624B\u5DE5\u7F16\u7EC7\u7684 Noken \u4F20\u7EDF\u5305\u642D\u914D\u4E2D\u5EA6\u70D8\u7119\u9AD8\u5C71\u963F\u62C9\u6BD4\u5361\u5496\u5561\u8C46\u3002",
      full_description: "\u6BCF\u4E00\u4EFD\u8D2D\u4E70\u90FD\u76F4\u63A5\u652F\u6301\u7D22\u9F99\u548C\u56DB\u738B\u7FA4\u5C9B\u7684\u5F53\u5730\u624B\u5DE5\u827A\u4EBA\u3002\u5957\u88C5\u5305\u542B\u4E00\u53EA\u4F20\u7EDF\u624B\u5DE5 Noken \u7F16\u7EC7\u5305\u3001250 \u514B\u5DF4\u5E03\u4E9A\u9AD8\u5C71\u963F\u62C9\u6BD4\u5361\u5496\u5561\u53CA\u4E39\u76AE\u5C14\u6D77\u5CE1\u5730\u56FE\u8D34\u7EB8\u3002",
      price_label: "IDR 350,000 / \u5168\u5957\u793C\u76D2",
      itinerary: [
        "\u6311\u9009\u5FC3\u4EEA\u7684\u5DF4\u5E03\u4E9A\u624B\u5DE5\u7F16\u7EC7 Noken \u5305\u4E0E\u9AD8\u5C71\u963F\u62C9\u6BD4\u5361\u5496\u5561\u5957\u88C5\u3002",
        "\u73AF\u4FDD\u793C\u76D2\u5305\u88C5\u540E\u9001\u8FBE\u7D22\u9F99/\u74E6\u4F0A\u8D5B\u9152\u5E97\u6216\u5B89\u6392\u5FEB\u9012\u53D1\u8D27\u3002"
      ],
      facilities: ["\u5F53\u5730\u624B\u827A\u4EBA\u7EAF\u624B\u5DE5\u7F16\u7EC7 Noken \u5305", "250g \u5DF4\u5E03\u4E9A\u963F\u62C9\u6BD4\u5361\u5496\u5561", "\u73AF\u4FDD\u4FBF\u643A\u5305\u88C5\u888B", "\u652F\u6301\u7D22\u9F99\u81EA\u63D0\u6216\u5FEB\u9012\u5BC4\u9001"],
      additional_info: "\u6BCF\u4EF6 Noken \u5747\u7531\u624B\u5DE5\u72EC\u7ACB\u7F16\u7EC7\uFF0C\u7EB9\u7406\u72EC\u4E00\u65E0\u4E8C\u3002",
      cancellation_policy: "\u53D1\u8D27\u524D\u53EF\u968F\u65F6\u53D6\u6D88\u8BA2\u5355\u3002"
    },
    fr: {
      name: "Coffret Noken Authentique & Caf\xE9 des Hauts Plateaux de Papouasie",
      category_name: "Artisanat & Souvenirs",
      location: "Sorong & Waisai, Papouasie du Sud-Ouest",
      short_description: "Sac Noken tress\xE9 \xE0 la main par les artisanes papoues accompagn\xE9 de caf\xE9 Arabica de Papouasie.",
      full_description: "Chaque achat soutient directement les artisanes locales de Sorong et Raja Ampat. Le coffret comprend un sac Noken tress\xE9 \xE0 la main, 250 g de caf\xE9 Arabica torr\xE9faction moyenne et un autocollant carte du d\xE9troit de Dampier.",
      price_label: "350 000 IDR / coffret complet",
      itinerary: [
        "S\xE9lection du mod\xE8le de Noken artisanal et du caf\xE9 Arabica de Papouasie.",
        "Emballage \xE9cologique et remise \xE0 Sorong/Waisai ou exp\xE9dition."
      ],
      facilities: ["Sac Noken tress\xE9 \xE0 la main", "Caf\xE9 Arabica de Papouasie 250 g", "Emballage \xE9coresponsable", "Retrait \xE0 Sorong ou exp\xE9dition"],
      additional_info: "Chaque motif de Noken est unique car r\xE9alis\xE9 enti\xE8rement \xE0 la main.",
      cancellation_policy: "Commande annulable sans frais avant exp\xE9dition."
    },
    ru: {
      name: "\u041F\u043E\u0434\u0430\u0440\u043E\u0447\u043D\u044B\u0439 \u043D\u0430\u0431\u043E\u0440: \u043F\u0430\u043F\u0443\u0430\u0441\u0441\u043A\u0438\u0439 \u041D\u043E\u043A\u0435\u043D \u0438 \u0433\u043E\u0440\u043D\u044B\u0439 \u043A\u043E\u0444\u0435",
      category_name: "\u0421\u0443\u0432\u0435\u043D\u0438\u0440\u044B \u0438 \u0442\u043E\u0432\u0430\u0440\u044B \u041F\u0430\u043F\u0443\u0430",
      location: "\u0421\u043E\u0440\u043E\u043D\u0433 \u0438 \u0412\u0430\u0438\u0441\u0430\u0438, \u042E\u0433\u043E-\u0417\u0430\u043F\u0430\u0434\u043D\u043E\u0435 \u041F\u0430\u043F\u0443\u0430",
      short_description: "\u0422\u0440\u0430\u0434\u0438\u0446\u0438\u043E\u043D\u043D\u0430\u044F \u043F\u043B\u0435\u0442\u0451\u043D\u0430\u044F \u0441\u0443\u043C\u043A\u0430 \u041D\u043E\u043A\u0435\u043D \u0440\u0443\u0447\u043D\u043E\u0439 \u0440\u0430\u0431\u043E\u0442\u044B \u0438 \u043F\u0430\u043F\u0443\u0430\u0441\u0441\u043A\u0438\u0439 \u0433\u043E\u0440\u043D\u044B\u0439 \u043A\u043E\u0444\u0435 \u0410\u0440\u0430\u0431\u0438\u043A\u0430.",
      full_description: "\u041A\u0430\u0436\u0434\u0430\u044F \u043F\u043E\u043A\u0443\u043F\u043A\u0430 \u043D\u0430\u043F\u0440\u044F\u043C\u0443\u044E \u043F\u043E\u0434\u0434\u0435\u0440\u0436\u0438\u0432\u0430\u0435\u0442 \u043C\u0430\u0441\u0442\u0435\u0440\u0438\u0446 \u0421\u043E\u0440\u043E\u043D\u0433\u0430 \u0438 \u0420\u0430\u0434\u0436\u0430-\u0410\u043C\u043F\u0430\u0442. \u0412 \u043D\u0430\u0431\u043E\u0440 \u0432\u0445\u043E\u0434\u0438\u0442 \u043F\u043B\u0435\u0442\u0451\u043D\u044B\u0439 \u041D\u043E\u043A\u0435\u043D, 250 \u0433 \u043A\u043E\u0444\u0435 \u0410\u0440\u0430\u0431\u0438\u043A\u0430 \u0441\u0440\u0435\u0434\u043D\u0435\u0439 \u043E\u0431\u0436\u0430\u0440\u043A\u0438 \u0438 \u043D\u0430\u043A\u043B\u0435\u0439\u043A\u0430 \u0441 \u043A\u0430\u0440\u0442\u043E\u0439 \u043F\u0440\u043E\u043B\u0438\u0432\u0430 \u0414\u0430\u043C\u043F\u0438\u0440.",
      price_label: "350 000 IDR / \u043F\u043E\u043B\u043D\u044B\u0439 \u043D\u0430\u0431\u043E\u0440",
      itinerary: [
        "\u0412\u044B\u0431\u043E\u0440 \u0430\u0443\u0442\u0435\u043D\u0442\u0438\u0447\u043D\u043E\u0433\u043E \u043F\u043B\u0435\u0442\u0435\u043D\u0438\u044F \u041D\u043E\u043A\u0435\u043D\u0430 \u0438 \u0433\u043E\u0440\u043D\u043E\u0433\u043E \u043F\u0430\u043F\u0443\u0430\u0441\u0441\u043A\u043E\u0433\u043E \u043A\u043E\u0444\u0435 \u0410\u0440\u0430\u0431\u0438\u043A\u0430.",
        "\u042D\u043A\u043E\u043B\u043E\u0433\u0438\u0447\u043D\u0430\u044F \u0443\u043F\u0430\u043A\u043E\u0432\u043A\u0430 \u0438 \u0434\u043E\u0441\u0442\u0430\u0432\u043A\u0430 \u043F\u043E \u0421\u043E\u0440\u043E\u043D\u0433\u0443/\u0412\u0430\u0438\u0441\u0430\u0438 \u0438\u043B\u0438 \u043E\u0442\u043F\u0440\u0430\u0432\u043A\u0430."
      ],
      facilities: ["\u0421\u0443\u043C\u043A\u0430 \u041D\u043E\u043A\u0435\u043D \u0440\u0443\u0447\u043D\u043E\u0433\u043E \u043F\u043B\u0435\u0442\u0435\u043D\u0438\u044F", "\u041F\u0430\u043F\u0443\u0430\u0441\u0441\u043A\u0438\u0439 \u043A\u043E\u0444\u0435 \u0410\u0440\u0430\u0431\u0438\u043A\u0430 250 \u0433", "\u042D\u043A\u043E\u043B\u043E\u0433\u0438\u0447\u043D\u0430\u044F \u0443\u043F\u0430\u043A\u043E\u0432\u043A\u0430", "\u0421\u0430\u043C\u043E\u0432\u044B\u0432\u043E\u0437 \u0432 \u0421\u043E\u0440\u043E\u043D\u0433\u0435 \u0438\u043B\u0438 \u0434\u043E\u0441\u0442\u0430\u0432\u043A\u0430"],
      additional_info: "\u041A\u0430\u0436\u0434\u044B\u0439 \u0443\u0437\u043E\u0440 \u041D\u043E\u043A\u0435\u043D\u0430 \u0443\u043D\u0438\u043A\u0430\u043B\u0435\u043D \u0431\u043B\u0430\u0433\u043E\u0434\u0430\u0440\u044F \u0440\u0443\u0447\u043D\u043E\u0439 \u0440\u0430\u0431\u043E\u0442\u0435.",
      cancellation_policy: "\u0417\u0430\u043A\u0430\u0437 \u043C\u043E\u0436\u043D\u043E \u043E\u0442\u043C\u0435\u043D\u0438\u0442\u044C \u0432 \u043B\u044E\u0431\u043E\u0439 \u043C\u043E\u043C\u0435\u043D\u0442 \u0434\u043E \u043E\u0442\u043F\u0440\u0430\u0432\u043A\u0438."
    }
  },
  8: {
    en: {
      name: "Raja Ampat Inter-Island Speedboat Charter & Transfer",
      category_name: "Speedboat Transport",
      location: "Sorong, Waisai & Raja Ampat Islands",
      short_description: "Fast private speedboat charter and island-to-island transfer directly from Sorong or Waisai Harbor to your homestay or resort.",
      full_description: "Need flexible crossing outside public ferry hours or direct island transfers across the Dampier Strait, Kabui Bay, or Misool? We arrange well-maintained twin-engine speedboats with experienced local Papuan captains, safety life jackets, and direct drop-off at your homestay or resort jetty.",
      price_label: "From IDR 2,500,000 / trip (6\u201310 passengers)",
      itinerary: [
        "Coordinate harbor docking or flight arrival timing at Sorong / Waisai Harbor.",
        "Luggage loading onto twin-engine speedboat and safety life-jacket briefing.",
        "Direct island transfer straight to your homestay or resort jetty in Raja Ampat."
      ],
      facilities: [
        "Well-maintained twin-engine speedboat",
        "Experienced local Raja Ampat captain & crew",
        "Life jackets for every passenger",
        "Fuel included for agreed route",
        "Direct jetty pickup coordination from Waisai / Sorong"
      ],
      additional_info: "Rates vary transparently by distance and engine capacity (2x40 HP, 2x85 HP, or 2x150 HP) confirmed upfront before departure.",
      cancellation_policy: "Free rescheduling if sea or weather conditions are deemed unsafe by the captain and harbor master."
    },
    it: {
      name: "Charter e Transfer in Motoscafo tra le Isole di Raja Ampat",
      category_name: "Trasporto in Motoscafo",
      location: "Sorong, Waisai e Isole di Raja Ampat",
      short_description: "Servizio rapido di noleggio motoscafo e transfer privato dal porto di Sorong o Waisai direttamente al pontile del tuo alloggio.",
      full_description: "Cerchi una traversata flessibile fuori dagli orari dei traghetti di linea o un transfer diretto nello Stretto di Dampier, Kabui o Misool? Mettiamo a disposizione motoscafi bimotore controllati con capitani locali esperti, giubbotti salvagente e attracco diretto al molo del tuo homestay o resort.",
      price_label: "Da 2.500.000 IDR / tratta (6\u201310 passeggeri)",
      itinerary: [
        "Coordinamento orario di attracco o arrivo al porto di Sorong / Waisai.",
        "Imbarco bagagli sul motoscafo bimotore e briefing sicurezza con giubbotti.",
        "Trasferimento diretto fino al pontile del tuo homestay o resort a Raja Ampat."
      ],
      facilities: [
        "Motoscafo bimotore regolarmente revisionato",
        "Capitano ed equipaggio locali di Raja Ampat",
        "Giubbotti salvagente per tutti gli ospiti",
        "Carburante incluso per la rotta concordata",
        "Coordinamento imbarco diretto dai porti di Waisai / Sorong"
      ],
      additional_info: "La tariffa varia in base alla distanza e alla motorizzazione (2x40 CV, 2x85 CV o 2x150 CV) ed \xE8 confermata prima della partenza.",
      cancellation_policy: "Cambio data gratuito se le condizioni meteo o del mare non sono sicure secondo capitano e capitaneria."
    },
    zh: {
      name: "\u56DB\u738B\u7FA4\u5C9B\u8DE8\u5C9B\u5FEB\u8247\u5305\u8239\u4E0E\u76F4\u8FBE\u63A5\u9001\u670D\u52A1",
      category_name: "\u5FEB\u8247\u5305\u8239\u4EA4\u901A",
      location: "\u7D22\u9F99\u3001\u74E6\u4F0A\u8D5B\u53CA\u56DB\u738B\u7FA4\u5C9B\u6D77\u57DF",
      short_description: "\u4ECE\u7D22\u9F99\u6216\u74E6\u4F0A\u8D5B\u7801\u5934\u76F4\u8FBE\u6D77\u5C9B\u6C11\u5BBF\u4E0E\u5EA6\u5047\u6751\u7801\u5934\u7684\u5FEB\u901F\u79C1\u4EBA\u5FEB\u8247\u63A5\u9001\u4E0E\u8DE8\u5C9B\u5305\u8239\u670D\u52A1\u3002",
      full_description: "\u9700\u8981\u907F\u5F00\u5E38\u89C4\u8F6E\u6E21\u65F6\u95F4\u7075\u6D3B\u51FA\u6D77\uFF0C\u6216\u524D\u5F80\u4E39\u76AE\u5C14\u6D77\u5CE1\u3001\u5361\u5E03\u4F0A\u6E7E\u53CA\u7C73\u82CF\u5C14\u5C9B\u5417\uFF1F\u6211\u4EEC\u63D0\u4F9B\u5B9A\u671F\u4FDD\u517B\u7684\u53CC\u5F15\u64CE\u5FEB\u8247\uFF0C\u914D\u5907\u7ECF\u9A8C\u4E30\u5BCC\u7684\u56DB\u738B\u7FA4\u5C9B\u672C\u5730\u8239\u957F\u3001\u8DB3\u989D\u6551\u751F\u8863\uFF0C\u5E76\u76F4\u63A5\u505C\u9760\u60A8\u5165\u4F4F\u7684\u6C11\u5BBF\u6216\u5EA6\u5047\u6751\u6728\u6808\u9053\u3002",
      price_label: "IDR 2,500,000 \u8D77 / \u822A\u7A0B\uFF08\u53EF\u4E58 6\u201310 \u4EBA\uFF09",
      itinerary: [
        "\u534F\u8C03\u7D22\u9F99\u6216\u74E6\u4F0A\u8D5B\u7801\u5934\u7684\u9760\u6CCA\u4E0E\u63A5\u8239\u65F6\u95F4\u3002",
        "\u884C\u674E\u88C5\u8F7D\u81F3\u53CC\u5F15\u64CE\u5FEB\u8247\uFF0C\u8239\u957F\u8FDB\u884C\u6551\u751F\u8863\u5B89\u5168\u8BF4\u660E\u3002",
        "\u76F4\u8FBE\u56DB\u738B\u7FA4\u5C9B\u60A8\u9884\u8BA2\u7684\u6C11\u5BBF\u6216\u5EA6\u5047\u6751\u79C1\u4EBA\u6728\u6808\u9053\u3002"
      ],
      facilities: [
        "\u4FDD\u517B\u826F\u597D\u7684\u53CC\u5F15\u64CE\u5FEB\u8247",
        "\u7ECF\u9A8C\u4E30\u5BCC\u7684\u56DB\u738B\u7FA4\u5C9B\u672C\u5730\u8239\u957F\u4E0E\u8239\u5458",
        "\u6309\u5B9E\u9645\u4E58\u5BA2\u4EBA\u6570\u914D\u5907\u6551\u751F\u8863",
        "\u8D39\u7528\u5DF2\u542B\u7EA6\u5B9A\u822A\u7EBF\u71C3\u6CB9",
        "\u74E6\u4F0A\u8D5B / \u7D22\u9F99\u7801\u5934\u76F4\u63A5\u63A5\u9A73\u5BF9\u63A5"
      ],
      additional_info: "\u8D39\u7528\u6839\u636E\u822A\u7A0B\u8DDD\u79BB\u4E0E\u53D1\u52A8\u673A\u9A6C\u529B\uFF082x40 HP\u30012x85 HP \u6216 2x150 HP\uFF09\u63D0\u524D\u900F\u660E\u62A5\u4EF7\u3002",
      cancellation_policy: "\u5982\u8239\u957F\u53CA\u6E2F\u52A1\u5C40\u5224\u5B9A\u6D77\u51B5\u6216\u5929\u6C14\u4E0D\u9002\u822A\uFF0C\u53EF\u514D\u8D39\u6539\u671F\u3002"
    },
    fr: {
      name: "Location & Transfert Speedboat Inter-\xCEles \xE0 Raja Ampat",
      category_name: "Transport en Speedboat",
      location: "Sorong, Waisai & Archipel de Raja Ampat",
      short_description: "Affr\xE8tement rapide de hors-bord priv\xE9 et transfert direct depuis le port de Sorong ou Waisai jusqu\u2019au ponton de votre h\xE9bergement.",
      full_description: "Besoin d\u2019une travers\xE9e flexible hors horaires de ferry ou d\u2019un transfert direct dans le d\xE9troit de Dampier, \xE0 Kabui ou vers Misool ? Nous organisons des hors-bords bimoteurs entretenus avec capitaines locaux exp\xE9riment\xE9s, gilets de sauvetage et d\xE9barquement direct \xE0 votre homestay ou resort.",
      price_label: "\xC0 partir de 2 500 000 IDR / trajet (6\u201310 passagers)",
      itinerary: [
        "Coordination des horaires d\u2019accostage ou d\u2019arriv\xE9e au port de Sorong / Waisai.",
        "Embarquement des bagages sur le hors-bord bimoteur et briefing s\xE9curit\xE9.",
        "Transfert direct jusqu\u2019au ponton de votre homestay ou resort \xE0 Raja Ampat."
      ],
      facilities: [
        "Hors-bord bimoteur r\xE9guli\xE8rement entretenu",
        "Capitaine et \xE9quipage locaux de Raja Ampat",
        "Gilets de sauvetage pour chaque passager",
        "Carburant inclus pour l\u2019itin\xE9raire convenu",
        "Prise en charge directe au port de Waisai / Sorong"
      ],
      additional_info: "Tarif transparent selon la distance et la motorisation (2x40 CV, 2x85 CV ou 2x150 CV), confirm\xE9 avant le d\xE9part.",
      cancellation_policy: "Report gratuit si les conditions maritimes ou m\xE9t\xE9o sont jug\xE9es dangereuses par le capitaine."
    },
    ru: {
      name: "\u0410\u0440\u0435\u043D\u0434\u0430 \u0438 \u043C\u0435\u0436\u043E\u0441\u0442\u0440\u043E\u0432\u043D\u043E\u0439 \u0442\u0440\u0430\u043D\u0441\u0444\u0435\u0440 \u043D\u0430 \u0441\u043A\u043E\u0440\u043E\u0441\u0442\u043D\u043E\u043C \u043A\u0430\u0442\u0435\u0440\u0435 \u0432 \u0420\u0430\u0434\u0436\u0430-\u0410\u043C\u043F\u0430\u0442",
      category_name: "\u0421\u043A\u043E\u0440\u043E\u0441\u0442\u043D\u043E\u0439 \u043A\u0430\u0442\u0435\u0440",
      location: "\u0421\u043E\u0440\u043E\u043D\u0433, \u0412\u0430\u0438\u0441\u0430\u0438 \u0438 \u043E\u0441\u0442\u0440\u043E\u0432\u0430 \u0420\u0430\u0434\u0436\u0430-\u0410\u043C\u043F\u0430\u0442",
      short_description: "\u0411\u044B\u0441\u0442\u0440\u0430\u044F \u0447\u0430\u0441\u0442\u043D\u0430\u044F \u043F\u0435\u0440\u0435\u043F\u0440\u0430\u0432\u0430 \u0438 \u043C\u0435\u0436\u043E\u0441\u0442\u0440\u043E\u0432\u043D\u043E\u0439 \u0442\u0440\u0430\u043D\u0441\u0444\u0435\u0440 \u043D\u0430 \u0441\u043A\u043E\u0440\u043E\u0441\u0442\u043D\u043E\u043C \u043A\u0430\u0442\u0435\u0440\u0435 \u0438\u0437 \u043F\u043E\u0440\u0442\u043E\u0432 \u0421\u043E\u0440\u043E\u043D\u0433 \u0438 \u0412\u0430\u0438\u0441\u0430\u0438 \u043F\u0440\u044F\u043C\u043E \u043A \u043F\u0440\u0438\u0447\u0430\u043B\u0443 \u0432\u0430\u0448\u0435\u0433\u043E \u043E\u0442\u0435\u043B\u044F.",
      full_description: "\u041D\u0443\u0436\u0435\u043D \u0433\u0438\u0431\u043A\u0438\u0439 \u0432\u044B\u0435\u0437\u0434 \u0432\u043D\u0435 \u0440\u0430\u0441\u043F\u0438\u0441\u0430\u043D\u0438\u044F \u043F\u0430\u0440\u043E\u043C\u043E\u0432 \u0438\u043B\u0438 \u043F\u0440\u044F\u043C\u043E\u0439 \u0442\u0440\u0430\u043D\u0441\u0444\u0435\u0440 \u043F\u043E \u043F\u0440\u043E\u043B\u0438\u0432\u0443 \u0414\u0430\u043C\u043F\u0438\u0440, \u0437\u0430\u043B\u0438\u0432\u0443 \u041A\u0430\u0431\u0443\u0438 \u0438\u043B\u0438 \u043D\u0430 \u041C\u0438\u0441\u043E\u043E\u043B? \u041C\u044B \u043F\u0440\u0435\u0434\u043E\u0441\u0442\u0430\u0432\u043B\u044F\u0435\u043C \u043D\u0430\u0434\u0451\u0436\u043D\u044B\u0435 \u0434\u0432\u0443\u0445\u043C\u043E\u0442\u043E\u0440\u043D\u044B\u0435 \u043A\u0430\u0442\u0435\u0440\u0430 \u0441 \u043E\u043F\u044B\u0442\u043D\u044B\u043C\u0438 \u043C\u0435\u0441\u0442\u043D\u044B\u043C\u0438 \u043A\u0430\u043F\u0438\u0442\u0430\u043D\u0430\u043C\u0438, \u0441\u043F\u0430\u0441\u0430\u0442\u0435\u043B\u044C\u043D\u044B\u043C\u0438 \u0436\u0438\u043B\u0435\u0442\u0430\u043C\u0438 \u0438 \u0432\u044B\u0441\u0430\u0434\u043A\u043E\u0439 \u043F\u0440\u044F\u043C\u043E \u043D\u0430 \u043F\u0438\u0440\u0441\u0435 \u0432\u0430\u0448\u0435\u0433\u043E \u0445\u043E\u0443\u043C\u0441\u0442\u0435\u044F \u0438\u043B\u0438 \u043A\u0443\u0440\u043E\u0440\u0442\u0430.",
      price_label: "\u041E\u0442 2 500 000 IDR / \u0440\u0435\u0439\u0441 (6\u201310 \u043F\u0430\u0441\u0441\u0430\u0436\u0438\u0440\u043E\u0432)",
      itinerary: [
        "\u0421\u043E\u0433\u043B\u0430\u0441\u043E\u0432\u0430\u043D\u0438\u0435 \u0432\u0440\u0435\u043C\u0435\u043D\u0438 \u043F\u0440\u0438\u0431\u044B\u0442\u0438\u044F \u0438 \u0448\u0432\u0430\u0440\u0442\u043E\u0432\u043A\u0438 \u0432 \u043F\u043E\u0440\u0442\u0443 \u0421\u043E\u0440\u043E\u043D\u0433 / \u0412\u0430\u0438\u0441\u0430\u0438.",
        "\u041F\u043E\u0433\u0440\u0443\u0437\u043A\u0430 \u0431\u0430\u0433\u0430\u0436\u0430 \u043D\u0430 \u0434\u0432\u0443\u0445\u043C\u043E\u0442\u043E\u0440\u043D\u044B\u0439 \u043A\u0430\u0442\u0435\u0440 \u0438 \u0438\u043D\u0441\u0442\u0440\u0443\u043A\u0442\u0430\u0436 \u043F\u043E \u0441\u043F\u0430\u0441\u0436\u0438\u043B\u0435\u0442\u0430\u043C.",
        "\u041F\u0440\u044F\u043C\u0430\u044F \u0434\u043E\u0441\u0442\u0430\u0432\u043A\u0430 \u043A \u043F\u0440\u0438\u0447\u0430\u043B\u0443 \u0432\u0430\u0448\u0435\u0433\u043E \u0445\u043E\u0443\u043C\u0441\u0442\u0435\u044F \u0438\u043B\u0438 \u043A\u0443\u0440\u043E\u0440\u0442\u0430 \u0432 \u0420\u0430\u0434\u0436\u0430-\u0410\u043C\u043F\u0430\u0442."
      ],
      facilities: [
        "\u041D\u0430\u0434\u0451\u0436\u043D\u044B\u0439 \u0434\u0432\u0443\u0445\u043C\u043E\u0442\u043E\u0440\u043D\u044B\u0439 \u0441\u043A\u043E\u0440\u043E\u0441\u0442\u043D\u043E\u0439 \u043A\u0430\u0442\u0435\u0440",
        "\u041E\u043F\u044B\u0442\u043D\u044B\u0439 \u043C\u0435\u0441\u0442\u043D\u044B\u0439 \u043A\u0430\u043F\u0438\u0442\u0430\u043D \u0438 \u043A\u043E\u043C\u0430\u043D\u0434\u0430 \u0420\u0430\u0434\u0436\u0430-\u0410\u043C\u043F\u0430\u0442",
        "\u0421\u043F\u0430\u0441\u0430\u0442\u0435\u043B\u044C\u043D\u044B\u0435 \u0436\u0438\u043B\u0435\u0442\u044B \u043F\u043E \u043A\u043E\u043B\u0438\u0447\u0435\u0441\u0442\u0432\u0443 \u0433\u043E\u0441\u0442\u0435\u0439",
        "\u0422\u043E\u043F\u043B\u0438\u0432\u043E \u043F\u043E \u0441\u043E\u0433\u043B\u0430\u0441\u043E\u0432\u0430\u043D\u043D\u043E\u043C\u0443 \u043C\u0430\u0440\u0448\u0440\u0443\u0442\u0443 \u0432\u043A\u043B\u044E\u0447\u0435\u043D\u043E",
        "\u041F\u0440\u044F\u043C\u0430\u044F \u0432\u0441\u0442\u0440\u0435\u0447\u0430 \u043D\u0430 \u043F\u0440\u0438\u0447\u0430\u043B\u0435 \u0432 \u0412\u0430\u0438\u0441\u0430\u0438 / \u0421\u043E\u0440\u043E\u043D\u0433\u0435"
      ],
      additional_info: "\u0421\u0442\u043E\u0438\u043C\u043E\u0441\u0442\u044C \u0437\u0430\u0432\u0438\u0441\u0438\u0442 \u043E\u0442 \u0440\u0430\u0441\u0441\u0442\u043E\u044F\u043D\u0438\u044F \u0438 \u043C\u043E\u0449\u043D\u043E\u0441\u0442\u0438 \u0434\u0432\u0438\u0433\u0430\u0442\u0435\u043B\u0435\u0439 (2x40, 2x85 \u0438\u043B\u0438 2x150 \u043B.\u0441.) \u0438 \u0441\u043E\u0433\u043B\u0430\u0441\u043E\u0432\u044B\u0432\u0430\u0435\u0442\u0441\u044F \u0437\u0430\u0440\u0430\u043D\u0435\u0435.",
      cancellation_policy: "\u0411\u0435\u0441\u043F\u043B\u0430\u0442\u043D\u044B\u0439 \u043F\u0435\u0440\u0435\u043D\u043E\u0441 \u0434\u0430\u0442\u044B, \u0435\u0441\u043B\u0438 \u043A\u0430\u043F\u0438\u0442\u0430\u043D \u0438 \u043F\u043E\u0440\u0442\u043E\u0432\u0430\u044F \u0441\u043B\u0443\u0436\u0431\u0430 \u0441\u043E\u0447\u0442\u0443\u0442 \u043F\u043E\u0433\u043E\u0434\u0443 \u0438 \u0432\u043E\u043B\u043D\u0435\u043D\u0438\u0435 \u043D\u0435\u0431\u0435\u0437\u043E\u043F\u0430\u0441\u043D\u044B\u043C\u0438."
    }
  }
};
var EBOOK_SEED = {
  1: {
    en: {
      title: "Dampier Strait & Raja Ampat Pocket Guide 2026",
      subtitle: "Offline-ready pocket guide, readable without signal.",
      description: "Island by island across the Dampier Strait, DAMPIER Maps, official tariffs, and ready-to-use itineraries written by our Waisai field team.",
      cta_label: "Order via Admin WhatsApp"
    },
    it: {
      title: "Guida Tascabile Stretto di Dampier e Raja Ampat 2026",
      subtitle: "Guida tascabile consultabile anche senza segnale.",
      description: "Isola per isola nello Stretto di Dampier, mappe DAMPIER Maps, tariffe ufficiali e itinerari pronti scritti dal nostro team a Waisai.",
      cta_label: "Ordina via WhatsApp Admin"
    },
    zh: {
      title: "2026 \u4E39\u76AE\u5C14\u6D77\u5CE1\u4E0E\u56DB\u738B\u7FA4\u5C9B\u53E3\u888B\u6307\u5357",
      subtitle: "\u65E0\u624B\u673A\u4FE1\u53F7\u4E5F\u53EF\u79BB\u7EBF\u8F7B\u677E\u9605\u8BFB\u7684\u968F\u8EAB\u653B\u7565\u3002",
      description: "\u7531\u74E6\u4F0A\u8D5B\u5B9E\u5730\u56E2\u961F\u7F16\u5199\uFF0C\u6DB5\u76D6\u4E39\u76AE\u5C14\u6D77\u5CE1\u5404\u5C9B\u5C7F\u4ECB\u7ECD\u3001DAMPIER \u5730\u56FE\u3001\u5B98\u65B9\u6536\u8D39\u660E\u7EC6\u4E0E\u53EF\u76F4\u63A5\u5957\u7528\u7684\u884C\u7A0B\u89C4\u5212\u3002",
      cta_label: "\u901A\u8FC7\u7BA1\u7406\u5458 WhatsApp \u8BA2\u8D2D"
    },
    fr: {
      title: "Guide de Poche D\xE9troit de Dampier & Raja Ampat 2026",
      subtitle: "Guide de poche consultable hors ligne, m\xEAme sans r\xE9seau.",
      description: "\xCEle par \xEEle dans le d\xE9troit de Dampier, cartes DAMPIER Maps, tarifs officiels et itin\xE9raires pr\xEAts \xE0 l\u2019emploi r\xE9dig\xE9s par notre \xE9quipe \xE0 Waisai.",
      cta_label: "Commander via WhatsApp Admin"
    },
    ru: {
      title: "\u041A\u0430\u0440\u043C\u0430\u043D\u043D\u044B\u0439 \u043F\u0443\u0442\u0435\u0432\u043E\u0434\u0438\u0442\u0435\u043B\u044C \u043F\u043E \u043F\u0440\u043E\u043B\u0438\u0432\u0443 \u0414\u0430\u043C\u043F\u0438\u0440 \u0438 \u0420\u0430\u0434\u0436\u0430-\u0410\u043C\u043F\u0430\u0442 2026",
      subtitle: "\u0423\u0434\u043E\u0431\u043D\u044B\u0439 \u0433\u0438\u0434, \u0447\u0438\u0442\u0430\u0435\u043C\u044B\u0439 \u043F\u043E\u043B\u043D\u043E\u0441\u0442\u044C\u044E \u043E\u0444\u043B\u0430\u0439\u043D \u0431\u0435\u0437 \u0441\u0435\u0442\u0438.",
      description: "\u041E\u0441\u0442\u0440\u043E\u0432 \u0437\u0430 \u043E\u0441\u0442\u0440\u043E\u0432\u043E\u043C \u0432 \u043F\u0440\u043E\u043B\u0438\u0432\u0435 \u0414\u0430\u043C\u043F\u0438\u0440, \u043A\u0430\u0440\u0442\u044B DAMPIER Maps, \u043E\u0444\u0438\u0446\u0438\u0430\u043B\u044C\u043D\u044B\u0435 \u0442\u0430\u0440\u0438\u0444\u044B \u0438 \u0433\u043E\u0442\u043E\u0432\u044B\u0435 \u043C\u0430\u0440\u0448\u0440\u0443\u0442\u044B \u043E\u0442 \u043D\u0430\u0448\u0435\u0439 \u043A\u043E\u043C\u0430\u043D\u0434\u044B \u0432 \u0412\u0430\u0438\u0441\u0430\u0438.",
      cta_label: "\u0417\u0430\u043A\u0430\u0437\u0430\u0442\u044C \u0432 WhatsApp \u0430\u0434\u043C\u0438\u043D\u0430"
    }
  },
  2: {
    en: {
      title: "Harbor Map, Ferry Schedule & Sasi Standard Checklist",
      subtitle: "Quick reference from Sorong Airport to the outer islands.",
      description: "Includes jetty coordinates, Sasi customary marine guidelines, reef-safe packing checklist, and cash budgeting notes.",
      cta_label: "Order via Admin WhatsApp"
    },
    it: {
      title: "Mappa Porti, Orari Traghetti e Checklist Sasi Standard",
      subtitle: "Riferimento rapido dall\u2019aeroporto di Sorong alle isole.",
      description: "Coordinate dei pontili, regole tradizionali Sasi nei villaggi di Raja Ampat, lista attrezzatura eco-friendly e stima contanti.",
      cta_label: "Ordina via WhatsApp Admin"
    },
    zh: {
      title: "\u7801\u5934\u5730\u56FE\u3001\u8239\u73ED\u65F6\u523B\u8868\u4E0E Sasi \u751F\u6001\u5B88\u5219\u6E05\u5355",
      subtitle: "\u4ECE\u7D22\u9F99\u673A\u573A\u4E00\u8DEF\u767B\u5C9B\u7684\u968F\u8EAB\u901F\u67E5\u624B\u518C\u3002",
      description: "\u6536\u5F55\u5404\u7801\u5934\u5750\u6807\u3001\u56DB\u738B\u7FA4\u5C9B\u6751\u5E84\u4F20\u7EDF Sasi \u62A4\u6D77\u89C4\u8303\u3001\u4E0D\u4F24\u73CA\u745A\u9632\u6652\u4E0E\u884C\u524D\u6E05\u5355\uFF0C\u4EE5\u53CA\u73B0\u91D1\u9884\u7B97\u8BF4\u660E\u3002",
      cta_label: "\u901A\u8FC7\u7BA1\u7406\u5458 WhatsApp \u8BA2\u8D2D"
    },
    fr: {
      title: "Carte des Ports, Horaires Ferry & Checklist Sasi Standard",
      subtitle: "M\xE9mo rapide de l\u2019a\xE9roport de Sorong jusqu\u2019aux \xEEles.",
      description: "Coordonn\xE9es des pontons, r\xE8gles coutumi\xE8res Sasi dans les villages, liste d\u2019\xE9quipement respectueux des coraux et budget en esp\xE8ces.",
      cta_label: "Commander via WhatsApp Admin"
    },
    ru: {
      title: "\u041A\u0430\u0440\u0442\u0430 \u043F\u0440\u0438\u0447\u0430\u043B\u043E\u0432, \u0440\u0430\u0441\u043F\u0438\u0441\u0430\u043D\u0438\u0435 \u043F\u0430\u0440\u043E\u043C\u043E\u0432 \u0438 \u0447\u0435\u043A-\u043B\u0438\u0441\u0442 Sasi Standard",
      subtitle: "\u041A\u0440\u0430\u0442\u043A\u0438\u0439 \u0441\u043F\u0440\u0430\u0432\u043E\u0447\u043D\u0438\u043A \u043E\u0442 \u0430\u044D\u0440\u043E\u043F\u043E\u0440\u0442\u0430 \u0421\u043E\u0440\u043E\u043D\u0433\u0430 \u0434\u043E \u043E\u0441\u0442\u0440\u043E\u0432\u043E\u0432.",
      description: "\u041A\u043E\u043E\u0440\u0434\u0438\u043D\u0430\u0442\u044B \u043F\u0438\u0440\u0441\u043E\u0432, \u0442\u0440\u0430\u0434\u0438\u0446\u0438\u0438 \u043C\u043E\u0440\u0441\u043A\u043E\u0439 \u043E\u0445\u0440\u0430\u043D\u044B \u0421\u0430\u0441\u0438 \u0432 \u0434\u0435\u0440\u0435\u0432\u043D\u044F\u0445, \u0441\u043F\u0438\u0441\u043E\u043A \u0431\u0435\u0437\u043E\u043F\u0430\u0441\u043D\u043E\u0433\u043E \u0434\u043B\u044F \u0440\u0438\u0444\u043E\u0432 \u0441\u043D\u0430\u0440\u044F\u0436\u0435\u043D\u0438\u044F \u0438 \u0440\u0430\u0441\u0447\u0451\u0442 \u043D\u0430\u043B\u0438\u0447\u043D\u044B\u0445.",
      cta_label: "\u0417\u0430\u043A\u0430\u0437\u0430\u0442\u044C \u0432 WhatsApp \u0430\u0434\u043C\u0438\u043D\u0430"
    }
  }
};
var GUIDE_SEED = {
  1: {
    en: {
      title: "CASH AND ATMS",
      summary: "ATMs exist only in Sorong and Waisai; withdraw cash before crossing to the islands.",
      content: "ATMs are only available in Sorong and Waisai. Everything in island villages is paid in cash. Bookings through DAMPIER are settled in advance by card or transfer, so you only need cash for snacks and souvenirs. There are no ATMs on the islands, and Waisai ATMs frequently run empty.",
      details: [
        { label: "Last ATM Locations", value: "Sorong City & Waisai Town" },
        { label: "Village Payments", value: "Cash Indonesian Rupiah (IDR)" }
      ]
    },
    it: {
      title: "CONTANTI E BANCOMAT",
      summary: "Gli sportelli ATM esistono solo a Sorong e Waisai; preleva contanti prima dell\u2019imbarco.",
      content: "I bancomat si trovano solo a Sorong e Waisai. Nei villaggi sulle isole tutto si paga in contanti. Le prenotazioni tramite DAMPIER si pagano in anticipo con carta o bonifico, quindi ti servono contanti solo per extra e souvenir. Sulle isole non ci sono ATM e quelli di Waisai si esauriscono spesso.",
      details: [
        { label: "Ultimi Sportelli ATM", value: "Citt\xE0 di Sorong e Waisai" },
        { label: "Pagamenti nei Villaggi", value: "Contanti in Rupie (IDR)" }
      ]
    },
    zh: {
      title: "\u73B0\u91D1\u4E0E ATM \u53D6\u6B3E",
      summary: "\u4EC5\u7D22\u9F99\u548C\u74E6\u4F0A\u8D5B\u8BBE\u6709 ATM \u673A\uFF1B\u767B\u5C9B\u6E21\u6D77\u524D\u8BF7\u52A1\u5FC5\u63D0\u524D\u5907\u597D\u73B0\u91D1\u3002",
      content: "\u6574\u4E2A\u5730\u533A\u53EA\u6709\u7D22\u9F99\u5E02\u533A\u548C\u74E6\u4F0A\u8D5B\u9547\u4E0A\u6709 ATM \u53D6\u6B3E\u673A\uFF0C\u5C9B\u4E0A\u6751\u843D\u6240\u6709\u6D88\u8D39\u5747\u4F7F\u7528\u73B0\u91D1\u3002\u5728 DAMPIER \u9884\u8BA2\u7684\u4F4F\u5BBF\u4E0E\u884C\u7A0B\u53EF\u63D0\u524D\u8F6C\u8D26\u6216\u5237\u5361\u7ED3\u7B97\uFF0C\u968F\u8EAB\u73B0\u91D1\u4E3B\u8981\u7528\u4E8E\u96F6\u98DF\u4E0E\u5F53\u5730\u624B\u4FE1\u3002\u5916\u5C9B\u6CA1\u6709 ATM\uFF0C\u4E14\u74E6\u4F0A\u8D5B\u7684 ATM \u4E5F\u7ECF\u5E38\u7F3A\u949E\u3002",
      details: [
        { label: "\u6700\u540E\u53EF\u53D6\u6B3E\u5730\u70B9", value: "\u7D22\u9F99\u5E02\u533A\u4E0E\u74E6\u4F0A\u8D5B\u9547" },
        { label: "\u5C9B\u4E0A\u6751\u843D\u652F\u4ED8", value: "\u5370\u5C3C\u76FE\u73B0\u91D1 (IDR)" }
      ]
    },
    fr: {
      title: "ESP\xC8CES ET DISTRIBUTEURS",
      summary: "Les distributeurs n\u2019existent qu\u2019\xE0 Sorong et Waisai ; retirez du liquide avant la travers\xE9e.",
      content: "Il n\u2019y a des distributeurs qu\u2019\xE0 Sorong et Waisai. Dans les villages des \xEEles, tout se r\xE8gle en esp\xE8ces. Les r\xE9servations DAMPIER sont r\xE9gl\xE9es \xE0 l\u2019avance par carte ou virement : il suffit d\u2019emporter du liquide pour les extras et souvenirs. Aucun distributeur n\u2019existe sur les \xEEles.",
      details: [
        { label: "Derniers Distributeurs", value: "Ville de Sorong & Waisai" },
        { label: "Paiements dans les Villages", value: "Esp\xE8ces en Roupie (IDR)" }
      ]
    },
    ru: {
      title: "\u041D\u0410\u041B\u0418\u0427\u041D\u042B\u0415 \u0418 \u0411\u0410\u041D\u041A\u041E\u041C\u0410\u0422\u042B",
      summary: "\u0411\u0430\u043D\u043A\u043E\u043C\u0430\u0442\u044B \u0435\u0441\u0442\u044C \u0442\u043E\u043B\u044C\u043A\u043E \u0432 \u0421\u043E\u0440\u043E\u043D\u0433\u0435 \u0438 \u0412\u0430\u0438\u0441\u0430\u0438 \u2014 \u0441\u043D\u0438\u043C\u0438\u0442\u0435 \u043D\u0430\u043B\u0438\u0447\u043D\u044B\u0435 \u0434\u043E \u043F\u0435\u0440\u0435\u043F\u0440\u0430\u0432\u044B \u043D\u0430 \u043E\u0441\u0442\u0440\u043E\u0432\u0430.",
      content: "\u0411\u0430\u043D\u043A\u043E\u043C\u0430\u0442\u044B \u0440\u0430\u0441\u043F\u043E\u043B\u043E\u0436\u0435\u043D\u044B \u0442\u043E\u043B\u044C\u043A\u043E \u0432 \u0421\u043E\u0440\u043E\u043D\u0433\u0435 \u0438 \u0412\u0430\u0438\u0441\u0430\u0438. \u0412 \u043E\u0441\u0442\u0440\u043E\u0432\u043D\u044B\u0445 \u0434\u0435\u0440\u0435\u0432\u043D\u044F\u0445 \u043F\u0440\u0438\u043D\u0438\u043C\u0430\u044E\u0442 \u0442\u043E\u043B\u044C\u043A\u043E \u043D\u0430\u043B\u0438\u0447\u043D\u044B\u0435. \u0411\u0440\u043E\u043D\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u044F \u0447\u0435\u0440\u0435\u0437 DAMPIER \u043E\u043F\u043B\u0430\u0447\u0438\u0432\u0430\u044E\u0442\u0441\u044F \u0437\u0430\u0440\u0430\u043D\u0435\u0435 \u043A\u0430\u0440\u0442\u043E\u0439 \u0438\u043B\u0438 \u043F\u0435\u0440\u0435\u0432\u043E\u0434\u043E\u043C, \u043F\u043E\u044D\u0442\u043E\u043C\u0443 \u043D\u0430\u043B\u0438\u0447\u043D\u044B\u0435 \u043F\u043E\u043D\u0430\u0434\u043E\u0431\u044F\u0442\u0441\u044F \u043B\u0438\u0448\u044C \u043D\u0430 \u0441\u0443\u0432\u0435\u043D\u0438\u0440\u044B \u0438 \u043C\u0435\u043B\u043E\u0447\u0438. \u041D\u0430 \u043E\u0441\u0442\u0440\u043E\u0432\u0430\u0445 \u0431\u0430\u043D\u043A\u043E\u043C\u0430\u0442\u043E\u0432 \u043D\u0435\u0442.",
      details: [
        { label: "\u041F\u043E\u0441\u043B\u0435\u0434\u043D\u0438\u0435 \u0431\u0430\u043D\u043A\u043E\u043C\u0430\u0442\u044B", value: "\u0421\u043E\u0440\u043E\u043D\u0433 \u0438 \u0412\u0430\u0438\u0441\u0430\u0438" },
        { label: "\u041E\u043F\u043B\u0430\u0442\u0430 \u0432 \u0434\u0435\u0440\u0435\u0432\u043D\u044F\u0445", value: "\u041D\u0430\u043B\u0438\u0447\u043D\u044B\u0435 \u0438\u043D\u0434\u043E\u043D\u0435\u0437\u0438\u0439\u0441\u043A\u0438\u0435 \u0440\u0443\u043F\u0438\u0438 (IDR)" }
      ]
    }
  },
  2: {
    en: {
      title: "MOBILE NETWORK",
      summary: "Get a Telkomsel SIM or eSIM before sailing out to the islands.",
      content: "Only Telkomsel has reliable coverage across Raja Ampat. Arrange your Telkomsel SIM card or eSIM before boarding the boat and download offline maps beforehand.",
      details: [
        { label: "Reliable Carrier", value: "Telkomsel (SIM / eSIM)" },
        { label: "Preparation Tip", value: "Download offline maps & PDF guides prior to departure" }
      ]
    },
    it: {
      title: "RETE MOBILE",
      summary: "Attiva una SIM o eSIM Telkomsel prima di salpare verso le isole.",
      content: "Solo Telkomsel offre copertura affidabile a Raja Ampat. Procura una scheda SIM o eSIM prima dell\u2019imbarco e scarica le mappe offline in anticipo.",
      details: [
        { label: "Operatore Consigliato", value: "Telkomsel (SIM / eSIM)" },
        { label: "Consiglio Pratico", value: "Scarica mappe offline e guida PDF prima di partire" }
      ]
    },
    zh: {
      title: "\u624B\u673A\u4FE1\u53F7\u4E0E\u7F51\u7EDC",
      summary: "\u51FA\u6D77\u524D\u8BF7\u52A1\u5FC5\u529E\u7406 Telkomsel \u7535\u8BDD\u5361\u6216 eSIM \u5361\u3002",
      content: "\u5728\u56DB\u738B\u7FA4\u5C9B\u53EA\u6709 Telkomsel \u8FD0\u8425\u5546\u4FE1\u53F7\u76F8\u5BF9\u7A33\u5B9A\u3002\u5EFA\u8BAE\u767B\u8239\u524D\u529E\u7406\u597D Telkomsel SIM \u5361\u6216 eSIM\uFF0C\u5E76\u63D0\u524D\u4E0B\u8F7D\u597D\u79BB\u7EBF\u5730\u56FE\u4E0E\u65C5\u884C\u5FC5\u5907\u5E94\u7528\u3002",
      details: [
        { label: "\u63A8\u8350\u8FD0\u8425\u5546", value: "Telkomsel (SIM / eSIM)" },
        { label: "\u884C\u524D\u5EFA\u8BAE", value: "\u51FA\u53D1\u524D\u4E0B\u8F7D\u79BB\u7EBF\u5730\u56FE\u4E0E PDF \u53E3\u888B\u6307\u5357" }
      ]
    },
    fr: {
      title: "R\xC9SEAU MOBILE",
      summary: "Procurez-vous une carte SIM ou eSIM Telkomsel avant d\u2019embarquer pour les \xEEles.",
      content: "Seul Telkomsel offre une couverture fiable \xE0 Raja Ampat. Pr\xE9parez votre carte SIM ou eSIM avant de monter sur le bateau et t\xE9l\xE9chargez vos cartes hors ligne.",
      details: [
        { label: "Op\xE9rateur Fiable", value: "Telkomsel (SIM / eSIM)" },
        { label: "Conseil Pratique", value: "T\xE9l\xE9charger cartes hors ligne et guides PDF avant le d\xE9part" }
      ]
    },
    ru: {
      title: "\u041C\u041E\u0411\u0418\u041B\u042C\u041D\u0410\u042F \u0421\u0412\u042F\u0417\u042C",
      summary: "\u041A\u0443\u043F\u0438\u0442\u0435 SIM-\u043A\u0430\u0440\u0442\u0443 \u0438\u043B\u0438 eSIM Telkomsel \u0434\u043E \u043E\u0442\u043F\u043B\u044B\u0442\u0438\u044F \u043D\u0430 \u043E\u0441\u0442\u0440\u043E\u0432\u0430.",
      content: "\u0412 \u0420\u0430\u0434\u0436\u0430-\u0410\u043C\u043F\u0430\u0442 \u0441\u0442\u0430\u0431\u0438\u043B\u044C\u043D\u043E \u0440\u0430\u0431\u043E\u0442\u0430\u0435\u0442 \u0442\u043E\u043B\u044C\u043A\u043E \u043E\u043F\u0435\u0440\u0430\u0442\u043E\u0440 Telkomsel. \u041E\u0444\u043E\u0440\u043C\u0438\u0442\u0435 SIM \u0438\u043B\u0438 eSIM \u0434\u043E \u043F\u0435\u0440\u0435\u043F\u0440\u0430\u0432\u044B \u0438 \u0437\u0430\u0440\u0430\u043D\u0435\u0435 \u0441\u043A\u0430\u0447\u0430\u0439\u0442\u0435 \u043E\u0444\u043B\u0430\u0439\u043D-\u043A\u0430\u0440\u0442\u044B.",
      details: [
        { label: "\u041D\u0430\u0434\u0451\u0436\u043D\u044B\u0439 \u043E\u043F\u0435\u0440\u0430\u0442\u043E\u0440", value: "Telkomsel (SIM / eSIM)" },
        { label: "\u0421\u043E\u0432\u0435\u0442 \u043F\u0435\u0440\u0435\u0434 \u0432\u044B\u0435\u0437\u0434\u043E\u043C", value: "\u0421\u043A\u0430\u0447\u0430\u0439\u0442\u0435 \u043E\u0444\u043B\u0430\u0439\u043D-\u043A\u0430\u0440\u0442\u044B \u0438 PDF-\u0433\u0438\u0434 \u0437\u0430\u0440\u0430\u043D\u0435\u0435" }
      ]
    }
  },
  3: {
    en: {
      title: "FLIGHTS AND FERRIES",
      summary: "Sorong\u2013Waisai fast ferry schedule, official VIP & Economy fares, and port levies.",
      content: "Flights from Jakarta to Sorong usually depart overnight and land around 06:00 WIT. Aim to exit the airport by 08:00 at the latest to catch the morning ferry to Waisai. The fast ferry crossing takes roughly two hours.",
      details: [
        { label: "Sorong to Waisai", value: "09:00 WIT and 14:00 WIT" },
        { label: "Waisai to Sorong", value: "09:00 WIT and 14:00 WIT" },
        { label: "VIP Ticket", value: "IDR 300,000" },
        { label: "Foreign Economy", value: "IDR 200,000" },
        { label: "Domestic Outside Raja Ampat", value: "IDR 175,000" },
        { label: "Raja Ampat Resident ID", value: "IDR 125,000" },
        { label: "Sorong Port Levy", value: "IDR 12,000" },
        { label: "Waisai Port Levy", value: "IDR 5,000" }
      ]
    },
    it: {
      title: "VOLI E TRAGHETTI",
      summary: "Orari del traghetto veloce Sorong\u2013Waisai, tariffe ufficiali VIP ed Economy e tasse portuali.",
      content: "I voli da Giacarta a Sorong partono generalmente di notte e atterrano verso le 06:00 WIT. Cerca di uscire dall\u2019aeroporto entro le 08:00 per prendere il traghetto del mattino per Waisai (circa due ore di navigazione).",
      details: [
        { label: "Sorong verso Waisai", value: "09:00 WIT e 14:00 WIT" },
        { label: "Waisai verso Sorong", value: "09:00 WIT e 14:00 WIT" },
        { label: "Biglietto VIP", value: "300.000 IDR" },
        { label: "Stranieri Economy", value: "200.000 IDR" },
        { label: "Residenti Indonesia", value: "175.000 IDR" },
        { label: "Residenti Raja Ampat", value: "125.000 IDR" },
        { label: "Tassa Porto Sorong", value: "12.000 IDR" },
        { label: "Tassa Porto Waisai", value: "5.000 IDR" }
      ]
    },
    zh: {
      title: "\u822A\u73ED\u4E0E\u5FEB\u8247\u8239\u73ED",
      summary: "\u7D22\u9F99\u2013\u74E6\u4F0A\u8D5B\u5FEB\u8247\u6BCF\u65E5\u73ED\u6B21\u3001VIP \u4E0E\u7ECF\u6D4E\u8231\u5B98\u65B9\u7968\u4EF7\u53CA\u6E2F\u53E3\u8D39\u8BF4\u660E\u3002",
      content: "\u96C5\u52A0\u8FBE\u98DE\u5F80\u7D22\u9F99\u591A\u4E3A\u7EA2\u773C\u822A\u73ED\uFF0C\u7EA6\u6E05\u6668 06:00 WIT \u843D\u5730\u3002\u8BF7\u5C3D\u91CF\u5728 08:00 \u524D\u79BB\u5F00\u673A\u573A\u524D\u5F80\u7801\u5934\uFF0C\u4EE5\u4FBF\u8D76\u4E0A 09:00 \u524D\u5F80\u74E6\u4F0A\u8D5B\u7684\u65E9\u73ED\u5FEB\u8247\u3002\u822A\u7A0B\u7EA6\u4E24\u5C0F\u65F6\u3002",
      details: [
        { label: "\u7D22\u9F99 \u2192 \u74E6\u4F0A\u8D5B", value: "09:00 WIT \u4E0E 14:00 WIT" },
        { label: "\u74E6\u4F0A\u8D5B \u2192 \u7D22\u9F99", value: "09:00 WIT \u4E0E 14:00 WIT" },
        { label: "VIP \u8239\u7968", value: "IDR 300,000" },
        { label: "\u5916\u7C4D\u7ECF\u6D4E\u8231", value: "IDR 200,000" },
        { label: "\u5370\u5C3C\u5176\u4ED6\u5730\u533A\u56FD\u6C11", value: "IDR 175,000" },
        { label: "\u56DB\u738B\u7FA4\u5C9B\u672C\u5730\u5C45\u6C11", value: "IDR 125,000" },
        { label: "\u7D22\u9F99\u6E2F\u53E3\u7A0E", value: "IDR 12,000" },
        { label: "\u74E6\u4F0A\u8D5B\u6E2F\u53E3\u7A0E", value: "IDR 5,000" }
      ]
    },
    fr: {
      title: "VOLS ET FERRIES",
      summary: "Horaires du ferry rapide Sorong\u2013Waisai, tarifs officiels VIP & \xC9conomique et taxes portuaires.",
      content: "Les vols depuis Jakarta arrivent g\xE9n\xE9ralement \xE0 Sorong vers 06h00 WIT. Pr\xE9voyez de quitter l\u2019a\xE9roport au plus tard \xE0 08h00 pour embarquer sur le ferry du matin vers Waisai (environ deux heures de travers\xE9e).",
      details: [
        { label: "Sorong vers Waisai", value: "09h00 WIT et 14h00 WIT" },
        { label: "Waisai vers Sorong", value: "09h00 WIT et 14h00 WIT" },
        { label: "Billet VIP", value: "300 000 IDR" },
        { label: "\xC9trangers \xC9conomique", value: "200 000 IDR" },
        { label: "Indon\xE9siens hors Raja Ampat", value: "175 000 IDR" },
        { label: "R\xE9sidents Raja Ampat", value: "125 000 IDR" },
        { label: "Taxe Port de Sorong", value: "12 000 IDR" },
        { label: "Taxe Port de Waisai", value: "5 000 IDR" }
      ]
    },
    ru: {
      title: "\u041F\u0415\u0420\u0415\u041B\u0401\u0422\u042B \u0418 \u041F\u0410\u0420\u041E\u041C\u042B",
      summary: "\u0420\u0430\u0441\u043F\u0438\u0441\u0430\u043D\u0438\u0435 \u0441\u043A\u043E\u0440\u043E\u0441\u0442\u043D\u043E\u0433\u043E \u043F\u0430\u0440\u043E\u043C\u0430 \u0421\u043E\u0440\u043E\u043D\u0433\u2013\u0412\u0430\u0438\u0441\u0430\u0438, \u043E\u0444\u0438\u0446\u0438\u0430\u043B\u044C\u043D\u044B\u0435 \u0442\u0430\u0440\u0438\u0444\u044B VIP/\u042D\u043A\u043E\u043D\u043E\u043C \u0438 \u043F\u043E\u0440\u0442\u043E\u0432\u044B\u0435 \u0441\u0431\u043E\u0440\u044B.",
      content: "\u041D\u043E\u0447\u043D\u044B\u0435 \u0440\u0435\u0439\u0441\u044B \u0438\u0437 \u0414\u0436\u0430\u043A\u0430\u0440\u0442\u044B \u043F\u0440\u0438\u043B\u0435\u0442\u0430\u044E\u0442 \u0432 \u0421\u043E\u0440\u043E\u043D\u0433 \u043E\u043A\u043E\u043B\u043E 06:00 WIT. \u041F\u043E\u0441\u0442\u0430\u0440\u0430\u0439\u0442\u0435\u0441\u044C \u0432\u044B\u0435\u0445\u0430\u0442\u044C \u0438\u0437 \u0430\u044D\u0440\u043E\u043F\u043E\u0440\u0442\u0430 \u043D\u0435 \u043F\u043E\u0437\u0434\u043D\u0435\u0435 08:00, \u0447\u0442\u043E\u0431\u044B \u0443\u0441\u043F\u0435\u0442\u044C \u043D\u0430 \u0443\u0442\u0440\u0435\u043D\u043D\u0438\u0439 \u043F\u0430\u0440\u043E\u043C \u0432 \u0412\u0430\u0438\u0441\u0430\u0438 (\u0432 \u043F\u0443\u0442\u0438 \u043E\u043A\u043E\u043B\u043E 2 \u0447\u0430\u0441\u043E\u0432).",
      details: [
        { label: "\u0421\u043E\u0440\u043E\u043D\u0433 \u2192 \u0412\u0430\u0438\u0441\u0430\u0438", value: "09:00 WIT \u0438 14:00 WIT" },
        { label: "\u0412\u0430\u0438\u0441\u0430\u0438 \u2192 \u0421\u043E\u0440\u043E\u043D\u0433", value: "09:00 WIT \u0438 14:00 WIT" },
        { label: "\u0411\u0438\u043B\u0435\u0442 VIP", value: "300 000 IDR" },
        { label: "\u0418\u043D\u043E\u0441\u0442\u0440\u0430\u043D\u0446\u044B \u042D\u043A\u043E\u043D\u043E\u043C", value: "200 000 IDR" },
        { label: "\u0413\u0440\u0430\u0436\u0434\u0430\u043D\u0435 \u0418\u043D\u0434\u043E\u043D\u0435\u0437\u0438\u0438", value: "175 000 IDR" },
        { label: "\u0416\u0438\u0442\u0435\u043B\u0438 \u0420\u0430\u0434\u0436\u0430-\u0410\u043C\u043F\u0430\u0442", value: "125 000 IDR" },
        { label: "\u0421\u0431\u043E\u0440 \u043F\u043E\u0440\u0442\u0430 \u0421\u043E\u0440\u043E\u043D\u0433", value: "12 000 IDR" },
        { label: "\u0421\u0431\u043E\u0440 \u043F\u043E\u0440\u0442\u0430 \u0412\u0430\u0438\u0441\u0430\u0438", value: "5 000 IDR" }
      ]
    }
  },
  4: {
    en: {
      title: "TOURISM CONSERVATION LEVY",
      summary: "Regional tourism levy is registered and paid online at sipari-rajaampat.id before arrival.",
      content: "The regional tourism fee is IDR 1,000,000 (~\u20AC51) per international visitor and IDR 300,000 for Indonesian citizens. Children under 12 are free. Register and pay online at sipari-rajaampat.id prior to arrival.",
      details: [
        { label: "International Visitors", value: "IDR 1,000,000 / person" },
        { label: "Indonesian Citizens", value: "IDR 300,000 / person" },
        { label: "Children under 12", value: "Free of charge" },
        { label: "Official Portal", value: "sipari-rajaampat.id" }
      ]
    },
    it: {
      title: "TASSA TURISTICA REGIONALE",
      summary: "Il contributo turistico va registrato e pagato online su sipari-rajaampat.id prima dell\u2019arrivo.",
      content: "La tassa turistica ammonta a 1.000.000 IDR (circa 51 \u20AC) per i visitatori internazionali e 300.000 IDR per i cittadini indonesiani. I minori di 12 anni non pagano. Registrati online su sipari-rajaampat.id prima di arrivare.",
      details: [
        { label: "Visitatori Internazionali", value: "1.000.000 IDR / persona" },
        { label: "Cittadini Indonesiani", value: "300.000 IDR / persona" },
        { label: "Minori di 12 anni", value: "Gratuito" },
        { label: "Portale Ufficiale", value: "sipari-rajaampat.id" }
      ]
    },
    zh: {
      title: "\u65C5\u6E38\u4FDD\u80B2\u89C4\u8D39",
      summary: "\u5730\u65B9\u65C5\u6E38\u89C4\u8D39\u8BF7\u5728\u62B5\u8FBE\u524D\u4E8E\u5B98\u65B9\u95E8\u6237 sipari-rajaampat.id \u5728\u7EBF\u767B\u8BB0\u7F34\u7EB3\u3002",
      content: "\u5916\u7C4D\u6E38\u5BA2\u65C5\u6E38\u89C4\u8D39\u4E3A\u6BCF\u4EBA IDR 1,000,000\uFF08\u7EA6 \u20AC51\uFF09\uFF0C\u5370\u5C3C\u56FD\u6C11\u4E3A IDR 300,000\uFF0C12 \u5C81\u4EE5\u4E0B\u513F\u7AE5\u514D\u8D39\u3002\u8BF7\u5728\u51FA\u53D1\u62B5\u8FBE\u524D\u901A\u8FC7 sipari-rajaampat.id \u7EBF\u4E0A\u5B8C\u6210\u767B\u8BB0\u7F34\u8D39\u3002",
      details: [
        { label: "\u5916\u7C4D\u6E38\u5BA2", value: "IDR 1,000,000 / \u4EBA" },
        { label: "\u5370\u5C3C\u516C\u6C11", value: "IDR 300,000 / \u4EBA" },
        { label: "12 \u5C81\u4EE5\u4E0B\u513F\u7AE5", value: "\u514D\u8D39" },
        { label: "\u5B98\u65B9\u95E8\u6237\u7F51\u7AD9", value: "sipari-rajaampat.id" }
      ]
    },
    fr: {
      title: "REDEVANCE TOURISTIQUE",
      summary: "La taxe touristique r\xE9gionale se r\xE8gle en ligne sur sipari-rajaampat.id avant votre arriv\xE9e.",
      content: "La redevance touristique est de 1 000 000 IDR (env. 51 \u20AC) par visiteur \xE9tranger et 300 000 IDR pour les citoyens indon\xE9siens. Gratuit pour les moins de 12 ans. Inscription et paiement sur sipari-rajaampat.id avant le voyage.",
      details: [
        { label: "Visiteurs \xC9trangers", value: "1 000 000 IDR / pers." },
        { label: "Citoyens Indon\xE9siens", value: "300 000 IDR / pers." },
        { label: "Moins de 12 ans", value: "Gratuit" },
        { label: "Portail Officiel", value: "sipari-rajaampat.id" }
      ]
    },
    ru: {
      title: "\u0422\u0423\u0420\u0418\u0421\u0422\u0418\u0427\u0415\u0421\u041A\u0418\u0419 \u0421\u0411\u041E\u0420",
      summary: "\u0420\u0435\u0433\u0438\u043E\u043D\u0430\u043B\u044C\u043D\u044B\u0439 \u0442\u0443\u0440\u0438\u0441\u0442\u0438\u0447\u0435\u0441\u043A\u0438\u0439 \u0441\u0431\u043E\u0440 \u043E\u043F\u043B\u0430\u0447\u0438\u0432\u0430\u0435\u0442\u0441\u044F \u043E\u043D\u043B\u0430\u0439\u043D \u043D\u0430 sipari-rajaampat.id \u0434\u043E \u043F\u0440\u0438\u043B\u0451\u0442\u0430.",
      content: "\u0420\u0430\u0437\u043C\u0435\u0440 \u0442\u0443\u0440\u0438\u0441\u0442\u0438\u0447\u0435\u0441\u043A\u043E\u0433\u043E \u0441\u0431\u043E\u0440\u0430 \u0441\u043E\u0441\u0442\u0430\u0432\u043B\u044F\u0435\u0442 1 000 000 IDR (~51 \u20AC) \u0434\u043B\u044F \u0438\u043D\u043E\u0441\u0442\u0440\u0430\u043D\u043D\u044B\u0445 \u0442\u0443\u0440\u0438\u0441\u0442\u043E\u0432 \u0438 300 000 IDR \u0434\u043B\u044F \u0433\u0440\u0430\u0436\u0434\u0430\u043D \u0418\u043D\u0434\u043E\u043D\u0435\u0437\u0438\u0438. \u0414\u0435\u0442\u044F\u043C \u0434\u043E 12 \u043B\u0435\u0442 \u2014 \u0431\u0435\u0441\u043F\u043B\u0430\u0442\u043D\u043E. \u041E\u043F\u043B\u0430\u0442\u0430 \u043E\u043D\u043B\u0430\u0439\u043D \u043D\u0430 sipari-rajaampat.id \u0434\u043E \u043F\u043E\u0435\u0437\u0434\u043A\u0438.",
      details: [
        { label: "\u0418\u043D\u043E\u0441\u0442\u0440\u0430\u043D\u043D\u044B\u0435 \u0442\u0443\u0440\u0438\u0441\u0442\u044B", value: "1 000 000 IDR / \u0447\u0435\u043B." },
        { label: "\u0413\u0440\u0430\u0436\u0434\u0430\u043D\u0435 \u0418\u043D\u0434\u043E\u043D\u0435\u0437\u0438\u0438", value: "300 000 IDR / \u0447\u0435\u043B." },
        { label: "\u0414\u0435\u0442\u0438 \u0434\u043E 12 \u043B\u0435\u0442", value: "\u0411\u0435\u0441\u043F\u043B\u0430\u0442\u043D\u043E" },
        { label: "\u041E\u0444\u0438\u0446\u0438\u0430\u043B\u044C\u043D\u044B\u0439 \u043F\u043E\u0440\u0442\u0430\u043B", value: "sipari-rajaampat.id" }
      ]
    }
  }
};
var ARTICLE_CATEGORY_SEED = {
  1: {
    en: { name: "Travel Guides" },
    it: { name: "Guide di Viaggio" },
    zh: { name: "\u51FA\u884C\u6307\u5357" },
    fr: { name: "Guides de Voyage" },
    ru: { name: "\u041F\u0443\u0442\u0435\u0432\u043E\u0434\u0438\u0442\u0435\u043B\u0438" }
  },
  2: {
    en: { name: "Field Dispatches" },
    it: { name: "Dal Campo" },
    zh: { name: "\u5B9E\u5730\u8D44\u8BAF" },
    fr: { name: "Carnets de Terrain" },
    ru: { name: "\u041D\u043E\u0432\u043E\u0441\u0442\u0438 \u0441 \u043E\u0441\u0442\u0440\u043E\u0432\u043E\u0432" }
  },
  3: {
    en: { name: "Conservation & Culture" },
    it: { name: "Conservazione e Cultura" },
    zh: { name: "\u751F\u6001\u4FDD\u62A4\u4E0E\u6587\u5316" },
    fr: { name: "Conservation & Culture" },
    ru: { name: "\u041E\u0445\u0440\u0430\u043D\u0430 \u043F\u0440\u0438\u0440\u043E\u0434\u044B \u0438 \u043A\u0443\u043B\u044C\u0442\u0443\u0440\u0430" }
  }
};
var ARTICLE_SEED = {
  1: {
    en: {
      title: "Understanding Raja Ampat\u2019s Two Official Visitor Fees Without Confusion at the Harbor",
      category_name: "Travel Guides",
      excerpt: "Many travelers wonder if fees are charged twice at Sorong and Waisai. Here is the difference between the Sipari levy and the BLUD conservation card.",
      content: `<p>Upon arriving at Sorong or Waisai Harbor, international and domestic visitors frequently ask about the difference between the regional tourism levy and the marine conservation entry card (BLUD).</p>
<h3>1. Regional Tourism Levy (Sipari)</h3>
<p>Managed by the local government through the official portal <strong>sipari-rajaampat.id</strong>. Payment can be completed online before you fly into Sorong.</p>
<h3>2. Marine Conservation Park Card (BLUD)</h3>
<p>This physical lanyard card is issued by UPTD BLUD Kawasan Konservasi Perairan Raja Ampat at Sorong Harbor or Waisai office to fund sea patrols and reef protection.</p>
<p>Through Travelerspapua, both components are itemized transparently from the start so there are zero surprise costs at the jetty.</p>`,
      tags: ["Tourism Levy", "BLUD Card", "Sorong Harbor"]
    },
    it: {
      title: "Capire le Due Tasse Ufficiali di Raja Ampat Senza Confusione al Porto",
      category_name: "Guide di Viaggio",
      excerpt: "Molti viaggiatori pensano ci sia un doppio pagamento tra Sorong e Waisai. Ecco la differenza tra tassa Sipari e carta BLUD.",
      content: `<p>All\u2019arrivo al porto di Sorong o Waisai, molti ospiti chiedono la differenza tra la tassa turistica regionale e la carta d\u2019ingresso all\u2019area marina protetta (BLUD).</p>
<h3>1. Tassa Turistica Regionale (Sipari)</h3>
<p>Gestita dal governo locale tramite il portale ufficiale <strong>sipari-rajaampat.id</strong>. Il pagamento pu\xF2 essere effettuato online prima del volo per Sorong.</p>
<h3>2. Carta di Conservazione Marina (BLUD)</h3>
<p>Questa tessera fisica viene rilasciata dall\u2019ente BLUD di Raja Ampat allo sportello del porto di Sorong o a Waisai per sostenere il pattugliamento e la tutela della barriera corallina.</p>
<p>Con Travelerspapua entrambe le voci sono indicate chiaramente fin dall\u2019inizio senza sorprese al molo.</p>`,
      tags: ["Tassa Turistica", "Carta BLUD", "Porto di Sorong"]
    },
    zh: {
      title: "\u4E00\u6B21\u770B\u61C2\u56DB\u738B\u7FA4\u5C9B\u4E24\u9879\u5B98\u65B9\u6536\u8D39\uFF1A\u7801\u5934\u4E0D\u82B1\u51A4\u6789\u94B1",
      category_name: "\u51FA\u884C\u6307\u5357",
      excerpt: "\u8BB8\u591A\u6E38\u5BA2\u62B5\u8FBE\u7D22\u9F99\u548C\u74E6\u4F0A\u8D5B\u65F6\u8BEF\u4EE5\u4E3A\u9700\u8981\u91CD\u590D\u7F34\u8D39\u3002\u672C\u6587\u4E3A\u60A8\u8BB2\u6E05 Sipari \u65C5\u6E38\u7A0E\u4E0E BLUD \u4FDD\u80B2\u5361\u7684\u533A\u522B\u3002",
      content: `<p>\u62B5\u8FBE\u7D22\u9F99\u6216\u74E6\u4F0A\u8D5B\u7801\u5934\u65F6\uFF0C\u6D77\u5185\u5916\u6E38\u5BA2\u5E38\u5E38\u7591\u60D1\u5730\u65B9\u65C5\u6E38\u89C4\u8D39\u4E0E\u6D77\u6D0B\u4FDD\u62A4\u533A\u95E8\u7968\u5361\uFF08BLUD\uFF09\u7A76\u7ADF\u6709\u4EC0\u4E48\u533A\u522B\u3002</p>
<h3>1. \u5730\u65B9\u65C5\u6E38\u89C4\u8D39\uFF08Sipari\uFF09</h3>
<p>\u7531\u56DB\u738B\u7FA4\u5C9B\u5730\u65B9\u653F\u5E9C\u901A\u8FC7\u5B98\u7F51 <strong>sipari-rajaampat.id</strong> \u7BA1\u7406\uFF0C\u60A8\u53EF\u5728\u98DE\u5F80\u7D22\u9F99\u524D\u5728\u7EBF\u5B8C\u6210\u7F34\u8D39\u767B\u8BB0\u3002</p>
<h3>2. \u6D77\u6D0B\u4FDD\u62A4\u533A\u4FDD\u80B2\u5361\uFF08BLUD\uFF09</h3>
<p>\u8FD9\u5F20\u6302\u7EF3\u5B9E\u4F53\u5361\u7531\u6D77\u6D0B\u4FDD\u62A4\u533A\u7BA1\u7406\u673A\u6784\u5728\u7D22\u9F99\u7801\u5934\u7A97\u53E3\u6216\u74E6\u4F0A\u8D5B\u529E\u516C\u5BA4\u53D1\u653E\uFF0C\u7528\u4E8E\u6D77\u57DF\u5DE1\u903B\u4E0E\u73CA\u745A\u751F\u6001\u4FEE\u590D\u3002</p>
<p>\u901A\u8FC7 Travelerspapua\uFF0C\u8FD9\u4E24\u9879\u5B98\u65B9\u8D39\u7528\u81EA\u59CB\u81F3\u7EC8\u90FD\u4F1A\u900F\u660E\u5217\u51FA\uFF0C\u7EDD\u4E0D\u4F1A\u5728\u7801\u5934\u4E34\u65F6\u589E\u52A0\u9690\u6027\u5F00\u652F\u3002</p>`,
      tags: ["\u65C5\u6E38\u89C4\u8D39", "BLUD \u5361", "\u7D22\u9F99\u7801\u5934"]
    },
    fr: {
      title: "Comprendre les Deux Taxes Officielles de Raja Ampat Sans Confusion au Port",
      category_name: "Guides de Voyage",
      excerpt: "De nombreux voyageurs pensent payer deux fois entre Sorong et Waisai. Voici la diff\xE9rence entre la taxe Sipari et la carte BLUD.",
      content: `<p>En arrivant au port de Sorong ou de Waisai, les voyageurs demandent souvent la diff\xE9rence entre la redevance touristique r\xE9gionale et la carte d\u2019acc\xE8s \xE0 la zone marine prot\xE9g\xE9e (BLUD).</p>
<h3>1. Redevance Touristique R\xE9gionale (Sipari)</h3>
<p>G\xE9r\xE9e par le gouvernement local via le portail officiel <strong>sipari-rajaampat.id</strong>, elle peut \xEAtre r\xE9gl\xE9e en ligne avant votre vol pour Sorong.</p>
<h3>2. Carte de Conservation Marine (BLUD)</h3>
<p>Cette carte physique est d\xE9livr\xE9e au guichet BLUD du port de Sorong ou \xE0 Waisai afin de financer les patrouilles marines et la pr\xE9servation des r\xE9cifs.</p>
<p>Avec Travelerspapua, ces deux postes sont pr\xE9sent\xE9s s\xE9par\xE9ment d\xE8s le d\xE9part pour \xE9viter toute surprise \xE0 l\u2019embarcad\xE8re.</p>`,
      tags: ["Taxe Touristique", "Carte BLUD", "Port de Sorong"]
    },
    ru: {
      title: "\u041A\u0430\u043A \u0440\u0430\u0437\u043E\u0431\u0440\u0430\u0442\u044C\u0441\u044F \u0432 \u0434\u0432\u0443\u0445 \u043E\u0444\u0438\u0446\u0438\u0430\u043B\u044C\u043D\u044B\u0445 \u0441\u0431\u043E\u0440\u0430\u0445 \u0420\u0430\u0434\u0436\u0430-\u0410\u043C\u043F\u0430\u0442 \u0431\u0435\u0437 \u043F\u0443\u0442\u0430\u043D\u0438\u0446\u044B \u0432 \u043F\u043E\u0440\u0442\u0443",
      category_name: "\u041F\u0443\u0442\u0435\u0432\u043E\u0434\u0438\u0442\u0435\u043B\u0438",
      excerpt: "\u041C\u043D\u043E\u0433\u0438\u0435 \u0442\u0443\u0440\u0438\u0441\u0442\u044B \u043F\u0443\u0442\u0430\u044E\u0442 \u0440\u0435\u0433\u0438\u043E\u043D\u0430\u043B\u044C\u043D\u044B\u0439 \u0441\u0431\u043E\u0440 Sipari \u0438 \u043F\u0440\u0438\u0440\u043E\u0434\u043E\u043E\u0445\u0440\u0430\u043D\u043D\u0443\u044E \u043A\u0430\u0440\u0442\u0443 BLUD. \u041E\u0431\u044A\u044F\u0441\u043D\u044F\u0435\u043C \u0440\u0430\u0437\u043D\u0438\u0446\u0443 \u0438 \u043F\u043E\u0440\u044F\u0434\u043E\u043A \u043E\u043F\u043B\u0430\u0442\u044B.",
      content: `<p>\u041F\u043E \u043F\u0440\u0438\u0431\u044B\u0442\u0438\u0438 \u0432 \u043F\u043E\u0440\u0442 \u0421\u043E\u0440\u043E\u043D\u0433\u0430 \u0438\u043B\u0438 \u0412\u0430\u0438\u0441\u0430\u0438 \u0442\u0443\u0440\u0438\u0441\u0442\u044B \u0447\u0430\u0441\u0442\u043E \u0441\u043F\u0440\u0430\u0448\u0438\u0432\u0430\u044E\u0442 \u043E \u0440\u0430\u0437\u043D\u0438\u0446\u0435 \u043C\u0435\u0436\u0434\u0443 \u0440\u0435\u0433\u0438\u043E\u043D\u0430\u043B\u044C\u043D\u044B\u043C \u0442\u0443\u0440\u0438\u0441\u0442\u0438\u0447\u0435\u0441\u043A\u0438\u043C \u0441\u0431\u043E\u0440\u043E\u043C \u0438 \u043A\u0430\u0440\u0442\u043E\u0439 \u043C\u043E\u0440\u0441\u043A\u043E\u0433\u043E \u0437\u0430\u043F\u043E\u0432\u0435\u0434\u043D\u0438\u043A\u0430 (BLUD).</p>
<h3>1. \u0420\u0435\u0433\u0438\u043E\u043D\u0430\u043B\u044C\u043D\u044B\u0439 \u0442\u0443\u0440\u0438\u0441\u0442\u0438\u0447\u0435\u0441\u043A\u0438\u0439 \u0441\u0431\u043E\u0440 (Sipari)</h3>
<p>\u0410\u0434\u043C\u0438\u043D\u0438\u0441\u0442\u0440\u0438\u0440\u0443\u0435\u0442\u0441\u044F \u043C\u0435\u0441\u0442\u043D\u044B\u043C\u0438 \u0432\u043B\u0430\u0441\u0442\u044F\u043C\u0438 \u0447\u0435\u0440\u0435\u0437 \u043E\u0444\u0438\u0446\u0438\u0430\u043B\u044C\u043D\u044B\u0439 \u043F\u043E\u0440\u0442\u0430\u043B <strong>sipari-rajaampat.id</strong>. \u041E\u043F\u043B\u0430\u0442\u0438\u0442\u044C \u043C\u043E\u0436\u043D\u043E \u043E\u043D\u043B\u0430\u0439\u043D \u0435\u0449\u0451 \u0434\u043E \u0432\u044B\u043B\u0435\u0442\u0430 \u0432 \u0421\u043E\u0440\u043E\u043D\u0433.</p>
<h3>2. \u041A\u0430\u0440\u0442\u0430 \u043C\u043E\u0440\u0441\u043A\u043E\u0433\u043E \u0437\u0430\u043F\u043E\u0432\u0435\u0434\u043D\u0438\u043A\u0430 (BLUD)</h3>
<p>\u041F\u043B\u0430\u0441\u0442\u0438\u043A\u043E\u0432\u0430\u044F \u043A\u0430\u0440\u0442\u0430 \u043D\u0430 \u043B\u0435\u043D\u0442\u0435 \u0432\u044B\u0434\u0430\u0451\u0442\u0441\u044F \u0441\u043B\u0443\u0436\u0431\u043E\u0439 BLUD \u0432 \u043A\u0430\u0441\u0441\u0435 \u043F\u043E\u0440\u0442\u0430 \u0421\u043E\u0440\u043E\u043D\u0433\u0430 \u0438\u043B\u0438 \u0432 \u043E\u0444\u0438\u0441\u0435 \u0412\u0430\u0438\u0441\u0430\u0438 \u0438 \u0438\u0434\u0451\u0442 \u043D\u0430 \u043F\u0430\u0442\u0440\u0443\u043B\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u0435 \u043C\u043E\u0440\u044F \u0438 \u0437\u0430\u0449\u0438\u0442\u0443 \u043A\u043E\u0440\u0430\u043B\u043B\u043E\u0432.</p>
<p>\u0412 Travelerspapua \u043E\u0431\u0430 \u0441\u0431\u043E\u0440\u0430 \u0443\u043A\u0430\u0437\u0430\u043D\u044B \u043E\u0442\u0434\u0435\u043B\u044C\u043D\u043E \u0438 \u043F\u0440\u043E\u0437\u0440\u0430\u0447\u043D\u043E \u0441 \u0441\u0430\u043C\u043E\u0433\u043E \u043D\u0430\u0447\u0430\u043B\u0430 \u043F\u043B\u0430\u043D\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u044F.</p>`,
      tags: ["\u0421\u0431\u043E\u0440\u044B", "\u041A\u0430\u0440\u0442\u0430 BLUD", "\u041F\u043E\u0440\u0442 \u0421\u043E\u0440\u043E\u043D\u0433"]
    }
  },
  2: {
    en: {
      title: "Discovering the Sasi Standard: How Indigenous Custom Protects Dampier Strait Reefs",
      category_name: "Conservation & Culture",
      excerpt: "Across Raja Ampat villages, hospitality standards work hand in hand with traditional Sasi marine stewardship.",
      content: `<p>Whenever the DAMPIER team visits homestays in Yenbeser, Sawinggrai, or Arborek, we inspect far more than clean bedrooms and freshwater supply.</p>
<p>We also sit with local hosts to review <strong>Sasi</strong>\u2014a traditional seasonal closure protecting specific marine life so reef ecosystems recover naturally.</p>
<p>Booking directly with verified local hosts keeps core revenue inside the village and strengthens family-led hospitality across Papua.</p>`,
      tags: ["Sasi Standard", "Conservation", "Local Partners"]
    },
    it: {
      title: "Conoscere lo Standard Sasi: Come la Tradizione Locale Protegge i Reef di Dampier",
      category_name: "Conservazione e Cultura",
      excerpt: "Nei villaggi di Raja Ampat l\u2019ospitalit\xE0 cammina insieme alla legge tradizionale Sasi per tutelare pesci e coralli.",
      content: `<p>Ogni volta che il team DAMPIER visita gli homestay a Yenbeser, Sawinggrai o Arborek, non controlla soltanto la pulizia delle stanze e l\u2019acqua dolce.</p>
<p>Parliamo direttamente con i proprietari della pratica del <strong>Sasi</strong>: il divieto tradizionale temporaneo di prelievo marino per permettere alla barriera corallina di rigenerarsi naturalmente.</p>
<p>Prenotando tramite partner locali verificati, il valore economico resta nel villaggio a sostegno delle famiglie papuane.</p>`,
      tags: ["Sasi", "Conservazione", "Partner Locali"]
    },
    zh: {
      title: "\u8D70\u8FDB Sasi \u6807\u51C6\uFF1A\u5F53\u5730\u4F20\u7EDF\u4E60\u4FD7\u5982\u4F55\u5B88\u62A4\u4E39\u76AE\u5C14\u6D77\u5CE1\u73CA\u745A\u7901",
      category_name: "\u751F\u6001\u4FDD\u62A4\u4E0E\u6587\u5316",
      excerpt: "\u5728\u56DB\u738B\u7FA4\u5C9B\u5404\u4E2A\u6751\u843D\uFF0C\u5F85\u5BA2\u6807\u51C6\u4E0E\u5B88\u62A4\u9C7C\u7FA4\u548C\u73CA\u745A\u7684\u4F20\u7EDF Sasi \u62A4\u6D77\u4E60\u4FD7\u5BC6\u4E0D\u53EF\u5206\u3002",
      content: `<p>\u6BCF\u6B21 DAMPIER \u56E2\u961F\u5B9E\u5730\u63A2\u8BBF\u5EF6\u8D1D\u585E\u5C14\u3001\u8428\u6E29\u683C\u83B1\u6216\u963F\u535A\u96F7\u514B\u6751\u7684\u6C11\u5BBF\u65F6\uFF0C\u6211\u4EEC\u4E0D\u4EC5\u68C0\u67E5\u5BA2\u623F\u6574\u6D01\u5EA6\u548C\u6DE1\u6C34\u4F9B\u5E94\u3002</p>
<p>\u6211\u4EEC\u8FD8\u4F1A\u4E0E\u5F53\u5730\u7ECF\u8425\u8005\u6DF1\u5165\u4EA4\u6D41 <strong>Sasi</strong> \u4F20\u7EDF\u2014\u2014\u4E00\u9879\u5B9A\u671F\u7981\u6B62\u6355\u635E\u7279\u5B9A\u6D77\u6D0B\u751F\u7269\u7684\u4E60\u4FD7\uFF0C\u8BA9\u73CA\u745A\u7901\u751F\u6001\u7CFB\u7EDF\u5F97\u4EE5\u81EA\u7136\u4F11\u517B\u751F\u606F\u3002</p>
<p>\u76F4\u63A5\u5411\u7ECF\u8FC7\u8BA4\u8BC1\u7684\u5F53\u5730\u5546\u6237\u9884\u8BA2\uFF0C\u80FD\u8BA9\u4E3B\u8981\u6536\u5165\u7559\u5728\u6751\u5E84\uFF0C\u652F\u6301\u5DF4\u5E03\u4E9A\u5BB6\u5EAD\u7684\u53EF\u6301\u7EED\u53D1\u5C55\u3002</p>`,
      tags: ["Sasi \u6807\u51C6", "\u6D77\u6D0B\u4FDD\u80B2", "\u5F53\u5730\u4F19\u4F34"]
    },
    fr: {
      title: "D\xE9couvrir le Standard Sasi : Comment la Coutume Locale Prot\xE8ge les R\xE9cifs de Dampier",
      category_name: "Conservation & Culture",
      excerpt: "Dans les villages de Raja Ampat, l\u2019hospitalit\xE9 va de pair avec la tradition coutumi\xE8re Sasi qui prot\xE8ge la faune marine.",
      content: `<p>Chaque fois que notre \xE9quipe DAMPIER visite un homestay \xE0 Yenbeser, Sawinggrai ou Arborek, nous ne v\xE9rifions pas uniquement la propret\xE9 des chambres et l\u2019eau douce.</p>
<p>Nous \xE9changeons aussi avec les h\xF4tes sur le <strong>Sasi</strong>, une interdiction coutumi\xE8re temporaire de pr\xE9l\xE8vement permettant aux r\xE9cifs de se r\xE9g\xE9n\xE9rer naturellement.</p>
<p>En r\xE9servant aupr\xE8s de partenaires locaux v\xE9rifi\xE9s, les revenus restent dans les villages papous.</p>`,
      tags: ["Sasi", "Conservation", "Partenaires Locaux"]
    },
    ru: {
      title: "\u0421\u0442\u0430\u043D\u0434\u0430\u0440\u0442 \u0421\u0430\u0441\u0438: \u043A\u0430\u043A \u043C\u0435\u0441\u0442\u043D\u044B\u0435 \u0442\u0440\u0430\u0434\u0438\u0446\u0438\u0438 \u0431\u0435\u0440\u0435\u0433\u0443\u0442 \u043A\u043E\u0440\u0430\u043B\u043B\u043E\u0432\u044B\u0435 \u0440\u0438\u0444\u044B \u043F\u0440\u043E\u043B\u0438\u0432\u0430 \u0414\u0430\u043C\u043F\u0438\u0440",
      category_name: "\u041E\u0445\u0440\u0430\u043D\u0430 \u043F\u0440\u0438\u0440\u043E\u0434\u044B \u0438 \u043A\u0443\u043B\u044C\u0442\u0443\u0440\u0430",
      excerpt: "\u0412 \u0434\u0435\u0440\u0435\u0432\u043D\u044F\u0445 \u0420\u0430\u0434\u0436\u0430-\u0410\u043C\u043F\u0430\u0442 \u0441\u0442\u0430\u043D\u0434\u0430\u0440\u0442\u044B \u0433\u043E\u0441\u0442\u0435\u043F\u0440\u0438\u0438\u043C\u0441\u0442\u0432\u0430 \u0441\u043E\u0447\u0435\u0442\u0430\u044E\u0442\u0441\u044F \u0441 \u0434\u0440\u0435\u0432\u043D\u0435\u0439 \u0442\u0440\u0430\u0434\u0438\u0446\u0438\u0435\u0439 \u0421\u0430\u0441\u0438, \u0437\u0430\u0449\u0438\u0449\u0430\u044E\u0449\u0435\u0439 \u043C\u043E\u0440\u0435 \u0438 \u043A\u043E\u0440\u0430\u043B\u043B\u044B.",
      content: `<p>\u041F\u043E\u0441\u0435\u0449\u0430\u044F \u0445\u043E\u0443\u043C\u0441\u0442\u0435\u0438 \u0432 \u0419\u0435\u043D\u0431\u0435\u0441\u0435\u0440\u0435, \u0421\u0430\u0432\u0438\u043D\u0433\u0440\u0430\u0435 \u0438\u043B\u0438 \u0410\u0440\u0431\u043E\u0440\u0435\u043A\u0435, \u043A\u043E\u043C\u0430\u043D\u0434\u0430 DAMPIER \u043F\u0440\u043E\u0432\u0435\u0440\u044F\u0435\u0442 \u043D\u0435 \u0442\u043E\u043B\u044C\u043A\u043E \u0447\u0438\u0441\u0442\u043E\u0442\u0443 \u043A\u043E\u043C\u043D\u0430\u0442 \u0438 \u0437\u0430\u043F\u0430\u0441 \u043F\u0440\u0435\u0441\u043D\u043E\u0439 \u0432\u043E\u0434\u044B.</p>
<p>\u041C\u044B \u0442\u0430\u043A\u0436\u0435 \u043E\u0431\u0441\u0443\u0436\u0434\u0430\u0435\u043C \u0441 \u0445\u043E\u0437\u044F\u0435\u0432\u0430\u043C\u0438 \u0442\u0440\u0430\u0434\u0438\u0446\u0438\u044E <strong>\u0421\u0430\u0441\u0438</strong> \u2014 \u0432\u0440\u0435\u043C\u0435\u043D\u043D\u044B\u0439 \u043E\u0431\u0449\u0438\u043D\u043D\u044B\u0439 \u0437\u0430\u043F\u0440\u0435\u0442 \u043D\u0430 \u0434\u043E\u0431\u044B\u0447\u0443 \u043C\u043E\u0440\u0441\u043A\u0438\u0445 \u0432\u0438\u0434\u043E\u0432 \u0434\u043B\u044F \u0435\u0441\u0442\u0435\u0441\u0442\u0432\u0435\u043D\u043D\u043E\u0433\u043E \u0432\u043E\u0441\u0441\u0442\u0430\u043D\u043E\u0432\u043B\u0435\u043D\u0438\u044F \u0440\u0438\u0444\u043E\u0432.</p>
<p>\u0411\u0440\u043E\u043D\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u0435 \u043D\u0430\u043F\u0440\u044F\u043C\u0443\u044E \u0443 \u043F\u0440\u043E\u0432\u0435\u0440\u0435\u043D\u043D\u044B\u0445 \u043C\u0435\u0441\u0442\u043D\u044B\u0445 \u0445\u043E\u0437\u044F\u0435\u0432 \u043E\u0441\u0442\u0430\u0432\u043B\u044F\u0435\u0442 \u043E\u0441\u043D\u043E\u0432\u043D\u043E\u0439 \u0434\u043E\u0445\u043E\u0434 \u0432 \u0441\u0435\u043C\u044C\u044F\u0445 \u041F\u0430\u043F\u0443\u0430.</p>`,
      tags: ["\u0421\u0430\u0441\u0438", "\u042D\u043A\u043E\u043B\u043E\u0433\u0438\u044F", "\u041C\u0435\u0441\u0442\u043D\u044B\u0435 \u043F\u0430\u0440\u0442\u043D\u0451\u0440\u044B"]
    }
  },
  3: {
    en: {
      title: "Night Flight Timing to Sorong So You Never Miss the 09:00 WIT Morning Ferry",
      category_name: "Field Dispatches",
      excerpt: "Practical timing from baggage claim at DEO Sorong Airport to Sorong Harbor on busy travel days.",
      content: `<p>Most direct overnight flights from Jakarta and Makassar touch down at Domine Eduard Osok (SOQ) Airport in Sorong around 06:00 WIT.</p>
<p>The window between 06:30 and 08:00 WIT is crucial. Arrange airport pickup, fast ferry seats, and Rupiah cash before 08:00 so check-in for the 09:00 WIT sailing to Waisai stays relaxed.</p>`,
      tags: ["Sorong Airport", "Fast Ferry", "Waisai"]
    },
    it: {
      title: "Strategia Volo Notturno per Sorong per Non Perdere il Traghetto delle 09:00 WIT",
      category_name: "Dal Campo",
      excerpt: "Tempi consigliati tra ritiro bagagli all\u2019aeroporto DEO di Sorong e imbarco al porto nei giorni di maggior affluenza.",
      content: `<p>La maggior parte dei voli diretti da Giacarta o Makassar atterra all\u2019aeroporto DEO di Sorong intorno alle 06:00 WIT.</p>
<p>La fascia tra le 06:30 e le 08:00 WIT \xE8 decisiva: prenota in anticipo il transfer, i biglietti del traghetto veloce e prepara i contanti prima delle 08:00 per imbarcarti con calma alle 09:00.</p>`,
      tags: ["Aeroporto Sorong", "Traghetto Veloce", "Waisai"]
    },
    zh: {
      title: "\u591C\u73ED\u98DE\u7D22\u9F99\u8854\u63A5\u8FD1\u6E2F\u653B\u7565\uFF1A\u8F7B\u677E\u8D76\u4E0A 09:00 WIT \u65E9\u73ED\u5FEB\u8247",
      category_name: "\u5B9E\u5730\u8D44\u8BAF",
      excerpt: "\u4ECE\u7D22\u9F99 DEO \u673A\u573A\u53D6\u884C\u674E\u5230\u524D\u5F80\u4EBA\u6C11\u7801\u5934\u767B\u8239\u7684\u65F6\u95F4\u89C4\u5212\u4E0E\u65FA\u5B63\u907F\u5835\u5EFA\u8BAE\u3002",
      content: `<p>\u4ECE\u96C5\u52A0\u8FBE\u6216\u671B\u52A0\u9521\u76F4\u98DE\u7D22\u9F99\u7684\u591A\u6570\u822A\u73ED\u4F1A\u5728\u6E05\u6668 06:00 WIT \u5DE6\u53F3\u964D\u843D\u7D22\u9F99 DEO \u673A\u573A\u3002</p>
<p>06:30 \u81F3 08:00 WIT \u4E4B\u95F4\u975E\u5E38\u5173\u952E\uFF1A\u8BF7\u63D0\u524D\u5B89\u6392\u597D\u673A\u573A\u63A5\u9A73\u8F66\u300109:00 \u5FEB\u8247\u8239\u7968\u5E76\u5907\u9F50\u5370\u5C3C\u76FE\u73B0\u91D1\uFF0C\u4FBF\u53EF\u5728 08:00 \u524D\u4ECE\u5BB9\u62B5\u8FBE\u7801\u5934\u529E\u7406\u767B\u8239\u3002</p>`,
      tags: ["\u7D22\u9F99\u673A\u573A", "\u5FEB\u8247\u8239\u73ED", "\u74E6\u4F0A\u8D5B"]
    },
    fr: {
      title: "Planifier Votre Vol de Nuit vers Sorong Pour Ne Pas Manquer le Ferry de 09h00 WIT",
      category_name: "Carnets de Terrain",
      excerpt: "Gestion du timing entre la sortie de l\u2019a\xE9roport DEO de Sorong et l\u2019embarquement au port les jours de forte affluence.",
      content: `<p>La majorit\xE9 des vols directs depuis Jakarta ou Makassar atterrissent \xE0 l\u2019a\xE9roport DEO de Sorong vers 06h00 WIT.</p>
<p>Le cr\xE9neau entre 06h30 et 08h00 WIT est d\xE9cisif : pr\xE9parez \xE0 l\u2019avance votre chauffeur, vos billets de ferry et votre retrait d\u2019esp\xE8ces pour embarquer sereinement \xE0 09h00 WIT.</p>`,
      tags: ["A\xE9roport Sorong", "Ferry Rapide", "Waisai"]
    },
    ru: {
      title: "\u041A\u0430\u043A \u0440\u0430\u0441\u0441\u0447\u0438\u0442\u0430\u0442\u044C \u043D\u043E\u0447\u043D\u043E\u0439 \u043F\u0435\u0440\u0435\u043B\u0451\u0442 \u0432 \u0421\u043E\u0440\u043E\u043D\u0433, \u0447\u0442\u043E\u0431\u044B \u0443\u0441\u043F\u0435\u0442\u044C \u043D\u0430 \u043F\u0430\u0440\u043E\u043C 09:00 WIT",
      category_name: "\u041D\u043E\u0432\u043E\u0441\u0442\u0438 \u0441 \u043E\u0441\u0442\u0440\u043E\u0432\u043E\u0432",
      excerpt: "\u0422\u0430\u0439\u043C\u0438\u043D\u0433 \u043F\u043E\u043B\u0443\u0447\u0435\u043D\u0438\u044F \u0431\u0430\u0433\u0430\u0436\u0430 \u0432 \u0430\u044D\u0440\u043E\u043F\u043E\u0440\u0442\u0443 DEO \u0421\u043E\u0440\u043E\u043D\u0433 \u0438 \u043F\u0435\u0440\u0435\u0435\u0437\u0434\u0430 \u0432 \u043F\u043E\u0440\u0442 \u043F\u0435\u0440\u0435\u0434 \u0443\u0442\u0440\u0435\u043D\u043D\u0438\u043C \u0440\u0435\u0439\u0441\u043E\u043C \u0432 \u0412\u0430\u0438\u0441\u0430\u0438.",
      content: `<p>\u0411\u043E\u043B\u044C\u0448\u0438\u043D\u0441\u0442\u0432\u043E \u043F\u0440\u044F\u043C\u044B\u0445 \u043D\u043E\u0447\u043D\u044B\u0445 \u0440\u0435\u0439\u0441\u043E\u0432 \u0438\u0437 \u0414\u0436\u0430\u043A\u0430\u0440\u0442\u044B \u0438 \u041C\u0430\u043A\u0430\u0441\u0441\u0430\u0440\u0430 \u043F\u0440\u0438\u043B\u0435\u0442\u0430\u044E\u0442 \u0432 \u0430\u044D\u0440\u043E\u043F\u043E\u0440\u0442 \u0421\u043E\u0440\u043E\u043D\u0433\u0430 \u043E\u043A\u043E\u043B\u043E 06:00 WIT.</p>
<p>\u041E\u043A\u043D\u043E \u0441 06:30 \u0434\u043E 08:00 WIT \u044F\u0432\u043B\u044F\u0435\u0442\u0441\u044F \u0440\u0435\u0448\u0430\u044E\u0449\u0438\u043C: \u0437\u0430\u0440\u0430\u043D\u0435\u0435 \u0437\u0430\u043A\u0430\u0436\u0438\u0442\u0435 \u0442\u0440\u0430\u043D\u0441\u0444\u0435\u0440, \u0431\u0438\u043B\u0435\u0442\u044B \u043D\u0430 \u043F\u0430\u0440\u043E\u043C \u0438 \u043F\u043E\u0434\u0433\u043E\u0442\u043E\u0432\u044C\u0442\u0435 \u043D\u0430\u043B\u0438\u0447\u043D\u044B\u0435 \u0434\u043E 08:00, \u0447\u0442\u043E\u0431\u044B \u0441\u043F\u043E\u043A\u043E\u0439\u043D\u043E \u043F\u0440\u043E\u0439\u0442\u0438 \u043F\u043E\u0441\u0430\u0434\u043A\u0443 \u043A 09:00 WIT.</p>`,
      tags: ["\u0410\u044D\u0440\u043E\u043F\u043E\u0440\u0442 \u0421\u043E\u0440\u043E\u043D\u0433", "\u0421\u043A\u043E\u0440\u043E\u0441\u0442\u043D\u043E\u0439 \u043F\u0430\u0440\u043E\u043C", "\u0412\u0430\u0438\u0441\u0430\u0438"]
    }
  }
};
var TEAM_SEED = {
  1: {
    en: {
      role_title: "Partner & Sasi Standard Coordinator (Waisai)",
      bio: "Mentors local homestay hosts and boat captains across the Dampier Strait on guest standards, official rate transparency, and rapid field support."
    },
    it: {
      role_title: "Coordinatore Partner e Standard Sasi (Waisai)",
      bio: "Affianca i proprietari di homestay e i capitani locali nello Stretto di Dampier per standard di accoglienza, tariffe ufficiali e assistenza rapida sul campo."
    },
    zh: {
      role_title: "\u5408\u4F5C\u4F19\u4F34\u4E0E Sasi \u6807\u51C6\u534F\u8C03\u5458\uFF08\u74E6\u4F0A\u8D5B\uFF09",
      bio: "\u9A7B\u74E6\u4F0A\u8D5B\u6307\u5BFC\u4E39\u76AE\u5C14\u6D77\u5CE1\u6C11\u5BBF\u4E3B\u4E0E\u8239\u957F\u843D\u5B9E\u63A5\u5F85\u89C4\u8303\u3001\u5B98\u65B9\u4EF7\u683C\u900F\u660E\u4E0E\u73B0\u573A\u5FEB\u901F\u534F\u8C03\u3002"
    },
    fr: {
      role_title: "Coordinateur Partenaires & Standard Sasi (Waisai)",
      bio: "Accompagne les h\xF4tes de homestays et capitaines du d\xE9troit de Dampier sur l\u2019accueil des voyageurs, la transparence tarifaire et la coordination locale."
    },
    ru: {
      role_title: "\u041A\u043E\u043E\u0440\u0434\u0438\u043D\u0430\u0442\u043E\u0440 \u043F\u0430\u0440\u0442\u043D\u0451\u0440\u043E\u0432 \u0438 \u0441\u0442\u0430\u043D\u0434\u0430\u0440\u0442\u0430 Sasi (\u0412\u0430\u0438\u0441\u0430\u0438)",
      bio: "\u041F\u043E\u043C\u043E\u0433\u0430\u0435\u0442 \u0432\u043B\u0430\u0434\u0435\u043B\u044C\u0446\u0430\u043C \u0445\u043E\u0443\u043C\u0441\u0442\u0435\u0435\u0432 \u0438 \u043A\u0430\u043F\u0438\u0442\u0430\u043D\u0430\u043C \u043F\u0440\u043E\u043B\u0438\u0432\u0430 \u0414\u0430\u043C\u043F\u0438\u0440 \u043F\u043E\u0434\u0434\u0435\u0440\u0436\u0438\u0432\u0430\u0442\u044C \u0441\u0442\u0430\u043D\u0434\u0430\u0440\u0442\u044B \u0441\u0435\u0440\u0432\u0438\u0441\u0430, \u043F\u0440\u043E\u0437\u0440\u0430\u0447\u043D\u044B\u0435 \u0442\u0430\u0440\u0438\u0444\u044B \u0438 \u043E\u043F\u0435\u0440\u0430\u0442\u0438\u0432\u043D\u0443\u044E \u0441\u0432\u044F\u0437\u044C \u043D\u0430 \u043C\u0435\u0441\u0442\u0435."
    }
  },
  2: {
    en: {
      role_title: "Port & Land Transport Operations (Sorong)",
      bio: "Coordinates DEO Sorong airport pickups, Sorong\u2013Waisai fast ferry tickets, and operational administration training for local Papuan partners."
    },
    it: {
      role_title: "Operazioni Porto e Trasporti (Sorong)",
      bio: "Coordina i trasferimenti dall\u2019aeroporto DEO di Sorong, i biglietti del traghetto Sorong\u2013Waisai e il supporto gestionale ai partner papuani."
    },
    zh: {
      role_title: "\u6E2F\u53E3\u4E0E\u9646\u8FD0\u534F\u8C03\u8D1F\u8D23\u4EBA\uFF08\u7D22\u9F99\uFF09",
      bio: "\u8D1F\u8D23\u7D22\u9F99 DEO \u673A\u573A\u63A5\u673A\u3001\u7D22\u9F99\u2013\u74E6\u4F0A\u8D5B\u5FEB\u8247\u8239\u7968\u534F\u8C03\u53CA\u5F53\u5730\u5DF4\u5E03\u4E9A\u5408\u4F5C\u4F19\u4F34\u8FD0\u8425\u8F85\u5BFC\u3002"
    },
    fr: {
      role_title: "Op\xE9rations Portuaires & Transports (Sorong)",
      bio: "Organise les accueils \xE0 l\u2019a\xE9roport DEO de Sorong, les billets de ferry Sorong\u2013Waisai et l\u2019accompagnement administratif des partenaires papous."
    },
    ru: {
      role_title: "\u041A\u043E\u043E\u0440\u0434\u0438\u043D\u0430\u0442\u043E\u0440 \u043F\u043E\u0440\u0442\u0430 \u0438 \u0442\u0440\u0430\u043D\u0441\u043F\u043E\u0440\u0442\u0430 (\u0421\u043E\u0440\u043E\u043D\u0433)",
      bio: "\u041E\u0442\u0432\u0435\u0447\u0430\u0435\u0442 \u0437\u0430 \u0432\u0441\u0442\u0440\u0435\u0447\u0443 \u0432 \u0430\u044D\u0440\u043E\u043F\u043E\u0440\u0442\u0443 DEO \u0421\u043E\u0440\u043E\u043D\u0433, \u0431\u0438\u043B\u0435\u0442\u044B \u043D\u0430 \u043F\u0430\u0440\u043E\u043C \u0421\u043E\u0440\u043E\u043D\u0433\u2013\u0412\u0430\u0438\u0441\u0430\u0438 \u0438 \u0430\u0434\u043C\u0438\u043D\u0438\u0441\u0442\u0440\u0430\u0442\u0438\u0432\u043D\u0443\u044E \u043F\u043E\u0434\u0434\u0435\u0440\u0436\u043A\u0443 \u043C\u0435\u0441\u0442\u043D\u044B\u0445 \u043F\u0430\u0440\u0442\u043D\u0451\u0440\u043E\u0432 \u041F\u0430\u043F\u0443\u0430."
    }
  },
  3: {
    en: {
      role_title: "Field Documentation & DAMPIER Guide Editor",
      bio: "Captures real photos of guest rooms and jetties, builds island-by-island Dampier Strait maps, and keeps official tariffs up to date."
    },
    it: {
      role_title: "Documentazione sul Campo e Guida DAMPIER",
      bio: "Fotografa dal vivo camere e pontili, cura la mappatura isola per isola dello Stretto di Dampier e aggiorna le tariffe ufficiali."
    },
    zh: {
      role_title: "\u5B9E\u5730\u5F71\u50CF\u8BB0\u5F55\u4E0E DAMPIER \u6307\u5357\u7F16\u8F91",
      bio: "\u5B9E\u5730\u62CD\u6444\u6C11\u5BBF\u5BA2\u623F\u4E0E\u7801\u5934\u73B0\u72B6\uFF0C\u7ED8\u5236\u4E39\u76AE\u5C14\u6D77\u5CE1\u5404\u5C9B\u5C7F\u5730\u56FE\u5E76\u6301\u7EED\u66F4\u65B0\u5B98\u65B9\u8D39\u7528\u4FE1\u606F\u3002"
    },
    fr: {
      role_title: "Documentation Terrain & Guide DAMPIER",
      bio: "R\xE9alise les photos r\xE9elles des chambres et pontons, \xE9labore les cartes du d\xE9troit de Dampier et actualise les tarifs officiels."
    },
    ru: {
      role_title: "\u041F\u043E\u043B\u0435\u0432\u0430\u044F \u0441\u044A\u0451\u043C\u043A\u0430 \u0438 \u0440\u0435\u0434\u0430\u043A\u0442\u043E\u0440 \u0433\u0438\u0434\u0430 DAMPIER",
      bio: "\u0421\u043D\u0438\u043C\u0430\u0435\u0442 \u0440\u0435\u0430\u043B\u044C\u043D\u044B\u0435 \u0444\u043E\u0442\u043E \u043D\u043E\u043C\u0435\u0440\u043E\u0432 \u0438 \u043F\u0440\u0438\u0447\u0430\u043B\u043E\u0432, \u0441\u043E\u0441\u0442\u0430\u0432\u043B\u044F\u0435\u0442 \u043A\u0430\u0440\u0442\u044B \u043E\u0441\u0442\u0440\u043E\u0432\u043E\u0432 \u043F\u0440\u043E\u043B\u0438\u0432\u0430 \u0414\u0430\u043C\u043F\u0438\u0440 \u0438 \u043E\u0431\u043D\u043E\u0432\u043B\u044F\u0435\u0442 \u043E\u0444\u0438\u0446\u0438\u0430\u043B\u044C\u043D\u044B\u0435 \u0442\u0430\u0440\u0438\u0444\u044B."
    }
  }
};
var GALLERY_SEED = {
  1: {
    en: {
      title: "Piaynemo Karst Viewpoint at Dawn",
      location: "Piaynemo, Raja Ampat",
      caption: "Field documentation by the DAMPIER team under clear morning skies above Piaynemo."
    },
    it: {
      title: "Isole Carsiche di Piaynemo all\u2019Alba",
      location: "Piaynemo, Raja Ampat",
      caption: "Documentazione sul campo del team DAMPIER con cielo terso sul belvedere di Piaynemo."
    },
    zh: {
      title: "\u76AE\u4E9A\u6D85\u83AB\u6E05\u6668\u5580\u65AF\u7279\u7FA4\u5C9B\u5168\u666F",
      location: "\u76AE\u4E9A\u6D85\u83AB \xB7 \u56DB\u738B\u7FA4\u5C9B",
      caption: "DAMPIER \u5B9E\u5730\u56E2\u961F\u5728\u6674\u6717\u6E05\u6668\u4E8E\u76AE\u4E9A\u6D85\u83AB\u89C2\u666F\u53F0\u62CD\u6444\u7684\u771F\u5B9E\u5F71\u50CF\u3002"
    },
    fr: {
      title: "\xCElots Karstiques de Piaynemo au Lever du Jour",
      location: "Piaynemo, Raja Ampat",
      caption: "Photographie de terrain prise par l\u2019\xE9quipe DAMPIER par temps clair au belv\xE9d\xE8re de Piaynemo."
    },
    ru: {
      title: "\u041A\u0430\u0440\u0441\u0442\u043E\u0432\u044B\u0435 \u043E\u0441\u0442\u0440\u043E\u0432\u0430 \u041F\u0438\u0430\u0439\u043D\u0435\u043C\u043E \u043D\u0430 \u0440\u0430\u0441\u0441\u0432\u0435\u0442\u0435",
      location: "\u041F\u0438\u0430\u0439\u043D\u0435\u043C\u043E, \u0420\u0430\u0434\u0436\u0430-\u0410\u043C\u043F\u0430\u0442",
      caption: "\u041F\u043E\u043B\u0435\u0432\u0430\u044F \u0441\u044A\u0451\u043C\u043A\u0430 \u043A\u043E\u043C\u0430\u043D\u0434\u044B DAMPIER \u044F\u0441\u043D\u044B\u043C \u0443\u0442\u0440\u043E\u043C \u043D\u0430 \u0441\u043C\u043E\u0442\u0440\u043E\u0432\u043E\u0439 \u043F\u043B\u043E\u0449\u0430\u0434\u043A\u0435 \u041F\u0438\u0430\u0439\u043D\u0435\u043C\u043E."
    }
  },
  2: {
    en: {
      title: "Overwater Bungalows in the Dampier Strait",
      location: "Gam Island, Raja Ampat",
      caption: "Direct on-site inspection of timber jetties and guest room cleanliness at partner homestays."
    },
    it: {
      title: "Bungalow sull\u2019Acqua nello Stretto di Dampier",
      location: "Isola di Gam, Raja Ampat",
      caption: "Ispezione diretta dei pontili in legno e della pulizia delle camere negli homestay partner."
    },
    zh: {
      title: "\u4E39\u76AE\u5C14\u6D77\u5CE1\u6C34\u4E0A\u6728\u5C4B\u6C11\u5BBF",
      location: "\u7518\u5C9B \xB7 \u56DB\u738B\u7FA4\u5C9B",
      caption: "\u73B0\u573A\u6838\u67E5\u5408\u4F5C\u6C11\u5BBF\u6728\u8D28\u6808\u9053\u4E0E\u5BA2\u623F\u6D01\u51C0\u72B6\u51B5\u7684\u5B9E\u5730\u8BB0\u5F55\u3002"
    },
    fr: {
      title: "Bungalows sur Pilotis dans le D\xE9troit de Dampier",
      location: "\xCEle de Gam, Raja Ampat",
      caption: "Inspection sur place des pontons en bois et de la propret\xE9 des chambres partenaires."
    },
    ru: {
      title: "\u0411\u0443\u043D\u0433\u0430\u043B\u043E \u043D\u0430 \u0432\u043E\u0434\u0435 \u0432 \u043F\u0440\u043E\u043B\u0438\u0432\u0435 \u0414\u0430\u043C\u043F\u0438\u0440",
      location: "\u041E\u0441\u0442\u0440\u043E\u0432 \u0413\u0430\u043C, \u0420\u0430\u0434\u0436\u0430-\u0410\u043C\u043F\u0430\u0442",
      caption: "\u041D\u0435\u043F\u043E\u0441\u0440\u0435\u0434\u0441\u0442\u0432\u0435\u043D\u043D\u0430\u044F \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0430 \u0434\u0435\u0440\u0435\u0432\u044F\u043D\u043D\u044B\u0445 \u043F\u0438\u0440\u0441\u043E\u0432 \u0438 \u0447\u0438\u0441\u0442\u043E\u0442\u044B \u043A\u043E\u043C\u043D\u0430\u0442 \u0432 \u043F\u0430\u0440\u0442\u043D\u0451\u0440\u0441\u043A\u0438\u0445 \u0445\u043E\u0443\u043C\u0441\u0442\u0435\u044F\u0445."
    }
  },
  3: {
    en: {
      title: "Thriving Shallow Coral Reefs at Cape Kri",
      location: "Kri Island, Raja Ampat",
      caption: "Vibrant shallow reef life accessible during both snorkeling and scuba diving excursions."
    },
    it: {
      title: "Barriera Corallina Sana a Cape Kri",
      location: "Isola di Kri, Raja Ampat",
      caption: "Straordinaria biodiversit\xE0 corallina visibile sia facendo snorkeling sia in immersione."
    },
    zh: {
      title: "\u514B\u91CC\u89D2\u751F\u673A\u52C3\u52C3\u7684\u6D45\u6D77\u73CA\u745A\u7901",
      location: "\u514B\u91CC\u5C9B \xB7 \u56DB\u738B\u7FA4\u5C9B",
      caption: "\u65E0\u8BBA\u662F\u6D6E\u6F5C\u8FD8\u662F\u6DF1\u6F5C\u90FD\u80FD\u8FD1\u8DDD\u79BB\u6B23\u8D4F\u7684\u4E30\u5BCC\u6D45\u6D77\u73CA\u745A\u751F\u6001\u3002"
    },
    fr: {
      title: "R\xE9cifs Coralliens Pr\xE9serv\xE9s \xE0 Cape Kri",
      location: "\xCEle de Kri, Raja Ampat",
      caption: "Biodiversit\xE9 exceptionnelle \xE0 faible profondeur accessible en snorkeling comme en plong\xE9e."
    },
    ru: {
      title: "\u0416\u0438\u0432\u044B\u0435 \u043A\u043E\u0440\u0430\u043B\u043B\u043E\u0432\u044B\u0435 \u0440\u0438\u0444\u044B \u043C\u044B\u0441\u0430 \u041A\u0440\u0438",
      location: "\u041E\u0441\u0442\u0440\u043E\u0432 \u041A\u0440\u0438, \u0420\u0430\u0434\u0436\u0430-\u0410\u043C\u043F\u0430\u0442",
      caption: "\u0411\u043E\u0433\u0430\u0442\u044B\u0439 \u043C\u0435\u043B\u043A\u043E\u0432\u043E\u0434\u043D\u044B\u0439 \u0440\u0438\u0444, \u0434\u043E\u0441\u0442\u0443\u043F\u043D\u044B\u0439 \u043A\u0430\u043A \u0434\u043B\u044F \u0441\u043D\u043E\u0440\u043A\u043B\u0438\u043D\u0433\u0430, \u0442\u0430\u043A \u0438 \u0434\u043B\u044F \u0434\u0430\u0439\u0432\u0438\u043D\u0433\u0430."
    }
  },
  4: {
    en: {
      title: "Sorong\u2013Waisai Sea Crossing",
      location: "Dampier Strait",
      caption: "Regular \xB12-hour fast ferry crossing linking Sorong City Harbor with Waisai Harbor."
    },
    it: {
      title: "Traversata Sorong\u2013Waisai",
      location: "Stretto di Dampier",
      caption: "Collegamento regolare in traghetto veloce di circa 2 ore tra il porto di Sorong e Waisai."
    },
    zh: {
      title: "\u7D22\u9F99\u2013\u74E6\u4F0A\u8D5B\u6D77\u4E0A\u5FEB\u8247\u822A\u7EBF",
      location: "\u4E39\u76AE\u5C14\u6D77\u5CE1",
      caption: "\u4ECE\u7D22\u9F99\u5E02\u533A\u7801\u5934\u9A76\u5F80\u74E6\u4F0A\u8D5B\u7801\u5934\u3001\u822A\u7A0B\u7EA6 2 \u5C0F\u65F6\u7684\u65E5\u5E38\u5FEB\u8247\u73ED\u7EBF\u3002"
    },
    fr: {
      title: "Travers\xE9e Maritime Sorong\u2013Waisai",
      location: "D\xE9troit de Dampier",
      caption: "Liaison r\xE9guli\xE8re en ferry rapide d\u2019environ 2 heures entre le port de Sorong et celui de Waisai."
    },
    ru: {
      title: "\u041F\u0435\u0440\u0435\u043F\u0440\u0430\u0432\u0430 \u0421\u043E\u0440\u043E\u043D\u0433\u2013\u0412\u0430\u0438\u0441\u0430\u0438",
      location: "\u041F\u0440\u043E\u043B\u0438\u0432 \u0414\u0430\u043C\u043F\u0438\u0440",
      caption: "\u0420\u0435\u0433\u0443\u043B\u044F\u0440\u043D\u044B\u0439 \u0434\u0432\u0443\u0445\u0447\u0430\u0441\u043E\u0432\u043E\u0439 \u0440\u0435\u0439\u0441 \u0441\u043A\u043E\u0440\u043E\u0441\u0442\u043D\u043E\u0433\u043E \u043F\u0430\u0440\u043E\u043C\u0430 \u043C\u0435\u0436\u0434\u0443 \u043F\u043E\u0440\u0442\u0430\u043C\u0438 \u0421\u043E\u0440\u043E\u043D\u0433 \u0438 \u0412\u0430\u0438\u0441\u0430\u0438."
    }
  }
};
var SETTINGS_SEED = {
  en: {
    address: "Sorong & Waisai, Raja Ampat, Southwest Papua, Indonesia",
    operating_hours: "Monday \u2013 Saturday, 08:00 \u2013 18:00 WIT (WhatsApp reply < 2h during business hours)",
    footer_description: "Connecting travelers directly with verified homestay, resort, dive center, boat, and local transport owners in Raja Ampat & Southwest Papua.",
    footer_copyright: "\xA9 2026 Travelerspapua. All rights reserved.",
    privacy_policy: "Booking details (name, email, WhatsApp number, and travel itinerary) are used solely to verify availability with our local partners in Raja Ampat & Sorong. We never sell or share your personal information outside trip coordination.",
    terms_conditions: "Booking requests on Travelerspapua remain Awaiting Confirmation until our Waisai/Sorong field team verifies live island availability with the local host. Ferry fares and conservation levies follow official local rates.",
    youtube_titles: {
      v1: "Heading to Dampier Strait: From Sorong Airport to Waisai Harbor",
      v2: "Inside Yenbeser Village Homestay & Our Sasi Standard",
      v3: "Complete Field Guide: Piaynemo, Sauwandarek & Pasir Timbul"
    }
  },
  it: {
    address: "Sorong e Waisai, Raja Ampat, Papua Sud-Occidentale, Indonesia",
    operating_hours: "Luned\xEC \u2013 Sabato, 08:00 \u2013 18:00 WIT (Risposta WhatsApp < 2 ore in orario lavorativo)",
    footer_description: "Ponte diretto tra viaggiatori e proprietari locali di homestay, resort, centri sub, barche e trasporti a Raja Ampat e Papua Sud-Occidentale.",
    footer_copyright: "\xA9 2026 Travelerspapua. Tutti i diritti riservati.",
    privacy_policy: "I dati della prenotazione (nome, email, numero WhatsApp e dettagli del viaggio) vengono utilizzati esclusivamente per verificare la disponibilit\xE0 con i nostri partner locali a Raja Ampat e Sorong.",
    terms_conditions: "Le richieste di prenotazione su Travelerspapua restano in attesa di conferma finch\xE9 il nostro team di Waisai/Sorong non verifica direttamente la disponibilit\xE0 con l\u2019operatore locale.",
    youtube_titles: {
      v1: "Verso lo Stretto di Dampier: dall\u2019Aeroporto di Sorong al Porto di Waisai",
      v2: "Visita Diretta agli Homestay di Yenbeser e Standard Sasi",
      v3: "Guida Completa a Piaynemo, Sauwandarek e Pasir Timbul"
    }
  },
  zh: {
    address: "\u5370\u5EA6\u5C3C\u897F\u4E9A\u897F\u5357\u5DF4\u5E03\u4E9A\u7701 \xB7 \u7D22\u9F99\u4E0E\u56DB\u738B\u7FA4\u5C9B\u74E6\u4F0A\u8D5B",
    operating_hours: "\u5468\u4E00\u81F3\u5468\u516D 08:00 \u2013 18:00 WIT\uFF08\u5DE5\u4F5C\u65F6\u6BB5 WhatsApp 2 \u5C0F\u65F6\u5185\u56DE\u590D\uFF09",
    footer_description: "\u76F4\u63A5\u8FDE\u63A5\u65C5\u5BA2\u4E0E\u56DB\u738B\u7FA4\u5C9B\u53CA\u897F\u5357\u5DF4\u5E03\u4E9A\u672C\u5730\u6C11\u5BBF\u3001\u5EA6\u5047\u6751\u3001\u6F5C\u6C34\u4E2D\u5FC3\u3001\u5305\u8239\u53CA\u9646\u5730\u4EA4\u901A\u7ECF\u8425\u8005\u7684\u5B9E\u5730\u670D\u52A1\u5E73\u53F0\u3002",
    footer_copyright: "\xA9 2026 Travelerspapua. \u4FDD\u7559\u6240\u6709\u6743\u5229\u3002",
    privacy_policy: "\u60A8\u7684\u9884\u8BA2\u4FE1\u606F\uFF08\u59D3\u540D\u3001\u7535\u5B50\u90AE\u7BB1\u3001WhatsApp \u53F7\u7801\u53CA\u884C\u7A0B\u8BE6\u60C5\uFF09\u4EC5\u7528\u4E8E\u5411\u6211\u4EEC\u5728\u56DB\u738B\u7FA4\u5C9B\u4E0E\u7D22\u9F99\u7684\u672C\u5730\u5408\u4F5C\u65B9\u6838\u5B9E\u7A7A\u623F\u4E0E\u8239\u671F\uFF0C\u7EDD\u4E0D\u5BF9\u5916\u51FA\u552E\u6216\u6CC4\u9732\u3002",
    terms_conditions: "\u5728 Travelerspapua \u63D0\u4EA4\u7684\u9884\u8BA2\u7533\u8BF7\u5728\u74E6\u4F0A\u8D5B/\u7D22\u9F99\u73B0\u573A\u56E2\u961F\u4E0E\u5F53\u5730\u5546\u5BB6\u6838\u5B9E\u786E\u8BA4\u524D\u5747\u4E3A\u201C\u7B49\u5F85\u786E\u8BA4\u201D\u72B6\u6001\u3002\u5FEB\u8247\u7968\u4EF7\u53CA\u4FDD\u80B2\u89C4\u8D39\u4E25\u683C\u6267\u884C\u5B98\u65B9\u6807\u51C6\u3002",
    youtube_titles: {
      v1: "\u524D\u5F80\u4E39\u76AE\u5C14\u6D77\u5CE1\uFF1A\u4ECE\u7D22\u9F99\u673A\u573A\u5230\u74E6\u4F0A\u8D5B\u7801\u5934\u5168\u8BB0\u5F55",
      v2: "\u5B9E\u5730\u63A2\u8BBF\u5EF6\u8D1D\u585E\u5C14\u6751\u6C34\u4E0A\u6C11\u5BBF\u4E0E Sasi \u751F\u6001\u6807\u51C6",
      v3: "\u76AE\u4E9A\u6D85\u83AB\u3001\u7ECD\u4E07\u8FBE\u96F7\u514B\u4E0E\u767D\u6C99\u6EE9\u5B8C\u6574\u5B9E\u5730\u653B\u7565"
    }
  },
  fr: {
    address: "Sorong & Waisai, Raja Ampat, Papouasie du Sud-Ouest, Indon\xE9sie",
    operating_hours: "Lundi \u2013 Samedi, 08h00 \u2013 18h00 WIT (R\xE9ponse WhatsApp < 2h en horaires ouvr\xE9s)",
    footer_description: "Interm\xE9diaire transparent entre voyageurs et propri\xE9taires locaux d\u2019homestays, resorts, centres de plong\xE9e, bateaux et transports \xE0 Raja Ampat.",
    footer_copyright: "\xA9 2026 Travelerspapua. Tous droits r\xE9serv\xE9s.",
    privacy_policy: "Vos donn\xE9es de r\xE9servation (nom, e-mail, WhatsApp et itin\xE9raire) servent uniquement \xE0 confirmer les disponibilit\xE9s aupr\xE8s de nos partenaires locaux \xE0 Raja Ampat et Sorong.",
    terms_conditions: "Toute demande de r\xE9servation sur Travelerspapua demeure En attente de confirmation tant que notre \xE9quipe \xE0 Waisai/Sorong n\u2019a pas v\xE9rifi\xE9 la disponibilit\xE9 r\xE9elle aupr\xE8s de l\u2019h\xF4te.",
    youtube_titles: {
      v1: "Cap sur le D\xE9troit de Dampier : de l\u2019A\xE9roport de Sorong au Port de Waisai",
      v2: "En Immersion au Village de Yenbeser & le Standard Sasi",
      v3: "Guide Complet de Piaynemo, Sauwandarek & Pasir Timbul"
    }
  },
  ru: {
    address: "\u0421\u043E\u0440\u043E\u043D\u0433 \u0438 \u0412\u0430\u0438\u0441\u0430\u0438, \u0420\u0430\u0434\u0436\u0430-\u0410\u043C\u043F\u0430\u0442, \u042E\u0433\u043E-\u0417\u0430\u043F\u0430\u0434\u043D\u043E\u0435 \u041F\u0430\u043F\u0443\u0430, \u0418\u043D\u0434\u043E\u043D\u0435\u0437\u0438\u044F",
    operating_hours: "\u041F\u043D \u2013 \u0421\u0431, 08:00 \u2013 18:00 WIT (\u041E\u0442\u0432\u0435\u0442 \u0432 WhatsApp < 2 \u0447 \u0432 \u0440\u0430\u0431\u043E\u0447\u0435\u0435 \u0432\u0440\u0435\u043C\u044F)",
    footer_description: "\u041F\u0440\u044F\u043C\u043E\u0439 \u043C\u043E\u0441\u0442 \u043C\u0435\u0436\u0434\u0443 \u043F\u0443\u0442\u0435\u0448\u0435\u0441\u0442\u0432\u0435\u043D\u043D\u0438\u043A\u0430\u043C\u0438 \u0438 \u043C\u0435\u0441\u0442\u043D\u044B\u043C\u0438 \u0432\u043B\u0430\u0434\u0435\u043B\u044C\u0446\u0430\u043C\u0438 \u0445\u043E\u0443\u043C\u0441\u0442\u0435\u0435\u0432, \u043A\u0443\u0440\u043E\u0440\u0442\u043E\u0432, \u0434\u0430\u0439\u0432-\u0446\u0435\u043D\u0442\u0440\u043E\u0432, \u043A\u0430\u0442\u0435\u0440\u043E\u0432 \u0438 \u0442\u0440\u0430\u043D\u0441\u043F\u043E\u0440\u0442\u0430 \u043D\u0430 \u0420\u0430\u0434\u0436\u0430-\u0410\u043C\u043F\u0430\u0442.",
    footer_copyright: "\xA9 2026 Travelerspapua. \u0412\u0441\u0435 \u043F\u0440\u0430\u0432\u0430 \u0437\u0430\u0449\u0438\u0449\u0435\u043D\u044B.",
    privacy_policy: "\u0414\u0430\u043D\u043D\u044B\u0435 \u0431\u0440\u043E\u043D\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u044F (\u0438\u043C\u044F, e-mail, \u043D\u043E\u043C\u0435\u0440 WhatsApp \u0438 \u0434\u0435\u0442\u0430\u043B\u0438 \u043F\u043E\u0435\u0437\u0434\u043A\u0438) \u0438\u0441\u043F\u043E\u043B\u044C\u0437\u0443\u044E\u0442\u0441\u044F \u0438\u0441\u043A\u043B\u044E\u0447\u0438\u0442\u0435\u043B\u044C\u043D\u043E \u0434\u043B\u044F \u043F\u043E\u0434\u0442\u0432\u0435\u0440\u0436\u0434\u0435\u043D\u0438\u044F \u043C\u0435\u0441\u0442 \u0443 \u043C\u0435\u0441\u0442\u043D\u044B\u0445 \u043F\u0430\u0440\u0442\u043D\u0451\u0440\u043E\u0432 \u0432 \u0420\u0430\u0434\u0436\u0430-\u0410\u043C\u043F\u0430\u0442 \u0438 \u0421\u043E\u0440\u043E\u043D\u0433\u0435.",
    terms_conditions: "\u0417\u0430\u043F\u0440\u043E\u0441 \u043D\u0430 \u0431\u0440\u043E\u043D\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u0435 \u0438\u043C\u0435\u0435\u0442 \u0441\u0442\u0430\u0442\u0443\u0441 \xAB\u041E\u0436\u0438\u0434\u0430\u0435\u0442 \u043F\u043E\u0434\u0442\u0432\u0435\u0440\u0436\u0434\u0435\u043D\u0438\u044F\xBB \u0434\u043E \u0442\u0435\u0445 \u043F\u043E\u0440, \u043F\u043E\u043A\u0430 \u043A\u043E\u043C\u0430\u043D\u0434\u0430 \u0432 \u0412\u0430\u0438\u0441\u0430\u0438/\u0421\u043E\u0440\u043E\u043D\u0433\u0435 \u043D\u0435 \u043F\u0440\u043E\u0432\u0435\u0440\u0438\u0442 \u043D\u0430\u043B\u0438\u0447\u0438\u0435 \u043C\u0435\u0441\u0442 \u0443 \u0445\u043E\u0437\u044F\u0438\u043D\u0430.",
    youtube_titles: {
      v1: "\u041F\u0443\u0442\u044C \u0432 \u043F\u0440\u043E\u043B\u0438\u0432 \u0414\u0430\u043C\u043F\u0438\u0440: \u043E\u0442 \u0430\u044D\u0440\u043E\u043F\u043E\u0440\u0442\u0430 \u0421\u043E\u0440\u043E\u043D\u0433\u0430 \u0434\u043E \u043F\u043E\u0440\u0442\u0430 \u0412\u0430\u0438\u0441\u0430\u0438",
      v2: "\u041E\u0431\u0437\u043E\u0440 \u0445\u043E\u0443\u043C\u0441\u0442\u0435\u044F \u0432 \u0434\u0435\u0440\u0435\u0432\u043D\u0435 \u0419\u0435\u043D\u0431\u0435\u0441\u0435\u0440 \u0438 \u0441\u0442\u0430\u043D\u0434\u0430\u0440\u0442 \u0421\u0430\u0441\u0438",
      v3: "\u041F\u043E\u043B\u043D\u044B\u0439 \u0433\u0438\u0434 \u043F\u043E \u041F\u0438\u0430\u0439\u043D\u0435\u043C\u043E, \u0421\u0430\u0443\u0432\u0430\u043D\u0434\u0430\u0440\u0435\u043A\u0443 \u0438 \u041F\u0430\u0441\u0438\u0440 \u0422\u0438\u043C\u0431\u0443\u043B"
    }
  }
};
function mergeTranslationMap(existing, seed) {
  if (!seed) return existing;
  const next = { ...existing || {} };
  for (const loc of Object.keys(seed)) {
    const seedEntry = seed[loc];
    if (!seedEntry) continue;
    const prevEntry = next[loc];
    if (!prevEntry) {
      next[loc] = seedEntry;
    } else {
      const merged = { ...seedEntry };
      const prevRecord = prevEntry;
      const seedRecord = seedEntry;
      for (const key of Object.keys(prevRecord)) {
        const val = prevRecord[key];
        if (Array.isArray(val)) {
          if (val.length > 0) merged[key] = val;
        } else if (typeof val === "string") {
          if (val.trim()) merged[key] = val;
        } else if (val !== void 0 && val !== null) {
          merged[key] = val;
        }
      }
      if (Array.isArray(seedRecord.itinerary) && (!Array.isArray(prevRecord.itinerary) || prevRecord.itinerary.length === 0)) {
        merged.itinerary = seedRecord.itinerary;
      }
      next[loc] = merged;
    }
  }
  return next;
}
function applySeedTranslations(db) {
  db.service_categories = db.service_categories.map((cat) => {
    const seed = cat.slug === "transportasi-speedboat" ? SERVICE_CATEGORY_SEED[8] : SERVICE_CATEGORY_SEED[cat.id];
    return {
      ...cat,
      translations: mergeTranslationMap(cat.translations, seed)
    };
  });
  db.services = db.services.map((srv) => {
    const seed = srv.slug === "transportasi-speedboat-raja-ampat" ? SERVICE_SEED[8] : SERVICE_SEED[srv.id];
    return {
      ...srv,
      translations: mergeTranslationMap(srv.translations, seed)
    };
  });
  db.ebooks = db.ebooks.map((eb) => ({
    ...eb,
    translations: mergeTranslationMap(eb.translations, EBOOK_SEED[eb.id])
  }));
  db.travel_guides = db.travel_guides.map((g) => ({
    ...g,
    translations: mergeTranslationMap(g.translations, GUIDE_SEED[g.id])
  }));
  db.article_categories = db.article_categories.map((cat) => ({
    ...cat,
    translations: mergeTranslationMap(cat.translations, ARTICLE_CATEGORY_SEED[cat.id])
  }));
  db.articles = db.articles.map((art) => ({
    ...art,
    translations: mergeTranslationMap(art.translations, ARTICLE_SEED[art.id])
  }));
  db.team_members = db.team_members.map((m) => ({
    ...m,
    translations: mergeTranslationMap(m.translations, TEAM_SEED[m.id])
  }));
  db.galleries = db.galleries.map((g) => ({
    ...g,
    translations: mergeTranslationMap(g.translations, GALLERY_SEED[g.id])
  }));
  db.website_settings = {
    ...db.website_settings,
    translations: mergeTranslationMap(db.website_settings.translations, SETTINGS_SEED)
  };
}

// server/dbMigrations.ts
var SUPER_ADMIN_PERMISSIONS = [
  "manage_bookings",
  "manage_payments",
  "manage_tickets",
  "manage_schedules",
  "manage_agents",
  "manage_commissions",
  "manage_expenses",
  "manage_services",
  "manage_ebooks",
  "manage_articles",
  "manage_galleries",
  "manage_team",
  "manage_testimonials",
  "manage_messages",
  "manage_guides",
  "manage_languages",
  "manage_settings",
  "manage_users",
  "view_reports",
  "approve_reports",
  "export_data"
];
var ADMIN_DEFAULT_PERMISSIONS = [
  "manage_bookings",
  "manage_payments",
  "manage_tickets",
  "manage_schedules",
  "manage_expenses",
  "manage_services",
  "manage_articles",
  "manage_galleries",
  "manage_messages",
  "view_reports",
  "export_data"
];
function buildDefaultRoles(now) {
  return [
    {
      id: 1,
      name: "Super Admin",
      slug: "super_admin",
      description: "Pemilik & pengendali keseluruhan sistem Travelerspapua dengan otoritas penuh.",
      permissions: SUPER_ADMIN_PERMISSIONS,
      created_at: now,
      updated_at: now
    },
    {
      id: 2,
      name: "Admin Operasional",
      slug: "admin",
      description: "Staf operasional Sorong & Waisai yang memproses booking, verifikasi pembayaran, e-ticket, dan laporan.",
      permissions: ADMIN_DEFAULT_PERMISSIONS,
      created_at: now,
      updated_at: now
    },
    {
      id: 3,
      name: "Guest / Tamu",
      slug: "guest",
      description: "Akun tamu untuk membuat booking, unggah bukti DP/pelunasan, dan unduh e-ticket QR.",
      permissions: [],
      created_at: now,
      updated_at: now
    },
    {
      id: 4,
      name: "Agent Travel",
      slug: "agent",
      description: "Mitra travel agent terdaftar untuk mendaftarkan tamu, memantau pembayaran, dan menerima komisi.",
      permissions: [],
      created_at: now,
      updated_at: now
    }
  ];
}
var DEFAULT_PAYMENT_BANKS = [
  {
    id: "bca-main",
    bank_name: "Bank BCA",
    account_number: "8420-9918-24",
    account_holder: "PT Travelerspapua Wisata Bahari",
    is_active: true
  },
  {
    id: "mandiri-main",
    bank_name: "Bank Mandiri",
    account_number: "140-0021-8890-12",
    account_holder: "PT Travelerspapua Wisata Bahari",
    is_active: true
  },
  {
    id: "bri-waisai",
    bank_name: "Bank BRI (Waisai)",
    account_number: "4829-01-009211-53-9",
    account_holder: "Travelerspapua Operasional",
    is_active: true
  }
];
function createOperationalSeed(now) {
  const guest_profiles = [
    {
      id: 1,
      user_id: 3,
      full_name: "Nadia Kusuma",
      email: "guest@travelerspapua.com",
      phone: "+6281234567890",
      whatsapp: "+6281234567890",
      country: "Indonesia",
      identity_number: "3174015508940002",
      address: "Jl. Kemang Raya No. 18, Jakarta Selatan",
      notes: "Tamu reguler snorkeling Selat Dampier",
      created_at: now,
      updated_at: now
    }
  ];
  const agent_profiles = [
    {
      id: 1,
      user_id: 4,
      agent_code: "AGT-TP-001",
      agency_name: "Papua Horizon Travel",
      pic_name: "Rionaldo Korwa",
      email: "agent@travelerspapua.com",
      phone: "+628114820991",
      address: "Jl. Basuki Rahmat KM 8, Remu Utara",
      city: "Kota Sorong",
      province: "Papua Barat Daya",
      bank_name: "Bank Mandiri",
      bank_account_number: "140-0087-2211-90",
      bank_account_holder: "Rionaldo Korwa / Papua Horizon",
      commission_type: "percentage",
      commission_rate: 10,
      verification_status: "approved",
      verified_by: "Founder Travelerspapua",
      verified_at: now,
      bank_history: [],
      created_at: now,
      updated_at: now
    },
    {
      id: 2,
      user_id: 5,
      agent_code: "AGT-TP-002",
      agency_name: "Nusantara Bahari Tour",
      pic_name: "Siti Rahmawati",
      email: "nusantara.agent@example.com",
      phone: "+6285299104432",
      address: "Jl. Pengayoman Blok E No. 12",
      city: "Makassar",
      province: "Sulawesi Selatan",
      bank_name: "Bank BCA",
      bank_account_number: "025-8812-304",
      bank_account_holder: "Siti Rahmawati",
      commission_type: "percentage",
      commission_rate: 10,
      verification_status: "pending",
      bank_history: [],
      created_at: now,
      updated_at: now
    }
  ];
  const trip_schedules = [
    {
      id: 1,
      service_id: 1,
      service_name: "Yenbeser Lagoon Overwater Homestay",
      schedule_code: "SCH-YEN-2612",
      departure_date: "2026-12-18",
      return_date: "2026-12-22",
      meeting_point: "Dermaga Pelabuhan Waisai (Loket Kedatangan)",
      guide_name: "Yohanes Mambraku",
      adult_price_idr: 26e5,
      child_price_idr: 195e4,
      capacity: 12,
      booked_seats: 2,
      status: "open",
      notes: "Penjemputan kapal pagi 09:00 WIT dari Sorong tiba \xB111:00 WIT.",
      created_at: now,
      updated_at: now
    },
    {
      id: 2,
      service_id: 3,
      service_name: "Piaynemo, Telaga Bintang & Pasir Timbul Private Boat",
      schedule_code: "SCH-PYN-2701",
      departure_date: "2027-01-10",
      return_date: "2027-01-10",
      meeting_point: "Dermaga Waisai / Dermaga Pulau Kri",
      guide_name: "Rendy Kambuaya",
      adult_price_idr: 145e4,
      child_price_idr: 11e5,
      capacity: 8,
      booked_seats: 4,
      status: "open",
      notes: "Speedboat mesin ganda 2x150 PK, keberangkatan 07:30 WIT.",
      created_at: now,
      updated_at: now
    },
    {
      id: 3,
      service_id: 2,
      service_name: "Selat Dampier Reef Diving & Manta Trip",
      schedule_code: "SCH-DIV-2701",
      departure_date: "2027-01-15",
      return_date: "2027-01-15",
      meeting_point: "Dive Center Pulau Kri",
      guide_name: "Yohanes Mambraku",
      adult_price_idr: 195e4,
      child_price_idr: 195e4,
      capacity: 10,
      booked_seats: 3,
      status: "open",
      notes: "Wajib membawa kartu sertifikasi selam minimal Open Water.",
      created_at: now,
      updated_at: now
    },
    {
      id: 4,
      service_id: 8,
      service_name: "Charter & Transfer Speedboat Antar Pulau Raja Ampat",
      schedule_code: "SCH-SPD-2701",
      departure_date: "2027-01-20",
      return_date: "2027-01-20",
      meeting_point: "Pelabuhan Usaha Mina Sorong / Pelabuhan Waisai",
      guide_name: "Marthina Dimara",
      adult_price_idr: 25e5,
      child_price_idr: 2e6,
      capacity: 10,
      booked_seats: 0,
      status: "open",
      notes: "Transfer fleksibel Sorong \u2013 Waisai \u2013 Kampung Selat Dampier.",
      created_at: now,
      updated_at: now
    }
  ];
  const payments = [
    {
      id: 1,
      payment_code: "PAY-20261124-001",
      booking_id: 1,
      booking_code: "TP-20261124-A104",
      customer_name: "Nadia Kusuma",
      payment_kind: "dp",
      amount: 16e5,
      transfer_date: "2026-11-24",
      sender_name: "Nadia Kusuma",
      bank_method: "Bank BCA",
      proof_url: "/src/assets/images/dampier_homestay_1796791820739.jpg",
      status: "verified",
      verified_by_id: 2,
      verified_by_name: "Koordinator Waisai",
      verified_at: "2026-11-24T06:00:00.000Z",
      is_locked: true,
      created_by_user_id: 3,
      created_at: "2026-11-24T05:10:00.000Z",
      updated_at: "2026-11-24T06:00:00.000Z"
    },
    {
      id: 2,
      payment_code: "PAY-20261128-002",
      booking_id: 1,
      booking_code: "TP-20261124-A104",
      customer_name: "Nadia Kusuma",
      payment_kind: "settlement",
      amount: 36e5,
      transfer_date: "2026-11-28",
      sender_name: "Nadia Kusuma",
      bank_method: "Bank BCA",
      proof_url: "/src/assets/images/hero_raja_ampat_1796791820892.jpg",
      status: "verified",
      verified_by_id: 2,
      verified_by_name: "Koordinator Waisai",
      verified_at: "2026-11-28T08:15:00.000Z",
      is_locked: true,
      created_by_user_id: 3,
      created_at: "2026-11-28T07:45:00.000Z",
      updated_at: "2026-11-28T08:15:00.000Z"
    },
    {
      id: 3,
      payment_code: "PAY-20261202-003",
      booking_id: 2,
      booking_code: "TP-20261202-B209",
      customer_name: "Lukas Weber",
      payment_kind: "dp",
      amount: 174e4,
      transfer_date: "2026-12-02",
      sender_name: "Papua Horizon Travel",
      bank_method: "Bank Mandiri",
      proof_url: "/src/assets/images/speedboat_sorong_waisai_1796791821367.jpg",
      status: "awaiting_verification",
      is_locked: false,
      created_by_user_id: 4,
      created_at: "2026-12-02T09:30:00.000Z",
      updated_at: "2026-12-02T09:30:00.000Z"
    }
  ];
  const tickets = [
    {
      id: 1,
      ticket_number: "TKT-TP-20261128-A104",
      booking_id: 1,
      booking_code: "TP-20261124-A104",
      service_name: "Yenbeser Lagoon Overwater Homestay",
      guest_name: "Nadia Kusuma",
      guest_email: "guest@travelerspapua.com",
      guest_phone: "+6281234567890",
      departure_date: "2026-12-18",
      return_date: "2026-12-22",
      guests_count: 2,
      participant_names: ["Nadia Kusuma", "Bagas Pratama"],
      payment_status: "paid",
      status: "valid",
      qr_payload: "TRAVELERSPAPUA|TKT-TP-20261128-A104|TP-20261124-A104|2026-12-18",
      meeting_point: "Dermaga Pelabuhan Waisai (Loket Kedatangan pukul 11:00 WIT)",
      admin_contact: "+62 821-4959-955 (Koordinator Waisai)",
      terms: "Harap tiba 30 menit sebelum keberangkatan perahu dengan membawa KTP/Paspor dan Kartu BLUD Raja Ampat.",
      issued_by_name: "Koordinator Waisai",
      issued_at: "2026-11-28T09:00:00.000Z",
      sent_to_guest_at: "2026-11-28T09:05:00.000Z",
      created_at: "2026-11-28T09:00:00.000Z",
      updated_at: "2026-11-28T09:00:00.000Z"
    }
  ];
  const commissions = [
    {
      id: 1,
      commission_code: "COM-20261202-001",
      agent_id: 1,
      agent_name: "Papua Horizon Travel",
      booking_id: 2,
      booking_code: "TP-20261202-B209",
      service_name: "Piaynemo, Telaga Bintang & Pasir Timbul Private Boat",
      guests_count: 4,
      booking_total: 58e5,
      commission_type: "percentage",
      rate_applied: 10,
      commission_amount: 58e4,
      status: "pending",
      created_at: "2026-12-02T09:15:00.000Z",
      updated_at: "2026-12-02T09:15:00.000Z"
    }
  ];
  const expenses = [
    {
      id: 1,
      expense_code: "EXP-20261129-001",
      category: "homestay_partner",
      title: "Setoran Mitra Homestay Yenbeser (Booking TP-20261124-A104)",
      service_name: "Yenbeser Lagoon Overwater Homestay",
      schedule_id: 1,
      expense_date: "2026-11-29",
      amount: 21e5,
      receipt_url: "",
      notes: "Pembayaran sewa kamar 4 malam + makan 3x sehari untuk 2 tamu.",
      created_by_id: 2,
      created_by_name: "Koordinator Waisai",
      approval_status: "approved",
      approved_by_name: "Founder Travelerspapua",
      approval_note: "Disetujui sesuai tarif mitra kampung Yenbeser.",
      created_at: "2026-11-29T04:00:00.000Z",
      updated_at: "2026-11-29T10:00:00.000Z"
    },
    {
      id: 2,
      expense_code: "EXP-20261203-002",
      category: "boat_fuel",
      title: "Logistik BBM Pertamax Speedboat Waisai\u2013Piaynemo",
      service_name: "Piaynemo, Telaga Bintang & Pasir Timbul Private Boat",
      schedule_id: 2,
      expense_date: "2026-12-03",
      amount: 85e4,
      receipt_url: "",
      notes: "Persiapan BBM cadangan di pos Waisai.",
      created_by_id: 2,
      created_by_name: "Koordinator Waisai",
      approval_status: "pending",
      created_at: "2026-12-03T04:00:00.000Z",
      updated_at: "2026-12-03T04:00:00.000Z"
    }
  ];
  const trip_reports = [
    {
      id: 1,
      report_code: "RPT-TRP-20261130-001",
      report_type: "financial",
      title: "Rekap Operasional & Kas Masuk November 2026 (Selat Dampier)",
      period_label: "2026-11",
      service_name: "Yenbeser Lagoon Overwater Homestay",
      departure_date: "2026-11-24",
      guide_name: "Yohanes Mambraku",
      total_participants: 2,
      total_bookings: 1,
      total_revenue: 52e5,
      total_expense: 21e5,
      execution_status: "completed",
      summary_notes: "Seluruh transfer DP dan pelunasan telah diverifikasi. Pembayaran ke mitra homestay Yenbeser berjalan lancar.",
      field_issues: "Tidak ada kendala cuaca; kapal cepat berangkat tepat pukul 09:00 WIT.",
      attachment_url: "",
      created_by_id: 2,
      created_by_name: "Koordinator Waisai",
      approval_status: "pending",
      is_locked: false,
      revision_history: [
        {
          version: 1,
          actor_name: "Koordinator Waisai",
          action: "SUBMITTED",
          note: "Laporan awal dikirim untuk review Super Admin.",
          timestamp: "2026-11-30T11:00:00.000Z"
        }
      ],
      created_at: "2026-11-30T11:00:00.000Z",
      updated_at: "2026-11-30T11:00:00.000Z"
    }
  ];
  const notifications = [
    {
      id: 1,
      recipient_user_id: 3,
      recipient_role: "guest",
      title: "E-Ticket Anda Telah Terbit",
      message: "E-Ticket TKT-TP-20261128-A104 untuk booking TP-20261124-A104 sudah aktif dan siap diunduh.",
      category: "ticket",
      link_tab: "tickets",
      is_read: false,
      created_at: now
    },
    {
      id: 2,
      recipient_user_id: 2,
      recipient_role: "admin",
      title: "Pembayaran DP Menunggu Verifikasi",
      message: "Agent Papua Horizon Travel mengunggah bukti DP Rp1.740.000 untuk booking TP-20261202-B209.",
      category: "payment",
      link_tab: "payments",
      is_read: false,
      created_at: now
    },
    {
      id: 3,
      recipient_user_id: 1,
      recipient_role: "super_admin",
      title: "Persetujuan Agent & Laporan Menunggu",
      message: "Terdapat 1 pendaftar Agent baru (Nusantara Bahari Tour) dan 1 laporan admin menunggu persetujuan.",
      category: "report",
      link_tab: "approvals",
      is_read: false,
      created_at: now
    }
  ];
  return {
    guest_profiles,
    agent_profiles,
    trip_schedules,
    payments,
    refunds: [],
    tickets,
    ticket_checkins: [],
    commissions,
    commission_payouts: [],
    expenses,
    trip_reports,
    notifications
  };
}

// src/utils/travelSystem.ts
var EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
var PHONE_REGEX = /^[+\d\s()-]{8,22}$/;
function validateGuestRegistration(input) {
  const errors = {};
  if (!input.name || input.name.trim().length < 2) {
    errors.name = "Nama lengkap minimal 2 karakter.";
  }
  const hasEmail = Boolean(input.email && input.email.trim());
  const hasPhone = Boolean(input.phone && input.phone.trim());
  if (!hasEmail && !hasPhone) {
    errors.email = "Isi email atau nomor HP aktif.";
  }
  if (hasEmail && !EMAIL_REGEX.test(input.email.trim())) {
    errors.email = "Format email tidak valid.";
  }
  if (hasPhone && !PHONE_REGEX.test(input.phone.trim())) {
    errors.phone = "Format nomor HP / WhatsApp tidak valid.";
  }
  if (!input.password || input.password.length < 8) {
    errors.password = "Password minimal 8 karakter.";
  }
  if (input.password !== input.confirm_password) {
    errors.confirm_password = "Konfirmasi password tidak cocok.";
  }
  return { valid: Object.keys(errors).length === 0, errors };
}
function validateAgentRegistration(input) {
  const errors = {};
  if (!input.agency_name || input.agency_name.trim().length < 2) {
    errors.agency_name = "Nama lengkap / usaha agent wajib diisi.";
  }
  if (!input.pic_name || input.pic_name.trim().length < 2) {
    errors.pic_name = "Nama penanggung jawab wajib diisi.";
  }
  if (!input.email || !EMAIL_REGEX.test(input.email.trim())) {
    errors.email = "Email aktif yang valid wajib diisi.";
  }
  if (!input.phone || !PHONE_REGEX.test(input.phone.trim())) {
    errors.phone = "Nomor HP / WhatsApp aktif wajib diisi.";
  }
  if (!input.password || input.password.length < 8) {
    errors.password = "Password minimal 8 karakter.";
  }
  if (input.password !== input.confirm_password) {
    errors.confirm_password = "Konfirmasi password tidak cocok.";
  }
  if (!input.address || input.address.trim().length < 5) {
    errors.address = "Alamat lengkap wajib diisi.";
  }
  if (!input.city || input.city.trim().length < 2) {
    errors.city = "Kota / Kabupaten wajib diisi.";
  }
  if (!input.province || input.province.trim().length < 2) {
    errors.province = "Provinsi wajib diisi.";
  }
  if (!input.bank_name || input.bank_name.trim().length < 2) {
    errors.bank_name = "Nama bank wajib diisi.";
  }
  if (!input.bank_account_number || input.bank_account_number.trim().length < 5) {
    errors.bank_account_number = "Nomor rekening wajib diisi.";
  }
  if (!input.bank_account_holder || input.bank_account_holder.trim().length < 2) {
    errors.bank_account_holder = "Nama pemilik rekening wajib diisi.";
  }
  return { valid: Object.keys(errors).length === 0, errors };
}
function checkScheduleCapacity(schedule, requestedGuests) {
  const safeReq = Math.max(0, Math.floor(Number(requestedGuests) || 0));
  const remainingBefore = Math.max(0, schedule.capacity - schedule.booked_seats);
  if (schedule.status === "cancelled" || schedule.status === "completed") {
    return {
      ok: false,
      remainingBefore,
      remainingAfter: remainingBefore,
      error: "Jadwal trip ini sudah ditutup atau selesai."
    };
  }
  if (safeReq <= 0) {
    return {
      ok: false,
      remainingBefore,
      remainingAfter: remainingBefore,
      error: "Jumlah peserta minimal 1 orang."
    };
  }
  if (safeReq > remainingBefore) {
    return {
      ok: false,
      remainingBefore,
      remainingAfter: remainingBefore,
      error: `Kuota tidak mencukupi. Sisa kursi tersedia: ${remainingBefore} peserta.`
    };
  }
  return {
    ok: true,
    remainingBefore,
    remainingAfter: remainingBefore - safeReq
  };
}
function computeBookingAmounts(params) {
  const adults = Math.max(1, Math.floor(Number(params.adultsCount) || 1));
  const children = Math.max(0, Math.floor(Number(params.childrenCount) || 0));
  const adultPrice = Math.max(0, Number(params.unitPriceIdr) || 0);
  const childPrice = params.childPriceIdr !== void 0 ? Math.max(0, Number(params.childPriceIdr)) : Math.round(adultPrice * 0.75);
  const computedTotal = params.customTotal !== void 0 && params.customTotal > 0 ? Math.round(params.customTotal) : Math.round(adults * adultPrice + children * childPrice);
  const minPct = Math.min(100, Math.max(10, Number(params.minDpPercentage ?? 30)));
  const dpRequiredAmount = Math.round(computedTotal * minPct / 100);
  return { totalAmount: computedTotal, dpRequiredAmount };
}
function computeBookingPaymentLedger(params) {
  const total = Math.max(0, Math.round(params.totalAmount || 0));
  const verifiedSum = params.transactions.filter((t) => t.status === "verified").reduce((acc, t) => acc + Math.max(0, Number(t.amount) || 0), 0);
  const pendingCount = params.transactions.filter((t) => t.status === "awaiting_verification").length;
  const rejectedCount = params.transactions.filter((t) => t.status === "rejected").length;
  const activeRefunds = params.refunds || [];
  if (activeRefunds.some((r) => r.status === "completed")) {
    return {
      paidAmount: verifiedSum,
      remainingAmount: Math.max(0, total - verifiedSum),
      paymentStatus: "refunded",
      hasPendingVerification: false,
      hasDpVerified: false
    };
  }
  if (activeRefunds.some((r) => r.status === "processing")) {
    return {
      paidAmount: verifiedSum,
      remainingAmount: Math.max(0, total - verifiedSum),
      paymentStatus: "refund_processing",
      hasPendingVerification: pendingCount > 0,
      hasDpVerified: verifiedSum > 0
    };
  }
  const remainingAmount = Math.max(0, total - verifiedSum);
  const hasDpVerified = verifiedSum > 0 && verifiedSum < total;
  let paymentStatus = "unpaid";
  if (total > 0 && verifiedSum >= total) {
    paymentStatus = "paid";
  } else if (verifiedSum > 0 && verifiedSum < total) {
    paymentStatus = pendingCount > 0 ? "awaiting_verification" : "dp_received";
  } else if (pendingCount > 0) {
    paymentStatus = "awaiting_verification";
  } else if (rejectedCount > 0) {
    paymentStatus = "rejected";
  }
  return {
    paidAmount: verifiedSum,
    remainingAmount,
    paymentStatus,
    hasPendingVerification: pendingCount > 0,
    hasDpVerified
  };
}
function calculateCommissionAmount(params) {
  const rate = Math.max(0, Number(params.rate) || 0);
  if (params.commissionType === "fixed_per_guest") {
    return Math.round(Math.max(1, params.guestsCount) * rate);
  }
  return Math.round(Math.max(0, params.bookingTotal) * rate / 100);
}
function canIssueETicket(booking) {
  if (booking.status === "cancelled" || booking.status === "rejected") {
    return { allowed: false, reason: "Booking yang dibatalkan atau ditolak tidak dapat diterbitkan E-Ticket." };
  }
  const eligiblePayment = ["dp_received", "awaiting_settlement", "paid"];
  if (!eligiblePayment.includes(booking.payment_status) && booking.paid_amount <= 0) {
    return {
      allowed: false,
      reason: "Minimal pembayaran DP harus sudah terverifikasi sebelum menerbitkan E-Ticket."
    };
  }
  return { allowed: true };
}
function evaluateTicketScan(ticket) {
  if (!ticket) {
    return { valid: false, code: "NOT_FOUND", message: "Nomor tiket tidak ditemukan di sistem Travelerspapua." };
  }
  if (ticket.status === "cancelled" || ticket.status === "invalid") {
    return { valid: false, code: "CANCELLED", message: "Tiket telah dibatalkan atau dinyatakan tidak berlaku." };
  }
  if (ticket.status === "used") {
    return {
      valid: false,
      code: "ALREADY_USED",
      message: `Tiket sudah digunakan check-in pada ${ticket.checked_in_at || "-"}.`
    };
  }
  return {
    valid: true,
    code: "VALID",
    message: "Tiket valid dan siap untuk keberangkatan / check-in."
  };
}
function extractTicketLookupCode(rawInput) {
  const trimmed = String(rawInput || "").trim();
  if (!trimmed) return "";
  if (trimmed.includes("|")) {
    const parts = trimmed.split("|").map((p) => p.trim()).filter(Boolean);
    return (parts[1] || parts[0] || trimmed).toUpperCase();
  }
  return trimmed.toUpperCase();
}
function describeUnissuedBookingStatus(booking) {
  if (booking.status === "rejected") {
    return {
      headline: "Booking Ditolak oleh Super Admin / Admin",
      detail: booking.rejection_reason ? `E-Ticket tidak diterbitkan karena booking ditolak: ${booking.rejection_reason}` : "E-Ticket tidak diterbitkan karena booking ditolak oleh tim admin."
    };
  }
  if (booking.status === "cancelled") {
    return {
      headline: "Booking Dibatalkan",
      detail: booking.rejection_reason ? `E-Ticket belum/tidak diterbitkan karena booking berstatus dibatalkan (${booking.rejection_reason}).` : "E-Ticket belum/tidak diterbitkan karena booking berstatus dibatalkan."
    };
  }
  if (booking.payment_status === "rejected") {
    return {
      headline: "Pembayaran Perlu Diperbaiki",
      detail: "Bukti pembayaran terakhir ditolak. Silakan unggah ulang bukti transfer di Akun Tamu agar E-Ticket dapat diterbitkan."
    };
  }
  if (booking.payment_status === "awaiting_verification") {
    return {
      headline: "Bukti Pembayaran Sedang Diverifikasi Admin",
      detail: "E-Ticket akan segera diterbitkan oleh Admin / Super Admin setelah bukti transfer Anda selesai diverifikasi."
    };
  }
  if (booking.status === "pending" || booking.status === "awaiting_confirmation") {
    return {
      headline: "Menunggu Konfirmasi Admin / Super Admin",
      detail: "Pesanan Anda sedang ditinjau oleh tim kami. E-Ticket akan diterbitkan setelah konfirmasi jadwal & verifikasi pembayaran DP."
    };
  }
  if (booking.status === "confirmed" || booking.status === "awaiting_payment") {
    return {
      headline: "Booking Dikonfirmasi \xB7 Menunggu Pembayaran DP",
      detail: "Booking Anda sudah dikonfirmasi. Silakan selesaikan pembayaran minimal DP melalui Akun Tamu untuk penerbitan E-Ticket QR."
    };
  }
  if (booking.status === "dp_paid" || booking.payment_status === "dp_received") {
    return {
      headline: "DP Terverifikasi \xB7 E-Ticket Menunggu Penerbitan",
      detail: "Pembayaran DP sudah diverifikasi. Admin / Super Admin sedang memproses penerbitan E-Ticket QR resmi Anda."
    };
  }
  if (booking.status === "paid" || booking.status === "ongoing" || booking.status === "completed") {
    return {
      headline: "Pembayaran Lunas \xB7 E-Ticket Dalam Proses Penerbitan",
      detail: "Pembayaran Anda tercatat lunas. Jika E-Ticket QR belum muncul, silakan hubungi Admin melalui WhatsApp."
    };
  }
  return {
    headline: "E-Ticket Belum Diterbitkan",
    detail: "Booking tercatat di sistem dan sedang menunggu pemrosesan E-Ticket oleh Super Admin / Admin."
  };
}
function resolveGuestTicketLookup(rawInput, tickets, bookings) {
  const code = extractTicketLookupCode(rawInput);
  if (!code) {
    return {
      outcome: "not_found",
      registered: false,
      valid: false,
      code: "NOT_FOUND",
      message: "Masukkan nomor E-Ticket atau kode booking terlebih dahulu."
    };
  }
  const ticket = tickets.find(
    (t) => t.ticket_number.toUpperCase() === code || t.booking_code.toUpperCase() === code || t.qr_payload.toUpperCase() === rawInput.trim().toUpperCase()
  );
  if (ticket) {
    const check = evaluateTicketScan(ticket);
    return {
      outcome: "ticket_registered",
      registered: true,
      valid: check.valid,
      code: check.code,
      message: check.message,
      ticket
    };
  }
  const booking = bookings.find(
    (b) => !b.deleted_at && b.booking_code.toUpperCase() === code
  );
  if (booking) {
    const { headline, detail } = describeUnissuedBookingStatus(booking);
    const latestNote = booking.notes && booking.notes.length > 0 ? booking.notes[booking.notes.length - 1]?.note : void 0;
    return {
      outcome: "not_issued_yet",
      registered: false,
      valid: false,
      code: "TICKET_NOT_ISSUED",
      message: `${headline}. ${detail}`,
      booking_status_info: {
        booking_code: booking.booking_code,
        service_name: booking.service_name,
        guest_name: booking.full_name,
        departure_date: booking.arrival_date,
        return_date: booking.departure_date,
        guests_count: booking.guests_count,
        booking_status: booking.status,
        payment_status: booking.payment_status,
        paid_amount: booking.paid_amount,
        remaining_amount: booking.remaining_amount,
        rejection_reason: booking.rejection_reason,
        admin_note: latestNote,
        status_headline: headline,
        status_detail: detail
      }
    };
  }
  return {
    outcome: "not_found",
    registered: false,
    valid: false,
    code: "NOT_FOUND",
    message: "E-Ticket belum terdaftar dan kode booking tidak ditemukan. Periksa kembali kode Anda atau hubungi Admin."
  };
}
function computeFinancialSummary(params) {
  const activeBookings = params.bookings.filter(
    (b) => !b.deleted_at && b.status !== "cancelled" && b.status !== "rejected"
  );
  const gross_booking_value = activeBookings.reduce((s, b) => s + Math.max(0, b.total_amount || 0), 0);
  const verifiedPayments = params.payments.filter((p) => p.status === "verified");
  const verified_cash_in = verifiedPayments.reduce((s, p) => s + Math.max(0, p.amount || 0), 0);
  const dp_cash_in = verifiedPayments.filter((p) => p.payment_kind === "dp").reduce((s, p) => s + Math.max(0, p.amount || 0), 0);
  const settlement_cash_in = verifiedPayments.filter((p) => p.payment_kind === "settlement" || p.payment_kind === "full").reduce((s, p) => s + Math.max(0, p.amount || 0), 0);
  const outstanding_receivables = activeBookings.reduce((s, b) => s + Math.max(0, b.remaining_amount || 0), 0);
  const approved_expenses = params.expenses.filter((e) => e.approval_status === "approved").reduce((s, e) => s + Math.max(0, e.amount || 0), 0);
  const pending_expenses = params.expenses.filter((e) => e.approval_status === "pending").reduce((s, e) => s + Math.max(0, e.amount || 0), 0);
  const activeCommissions = params.commissions.filter((c) => c.status !== "cancelled");
  const total_commissions = activeCommissions.reduce((s, c) => s + Math.max(0, c.commission_amount || 0), 0);
  const paid_commissions = activeCommissions.filter((c) => c.status === "paid").reduce((s, c) => s + Math.max(0, c.commission_amount || 0), 0);
  const unpaid_commissions = Math.max(0, total_commissions - paid_commissions);
  const completed_refunds = params.refunds.filter((r) => r.status === "completed").reduce((s, r) => s + Math.max(0, r.amount || 0), 0);
  const net_operating_profit = verified_cash_in - completed_refunds - approved_expenses - total_commissions;
  return {
    gross_booking_value,
    verified_cash_in,
    dp_cash_in,
    settlement_cash_in,
    outstanding_receivables,
    approved_expenses,
    pending_expenses,
    total_commissions,
    paid_commissions,
    unpaid_commissions,
    completed_refunds,
    net_operating_profit
  };
}
function generateSerialCode(prefix, now = /* @__PURE__ */ new Date(), suffix) {
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  const rand = suffix ?? Math.random().toString(36).substring(2, 6).toUpperCase();
  return `${prefix}-${y}${m}${d}-${rand}`;
}
function matchesAnalyticsFilter(dateIso, meta, filter) {
  const day = dateIso.slice(0, 10);
  if (filter.dateFrom && day < filter.dateFrom) return false;
  if (filter.dateTo && day > filter.dateTo) return false;
  if (filter.year && !day.startsWith(filter.year)) return false;
  if (filter.month && !day.startsWith(filter.month)) return false;
  if (filter.adminId && meta.adminId !== filter.adminId) return false;
  if (filter.agentId && meta.agentId !== filter.agentId) return false;
  if (filter.serviceId && meta.serviceId !== filter.serviceId) return false;
  return true;
}
function isNotificationForUser(notification, user) {
  if (notification.recipient_user_id !== null && notification.recipient_user_id !== void 0) {
    return notification.recipient_user_id === user.id;
  }
  if (user.role_slug === "guest" || user.role_slug === "agent") {
    return false;
  }
  if (user.role_slug === "super_admin") {
    return notification.recipient_role === "super_admin" || notification.recipient_role === "admin" || notification.recipient_role === "all";
  }
  if (user.role_slug === "admin") {
    return notification.recipient_role === "admin" || notification.recipient_role === "all";
  }
  return false;
}

// src/utils/currency.ts
var MAX_SERVICE_PHOTOS = 5;
function normalizeServicePhotos(galleryImages, featuredImage) {
  const seen = /* @__PURE__ */ new Set();
  const result = [];
  const pushUnique = (raw) => {
    const trimmed = typeof raw === "string" ? raw.trim() : "";
    if (!trimmed || seen.has(trimmed)) return;
    seen.add(trimmed);
    result.push(trimmed);
  };
  pushUnique(featuredImage);
  if (Array.isArray(galleryImages)) {
    for (const img of galleryImages) {
      if (result.length >= MAX_SERVICE_PHOTOS) break;
      pushUnique(img);
    }
  }
  return result.slice(0, MAX_SERVICE_PHOTOS);
}
function normalizeItinerary(itinerary) {
  if (!itinerary) return [];
  const list = Array.isArray(itinerary) ? itinerary : String(itinerary).split(/\r?\n/);
  return list.map((item) => String(item).trim()).filter(Boolean);
}

// server/db.ts
var APP_ROOT = typeof __dirname !== "undefined" && import_node_fs.default.existsSync(import_node_path.default.resolve(__dirname, "package.json")) ? __dirname : process.cwd();
var DATA_DIR = import_node_path.default.resolve(APP_ROOT, "data");
var DB_FILE = import_node_path.default.join(DATA_DIR, "travelerspapua.db.json");
function hashPassword(password) {
  const salt = import_node_crypto.default.randomBytes(16).toString("hex");
  const derived = import_node_crypto.default.scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${derived}`;
}
function verifyPassword(password, storedHash) {
  const parts = storedHash.split(":");
  if (parts.length !== 2) return false;
  const [salt, keyHex] = parts;
  const derived = import_node_crypto.default.scryptSync(password, salt, 64);
  const keyBuf = Buffer.from(keyHex, "hex");
  if (derived.length !== keyBuf.length) return false;
  return import_node_crypto.default.timingSafeEqual(derived, keyBuf);
}
var ALL_PERMISSIONS = SUPER_ADMIN_PERMISSIONS;
function createSeedData() {
  const now = (/* @__PURE__ */ new Date()).toISOString();
  const roles = buildDefaultRoles(now);
  const users = [
    {
      id: 1,
      name: "Founder Travelerspapua",
      email: "superadmin@travelerspapua.com",
      phone: "+628214959955",
      role_id: 1,
      role_slug: "super_admin",
      permissions: ALL_PERMISSIONS,
      is_active: true,
      password_hash: hashPassword("PapuaAdmin2026!"),
      created_at: now,
      updated_at: now
    },
    {
      id: 2,
      name: "Koordinator Waisai",
      email: "admin@travelerspapua.com",
      phone: "+628214959955",
      role_id: 2,
      role_slug: "admin",
      permissions: ADMIN_DEFAULT_PERMISSIONS,
      is_active: true,
      password_hash: hashPassword("WaisaiStaff2026!"),
      created_at: now,
      updated_at: now
    },
    {
      id: 3,
      name: "Nadia Kusuma",
      email: "guest@travelerspapua.com",
      phone: "+6281234567890",
      role_id: 3,
      role_slug: "guest",
      permissions: [],
      is_active: true,
      password_hash: hashPassword("GuestPapua2026!"),
      created_at: now,
      updated_at: now
    },
    {
      id: 4,
      name: "Papua Horizon Travel (Rionaldo)",
      email: "agent@travelerspapua.com",
      phone: "+628114820991",
      role_id: 4,
      role_slug: "agent",
      permissions: [],
      is_active: true,
      password_hash: hashPassword("AgentPapua2026!"),
      created_at: now,
      updated_at: now
    },
    {
      id: 5,
      name: "Nusantara Bahari Tour",
      email: "nusantara.agent@example.com",
      phone: "+6285299104432",
      role_id: 4,
      role_slug: "agent",
      permissions: [],
      is_active: false,
      password_hash: hashPassword("AgentPending2026!"),
      created_at: now,
      updated_at: now
    }
  ];
  const service_categories = [
    {
      id: 1,
      name: "Homestay & Resort",
      slug: "homestay-resort",
      description: "Penginapan tepi pantai dan atas air milik masyarakat adat & pengelola lokal di Selat Dampier.",
      sort_order: 1,
      is_active: true,
      translations: {
        en: { name: "Homestays & Resorts", description: "Beachfront and overwater stays run by indigenous Papuan hosts across the Dampier Strait." }
      },
      created_at: now,
      updated_at: now
    },
    {
      id: 2,
      name: "Diving & Snorkeling",
      slug: "diving-snorkeling",
      description: "Pusat selam terverifikasi dan pemandu snorkeling lokal di terumbu karang terbaik Raja Ampat.",
      sort_order: 2,
      is_active: true,
      translations: {
        en: { name: "Diving & Snorkeling", description: "Verified dive centers and local snorkeling guides across Raja Ampat coral reefs." }
      },
      created_at: now,
      updated_at: now
    },
    {
      id: 3,
      name: "Open Trip & Private Trip",
      slug: "open-private-trip",
      description: "Perjalanan perahu ke Piaynemo, Wayag, Teluk Kabui, dan wisata kota Sorong.",
      sort_order: 3,
      is_active: true,
      translations: {
        en: { name: "Open & Private Trips", description: "Boat excursions to Piaynemo, Wayag, Kabui Bay, and Sorong city routes." }
      },
      created_at: now,
      updated_at: now
    },
    {
      id: 4,
      name: "Tiket Kapal Sorong\u2013Waisai",
      slug: "tiket-kapal",
      description: "Koordinasi pemesanan tiket kapal cepat rute Sorong\u2013Waisai PP termasuk antar-jemput dermaga.",
      sort_order: 4,
      is_active: true,
      translations: {
        en: { name: "Sorong\u2013Waisai Ferry Tickets", description: "Fast ferry ticket coordination between Sorong and Waisai with port assistance." }
      },
      created_at: now,
      updated_at: now
    },
    {
      id: 5,
      name: "Transportasi Darat (Waisai)",
      slug: "transportasi-waisai",
      description: "Mobil dan pengemudi lokal di Pulau Waigeo untuk transfer pelabuhan, bandara, dan tur darat.",
      sort_order: 5,
      is_active: true,
      translations: {
        en: { name: "Land Transport (Waisai)", description: "Local drivers and vehicles on Waigeo Island for port and airport transfers." }
      },
      created_at: now,
      updated_at: now
    },
    {
      id: 6,
      name: "Transportasi Darat (Sorong)",
      slug: "transportasi-sorong",
      description: "Penjemputan Bandara Domine Eduard Osok (SOQ) menuju Pelabuhan Rakyat Sorong atau hotel.",
      sort_order: 6,
      is_active: true,
      translations: {
        en: { name: "Land Transport (Sorong)", description: "Airport pickups from DEO Sorong to Sorong Harbor or city hotels." }
      },
      created_at: now,
      updated_at: now
    },
    {
      id: 7,
      name: "Merchandise & Oleh-oleh",
      slug: "merchandise-oleh-oleh",
      description: "Noken asli Papua, ukiran kayu, kopi pegunungan Papua, dan perlengkapan perjalanan ramah karang.",
      sort_order: 8,
      is_active: true,
      translations: {
        en: { name: "Merchandise & Souvenirs", description: "Authentic Papuan Noken bags, local carvings, highland coffee, and reef-safe gear." }
      },
      created_at: now,
      updated_at: now
    },
    {
      id: 8,
      name: "Transportasi Speedboat",
      slug: "transportasi-speedboat",
      description: "Charter dan transfer speedboat antar pulau dari Sorong, Waisai, dan seluruh kampung wisata di Raja Ampat.",
      sort_order: 5,
      is_active: true,
      translations: {
        en: { name: "Speedboat Transport", description: "Private speedboat charters and inter-island transfers across Sorong, Waisai, and Raja Ampat islands." }
      },
      created_at: now,
      updated_at: now
    }
  ];
  const services = [
    {
      id: 1,
      category_id: 1,
      category_name: "Homestay & Resort",
      category_slug: "homestay-resort",
      name: "Yenbeser Lagoon Overwater Homestay",
      slug: "yenbeser-lagoon-overwater-homestay",
      short_description: "Bungalow kayu di atas air jernih Kampung Yenbeser dengan akses langsung house reef dan makan 3x sehari.",
      full_description: "Terletak di pesisir tenang Kampung Yenbeser, Pulau Gam, homestay ini dikelola langsung oleh keluarga lokal yang telah diverifikasi tim DAMPIER. Kamar dilengkapi kelambu, kasur bersih, colokan listrik sore\u2013pagi, serta dermaga pribadi untuk snorkeling langsung di depan kamar.",
      price_idr: 65e4,
      price_label: "Rp650.000 / orang / malam (termasuk makan 3x)",
      location: "Pulau Gam, Selat Dampier",
      duration_label: "Minimal 2 Malam (Check-in 14:00 WIT)",
      meeting_point: "Pelabuhan Waisai (penjemputan perahu 35 menit)",
      itinerary: [
        "Hari 1: Penjemputan di Pelabuhan Waisai menuju Kampung Yenbeser & check-in bungalow atas air.",
        "Hari 1 Sore: Snorkeling santai di house reef depan homestay dan menikmati matahari terbenam.",
        "Hari 2 Pagi: Sarapan lokal, eksplorasi terumbu karang Selat Dampier & pengamatan burung cenderawasih.",
        "Hari 2 Siang: Makan siang hangat di dermaga kayu, istirahat & foto di laguna jernih Yenbeser.",
        "Hari 3 Pagi: Sarapan, persiapan check-out dan pengantaran perahu kembali ke Pelabuhan Waisai."
      ],
      facilities: ["Makan 3x sehari (menu lokal segar)", "Kopi, teh & air minum isi ulang", "Dermaga snorkeling langsung", "Kamar mandi bersih & kelambu", "Listrik genset 18.00\u201306.00 WIT"],
      exclusions: [
        "Kartu konservasi BLUD Raja Ampat Rp1.000.000",
        "Tiket kapal cepat Sorong\u2013Waisai Rp175.000"
      ],
      requirements: [
        "Paspor atau KTP aktif saat check-in",
        "Tabir surya ramah karang"
      ],
      additional_info: "Jarak tempuh perahu sekitar 35 menit dari Pelabuhan Waisai. Tim kami membantu mengatur perahu penjemputan langsung dari dermaga.",
      cancellation_policy: "Pembatalan H-14 mendapat pengembalian penuh kecuali biaya transfer bank. Perubahan jadwal fleksibel menyesuaikan ketersediaan kamar.",
      contact_whatsapp: "https://wa.me/628214959955",
      featured_image: "/src/assets/images/dampier_homestay_1796791820739.jpg",
      gallery_images: [
        "/src/assets/images/dampier_homestay_1796791820739.jpg",
        "/src/assets/images/hero_raja_ampat_1796791820892.jpg",
        "/src/assets/images/diving_coral_reef_1796791819771.jpg",
        "/src/assets/images/misool_raja_ampat_lagoon_1796827875267.jpg",
        "/src/assets/images/speedboat_sorong_waisai_1796791821367.jpg"
      ],
      is_published: true,
      is_featured: true,
      sort_order: 1,
      translations: {
        en: {
          name: "Yenbeser Lagoon Overwater Homestay",
          short_description: "Timber overwater bungalows in Yenbeser Village with direct house-reef access and 3 daily home-cooked meals.",
          full_description: "Located along the calm shore of Yenbeser Village on Gam Island, this homestay is run by a local Papuan family verified in person by our DAMPIER team. Includes clean bedding, mosquito nets, evening generator power, and a private snorkeling jetty.",
          price_label: "IDR 650,000 / guest / night (3 meals included)"
        }
      },
      created_at: now,
      updated_at: now,
      deleted_at: null
    },
    {
      id: 2,
      category_id: 2,
      category_name: "Diving & Snorkeling",
      category_slug: "diving-snorkeling",
      name: "Selat Dampier Reef Diving & Manta Trip",
      slug: "selat-dampier-reef-diving-manta-trip",
      short_description: "Paket 2\u20133 kali penyelaman di Cape Kri, Sardine Reef, dan Manta Sandy bersama dive guide bersertifikat.",
      full_description: "Jelajahi keanekaragaman hayati laut tertinggi di dunia bersama dive center mitra lokal di Kri dan Mansuar. Perahu dilengkapi rak tabung, jaket pelampung, P3K, oksigen darurat, serta makan siang hangat di pulau.",
      price_idr: 195e4,
      price_label: "Rp1.950.000 / penyelam (2 dives + perahu)",
      location: "Pulau Kri & Mansuar, Raja Ampat",
      itinerary: [
        "07:30 WIT: Persiapan perlengkapan & briefing keselamatan bersama dive guide bersertifikat.",
        "08:15 WIT: Penyelaman pertama di titik terumbu karang Cape Kri / Sardine Reef.",
        "10:30 WIT: Istirahat di pantai pasir putih, camilan & air minum hangat.",
        "11:30 WIT: Penyelaman kedua di Manta Sandy & makan siang di pulau sebelum kembali."
      ],
      facilities: ["2x guided boat dive", "Tabung & pemberat", "Makan siang & air minum", "Dive guide lokal berpengalaman", "Peralatan keselamatan lengkap"],
      additional_info: "Sertifikat selam minimal Open Water diperlukan. Penyewaan alat selam lengkap tersedia dengan biaya terpisah yang tertera transparan.",
      cancellation_policy: "Jika cuaca atau gelombang dinyatakan tidak aman oleh kapten dan Syahbandar, jadwal digeser atau biaya dikembalikan.",
      contact_whatsapp: "https://wa.me/628214959955",
      featured_image: "/src/assets/images/diving_coral_reef_1796791819771.jpg",
      gallery_images: [
        "/src/assets/images/diving_coral_reef_1796791819771.jpg",
        "/src/assets/images/hero_raja_ampat_1796791820892.jpg",
        "/src/assets/images/misool_raja_ampat_lagoon_1796827875267.jpg",
        "/src/assets/images/dampier_homestay_1796791820739.jpg",
        "/src/assets/images/speedboat_sorong_waisai_1796791821367.jpg"
      ],
      is_published: true,
      is_featured: true,
      sort_order: 2,
      translations: {
        en: {
          name: "Dampier Strait Reef Diving & Manta Trip",
          short_description: "2-dive boat excursion to Cape Kri, Sardine Reef, and Manta Sandy with certified local dive guides.",
          price_label: "IDR 1,950,000 / diver (2 dives + boat)"
        }
      },
      created_at: now,
      updated_at: now,
      deleted_at: null
    },
    {
      id: 3,
      category_id: 3,
      category_name: "Open Trip & Private Trip",
      category_slug: "open-private-trip",
      name: "Piaynemo, Telaga Bintang & Pasir Timbul Private Boat",
      slug: "piaynemo-telaga-bintang-private-boat",
      short_description: "Perjalanan sehari penuh dengan speedboat bermesin ganda menuju gugusan karst Piaynemo dan Desa Sauwandarek.",
      full_description: "Rute ikonik Raja Ampat yang dirancang agar nyaman dan tidak terburu-buru. Anda akan berangkat pagi dari Waisai atau homestay di Selat Dampier menuju puncak pandang Piaynemo, Telaga Bintang, berenang bersama ikan di dermaga Sauwandarek, dan singgah di Pasir Timbul saat air surut.",
      price_idr: 58e5,
      price_label: "Rp5.800.000 / perahu (maks. 8 orang)",
      location: "Piaynemo & Sauwandarek, Raja Ampat",
      itinerary: [
        "07:30 WIT: Berangkat dari Waisai atau dermaga homestay dengan speedboat bermesin ganda.",
        "09:30 WIT: Trekking ringan ke puncak karst Piaynemo & Telaga Bintang.",
        "12:00 WIT: Istirahat makan siang & snorkeling di dermaga Kampung Wisata Sauwandarek.",
        "14:30 WIT: Singgah foto di hamparan Pasir Timbul saat air surut dan kembali sore."
      ],
      facilities: ["Speedboat mesin ganda + BBM", "Kapten & kru lokal berpengalaman", "Jaket pelampung sesuai jumlah tamu", "Kotak pendingin & air mineral", "Koordinasi jam surut Pasir Timbul"],
      additional_info: "Tarif perahu dihitung per unit perahu (bukan per kepala bila memesan private), sehingga lebih hemat untuk rombongan 4\u20138 orang.",
      cancellation_policy: "Perubahan tanggal gratis hingga H-7. Pembatalan karena cuaca buruk mendapat penjadwalan ulang prioritas.",
      contact_whatsapp: "https://wa.me/628214959955",
      featured_image: "/src/assets/images/hero_raja_ampat_1796791820892.jpg",
      gallery_images: [
        "/src/assets/images/hero_raja_ampat_1796791820892.jpg",
        "/src/assets/images/speedboat_sorong_waisai_1796791821367.jpg",
        "/src/assets/images/misool_raja_ampat_lagoon_1796827875267.jpg",
        "/src/assets/images/diving_coral_reef_1796791819771.jpg",
        "/src/assets/images/dampier_homestay_1796791820739.jpg"
      ],
      is_published: true,
      is_featured: true,
      sort_order: 3,
      translations: {
        en: {
          name: "Piaynemo, Star Lagoon & Sandbank Private Boat",
          short_description: "Full-day twin-engine speedboat charter to Piaynemo karst viewpoints and Sauwandarek Village.",
          price_label: "IDR 5,800,000 / boat (up to 8 guests)"
        }
      },
      created_at: now,
      updated_at: now,
      deleted_at: null
    },
    {
      id: 4,
      category_id: 4,
      category_name: "Tiket Kapal Sorong\u2013Waisai",
      category_slug: "tiket-kapal",
      name: "Koordinasi Tiket Kapal Cepat Sorong\u2013Waisai PP",
      slug: "tiket-kapal-cepat-sorong-waisai",
      short_description: "Pengurusan tiket resmi kelas Ekonomi atau VIP keberangkatan 09:00 & 14:00 WIT tanpa antre di loket pelabuhan.",
      full_description: "Kami bantu mengamankan kursi kapal cepat (Bahari Express / Marina Express) rute Pelabuhan Rakyat Sorong \u2013 Pelabuhan Waisai serta membantu pengurusan retribusi pelabuhan dan panduan pengambilan kartu BLUD konservasi.",
      price_idr: 175e3,
      price_label: "Mulai Rp175.000 (WNI Ekonomi) \xB7 Rp300.000 (VIP)",
      location: "Pelabuhan Sorong \u2013 Pelabuhan Waisai",
      facilities: ["Kursi resmi terkonfirmasi", "Penyerahan boarding pass oleh kru di pelabuhan", "Panduan pengurusan kartu BLUD Sorong", "Informasi real-time perubahan jam sandar"],
      additional_info: "Tarif resmi: VIP Rp300.000 \xB7 WNA Ekonomi Rp200.000 \xB7 WNI luar Raja Ampat Rp175.000 \xB7 KTP Raja Ampat Rp125.000. Retribusi pelabuhan Sorong Rp12.000 & Waisai Rp5.000.",
      cancellation_policy: "Mengikuti aturan resmi operator kapal cepat Sorong\u2013Waisai.",
      contact_whatsapp: "https://wa.me/628214959955",
      featured_image: "/src/assets/images/speedboat_sorong_waisai_1796791821367.jpg",
      gallery_images: ["/src/assets/images/speedboat_sorong_waisai_1796791821367.jpg"],
      is_published: true,
      is_featured: true,
      sort_order: 4,
      created_at: now,
      updated_at: now,
      deleted_at: null
    },
    {
      id: 5,
      category_id: 5,
      category_name: "Transportasi Darat (Waisai)",
      category_slug: "transportasi-waisai",
      name: "Sewa Mobil & Transfer Bandara/Pelabuhan Waisai",
      slug: "transportasi-darat-waisai",
      short_description: "Layanan antar-jemput Pelabuhan Waisai, Bandara Marinda, Kali Biru Warsambin, dan belanja logistik di kota Waisai.",
      full_description: "Kendaraan MPV bersih dengan pengemudi lokal asli Waigeo yang hafal kondisi jalan, lokasi ATM aktif, konter Telkomsel, serta jalur menuju destinasi darat seperti Kali Biru dan titik pengamatan Cenderawasih.",
      price_idr: 75e4,
      price_label: "Mulai Rp250.000 (transfer) \xB7 Rp750.000 (sewa harian)",
      location: "Waisai, Pulau Waigeo",
      facilities: ["Mobil ber-AC kapasitas 4\u20136 tamu", "Pengemudi lokal berpengalaman", "Termasuk BBM rute dalam kota Waisai", "Bantuan singgah ATM / minimarket"],
      additional_info: "Untuk rute jauh seperti Kali Biru atau Warsambin, harga disesuaikan jarak tempuh dan tertera jelas sebelum keberangkatan.",
      cancellation_policy: "Gratis pembatalan hingga 24 jam sebelum penjemputan.",
      contact_whatsapp: "https://wa.me/628214959955",
      featured_image: "/src/assets/images/team_papua_field_1796791822819.jpg",
      gallery_images: ["/src/assets/images/team_papua_field_1796791822819.jpg"],
      is_published: true,
      is_featured: false,
      sort_order: 5,
      created_at: now,
      updated_at: now,
      deleted_at: null
    },
    {
      id: 6,
      category_id: 6,
      category_name: "Transportasi Darat (Sorong)",
      category_slug: "transportasi-sorong",
      name: "Penjemputan Bandara DEO Sorong \u2013 Pelabuhan & Hotel",
      slug: "transportasi-darat-sorong",
      short_description: "Penjemputan tepat waktu untuk pesawat tiba pukul 06:00 WIT agar terkejar kapal pagi 09:00 WIT menuju Waisai.",
      full_description: "Penerbangan malam dari Jakarta atau Makassar tiba pagi di Bandara Domine Eduard Osok Sorong. Pengemudi kami menunggu di pintu kedatangan dengan papan nama, membantu bagasi, dan mengantar langsung ke Pelabuhan Rakyat Sorong atau hotel transit.",
      price_idr: 2e5,
      price_label: "Rp200.000 / mobil (maks. 4 penumpang + bagasi)",
      location: "Kota Sorong, Papua Barat Daya",
      facilities: ["Pantauan jadwal kedatangan pesawat", "Mobil MPV ber-AC", "Driver lokal tepat waktu", "Bantuan arah loket BLUD Pelabuhan Sorong"],
      additional_info: "Tersedia juga layanan tur singkat Kota Sorong (Tembok Berlin, Pasar Jembatan Puri, atau oleh-oleh Papua) untuk jadwal kepulangan sore.",
      cancellation_policy: "Menyesuaikan jadwal penerbangan bila terjadi keterlambatan maskapai.",
      contact_whatsapp: "https://wa.me/628214959955",
      featured_image: "/src/assets/images/speedboat_sorong_waisai_1796791821367.jpg",
      gallery_images: ["/src/assets/images/speedboat_sorong_waisai_1796791821367.jpg"],
      is_published: true,
      is_featured: false,
      sort_order: 6,
      created_at: now,
      updated_at: now,
      deleted_at: null
    },
    {
      id: 7,
      category_id: 7,
      category_name: "Merchandise & Oleh-oleh",
      category_slug: "merchandise-oleh-oleh",
      name: "Paket Noken Asli & Kopi Pegunungan Papua",
      slug: "noken-asli-kopi-pegunungan-papua",
      short_description: "Karya pengrajin mama-mama Papua dan biji kopi Arabika pegunungan Papua dikemas rapi siap dibawa pulang.",
      full_description: "Setiap pembelian langsung mendukung perajin lokal di Sorong dan Raja Ampat. Paket berisi Noken anyaman tangan tradisional, 250g kopi Arabika Papua sangrai medium, dan stiker peta Selat Dampier.",
      price_idr: 35e4,
      price_label: "Rp350.000 / paket lengkap",
      location: "Sorong & Waisai, Papua Barat Daya",
      facilities: ["Noken anyaman tangan pengrajin lokal", "Kopi Arabika Papua 250g", "Tas kemasan ramah lingkungan", "Dapat diambil di Sorong atau dikirim"],
      additional_info: "Motif Noken bersifat unik karena dibuat manual oleh pengrajin lokal.",
      cancellation_policy: "Pesanan yang belum dikirim dapat dibatalkan kapan saja.",
      contact_whatsapp: "https://wa.me/628214959955",
      featured_image: "/src/assets/images/ebook_raja_ampat_cover_1796791821949.jpg",
      gallery_images: ["/src/assets/images/ebook_raja_ampat_cover_1796791821949.jpg"],
      is_published: true,
      is_featured: false,
      sort_order: 8,
      created_at: now,
      updated_at: now,
      deleted_at: null
    },
    {
      id: 8,
      category_id: 8,
      category_name: "Transportasi Speedboat",
      category_slug: "transportasi-speedboat",
      name: "Charter & Transfer Speedboat Antar Pulau Raja Ampat",
      slug: "transportasi-speedboat-raja-ampat",
      short_description: "Layanan sewa speedboat cepat dan transfer antar pulau langsung dari Pelabuhan Sorong atau Waisai menuju homestay dan resort tujuan Anda.",
      full_description: "Butuh penyeberangan fleksibel tanpa menunggu jadwal kapal reguler atau perlu transfer antar pulau di Selat Dampier, Kabui, hingga Misool? Kami menyediakan speedboat bermesin ganda yang terawat lengkap dengan kapten lokal berpengalaman, jaket pelampung berstandar keselamatan, serta koordinasi sandar langsung di dermaga homestay maupun resort Anda.",
      price_idr: 25e5,
      price_label: "Mulai Rp2.500.000 / trip (kapasitas 6\u201310 penumpang)",
      location: "Sorong, Waisai & Kepulauan Raja Ampat",
      facilities: [
        "Speedboat bermesin ganda terawat",
        "Kapten & kru asli Raja Ampat berpengalaman",
        "Jaket pelampung sesuai jumlah penumpang",
        "Sudah termasuk BBM rute yang disepakati",
        "Koordinasi penjemputan langsung dari dermaga Waisai / Sorong"
      ],
      additional_info: "Tarif menyesuaikan rute jarak tempuh dan ukuran mesin kapal (2x40 PK, 2x85 PK, atau 2x150 PK). Estimasi biaya transparan dihitung sebelum keberangkatan.",
      cancellation_policy: "Gratis perubahan jadwal apabila kondisi cuaca atau gelombang tidak memungkinkan menurut penilaian kapten dan Syahbandar.",
      contact_whatsapp: "https://wa.me/628214959955",
      featured_image: "/src/assets/images/speedboat_sorong_waisai_1796791821367.jpg",
      gallery_images: [
        "/src/assets/images/speedboat_sorong_waisai_1796791821367.jpg",
        "/src/assets/images/hero_raja_ampat_1796791820892.jpg"
      ],
      is_published: true,
      is_featured: true,
      sort_order: 5,
      created_at: now,
      updated_at: now,
      deleted_at: null
    }
  ];
  const ebooks = [
    {
      id: 1,
      title: "Panduan Saku Selat Dampier & Raja Ampat 2026",
      subtitle: "Panduan saku, bisa dibaca tanpa sinyal.",
      description: "Pulau demi pulau di Selat Dampier, peta DAMPIER Maps, biaya resmi, dan rencana perjalanan siap pakai, ditulis tim kami di Waisai.",
      cover_image: "/src/assets/images/ebook_raja_ampat_cover_1796791821949.jpg",
      pdf_url: "/api/public/ebooks/1/download",
      price_idr: 15e4,
      price_usd: 10,
      cta_label: "Order via WhatsApp Admin",
      external_link: "",
      sort_order: 1,
      is_active: true,
      translations: {
        en: {
          title: "Dampier Strait & Raja Ampat Pocket Guide 2026",
          subtitle: "Offline-ready pocket guide, readable without signal.",
          description: "Island by island in the Dampier Strait, DAMPIER Maps, official fees, and ready-to-use itineraries written by our Waisai team.",
          cta_label: "Order via Admin WhatsApp"
        }
      },
      created_at: now,
      updated_at: now,
      deleted_at: null
    },
    {
      id: 2,
      title: "Peta Dermaga, Jadwal Kapal & Checklist Sasi Standard",
      subtitle: "Referensi cepat dari Bandara Sorong hingga ke Pulau.",
      description: "Berisi koordinat dermaga, aturan adat Sasi di kampung-kampung Raja Ampat, daftar barang bawaan ramah terumbu karang, dan estimasi biaya tunai.",
      cover_image: "/src/assets/images/hero_raja_ampat_1796791820892.jpg",
      pdf_url: "/api/public/ebooks/2/download",
      price_idr: 15e4,
      price_usd: 10,
      cta_label: "Order via WhatsApp Admin",
      external_link: "",
      sort_order: 2,
      is_active: true,
      translations: {
        en: {
          title: "Harbor Map, Ferry Schedule & Sasi Standard Checklist",
          subtitle: "Quick reference from Sorong Airport to the outer islands.",
          description: "Includes jetty coordinates, Sasi customary marine guidelines, reef-safe packing checklist, and cash budgeting notes.",
          cta_label: "Order via Admin WhatsApp"
        }
      },
      created_at: now,
      updated_at: now,
      deleted_at: null
    }
  ];
  const travel_guides = [
    {
      id: 1,
      step_number: 1,
      title: "UANG TUNAI DAN ATM",
      summary: "ATM hanya tersedia di Sorong dan Waisai; siapkan uang tunai sebelum menyeberang.",
      content: "ATM hanya ada di Sorong dan Waisai. Di kampung semuanya dibayar tunai. Pesanan di DAMPIER dibayar di depan dengan kartu atau transfer, jadi uang tunai yang dibawa cukup untuk jajan dan oleh-oleh. Di pulau tidak ada ATM, dan ATM Waisai sering kosong.",
      details: [
        { label: "Lokasi ATM Terakhir", value: "Kota Sorong & Kota Waisai" },
        { label: "Transaksi di Kampung", value: "Tunai Rupiah (IDR)" }
      ],
      is_active: true,
      sort_order: 1,
      updated_at: now
    },
    {
      id: 2,
      step_number: 2,
      title: "JARINGAN INTERNET",
      summary: "Gunakan kartu SIM atau eSIM Telkomsel sebelum berlayar ke pulau.",
      content: "Hanya Telkomsel yang bisa diandalkan di Raja Ampat. Urus kartu SIM atau eSIM sebelum menyeberang, dan siapkan aplikasi yang memudahkan perjalanan di Indonesia.",
      details: [
        { label: "Provider Andal", value: "Telkomsel (SIM / eSIM)" },
        { label: "Saran Persiapan", value: "Unduh peta offline & panduan PDF sebelum berangkat" }
      ],
      is_active: true,
      sort_order: 2,
      updated_at: now
    },
    {
      id: 3,
      step_number: 3,
      title: "PENERBANGAN DAN KAPAL",
      summary: "Jadwal kapal cepat Sorong\u2013Waisai, tarif resmi kelas VIP & Ekonomi, dan retribusi pelabuhan.",
      content: "Penerbangan Jakarta ke Sorong biasanya berangkat malam dan tiba sekitar pukul 06:00 WIT. Usahakan keluar bandara paling lambat pukul 08:00 supaya terkejar kapal pagi ke Waisai. Kapal cepat antara Sorong dan Waisai menempuh sekitar dua jam.",
      details: [
        { label: "Sorong ke Waisai", value: "09:00 WIT dan 14:00 WIT" },
        { label: "Waisai ke Sorong", value: "09:00 WIT dan 14:00 WIT" },
        { label: "Tiket VIP", value: "Rp300.000" },
        { label: "WNA Ekonomi", value: "Rp200.000" },
        { label: "WNI Luar Raja Ampat", value: "Rp175.000" },
        { label: "Warga Ber-KTP Raja Ampat", value: "Rp125.000" },
        { label: "Retribusi Pelabuhan Sorong", value: "Rp12.000" },
        { label: "Retribusi Pelabuhan Waisai", value: "Rp5.000" }
      ],
      is_active: true,
      sort_order: 3,
      updated_at: now
    },
    {
      id: 4,
      step_number: 4,
      title: "RETRIBUSI WISATA",
      summary: "Retribusi wisata daerah dibayar online di sipari-rajaampat.id sebelum tiba.",
      content: "Retribusi wisata Rp1.000.000 (sekitar \u20AC51) per orang untuk wisatawan mancanegara dan Rp300.000 untuk WNI. Anak di bawah 12 tahun gratis. Daftar dan bayar online di sipari-rajaampat.id sebelum tiba.",
      details: [
        { label: "Wisatawan Mancanegara", value: "Rp1.000.000 / orang" },
        { label: "WNI", value: "Rp300.000 / orang" },
        { label: "Anak di bawah 12 tahun", value: "Gratis" },
        { label: "Portal Resmi", value: "sipari-rajaampat.id" }
      ],
      is_active: true,
      sort_order: 4,
      updated_at: now
    }
  ];
  const article_categories = [
    { id: 1, name: "Panduan Perjalanan", slug: "panduan-perjalanan", created_at: now, updated_at: now },
    { id: 2, name: "Kabar Lapangan", slug: "kabar-lapangan", created_at: now, updated_at: now },
    { id: 3, name: "Konservasi & Budaya", slug: "konservasi-budaya", created_at: now, updated_at: now }
  ];
  const articles = [
    {
      id: 1,
      category_id: 1,
      category_name: "Panduan Perjalanan",
      title: "Cara Memahami Dua Pungutan Resmi Raja Ampat Tanpa Bingung di Pelabuhan",
      slug: "memahami-dua-pungutan-resmi-raja-ampat",
      excerpt: "Banyak wisatawan mengira ada pungutan ganda saat tiba di Sorong dan Waisai. Ini penjelasan perbedaan Retribusi Sipari dan Kartu BLUD Konservasi.",
      content: `<p>Setibanya di Pelabuhan Sorong atau Waisai, wisatawan mancanegara dan domestik sering menanyakan perbedaan antara retribusi wisata daerah dan kartu masuk kawasan konservasi perairan (BLUD).</p>
      <h3>1. Retribusi Wisata Daerah (Sipari)</h3>
      <p>Dikelola oleh pemerintah daerah melalui portal resmi <strong>sipari-rajaampat.id</strong>. Pembayaran dapat dilakukan secara daring sebelum Anda terbang ke Sorong.</p>
      <h3>2. Kartu Masuk Kawasan Konservasi (BLUD)</h3>
      <p>Kartu fisik bertali khusus ini diterbitkan oleh UPTD BLUD Kawasan Konservasi Perairan Raja Ampat di loket Pelabuhan Sorong maupun kantor Waisai untuk mendukung patroli laut dan pemulihan karang.</p>
      <p>Melalui Travelerspapua, kedua komponen ini ditulis terpisah secara transparan sejak awal perencanaan agar tidak menjadi kejutan biaya di dermaga.</p>`,
      featured_image: "/src/assets/images/hero_raja_ampat_1796791820892.jpg",
      author_name: "Tim Lapangan Waisai",
      tags: ["Retribusi", "BLUD", "Pelabuhan Sorong"],
      status: "published",
      published_at: now,
      seo_title: "Panduan Retribusi Sipari & Kartu BLUD Raja Ampat | Travelerspapua",
      meta_description: "Penjelasan lengkap perbedaan retribusi wisata Sipari dan kartu masuk kawasan konservasi BLUD Raja Ampat beserta lokasi pembayarannya.",
      created_at: now,
      updated_at: now,
      deleted_at: null
    },
    {
      id: 2,
      category_id: 3,
      category_name: "Konservasi & Budaya",
      title: "Mengenal Sasi Standard: Bagaimana Adat Lokal Menjaga Terumbu Karang Selat Dampier",
      slug: "mengenal-sasi-standard-selat-dampier",
      excerpt: "Di kampung-kampung Raja Ampat, standar keramahan berjalan berdampingan dengan hukum adat Sasi yang menjaga ikan dan karang tetap lestari.",
      content: `<p>Setiap kali tim DAMPIER mengunjungi homestay di Kampung Yenbeser, Sawinggrai, maupun Arborek, kami tidak hanya memeriksa kebersihan kamar dan ketersediaan air tawar.</p>
      <p>Kami juga berdiskusi langsung dengan pemilik usaha mengenai praktik <strong>Sasi</strong>\u2014larangan adat sementara untuk menangkap biota laut tertentu agar ekosistem pulih alami.</p>
      <p>Dengan memesan langsung melalui pelaku usaha lokal terverifikasi, kontribusi ekonomi tinggal di kampung dan memperkuat kemandirian keluarga pemilik homestay di Papua.</p>`,
      featured_image: "/src/assets/images/diving_coral_reef_1796791819771.jpg",
      author_name: "Tim Lapangan Sorong",
      tags: ["Sasi", "Konservasi", "Mitra Lokal"],
      status: "published",
      published_at: now,
      seo_title: "Sasi Standard & Konservasi Laut Raja Ampat | Travelerspapua",
      meta_description: "Bagaimana tradisi adat Sasi di Raja Ampat menjaga keberlanjutan terumbu karang dan wisata bahari bersama masyarakat lokal.",
      created_at: now,
      updated_at: now,
      deleted_at: null
    },
    {
      id: 3,
      category_id: 2,
      category_name: "Kabar Lapangan",
      title: "Strategi Penerbangan Malam ke Sorong agar Tidak Ketinggalan Kapal Pagi 09:00 WIT",
      slug: "strategi-penerbangan-malam-sorong-waisai",
      excerpt: "Panduan waktu tunggu bagasi, perjalanan dari Bandara DEO ke Pelabuhan Rakyat Sorong, dan antisipasi hari ramai.",
      content: `<p>Sebagian besar penerbangan langsung dari Jakarta maupun Makassar mendarat di Bandara Domine Eduard Osok (SOQ) Sorong sekitar pukul 06:00 WIT.</p>
      <p>Waktu antara pukul 06:30 hingga 08:00 WIT sangat krusial. Pastikan Anda sudah menyiapkan penjemputan bandara, tiket kapal cepat, dan uang tunai sebelum pukul 08:00 agar proses check-in kapal pukul 09:00 WIT berjalan tenang.</p>`,
      featured_image: "/src/assets/images/speedboat_sorong_waisai_1796791821367.jpg",
      author_name: "Koordinator Transportasi Sorong",
      tags: ["Bandara Sorong", "Kapal Cepat", "Waisai"],
      status: "published",
      published_at: now,
      seo_title: "Jadwal Penerbangan Sorong & Kapal Pagi ke Waisai | Travelerspapua",
      meta_description: "Tips mengejar kapal cepat pagi pukul 09:00 WIT dari Pelabuhan Sorong ke Waisai setelah mendarat di Bandara DEO Sorong.",
      created_at: now,
      updated_at: now,
      deleted_at: null
    }
  ];
  const team_members = [
    {
      id: 1,
      name: "Yohanes Mambraku",
      role_title: "Koordinator Mitra & Standar Sasi (Waisai)",
      bio: "Mendampingi pemilik homestay dan motoris perahu lokal di Selat Dampier dalam pengelolaan standar tamu, pencatatan tarif resmi, dan komunikasi cepat di lapangan.",
      photo: "/src/assets/images/team_papua_field_1796791822819.jpg",
      instagram: "https://instagram.com/travelerspapua",
      facebook: "",
      linkedin: "",
      whatsapp: "https://wa.me/628214959955",
      sort_order: 1,
      is_active: true,
      created_at: now,
      updated_at: now
    },
    {
      id: 2,
      name: "Marthina Dimara",
      role_title: "Operasional Pelabuhan & Transportasi (Sorong)",
      bio: "Mengatur penjemputan Bandara DEO Sorong, koordinasi tiket kapal cepat Sorong\u2013Waisai, serta edukasi administrasi usaha bagi mitra lokal Papua.",
      photo: "/src/assets/images/dampier_homestay_1796791820739.jpg",
      instagram: "https://instagram.com/travelerspapua",
      facebook: "",
      linkedin: "",
      whatsapp: "https://wa.me/628214959955",
      sort_order: 2,
      is_active: true,
      created_at: now,
      updated_at: now
    },
    {
      id: 3,
      name: "Rendy Kambuaya",
      role_title: "Dokumentasi Lapangan & Panduan DAMPIER",
      bio: "Memotret kondisi aktual kamar dan dermaga, menyusun peta pulau demi pulau di Selat Dampier, serta memperbarui informasi tarif resmi di lapangan.",
      photo: "/src/assets/images/hero_raja_ampat_1796791820892.jpg",
      instagram: "https://instagram.com/travelerspapua",
      facebook: "",
      linkedin: "",
      whatsapp: "https://wa.me/628214959955",
      sort_order: 3,
      is_active: true,
      created_at: now,
      updated_at: now
    }
  ];
  const galleries = [
    {
      id: 1,
      title: "Gugusan Karst Piaynemo Pagi Hari",
      location: "Piaynemo, Raja Ampat",
      caption: "Dokumentasi tim lapangan DAMPIER saat cuaca cerah di puncak pandang Piaynemo.",
      image_url: "/src/assets/images/hero_raja_ampat_1796791820892.jpg",
      sort_order: 1,
      is_active: true,
      created_at: now,
      updated_at: now
    },
    {
      id: 2,
      title: "Bungalow Atas Air di Selat Dampier",
      location: "Pulau Gam, Raja Ampat",
      caption: "Survei langsung kondisi dermaga kayu dan kebersihan kamar homestay mitra.",
      image_url: "/src/assets/images/dampier_homestay_1796791820739.jpg",
      sort_order: 2,
      is_active: true,
      created_at: now,
      updated_at: now
    },
    {
      id: 3,
      title: "Terumbu Karang Sehat Cape Kri",
      location: "Pulau Kri, Raja Ampat",
      caption: "Keanekaragaman hayati terumbu karang dangkal yang dapat dinikmati saat snorkeling maupun diving.",
      image_url: "/src/assets/images/diving_coral_reef_1796791819771.jpg",
      sort_order: 3,
      is_active: true,
      created_at: now,
      updated_at: now
    },
    {
      id: 4,
      title: "Penyeberangan Sorong\u2013Waisai",
      location: "Selat Dampier",
      caption: "Rute kapal cepat reguler selama \xB12 jam dari Kota Sorong menuju Pelabuhan Waisai.",
      image_url: "/src/assets/images/speedboat_sorong_waisai_1796791821367.jpg",
      sort_order: 4,
      is_active: true,
      created_at: now,
      updated_at: now
    }
  ];
  const testimonials = [];
  const bookings = [
    {
      id: 1,
      booking_code: "TP-20261124-A104",
      service_id: 1,
      service_name: "Yenbeser Lagoon Overwater Homestay",
      schedule_id: 1,
      source: "guest",
      guest_user_id: 3,
      agent_id: null,
      assigned_admin_id: 2,
      assigned_admin_name: "Koordinator Waisai",
      full_name: "Nadia Kusuma",
      email: "guest@travelerspapua.com",
      whatsapp: "+6281234567890",
      country: "Indonesia",
      arrival_date: "2026-12-18",
      departure_date: "2026-12-22",
      guests_count: 2,
      adults_count: 2,
      children_count: 0,
      rooms_count: 1,
      special_request: "Mohon koordinasi penjemputan kapal pagi dari Waisai pukul 11:00 WIT.",
      payment_choice: "dp",
      total_amount: 52e5,
      dp_required_amount: 156e4,
      paid_amount: 52e5,
      remaining_amount: 0,
      payment_status: "paid",
      status: "paid",
      participants: [
        { id: 1, full_name: "Nadia Kusuma", identity_type: "KTP", identity_number: "3174015508940002", age_group: "adult", phone: "+6281234567890" },
        { id: 2, full_name: "Bagas Pratama", identity_type: "KTP", identity_number: "3174011004920007", age_group: "adult", phone: "+6281234567891" }
      ],
      documents: [
        {
          id: 1,
          doc_type: "transfer_proof",
          file_name: "bukti-pelunasan-nadia.jpg",
          file_url: "/src/assets/images/hero_raja_ampat_1796791820892.jpg",
          uploaded_by: "Nadia Kusuma",
          created_at: "2026-11-28T07:45:00.000Z"
        }
      ],
      notes: [
        {
          id: 1,
          booking_id: 1,
          author_name: "Koordinator Waisai",
          note: "Kamar tepi dermaga sudah dikonfirmasi langsung dengan pemilik homestay Yenbeser & pelunasan diverifikasi.",
          created_at: now
        }
      ],
      created_at: "2026-11-24T04:30:00.000Z",
      updated_at: now,
      deleted_at: null
    },
    {
      id: 2,
      booking_code: "TP-20261202-B209",
      service_id: 3,
      service_name: "Piaynemo, Telaga Bintang & Pasir Timbul Private Boat",
      schedule_id: 2,
      source: "agent",
      guest_user_id: null,
      agent_id: 1,
      agent_name: "Papua Horizon Travel",
      assigned_admin_id: 2,
      assigned_admin_name: "Koordinator Waisai",
      full_name: "Lukas Weber",
      email: "lukas.weber@example.de",
      whatsapp: "+491701234567",
      country: "Germany",
      arrival_date: "2027-01-10",
      departure_date: "2027-01-10",
      guests_count: 4,
      adults_count: 4,
      children_count: 0,
      rooms_count: 0,
      special_request: "Departure from Pulau Kri jetty at 07:30 WIT if tide permits.",
      payment_choice: "dp",
      total_amount: 58e5,
      dp_required_amount: 174e4,
      paid_amount: 0,
      remaining_amount: 58e5,
      payment_status: "awaiting_verification",
      status: "awaiting_confirmation",
      participants: [
        { id: 1, full_name: "Lukas Weber", identity_type: "Paspor", identity_number: "C01X00291", age_group: "adult" },
        { id: 2, full_name: "Hannah Weber", identity_type: "Paspor", identity_number: "C01X00292", age_group: "adult" },
        { id: 3, full_name: "Jonas Becker", identity_type: "Paspor", identity_number: "C01X00293", age_group: "adult" },
        { id: 4, full_name: "Lena Meyer", identity_type: "Paspor", identity_number: "C01X00294", age_group: "adult" }
      ],
      documents: [],
      notes: [],
      created_at: "2026-12-02T09:15:00.000Z",
      updated_at: now,
      deleted_at: null
    }
  ];
  const contact_messages = [
    {
      id: 1,
      name: "Rizky Pratama",
      email: "rizky.pratama@example.com",
      whatsapp: "+6281398765432",
      subject: "Pertanyaan jadwal kapal akhir tahun",
      message: "Halo tim Travelerspapua, apakah kapal cepat Sorong-Waisai tetap berjalan dua kali sehari pada akhir Desember?",
      is_read: false,
      admin_reply_note: "",
      created_at: now,
      updated_at: now
    }
  ];
  const website_settings = {
    site_name: "Travelerspapua",
    site_tagline: "Professional Papua Tourism Marketplace",
    site_description: "Platform informasi, katalog wisata, dan layanan pemesanan perjalanan yang menghubungkan wisatawan dengan pelaku usaha lokal di Raja Ampat dan Papua.",
    logo_url: "/assets/aistudio/Gemini_Generated_Image_w00t36w00t36w00t_3c074d89.png",
    favicon_url: "/assets/aistudio/Gemini_Generated_Image_w00t36w00t36w00t_3c074d89.png",
    hero_image: "/src/assets/images/hero_raja_ampat_1796791820892.jpg",
    dampier_image: "/src/assets/images/team_papua_field_1796791822819.jpg",
    primary_color: "#123B67",
    secondary_color: "#1687C9",
    accent_color: "#38BDF8",
    whatsapp_number: "+62 821-4959-955",
    whatsapp_link: "https://wa.me/628214959955",
    email: "travelerspapua@gmail.com",
    address: "Sorong & Waisai, Raja Ampat, Papua Barat Daya, Indonesia",
    operating_hours: "Senin \u2013 Sabtu, 08:00 \u2013 18:00 WIT (Respon cepat WhatsApp < 2 jam di jam kerja)",
    youtube_url: "https://www.youtube.com/@travelerspapua",
    youtube_embed_id: "",
    youtube_videos: [
      { id: "v1", title: "Menuju Selat Dampier: Dari Bandara Sorong ke Pelabuhan Waisai", duration: "08:24" },
      { id: "v2", title: "Melihat Langsung Homestay Kampung Yenbeser & Standar Sasi", duration: "11:15" },
      { id: "v3", title: "Panduan Lengkap Piaynemo, Sauwandarek & Pasir Timbul", duration: "09:42" }
    ],
    google_maps_reviews_url: "https://www.google.com/maps/place/TravelersPapua/@-0.8728337,131.2484874,17z/data=!4m8!3m7!1s0x2d5eab285a0c80df:0xae726d488267e263!8m2!3d-0.8728337!4d131.2510623!9m1!1b1!16s%2Fg%2F11_0vsvsxf?entry=ttu",
    google_maps_embed_url: "https://www.google.com/maps?q=-0.8728337,131.2510623&z=15&output=embed",
    instagram_url: "https://www.instagram.com/travelerspapua",
    facebook_url: "https://www.facebook.com/travelerspapua",
    seo_default_title: "Travelerspapua \u2014 Marketplace Wisata & Perjalanan Raja Ampat, Papua",
    seo_default_description: "Tiket kapal, homestay, perahu ke pulau, dan trip Raja Ampat bersama pelaku usaha lokal Papua secara transparan.",
    footer_description: "Perantara antara wisatawan dan pemilik usaha homestay, resort, dive center, perahu, dan transportasi lokal di Raja Ampat & Papua Barat Daya.",
    footer_copyright: "\xA9 2026 Travelerspapua. Seluruh hak cipta dilindungi.",
    privacy_policy: "Data pemesanan (nama, email, nomor WhatsApp, dan detail perjalanan) hanya digunakan untuk memproses ketersediaan layanan bersama mitra lokal kami di Raja Ampat & Sorong. Kami tidak menjual atau membagikan data pribadi Anda kepada pihak ketiga di luar kebutuhan koordinasi perjalanan.",
    terms_conditions: "Permintaan booking melalui Travelerspapua berstatus Menunggu Konfirmasi hingga tim lapangan kami di Waisai/Sorong memverifikasi ketersediaan langsung bersama pemilik usaha lokal. Tarif kapal cepat dan retribusi resmi kawasan konservasi mengikuti ketetapan terbaru instansi terkait.",
    navbar_items: [
      { id: "home", label_key: "nav.home", path: "/", is_active: true },
      { id: "explore", label_key: "nav.explore", path: "/jelajah", is_active: true },
      { id: "about", label_key: "nav.about", path: "/tentang-kami", is_active: true },
      { id: "gallery", label_key: "nav.gallery", path: "/galeri", is_active: true },
      { id: "news", label_key: "nav.news", path: "/berita", is_active: true },
      { id: "contact", label_key: "nav.contact", path: "/kontak", is_active: true }
    ],
    payment_banks: DEFAULT_PAYMENT_BANKS,
    min_dp_percentage: 30,
    settlement_deadline_days: 7,
    booking_code_prefix: "TP",
    default_agent_commission_type: "percentage",
    default_agent_commission_rate: 10,
    ticket_terms: "E-Ticket resmi Travelerspapua berlaku untuk peserta tercantum. Wajib membawa KTP/Paspor asli dan Kartu BLUD Konservasi Raja Ampat saat check-in di dermaga.",
    visitor_count: 1428,
    updated_at: now
  };
  const activity_logs = [
    {
      id: 1,
      user_id: 1,
      user_name: "Founder Travelerspapua",
      user_role: "super_admin",
      action: "SYSTEM_INIT",
      entity_type: "database",
      entity_id: "seed",
      details: "Inisialisasi katalog layanan, jadwal trip, pembayaran manual, e-ticket QR, agent, dan laporan operasional Travelerspapua.",
      ip_address: "127.0.0.1",
      created_at: now
    }
  ];
  const ops = createOperationalSeed(now);
  return {
    roles,
    users,
    guest_profiles: ops.guest_profiles,
    agent_profiles: ops.agent_profiles,
    service_categories,
    services,
    trip_schedules: ops.trip_schedules,
    bookings,
    payments: ops.payments,
    refunds: ops.refunds,
    tickets: ops.tickets,
    ticket_checkins: ops.ticket_checkins,
    commissions: ops.commissions,
    commission_payouts: ops.commission_payouts,
    expenses: ops.expenses,
    trip_reports: ops.trip_reports,
    notifications: ops.notifications,
    ebooks,
    ebook_orders: [],
    travel_guides,
    article_categories,
    articles,
    team_members,
    galleries,
    testimonials,
    contact_messages,
    website_settings,
    translations: {},
    activity_logs
  };
}
var cachedDb = null;
function getDb() {
  if (cachedDb) return cachedDb;
  if (!import_node_fs.default.existsSync(DATA_DIR)) {
    import_node_fs.default.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!import_node_fs.default.existsSync(DB_FILE)) {
    cachedDb = createSeedData();
    applySeedTranslations(cachedDb);
    saveDb(cachedDb);
    return cachedDb;
  }
  const raw = import_node_fs.default.readFileSync(DB_FILE, "utf-8");
  const parsed = JSON.parse(raw);
  if (!Array.isArray(parsed.ebook_orders)) {
    parsed.ebook_orders = [];
  }
  parsed.ebooks = (parsed.ebooks || []).map((eb) => ({
    ...eb,
    price_idr: typeof eb.price_idr === "number" ? eb.price_idr : 15e4,
    price_usd: typeof eb.price_usd === "number" ? eb.price_usd : 10
  }));
  parsed.testimonials = (parsed.testimonials || []).map((t) => ({
    ...t,
    rating: typeof t.rating === "number" && t.rating >= 1 && t.rating <= 5 ? Math.round(t.rating) : 5
  }));
  if (parsed.website_settings && Array.isArray(parsed.website_settings.navbar_items) && !parsed.website_settings.navbar_items.some((i) => i.id === "gallery" || i.path === "/galeri")) {
    const items = [...parsed.website_settings.navbar_items];
    const aboutIdx = items.findIndex((i) => i.id === "about" || i.path === "/tentang-kami");
    const galleryItem = { id: "gallery", label_key: "nav.gallery", path: "/galeri", is_active: true };
    if (aboutIdx >= 0) {
      items.splice(aboutIdx + 1, 0, galleryItem);
    } else {
      items.push(galleryItem);
    }
    parsed.website_settings.navbar_items = items;
  }
  let dbChanged = false;
  if (!parsed.service_categories.some((c) => c.slug === "transportasi-speedboat")) {
    const now = (/* @__PURE__ */ new Date()).toISOString();
    parsed.service_categories.push({
      id: nextId(parsed.service_categories),
      name: "Transportasi Speedboat",
      slug: "transportasi-speedboat",
      description: "Charter dan transfer speedboat antar pulau dari Sorong, Waisai, dan seluruh kampung wisata di Raja Ampat.",
      sort_order: 5,
      is_active: true,
      created_at: now,
      updated_at: now
    });
    dbChanged = true;
  }
  const speedboatCat = parsed.service_categories.find((c) => c.slug === "transportasi-speedboat");
  if (speedboatCat && !parsed.services.some((s) => s.slug === "transportasi-speedboat-raja-ampat")) {
    const now = (/* @__PURE__ */ new Date()).toISOString();
    parsed.services.push({
      id: nextId(parsed.services),
      category_id: speedboatCat.id,
      category_name: speedboatCat.name,
      category_slug: speedboatCat.slug,
      name: "Charter & Transfer Speedboat Antar Pulau Raja Ampat",
      slug: "transportasi-speedboat-raja-ampat",
      short_description: "Layanan sewa speedboat cepat dan transfer antar pulau langsung dari Pelabuhan Sorong atau Waisai menuju homestay dan resort tujuan Anda.",
      full_description: "Butuh penyeberangan fleksibel tanpa menunggu jadwal kapal reguler atau perlu transfer antar pulau di Selat Dampier, Kabui, hingga Misool? Kami menyediakan speedboat bermesin ganda yang terawat lengkap dengan kapten lokal berpengalaman, jaket pelampung berstandar keselamatan, serta koordinasi sandar langsung di dermaga homestay maupun resort Anda.",
      price_idr: 25e5,
      price_label: "Mulai Rp2.500.000 / trip (kapasitas 6\u201310 penumpang)",
      location: "Sorong, Waisai & Kepulauan Raja Ampat",
      facilities: [
        "Speedboat bermesin ganda terawat",
        "Kapten & kru asli Raja Ampat berpengalaman",
        "Jaket pelampung sesuai jumlah penumpang",
        "Sudah termasuk BBM rute yang disepakati",
        "Koordinasi penjemputan langsung dari dermaga Waisai / Sorong"
      ],
      additional_info: "Tarif menyesuaikan rute jarak tempuh dan ukuran mesin kapal (2x40 PK, 2x85 PK, atau 2x150 PK). Estimasi biaya transparan dihitung sebelum keberangkatan.",
      cancellation_policy: "Gratis perubahan jadwal apabila kondisi cuaca atau gelombang tidak memungkinkan menurut penilaian kapten dan Syahbandar.",
      contact_whatsapp: "https://wa.me/628214959955",
      featured_image: "/src/assets/images/speedboat_sorong_waisai_1796791821367.jpg",
      gallery_images: [
        "/src/assets/images/speedboat_sorong_waisai_1796791821367.jpg",
        "/src/assets/images/hero_raja_ampat_1796791820892.jpg"
      ],
      is_published: true,
      is_featured: true,
      sort_order: 5,
      created_at: now,
      updated_at: now,
      deleted_at: null
    });
    dbChanged = true;
  }
  const defaultItineraries = {
    1: [
      "Hari 1: Penjemputan di Pelabuhan Waisai menuju Kampung Yenbeser & check-in bungalow atas air.",
      "Hari 1 Sore: Snorkeling santai di house reef depan homestay dan menikmati matahari terbenam.",
      "Hari 2 Pagi: Sarapan lokal, eksplorasi terumbu karang Selat Dampier & pengamatan burung cenderawasih.",
      "Hari 2 Siang: Makan siang hangat di dermaga kayu, istirahat & foto di laguna jernih Yenbeser.",
      "Hari 3 Pagi: Sarapan, persiapan check-out dan pengantaran perahu kembali ke Pelabuhan Waisai."
    ],
    2: [
      "07:30 WIT: Persiapan perlengkapan & briefing keselamatan bersama dive guide bersertifikat.",
      "08:15 WIT: Penyelaman pertama di titik terumbu karang Cape Kri / Sardine Reef.",
      "10:30 WIT: Istirahat di pantai pasir putih, camilan & air minum hangat.",
      "11:30 WIT: Penyelaman kedua di Manta Sandy & makan siang di pulau sebelum kembali."
    ],
    3: [
      "07:30 WIT: Berangkat dari Waisai atau dermaga homestay dengan speedboat bermesin ganda.",
      "09:30 WIT: Trekking ringan ke puncak karst Piaynemo & Telaga Bintang.",
      "12:00 WIT: Istirahat makan siang & snorkeling di dermaga Kampung Wisata Sauwandarek.",
      "14:30 WIT: Singgah foto di hamparan Pasir Timbul saat air surut dan kembali sore."
    ],
    4: [
      "08:00 WIT: Tim pelabuhan bertemu tamu di Pelabuhan Rakyat Sorong untuk penyerahan boarding pass.",
      "09:00 / 14:00 WIT: Pelayaran kapal cepat Sorong \u2013 Waisai (\xB1 2 jam perjalanan nyaman).",
      "Tiba di Pelabuhan Waisai: Koordinasi penjemputan perahu homestay atau kendaraan darat."
    ],
    5: [
      "Penjemputan tepat waktu di Pelabuhan Waisai atau Bandara Marinda sesuai jadwal kedatangan.",
      "Singgah ATM / Telkomsel / minimarket logistik di Kota Waisai bila diperlukan.",
      "Pengantaran langsung ke Kali Biru Warsambin, penginapan, atau titik wisata Waigeo."
    ],
    6: [
      "Driver menunggu di pintu kedatangan Bandara DEO Sorong dengan papan nama tamu.",
      "Bantuan bagasi menuju Pelabuhan Rakyat Sorong & arahan ke loket resmi kartu BLUD.",
      "Opsi singgah sarapan/tur singkat Kota Sorong sebelum jadwal keberangkatan kapal."
    ],
    7: [
      "Pemesanan & pemilihan paket Noken serta kopi Arabika Papua asli pengrajin lokal.",
      "Pengemasan aman ramah lingkungan & pengiriman ke hotel Sorong/Waisai atau ekspedisi."
    ],
    8: [
      "Koordinasi jam sandar kapal atau jadwal kedatangan di Pelabuhan Sorong / Waisai.",
      "Pemuatan bagasi ke speedboat bermesin ganda & briefing jaket pelampung bersama kapten.",
      "Pengantaran langsung hingga dermaga homestay atau resort tujuan di Kepulauan Raja Ampat."
    ]
  };
  const defaultGalleries = {
    1: [
      "/src/assets/images/dampier_homestay_1796791820739.jpg",
      "/src/assets/images/hero_raja_ampat_1796791820892.jpg",
      "/src/assets/images/diving_coral_reef_1796791819771.jpg",
      "/src/assets/images/misool_raja_ampat_lagoon_1796827875267.jpg",
      "/src/assets/images/speedboat_sorong_waisai_1796791821367.jpg"
    ],
    2: [
      "/src/assets/images/diving_coral_reef_1796791819771.jpg",
      "/src/assets/images/hero_raja_ampat_1796791820892.jpg",
      "/src/assets/images/misool_raja_ampat_lagoon_1796827875267.jpg",
      "/src/assets/images/dampier_homestay_1796791820739.jpg",
      "/src/assets/images/speedboat_sorong_waisai_1796791821367.jpg"
    ],
    3: [
      "/src/assets/images/hero_raja_ampat_1796791820892.jpg",
      "/src/assets/images/speedboat_sorong_waisai_1796791821367.jpg",
      "/src/assets/images/misool_raja_ampat_lagoon_1796827875267.jpg",
      "/src/assets/images/diving_coral_reef_1796791819771.jpg",
      "/src/assets/images/dampier_homestay_1796791820739.jpg"
    ]
  };
  parsed.services = (parsed.services || []).map((srv) => {
    let changed = false;
    const next = { ...srv };
    if ((!Array.isArray(next.itinerary) || next.itinerary.length === 0) && defaultItineraries[next.id]) {
      next.itinerary = defaultItineraries[next.id];
      changed = true;
    }
    if (defaultGalleries[next.id] && (!Array.isArray(next.gallery_images) || next.gallery_images.length < 3)) {
      next.gallery_images = defaultGalleries[next.id];
      changed = true;
    }
    const normalizedGallery = normalizeServicePhotos(next.gallery_images, next.featured_image);
    if (normalizedGallery.length > 0 && (next.gallery_images?.length !== normalizedGallery.length || next.featured_image !== normalizedGallery[0])) {
      next.gallery_images = normalizedGallery;
      next.featured_image = normalizedGallery[0];
      changed = true;
    }
    if (changed) dbChanged = true;
    return next;
  });
  const seedNow = (/* @__PURE__ */ new Date()).toISOString();
  const defaultRoles = buildDefaultRoles(seedNow);
  for (const defRole of defaultRoles) {
    if (!parsed.roles.some((r) => r.slug === defRole.slug)) {
      parsed.roles.push(defRole);
      dbChanged = true;
    }
  }
  const superRole = parsed.roles.find((r) => r.slug === "super_admin");
  if (superRole && superRole.permissions.length < ALL_PERMISSIONS.length) {
    superRole.permissions = ALL_PERMISSIONS;
    dbChanged = true;
  }
  const adminRole = parsed.roles.find((r) => r.slug === "admin");
  if (adminRole) {
    const requiredOps = ["manage_payments", "manage_tickets", "manage_schedules", "manage_expenses"];
    for (const p of requiredOps) {
      if (!adminRole.permissions.includes(p)) {
        adminRole.permissions.push(p);
        dbChanged = true;
      }
    }
  }
  const opsSeed = createOperationalSeed(seedNow);
  const collectionKeys = [
    "guest_profiles",
    "agent_profiles",
    "trip_schedules",
    "payments",
    "refunds",
    "tickets",
    "ticket_checkins",
    "commissions",
    "commission_payouts",
    "expenses",
    "trip_reports",
    "notifications"
  ];
  for (const key of collectionKeys) {
    if (!Array.isArray(parsed[key])) {
      parsed[key] = opsSeed[key];
      dbChanged = true;
    }
  }
  if (!parsed.users.some((u) => u.email === "guest@travelerspapua.com")) {
    parsed.users.push({
      id: nextId(parsed.users),
      name: "Nadia Kusuma",
      email: "guest@travelerspapua.com",
      phone: "+6281234567890",
      role_id: 3,
      role_slug: "guest",
      permissions: [],
      is_active: true,
      password_hash: hashPassword("GuestPapua2026!"),
      created_at: seedNow,
      updated_at: seedNow
    });
    dbChanged = true;
  }
  if (!parsed.users.some((u) => u.email === "agent@travelerspapua.com")) {
    parsed.users.push({
      id: nextId(parsed.users),
      name: "Papua Horizon Travel (Rionaldo)",
      email: "agent@travelerspapua.com",
      phone: "+628114820991",
      role_id: 4,
      role_slug: "agent",
      permissions: [],
      is_active: true,
      password_hash: hashPassword("AgentPapua2026!"),
      created_at: seedNow,
      updated_at: seedNow
    });
    dbChanged = true;
  }
  if (!parsed.users.some((u) => u.email === "nusantara.agent@example.com")) {
    parsed.users.push({
      id: nextId(parsed.users),
      name: "Nusantara Bahari Tour",
      email: "nusantara.agent@example.com",
      phone: "+6285299104432",
      role_id: 4,
      role_slug: "agent",
      permissions: [],
      is_active: false,
      password_hash: hashPassword("AgentPending2026!"),
      created_at: seedNow,
      updated_at: seedNow
    });
    dbChanged = true;
  }
  parsed.bookings = (parsed.bookings || []).map((b) => {
    let next = { ...b };
    let changed = false;
    if (!next.source) {
      next.source = "public";
      changed = true;
    }
    if (next.booking_code === "TP-20261124-A104" && (next.email === "nadia.kusuma@example.com" || next.total_amount === 13e5)) {
      next = {
        ...next,
        email: "guest@travelerspapua.com",
        source: "guest",
        guest_user_id: next.guest_user_id ?? 3,
        schedule_id: next.schedule_id ?? 1,
        assigned_admin_id: next.assigned_admin_id ?? 2,
        assigned_admin_name: next.assigned_admin_name || "Koordinator Waisai",
        adults_count: next.adults_count ?? 2,
        children_count: next.children_count ?? 0,
        total_amount: 52e5,
        dp_required_amount: 156e4,
        status: next.status === "confirmed" ? "paid" : next.status,
        participants: Array.isArray(next.participants) && next.participants.length > 0 ? next.participants : [
          { id: 1, full_name: "Nadia Kusuma", identity_type: "KTP", identity_number: "3174015508940002", age_group: "adult", phone: "+6281234567890" },
          { id: 2, full_name: "Bagas Pratama", identity_type: "KTP", identity_number: "3174011004920007", age_group: "adult", phone: "+6281234567891" }
        ]
      };
      changed = true;
    }
    if (next.booking_code === "TP-20261202-B209" && (next.total_amount === 232e5 || next.source === "public")) {
      next = {
        ...next,
        source: "agent",
        agent_id: next.agent_id ?? 1,
        agent_name: next.agent_name || "Papua Horizon Travel",
        schedule_id: next.schedule_id ?? 2,
        assigned_admin_id: next.assigned_admin_id ?? 2,
        assigned_admin_name: next.assigned_admin_name || "Koordinator Waisai",
        adults_count: next.adults_count ?? 4,
        children_count: next.children_count ?? 0,
        total_amount: 58e5,
        dp_required_amount: 174e4,
        participants: Array.isArray(next.participants) && next.participants.length > 0 ? next.participants : [
          { id: 1, full_name: "Lukas Weber", identity_type: "Paspor", identity_number: "C01X00291", age_group: "adult" },
          { id: 2, full_name: "Hannah Weber", identity_type: "Paspor", identity_number: "C01X00292", age_group: "adult" },
          { id: 3, full_name: "Jonas Becker", identity_type: "Paspor", identity_number: "C01X00293", age_group: "adult" },
          { id: 4, full_name: "Lena Meyer", identity_type: "Paspor", identity_number: "C01X00294", age_group: "adult" }
        ]
      };
      changed = true;
    }
    const srv = parsed.services.find((s) => s.id === next.service_id);
    const estTotal = typeof next.total_amount === "number" ? next.total_amount : Math.max(0, (srv?.price_idr || 15e5) * Math.max(1, next.guests_count || 1));
    const bookingPayments = (parsed.payments || []).filter((p) => p.booking_id === next.id);
    const bookingRefunds = (parsed.refunds || []).filter((r) => r.booking_id === next.id);
    const dpReq = next.dp_required_amount ?? Math.round(estTotal * 0.3);
    if (bookingPayments.length > 0) {
      const ledger = computeBookingPaymentLedger({
        totalAmount: estTotal,
        dpRequiredAmount: dpReq,
        transactions: bookingPayments,
        refunds: bookingRefunds
      });
      if (next.paid_amount !== ledger.paidAmount || next.remaining_amount !== ledger.remainingAmount || next.payment_status !== ledger.paymentStatus) {
        next.total_amount = estTotal;
        next.dp_required_amount = dpReq;
        next.paid_amount = ledger.paidAmount;
        next.remaining_amount = ledger.remainingAmount;
        next.payment_status = ledger.paymentStatus;
        if (ledger.paymentStatus === "paid" && next.status === "confirmed") {
          next.status = "paid";
        }
        changed = true;
      }
    } else if (typeof b.total_amount !== "number" || !b.payment_status) {
      const isPaid = next.status === "paid" || next.status === "completed";
      next = {
        ...next,
        guest_user_id: next.guest_user_id ?? (next.email.includes("nadia") ? 3 : null),
        agent_id: next.agent_id ?? (next.booking_code === "TP-20261202-B209" ? 1 : null),
        agent_name: next.agent_name ?? (next.booking_code === "TP-20261202-B209" ? "Papua Horizon Travel" : void 0),
        total_amount: estTotal,
        dp_required_amount: dpReq,
        paid_amount: next.paid_amount ?? (isPaid ? estTotal : 0),
        remaining_amount: next.remaining_amount ?? (isPaid ? 0 : estTotal),
        payment_status: next.payment_status || (isPaid ? "paid" : "unpaid"),
        participants: next.participants || [],
        documents: next.documents || []
      };
      changed = true;
    }
    if (changed) dbChanged = true;
    return next;
  });
  if (parsed.website_settings && !Array.isArray(parsed.website_settings.payment_banks)) {
    parsed.website_settings.payment_banks = DEFAULT_PAYMENT_BANKS;
    parsed.website_settings.min_dp_percentage = parsed.website_settings.min_dp_percentage ?? 30;
    parsed.website_settings.settlement_deadline_days = parsed.website_settings.settlement_deadline_days ?? 7;
    parsed.website_settings.booking_code_prefix = parsed.website_settings.booking_code_prefix || "TP";
    parsed.website_settings.default_agent_commission_type = parsed.website_settings.default_agent_commission_type || "percentage";
    parsed.website_settings.default_agent_commission_rate = parsed.website_settings.default_agent_commission_rate ?? 10;
    dbChanged = true;
  }
  applySeedTranslations(parsed);
  if (dbChanged) {
    saveDb(parsed);
  }
  cachedDb = parsed;
  return cachedDb;
}
function saveDb(db) {
  if (!import_node_fs.default.existsSync(DATA_DIR)) {
    import_node_fs.default.mkdirSync(DATA_DIR, { recursive: true });
  }
  const tmpFile = `${DB_FILE}.tmp`;
  import_node_fs.default.writeFileSync(tmpFile, JSON.stringify(db, null, 2), "utf-8");
  import_node_fs.default.renameSync(tmpFile, DB_FILE);
  cachedDb = db;
}
function nextId(items) {
  if (items.length === 0) return 1;
  return Math.max(...items.map((i) => i.id)) + 1;
}
function appendLog(db, params) {
  db.activity_logs.unshift({
    id: nextId(db.activity_logs),
    ...params,
    created_at: (/* @__PURE__ */ new Date()).toISOString()
  });
  if (db.activity_logs.length > 500) {
    db.activity_logs = db.activity_logs.slice(0, 500);
  }
}

// server/autoTranslate.ts
var import_genai = require("@google/genai");
var TARGET_LOCALES = ["en", "it", "zh", "fr", "ru"];
var GTX_LANG_MAP = {
  en: "en",
  it: "it",
  zh: "zh-CN",
  fr: "fr",
  ru: "ru"
};
var GEMINI_LANG_NAME = {
  en: "English",
  it: "Italian",
  zh: "Simplified Chinese",
  fr: "French",
  ru: "Russian"
};
var textCache = /* @__PURE__ */ new Map();
var inFlightLocaleJobs = /* @__PURE__ */ new Map();
function hasUsableGeminiKey() {
  const key = process.env.GEMINI_API_KEY?.trim();
  return Boolean(key && key.length > 15 && !key.includes("MY_GEMINI_API_KEY"));
}
async function translateBatchViaGemini(texts, target) {
  if (!hasUsableGeminiKey() || texts.length === 0) return null;
  try {
    const ai = new import_genai.GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY.trim() });
    const prompt = [
      `Translate each Indonesian tourism string into natural, accurate ${GEMINI_LANG_NAME[target]}.`,
      `Keep proper place names (Raja Ampat, Sorong, Waisai, Piaynemo, Wayag, Yenbeser, Dampier, Sasi, BLUD, Telkomsel, DAMPIER, Travelerspapua) natural for travelers.`,
      `Return ONLY a valid JSON array of strings in the exact same order and length (${texts.length}). Do not add markdown fences.`,
      JSON.stringify(texts)
    ].join("\n");
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        temperature: 0.2
      }
    });
    const raw = response.text?.trim();
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length === texts.length) {
      return parsed.map((v, idx) => typeof v === "string" && v.trim() ? v.trim() : texts[idx]);
    }
    return null;
  } catch {
    return null;
  }
}
async function translateSingleViaGtx(text, target) {
  const trimmed = text.trim();
  if (!trimmed) return text;
  const cacheKey = `${target}::${trimmed}`;
  const cached = textCache.get(cacheKey);
  if (cached) return cached;
  try {
    const tl = GTX_LANG_MAP[target];
    const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=id&tl=${encodeURIComponent(
      tl
    )}&dt=t&q=${encodeURIComponent(trimmed)}`;
    const res = await fetch(url, { signal: AbortSignal.timeout(5e3) });
    if (!res.ok) return text;
    const data = await res.json();
    if (Array.isArray(data) && Array.isArray(data[0])) {
      const translated = data[0].map((chunk) => Array.isArray(chunk) && typeof chunk[0] === "string" ? chunk[0] : "").join("").trim();
      if (translated) {
        textCache.set(cacheKey, translated);
        return translated;
      }
    }
  } catch {
  }
  return text;
}
async function translateStrings(texts, target) {
  if (texts.length === 0) return [];
  const results = [...texts];
  const uncachedIndexes = [];
  const uncachedValues = [];
  for (let i = 0; i < texts.length; i++) {
    const raw = texts[i];
    const trimmed = raw?.trim() || "";
    if (!trimmed) {
      results[i] = raw;
      continue;
    }
    const cached = textCache.get(`${target}::${trimmed}`);
    if (cached) {
      results[i] = cached;
    } else {
      uncachedIndexes.push(i);
      uncachedValues.push(trimmed);
    }
  }
  if (uncachedValues.length === 0) return results;
  if (hasUsableGeminiKey()) {
    const batchSize = 35;
    for (let start = 0; start < uncachedValues.length; start += batchSize) {
      const slice = uncachedValues.slice(start, start + batchSize);
      const translatedBatch = await translateBatchViaGemini(slice, target);
      if (translatedBatch) {
        for (let j = 0; j < slice.length; j++) {
          const out = translatedBatch[j] || slice[j];
          textCache.set(`${target}::${slice[j]}`, out);
          results[uncachedIndexes[start + j]] = out;
        }
        continue;
      }
      for (let j = 0; j < slice.length; j++) {
        const out = await translateSingleViaGtx(slice[j], target);
        results[uncachedIndexes[start + j]] = out;
      }
    }
    return results;
  }
  const concurrency = 5;
  for (let i = 0; i < uncachedIndexes.length; i += concurrency) {
    const chunk = uncachedIndexes.slice(i, i + concurrency);
    await Promise.all(
      chunk.map(async (origIdx) => {
        results[origIdx] = await translateSingleViaGtx(texts[origIdx], target);
      })
    );
  }
  return results;
}
async function translateHtmlContent(html, target) {
  if (!html || !html.trim()) return html;
  const parts = html.split(/(<[^>]+>)/g);
  const textIndices = [];
  const textValues = [];
  for (let i = 0; i < parts.length; i++) {
    const part = parts[i];
    if (!part || part.startsWith("<") && part.endsWith(">")) continue;
    if (!part.trim()) continue;
    textIndices.push(i);
    textValues.push(part);
  }
  if (textValues.length === 0) return html;
  const translated = await translateStrings(textValues, target);
  for (let i = 0; i < textIndices.length; i++) {
    const orig = parts[textIndices[i]];
    const leadMatch = orig.match(/^\s*/)?.[0] ?? "";
    const trailMatch = orig.match(/\s*$/)?.[0] ?? "";
    parts[textIndices[i]] = `${leadMatch}${translated[i].trim()}${trailMatch}`;
  }
  return parts.join("");
}
async function translateText(text, target) {
  if (!text || !text.trim()) return text || "";
  const [res] = await translateStrings([text], target);
  return res;
}
function isMissingOrUntranslated(value, sourceId) {
  if (!sourceId.trim()) return false;
  return !value || !value.trim();
}
async function translateDatabaseForLocale(db, locale) {
  const existingJob = inFlightLocaleJobs.get(locale);
  if (existingJob) {
    return existingJob;
  }
  const job = (async () => {
    let changed = false;
    for (const cat of db.service_categories) {
      const existing = cat.translations?.[locale];
      if (!existing || isMissingOrUntranslated(existing.name, cat.name)) {
        const [name, description] = await translateStrings([cat.name, cat.description || ""], locale);
        cat.translations = {
          ...cat.translations || {},
          [locale]: { name, description }
        };
        changed = true;
      }
    }
    for (const srv of db.services) {
      if (srv.deleted_at) continue;
      const existing = srv.translations?.[locale];
      const sourceItinerary = Array.isArray(srv.itinerary) ? srv.itinerary : [];
      const sourceFacilities = Array.isArray(srv.facilities) ? srv.facilities : [];
      const sourceExclusions = Array.isArray(srv.exclusions) ? srv.exclusions : [];
      const sourceRequirements = Array.isArray(srv.requirements) ? srv.requirements : [];
      const needsItinerary = sourceItinerary.length > 0 && (!existing?.itinerary || existing.itinerary.length !== sourceItinerary.length);
      const needsFacilities = sourceFacilities.length > 0 && (!existing?.facilities || existing.facilities.length !== sourceFacilities.length);
      const needsExclusions = sourceExclusions.length > 0 && (!existing?.exclusions || existing.exclusions.length !== sourceExclusions.length);
      const needsRequirements = sourceRequirements.length > 0 && (!existing?.requirements || existing.requirements.length !== sourceRequirements.length);
      const needsDuration = Boolean(srv.duration_label?.trim()) && isMissingOrUntranslated(existing?.duration_label, srv.duration_label || "");
      const needsMeetingPoint = Boolean(srv.meeting_point?.trim()) && isMissingOrUntranslated(existing?.meeting_point, srv.meeting_point || "");
      const pickField = (prevVal, nextVal, sourceVal) => {
        if (prevVal && prevVal.trim() && prevVal.trim() !== (sourceVal || "").trim()) {
          return prevVal;
        }
        const trimmedSrc = (sourceVal || "").trim();
        const trimmedNext = (nextVal || "").trim();
        if (!trimmedSrc || !trimmedNext) return trimmedNext;
        if (!hasUsableGeminiKey() && trimmedNext === trimmedSrc && trimmedSrc.includes(" ")) {
          return prevVal || "";
        }
        return nextVal;
      };
      const pickList = (prevList, nextList, sourceList) => {
        if (prevList && prevList.length === sourceList.length && sourceList.length > 0) {
          const allDistinct = prevList.some((v, idx) => v.trim() !== (sourceList[idx] || "").trim());
          if (allDistinct) return prevList;
        }
        if (sourceList.length === 0) return [];
        if (!hasUsableGeminiKey()) {
          const translatedAny = nextList.some((v, idx) => v.trim() !== (sourceList[idx] || "").trim());
          if (!translatedAny) return prevList && prevList.length === sourceList.length ? prevList : [];
        }
        return nextList;
      };
      if (!existing || isMissingOrUntranslated(existing.name, srv.name) || isMissingOrUntranslated(existing.short_description, srv.short_description) || needsItinerary || needsFacilities || needsExclusions || needsRequirements || needsDuration || needsMeetingPoint) {
        const cat = db.service_categories.find((c) => c.id === srv.category_id);
        const catName = existing?.category_name || cat?.translations?.[locale]?.name || await translateText(srv.category_name || "", locale);
        const baseFields = await translateStrings(
          [
            isMissingOrUntranslated(existing?.name, srv.name) ? srv.name : "",
            isMissingOrUntranslated(existing?.location, srv.location) ? srv.location : "",
            isMissingOrUntranslated(existing?.short_description, srv.short_description) ? srv.short_description : "",
            isMissingOrUntranslated(existing?.full_description, srv.full_description) ? srv.full_description : "",
            isMissingOrUntranslated(existing?.price_label, srv.price_label) ? srv.price_label : "",
            isMissingOrUntranslated(existing?.additional_info, srv.additional_info || "") ? srv.additional_info || "" : "",
            isMissingOrUntranslated(existing?.cancellation_policy, srv.cancellation_policy || "") ? srv.cancellation_policy || "" : "",
            needsDuration ? srv.duration_label || "" : "",
            needsMeetingPoint ? srv.meeting_point || "" : ""
          ],
          locale
        );
        const facilities = needsFacilities ? await translateStrings(sourceFacilities, locale) : existing?.facilities || [];
        const itinerary = needsItinerary ? await translateStrings(sourceItinerary, locale) : existing?.itinerary || [];
        const exclusions = needsExclusions ? await translateStrings(sourceExclusions, locale) : existing?.exclusions || [];
        const requirements = needsRequirements ? await translateStrings(sourceRequirements, locale) : existing?.requirements || [];
        const nextEntry = {
          name: pickField(existing?.name, baseFields[0], srv.name) || srv.name,
          category_name: catName,
          location: pickField(existing?.location, baseFields[1], srv.location) || srv.location,
          short_description: pickField(existing?.short_description, baseFields[2], srv.short_description),
          full_description: pickField(existing?.full_description, baseFields[3], srv.full_description),
          price_label: pickField(existing?.price_label, baseFields[4], srv.price_label),
          duration_label: pickField(existing?.duration_label, baseFields[7], srv.duration_label),
          meeting_point: pickField(existing?.meeting_point, baseFields[8], srv.meeting_point),
          itinerary: pickList(existing?.itinerary, itinerary, sourceItinerary),
          exclusions: pickList(existing?.exclusions, exclusions, sourceExclusions),
          requirements: pickList(existing?.requirements, requirements, sourceRequirements),
          facilities: pickList(existing?.facilities, facilities, sourceFacilities),
          additional_info: pickField(existing?.additional_info, baseFields[5], srv.additional_info),
          cancellation_policy: pickField(existing?.cancellation_policy, baseFields[6], srv.cancellation_policy)
        };
        const prevSerialized = JSON.stringify(existing || {});
        const nextSerialized = JSON.stringify(nextEntry);
        if (prevSerialized !== nextSerialized) {
          srv.translations = {
            ...srv.translations || {},
            [locale]: nextEntry
          };
          changed = true;
        }
      }
    }
    for (const eb of db.ebooks) {
      if (eb.deleted_at) continue;
      const existing = eb.translations?.[locale];
      if (!existing || isMissingOrUntranslated(existing.title, eb.title)) {
        const [title, subtitle, description, cta_label] = await translateStrings(
          [eb.title, eb.subtitle, eb.description, eb.cta_label],
          locale
        );
        eb.translations = {
          ...eb.translations || {},
          [locale]: { title, subtitle, description, cta_label }
        };
        changed = true;
      }
    }
    for (const g of db.travel_guides) {
      const existing = g.translations?.[locale];
      if (!existing || isMissingOrUntranslated(existing.title, g.title)) {
        const [title, summary, content] = await translateStrings([g.title, g.summary, g.content], locale);
        const flatDetails = (g.details || []).flatMap((d) => [d.label, d.value]);
        const translatedDetails = flatDetails.length > 0 ? await translateStrings(flatDetails, locale) : [];
        const details = (g.details || []).map((_, idx) => ({
          label: translatedDetails[idx * 2] ?? g.details[idx].label,
          value: translatedDetails[idx * 2 + 1] ?? g.details[idx].value
        }));
        g.translations = {
          ...g.translations || {},
          [locale]: { title, summary, content, details }
        };
        changed = true;
      }
    }
    for (const cat of db.article_categories) {
      const existing = cat.translations?.[locale];
      if (!existing || isMissingOrUntranslated(existing.name, cat.name)) {
        const name = await translateText(cat.name, locale);
        cat.translations = {
          ...cat.translations || {},
          [locale]: { name }
        };
        changed = true;
      }
    }
    for (const art of db.articles) {
      if (art.deleted_at) continue;
      const existing = art.translations?.[locale];
      if (!existing || isMissingOrUntranslated(existing.title, art.title) || isMissingOrUntranslated(existing.content, art.content)) {
        const cat = db.article_categories.find((c) => c.id === art.category_id);
        const catName = cat?.translations?.[locale]?.name || await translateText(art.category_name || "", locale);
        const [title, excerpt] = await translateStrings([art.title, art.excerpt], locale);
        const content = await translateHtmlContent(art.content, locale);
        const tags = art.tags.length > 0 ? await translateStrings(art.tags, locale) : [];
        art.translations = {
          ...art.translations || {},
          [locale]: { title, category_name: catName, excerpt, content, tags }
        };
        changed = true;
      }
    }
    for (const m of db.team_members) {
      const existing = m.translations?.[locale];
      if (!existing || isMissingOrUntranslated(existing.role_title, m.role_title)) {
        const [role_title, bio] = await translateStrings([m.role_title, m.bio], locale);
        m.translations = {
          ...m.translations || {},
          [locale]: { role_title, bio }
        };
        changed = true;
      }
    }
    for (const g of db.galleries) {
      const existing = g.translations?.[locale];
      if (!existing || isMissingOrUntranslated(existing.title, g.title)) {
        const [title, location, caption] = await translateStrings([g.title, g.location, g.caption], locale);
        g.translations = {
          ...g.translations || {},
          [locale]: { title, location, caption }
        };
        changed = true;
      }
    }
    const s = db.website_settings;
    const existingSettings = s.translations?.[locale];
    const hasMissingVideoTitle = (s.youtube_videos || []).some((v) => !existingSettings?.youtube_titles?.[v.id]);
    if (!existingSettings || isMissingOrUntranslated(existingSettings.footer_description, s.footer_description) || isMissingOrUntranslated(existingSettings.operating_hours, s.operating_hours) || hasMissingVideoTitle) {
      const [address, operating_hours, footer_description, footer_copyright, privacy_policy, terms_conditions] = await translateStrings(
        [
          s.address,
          s.operating_hours,
          s.footer_description,
          s.footer_copyright,
          s.privacy_policy,
          s.terms_conditions
        ],
        locale
      );
      const ytTitlesList = (s.youtube_videos || []).map((v) => v.title);
      const translatedYtTitles = ytTitlesList.length > 0 ? await translateStrings(ytTitlesList, locale) : [];
      const youtube_titles = { ...existingSettings?.youtube_titles || {} };
      (s.youtube_videos || []).forEach((v, idx) => {
        youtube_titles[v.id] = translatedYtTitles[idx] || v.title;
      });
      s.translations = {
        ...s.translations || {},
        [locale]: {
          address,
          operating_hours,
          footer_description,
          footer_copyright,
          privacy_policy,
          terms_conditions,
          youtube_titles
        }
      };
      changed = true;
    }
    for (const testi of db.testimonials) {
      if (!testi.is_published) continue;
      const existing = testi.translations?.[locale];
      if (!existing || isMissingOrUntranslated(existing.quote, testi.quote)) {
        const [quote, origin_country] = await translateStrings(
          [testi.quote, testi.origin_country],
          locale
        );
        testi.translations = {
          ...testi.translations || {},
          [locale]: { quote, origin_country }
        };
        changed = true;
      }
    }
    return changed;
  })();
  inFlightLocaleJobs.set(locale, job);
  try {
    return await job;
  } finally {
    inFlightLocaleJobs.delete(locale);
  }
}
async function translateAllTargetLocales(forceReset = false) {
  const db = getDb();
  if (forceReset) {
    for (const c of db.service_categories) c.translations = void 0;
    for (const s of db.services) s.translations = void 0;
    for (const e of db.ebooks) e.translations = void 0;
    for (const g of db.travel_guides) g.translations = void 0;
    for (const ac of db.article_categories) ac.translations = void 0;
    for (const a of db.articles) a.translations = void 0;
    for (const m of db.team_members) m.translations = void 0;
    for (const gal of db.galleries) gal.translations = void 0;
    for (const testi of db.testimonials) testi.translations = void 0;
    db.website_settings.translations = void 0;
  }
  let anyChanged = false;
  for (const loc of TARGET_LOCALES) {
    const changed = await translateDatabaseForLocale(db, loc);
    if (changed) anyChanged = true;
  }
  if (anyChanged || forceReset) {
    saveDb(db);
  }
  return anyChanged;
}
function clearEntityTranslations(entity) {
  entity.translations = void 0;
  return entity;
}
function scheduleAutoTranslateAllLocales() {
  setImmediate(() => {
    translateAllTargetLocales(false).catch(() => {
    });
  });
}

// server/mysqlBlueprint.ts
var MYSQL_SCHEMA_SQL = `-- Travelerspapua Enterprise Travel Booking & Management System
-- MySQL 8.0 / MariaDB 10.6+ Schema (29 Tables \xB7 cPanel Ready \xB7 No Node.js Production Required)
-- Engine: InnoDB | Charset: utf8mb4_unicode_ci

SET NAMES utf8mb4;
SET FOREIGN_KEY_CHECKS = 0;

-- 1. roles
CREATE TABLE roles (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  slug VARCHAR(60) NOT NULL UNIQUE,
  description VARCHAR(255) NULL,
  created_at TIMESTAMP NULL,
  updated_at TIMESTAMP NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 2. permissions
CREATE TABLE permissions (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  slug VARCHAR(80) NOT NULL UNIQUE,
  created_at TIMESTAMP NULL,
  updated_at TIMESTAMP NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 3. users
CREATE TABLE users (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  role_id BIGINT UNSIGNED NOT NULL,
  name VARCHAR(150) NOT NULL,
  email VARCHAR(191) NOT NULL UNIQUE,
  phone VARCHAR(40) NULL,
  password VARCHAR(255) NOT NULL,
  is_active TINYINT(1) NOT NULL DEFAULT 1,
  last_login_at TIMESTAMP NULL,
  remember_token VARCHAR(100) NULL,
  created_at TIMESTAMP NULL,
  updated_at TIMESTAMP NULL,
  deleted_at TIMESTAMP NULL,
  INDEX idx_users_role_active (role_id, is_active),
  CONSTRAINT fk_users_role FOREIGN KEY (role_id) REFERENCES roles(id) ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 4. role_permissions
CREATE TABLE role_permissions (
  role_id BIGINT UNSIGNED NOT NULL,
  permission_id BIGINT UNSIGNED NOT NULL,
  PRIMARY KEY (role_id, permission_id),
  CONSTRAINT fk_rp_role FOREIGN KEY (role_id) REFERENCES roles(id) ON DELETE CASCADE,
  CONSTRAINT fk_rp_perm FOREIGN KEY (permission_id) REFERENCES permissions(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 5. guest_profiles
CREATE TABLE guest_profiles (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  user_id BIGINT UNSIGNED NOT NULL UNIQUE,
  full_name VARCHAR(150) NOT NULL,
  whatsapp VARCHAR(40) NULL,
  country VARCHAR(100) NOT NULL DEFAULT 'Indonesia',
  identity_number VARCHAR(80) NULL,
  address TEXT NULL,
  notes TEXT NULL,
  created_at TIMESTAMP NULL,
  updated_at TIMESTAMP NULL,
  CONSTRAINT fk_guest_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 6. agent_profiles
CREATE TABLE agent_profiles (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  user_id BIGINT UNSIGNED NOT NULL UNIQUE,
  agent_code VARCHAR(40) NOT NULL UNIQUE,
  agency_name VARCHAR(180) NOT NULL,
  pic_name VARCHAR(150) NOT NULL,
  phone VARCHAR(40) NOT NULL,
  address TEXT NOT NULL,
  city VARCHAR(120) NOT NULL,
  province VARCHAR(120) NOT NULL,
  bank_name VARCHAR(100) NOT NULL,
  bank_account_number VARCHAR(80) NOT NULL,
  bank_account_holder VARCHAR(150) NOT NULL,
  commission_type ENUM('percentage','fixed_per_guest') NOT NULL DEFAULT 'percentage',
  commission_rate DECIMAL(12,2) NOT NULL DEFAULT 10.00,
  verification_status ENUM('pending','approved','rejected','suspended') NOT NULL DEFAULT 'pending',
  verified_by BIGINT UNSIGNED NULL,
  verified_at TIMESTAMP NULL,
  rejection_reason TEXT NULL,
  created_at TIMESTAMP NULL,
  updated_at TIMESTAMP NULL,
  INDEX idx_agent_status (verification_status),
  CONSTRAINT fk_agent_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  CONSTRAINT fk_agent_verifier FOREIGN KEY (verified_by) REFERENCES users(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 7. admin_profiles
CREATE TABLE admin_profiles (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  user_id BIGINT UNSIGNED NOT NULL UNIQUE,
  staff_code VARCHAR(40) NOT NULL UNIQUE,
  division VARCHAR(100) NOT NULL DEFAULT 'Operasional Sorong & Waisai',
  whatsapp_work VARCHAR(40) NULL,
  assigned_region VARCHAR(120) NULL,
  created_at TIMESTAMP NULL,
  updated_at TIMESTAMP NULL,
  CONSTRAINT fk_admin_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 8. trips
CREATE TABLE trips (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  category_slug VARCHAR(120) NOT NULL,
  name VARCHAR(200) NOT NULL,
  slug VARCHAR(200) NOT NULL UNIQUE,
  location VARCHAR(191) NOT NULL,
  duration_label VARCHAR(100) NULL,
  meeting_point VARCHAR(191) NULL,
  short_description TEXT NOT NULL,
  full_description LONGTEXT NOT NULL,
  facilities JSON NULL,
  exclusions JSON NULL,
  itinerary JSON NULL,
  requirements JSON NULL,
  cancellation_policy TEXT NULL,
  featured_image VARCHAR(255) NULL,
  is_published TINYINT(1) NOT NULL DEFAULT 1,
  is_featured TINYINT(1) NOT NULL DEFAULT 0,
  created_at TIMESTAMP NULL,
  updated_at TIMESTAMP NULL,
  deleted_at TIMESTAMP NULL,
  INDEX idx_trips_pub (is_published, is_featured)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 9. trip_schedules
CREATE TABLE trip_schedules (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  trip_id BIGINT UNSIGNED NOT NULL,
  schedule_code VARCHAR(50) NOT NULL UNIQUE,
  departure_date DATE NOT NULL,
  return_date DATE NOT NULL,
  meeting_point VARCHAR(191) NOT NULL,
  guide_name VARCHAR(150) NULL,
  capacity SMALLINT UNSIGNED NOT NULL DEFAULT 12,
  booked_seats SMALLINT UNSIGNED NOT NULL DEFAULT 0,
  status ENUM('open','full','ongoing','completed','cancelled') NOT NULL DEFAULT 'open',
  notes TEXT NULL,
  created_at TIMESTAMP NULL,
  updated_at TIMESTAMP NULL,
  INDEX idx_sched_trip_date (trip_id, departure_date, status),
  CONSTRAINT fk_sched_trip FOREIGN KEY (trip_id) REFERENCES trips(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 10. trip_prices
CREATE TABLE trip_prices (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  trip_id BIGINT UNSIGNED NOT NULL,
  schedule_id BIGINT UNSIGNED NULL,
  adult_price_idr BIGINT UNSIGNED NOT NULL DEFAULT 0,
  child_price_idr BIGINT UNSIGNED NOT NULL DEFAULT 0,
  min_dp_percentage TINYINT UNSIGNED NOT NULL DEFAULT 30,
  currency VARCHAR(10) NOT NULL DEFAULT 'IDR',
  is_active TINYINT(1) NOT NULL DEFAULT 1,
  created_at TIMESTAMP NULL,
  updated_at TIMESTAMP NULL,
  CONSTRAINT fk_tp_trip FOREIGN KEY (trip_id) REFERENCES trips(id) ON DELETE CASCADE,
  CONSTRAINT fk_tp_sched FOREIGN KEY (schedule_id) REFERENCES trip_schedules(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 11. bookings
CREATE TABLE bookings (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  booking_code VARCHAR(40) NOT NULL UNIQUE,
  trip_id BIGINT UNSIGNED NOT NULL,
  schedule_id BIGINT UNSIGNED NULL,
  source ENUM('public','guest','agent','admin') NOT NULL DEFAULT 'public',
  guest_user_id BIGINT UNSIGNED NULL,
  agent_id BIGINT UNSIGNED NULL,
  assigned_admin_id BIGINT UNSIGNED NULL,
  full_name VARCHAR(150) NOT NULL,
  email VARCHAR(191) NOT NULL,
  whatsapp VARCHAR(40) NOT NULL,
  country VARCHAR(100) NOT NULL DEFAULT 'Indonesia',
  arrival_date DATE NOT NULL,
  departure_date DATE NOT NULL,
  guests_count SMALLINT UNSIGNED NOT NULL DEFAULT 1,
  adults_count SMALLINT UNSIGNED NOT NULL DEFAULT 1,
  children_count SMALLINT UNSIGNED NOT NULL DEFAULT 0,
  rooms_count SMALLINT UNSIGNED NOT NULL DEFAULT 0,
  payment_choice ENUM('dp','full') NOT NULL DEFAULT 'dp',
  total_amount BIGINT UNSIGNED NOT NULL DEFAULT 0,
  dp_required_amount BIGINT UNSIGNED NOT NULL DEFAULT 0,
  paid_amount BIGINT UNSIGNED NOT NULL DEFAULT 0,
  remaining_amount BIGINT UNSIGNED NOT NULL DEFAULT 0,
  payment_status ENUM('unpaid','awaiting_verification','dp_received','awaiting_settlement','paid','rejected','refund_processing','refunded') NOT NULL DEFAULT 'unpaid',
  status ENUM('pending','awaiting_confirmation','confirmed','awaiting_payment','dp_paid','paid','ongoing','completed','rejected','cancelled') NOT NULL DEFAULT 'awaiting_confirmation',
  special_request TEXT NULL,
  rejection_reason TEXT NULL,
  created_at TIMESTAMP NULL,
  updated_at TIMESTAMP NULL,
  deleted_at TIMESTAMP NULL,
  INDEX idx_bookings_status (status, payment_status),
  INDEX idx_bookings_agent (agent_id),
  INDEX idx_bookings_guest (guest_user_id),
  CONSTRAINT fk_bk_trip FOREIGN KEY (trip_id) REFERENCES trips(id) ON DELETE RESTRICT,
  CONSTRAINT fk_bk_sched FOREIGN KEY (schedule_id) REFERENCES trip_schedules(id) ON DELETE SET NULL,
  CONSTRAINT fk_bk_guest FOREIGN KEY (guest_user_id) REFERENCES users(id) ON DELETE SET NULL,
  CONSTRAINT fk_bk_agent FOREIGN KEY (agent_id) REFERENCES agent_profiles(id) ON DELETE SET NULL,
  CONSTRAINT fk_bk_admin FOREIGN KEY (assigned_admin_id) REFERENCES users(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 12. booking_participants
CREATE TABLE booking_participants (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  booking_id BIGINT UNSIGNED NOT NULL,
  full_name VARCHAR(150) NOT NULL,
  identity_type ENUM('KTP','Paspor','SIM') NOT NULL DEFAULT 'KTP',
  identity_number VARCHAR(80) NULL,
  age_group ENUM('adult','child') NOT NULL DEFAULT 'adult',
  phone VARCHAR(40) NULL,
  emergency_contact VARCHAR(100) NULL,
  notes TEXT NULL,
  created_at TIMESTAMP NULL,
  updated_at TIMESTAMP NULL,
  CONSTRAINT fk_bp_booking FOREIGN KEY (booking_id) REFERENCES bookings(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 13. booking_documents
CREATE TABLE booking_documents (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  booking_id BIGINT UNSIGNED NOT NULL,
  doc_type ENUM('ktp','passport','transfer_proof','other') NOT NULL DEFAULT 'other',
  file_name VARCHAR(255) NOT NULL,
  file_url VARCHAR(255) NOT NULL,
  uploaded_by_user_id BIGINT UNSIGNED NULL,
  created_at TIMESTAMP NULL,
  CONSTRAINT fk_bd_booking FOREIGN KEY (booking_id) REFERENCES bookings(id) ON DELETE CASCADE,
  CONSTRAINT fk_bd_user FOREIGN KEY (uploaded_by_user_id) REFERENCES users(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 14. payment_methods
CREATE TABLE payment_methods (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  bank_name VARCHAR(100) NOT NULL,
  account_number VARCHAR(80) NOT NULL,
  account_holder VARCHAR(150) NOT NULL,
  instructions TEXT NULL,
  is_active TINYINT(1) NOT NULL DEFAULT 1,
  created_at TIMESTAMP NULL,
  updated_at TIMESTAMP NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 15. payments
CREATE TABLE payments (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  payment_code VARCHAR(40) NOT NULL UNIQUE,
  booking_id BIGINT UNSIGNED NOT NULL,
  payment_method_id BIGINT UNSIGNED NULL,
  payment_kind ENUM('dp','settlement','full') NOT NULL DEFAULT 'dp',
  amount BIGINT UNSIGNED NOT NULL,
  transfer_date DATE NOT NULL,
  sender_name VARCHAR(150) NOT NULL,
  bank_method VARCHAR(120) NOT NULL,
  proof_url VARCHAR(255) NULL,
  status ENUM('awaiting_verification','verified','rejected') NOT NULL DEFAULT 'awaiting_verification',
  verified_by BIGINT UNSIGNED NULL,
  verified_at TIMESTAMP NULL,
  rejection_note TEXT NULL,
  correction_note TEXT NULL,
  is_locked TINYINT(1) NOT NULL DEFAULT 0,
  created_by BIGINT UNSIGNED NULL,
  created_at TIMESTAMP NULL,
  updated_at TIMESTAMP NULL,
  INDEX idx_pay_booking_status (booking_id, status),
  CONSTRAINT fk_pay_booking FOREIGN KEY (booking_id) REFERENCES bookings(id) ON DELETE CASCADE,
  CONSTRAINT fk_pay_method FOREIGN KEY (payment_method_id) REFERENCES payment_methods(id) ON DELETE SET NULL,
  CONSTRAINT fk_pay_verifier FOREIGN KEY (verified_by) REFERENCES users(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 16. tickets
CREATE TABLE tickets (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  ticket_number VARCHAR(50) NOT NULL UNIQUE,
  booking_id BIGINT UNSIGNED NOT NULL UNIQUE,
  qr_payload VARCHAR(255) NOT NULL,
  status ENUM('valid','used','cancelled','invalid') NOT NULL DEFAULT 'valid',
  meeting_point VARCHAR(191) NOT NULL,
  admin_contact VARCHAR(100) NOT NULL,
  terms TEXT NULL,
  issued_by BIGINT UNSIGNED NULL,
  issued_at TIMESTAMP NULL,
  sent_to_guest_at TIMESTAMP NULL,
  created_at TIMESTAMP NULL,
  updated_at TIMESTAMP NULL,
  CONSTRAINT fk_tkt_booking FOREIGN KEY (booking_id) REFERENCES bookings(id) ON DELETE CASCADE,
  CONSTRAINT fk_tkt_issuer FOREIGN KEY (issued_by) REFERENCES users(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 17. ticket_checkins
CREATE TABLE ticket_checkins (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  ticket_id BIGINT UNSIGNED NOT NULL,
  checked_by_user_id BIGINT UNSIGNED NOT NULL,
  location_note VARCHAR(191) NULL,
  status ENUM('checked_in','denied') NOT NULL DEFAULT 'checked_in',
  checked_at TIMESTAMP NOT NULL,
  CONSTRAINT fk_tc_ticket FOREIGN KEY (ticket_id) REFERENCES tickets(id) ON DELETE CASCADE,
  CONSTRAINT fk_tc_user FOREIGN KEY (checked_by_user_id) REFERENCES users(id) ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 18. commission_payments
CREATE TABLE commission_payments (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  payout_code VARCHAR(40) NOT NULL UNIQUE,
  agent_id BIGINT UNSIGNED NOT NULL,
  total_amount BIGINT UNSIGNED NOT NULL,
  bank_name VARCHAR(100) NOT NULL,
  bank_account_number VARCHAR(80) NOT NULL,
  bank_account_holder VARCHAR(150) NOT NULL,
  transfer_date DATE NOT NULL,
  proof_url VARCHAR(255) NULL,
  paid_by BIGINT UNSIGNED NULL,
  notes TEXT NULL,
  created_at TIMESTAMP NULL,
  CONSTRAINT fk_cp_agent FOREIGN KEY (agent_id) REFERENCES agent_profiles(id) ON DELETE RESTRICT,
  CONSTRAINT fk_cp_user FOREIGN KEY (paid_by) REFERENCES users(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 19. commissions
CREATE TABLE commissions (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  commission_code VARCHAR(40) NOT NULL UNIQUE,
  agent_id BIGINT UNSIGNED NOT NULL,
  booking_id BIGINT UNSIGNED NOT NULL UNIQUE,
  payout_id BIGINT UNSIGNED NULL,
  commission_type ENUM('percentage','fixed_per_guest') NOT NULL DEFAULT 'percentage',
  rate_applied DECIMAL(12,2) NOT NULL,
  commission_amount BIGINT UNSIGNED NOT NULL,
  status ENUM('pending','eligible','paid','cancelled') NOT NULL DEFAULT 'pending',
  created_at TIMESTAMP NULL,
  updated_at TIMESTAMP NULL,
  CONSTRAINT fk_com_agent FOREIGN KEY (agent_id) REFERENCES agent_profiles(id) ON DELETE RESTRICT,
  CONSTRAINT fk_com_booking FOREIGN KEY (booking_id) REFERENCES bookings(id) ON DELETE CASCADE,
  CONSTRAINT fk_com_payout FOREIGN KEY (payout_id) REFERENCES commission_payments(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 20. expenses
CREATE TABLE expenses (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  expense_code VARCHAR(40) NOT NULL UNIQUE,
  schedule_id BIGINT UNSIGNED NULL,
  category ENUM('boat_fuel','homestay_partner','guide_fee','port_retribution','marketing','office','other') NOT NULL DEFAULT 'other',
  title VARCHAR(200) NOT NULL,
  expense_date DATE NOT NULL,
  amount BIGINT UNSIGNED NOT NULL,
  receipt_url VARCHAR(255) NULL,
  notes TEXT NULL,
  created_by BIGINT UNSIGNED NOT NULL,
  approval_status ENUM('pending','approved','rejected','revision_requested') NOT NULL DEFAULT 'pending',
  approved_by BIGINT UNSIGNED NULL,
  created_at TIMESTAMP NULL,
  updated_at TIMESTAMP NULL,
  CONSTRAINT fk_exp_sched FOREIGN KEY (schedule_id) REFERENCES trip_schedules(id) ON DELETE SET NULL,
  CONSTRAINT fk_exp_creator FOREIGN KEY (created_by) REFERENCES users(id) ON DELETE RESTRICT,
  CONSTRAINT fk_exp_approver FOREIGN KEY (approved_by) REFERENCES users(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 21. trip_reports
CREATE TABLE trip_reports (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  report_code VARCHAR(40) NOT NULL UNIQUE,
  schedule_id BIGINT UNSIGNED NULL,
  title VARCHAR(200) NOT NULL,
  departure_date DATE NULL,
  guide_name VARCHAR(150) NULL,
  total_participants INT UNSIGNED NOT NULL DEFAULT 0,
  execution_status ENUM('scheduled','ongoing','completed','incident') NOT NULL DEFAULT 'completed',
  summary_notes TEXT NOT NULL,
  field_issues TEXT NULL,
  attachment_url VARCHAR(255) NULL,
  created_by BIGINT UNSIGNED NOT NULL,
  approval_status ENUM('pending','approved','rejected','revision_requested') NOT NULL DEFAULT 'pending',
  is_locked TINYINT(1) NOT NULL DEFAULT 0,
  created_at TIMESTAMP NULL,
  updated_at TIMESTAMP NULL,
  CONSTRAINT fk_tr_sched FOREIGN KEY (schedule_id) REFERENCES trip_schedules(id) ON DELETE SET NULL,
  CONSTRAINT fk_tr_creator FOREIGN KEY (created_by) REFERENCES users(id) ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 22. booking_reports
CREATE TABLE booking_reports (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  report_code VARCHAR(40) NOT NULL UNIQUE,
  period_label VARCHAR(80) NOT NULL,
  total_bookings INT UNSIGNED NOT NULL DEFAULT 0,
  confirmed_count INT UNSIGNED NOT NULL DEFAULT 0,
  cancelled_count INT UNSIGNED NOT NULL DEFAULT 0,
  notes TEXT NULL,
  created_by BIGINT UNSIGNED NOT NULL,
  approval_status ENUM('pending','approved','rejected','revision_requested') NOT NULL DEFAULT 'pending',
  is_locked TINYINT(1) NOT NULL DEFAULT 0,
  created_at TIMESTAMP NULL,
  updated_at TIMESTAMP NULL,
  CONSTRAINT fk_br_creator FOREIGN KEY (created_by) REFERENCES users(id) ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 23. financial_reports
CREATE TABLE financial_reports (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  report_code VARCHAR(40) NOT NULL UNIQUE,
  period_label VARCHAR(80) NOT NULL,
  gross_booking_value BIGINT NOT NULL DEFAULT 0,
  verified_cash_in BIGINT NOT NULL DEFAULT 0,
  total_expenses BIGINT NOT NULL DEFAULT 0,
  total_commissions BIGINT NOT NULL DEFAULT 0,
  net_profit BIGINT NOT NULL DEFAULT 0,
  attachment_url VARCHAR(255) NULL,
  created_by BIGINT UNSIGNED NOT NULL,
  approval_status ENUM('pending','approved','rejected','revision_requested') NOT NULL DEFAULT 'pending',
  is_locked TINYINT(1) NOT NULL DEFAULT 0,
  created_at TIMESTAMP NULL,
  updated_at TIMESTAMP NULL,
  CONSTRAINT fk_fr_creator FOREIGN KEY (created_by) REFERENCES users(id) ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 24. report_approvals
CREATE TABLE report_approvals (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  report_type ENUM('trip','booking','financial','agent','expense') NOT NULL,
  report_id BIGINT UNSIGNED NOT NULL,
  reviewer_user_id BIGINT UNSIGNED NOT NULL,
  decision ENUM('approved','rejected','revision_requested') NOT NULL,
  note TEXT NULL,
  revision_number INT UNSIGNED NOT NULL DEFAULT 1,
  created_at TIMESTAMP NULL,
  INDEX idx_ra_ref (report_type, report_id),
  CONSTRAINT fk_ra_reviewer FOREIGN KEY (reviewer_user_id) REFERENCES users(id) ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 25. notifications
CREATE TABLE notifications (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  recipient_user_id BIGINT UNSIGNED NULL,
  recipient_role VARCHAR(40) NULL,
  title VARCHAR(180) NOT NULL,
  message TEXT NOT NULL,
  category VARCHAR(50) NOT NULL,
  is_read TINYINT(1) NOT NULL DEFAULT 0,
  created_at TIMESTAMP NULL,
  INDEX idx_notif_user (recipient_user_id, is_read),
  CONSTRAINT fk_notif_user FOREIGN KEY (recipient_user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 26. activity_logs
CREATE TABLE activity_logs (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  user_id BIGINT UNSIGNED NULL,
  user_name VARCHAR(150) NOT NULL,
  user_role VARCHAR(60) NULL,
  action VARCHAR(80) NOT NULL,
  entity_type VARCHAR(80) NOT NULL,
  entity_id VARCHAR(60) NOT NULL,
  details TEXT NULL,
  before_data LONGTEXT NULL,
  after_data LONGTEXT NULL,
  ip_address VARCHAR(45) NULL,
  created_at TIMESTAMP NULL,
  INDEX idx_logs_created (created_at),
  CONSTRAINT fk_logs_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 27. refunds
CREATE TABLE refunds (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  refund_code VARCHAR(40) NOT NULL UNIQUE,
  booking_id BIGINT UNSIGNED NOT NULL,
  amount BIGINT UNSIGNED NOT NULL,
  reason TEXT NOT NULL,
  bank_destination VARCHAR(191) NOT NULL,
  status ENUM('processing','completed','rejected') NOT NULL DEFAULT 'processing',
  proof_url VARCHAR(255) NULL,
  processed_by BIGINT UNSIGNED NULL,
  processed_at TIMESTAMP NULL,
  created_at TIMESTAMP NULL,
  updated_at TIMESTAMP NULL,
  CONSTRAINT fk_ref_booking FOREIGN KEY (booking_id) REFERENCES bookings(id) ON DELETE CASCADE,
  CONSTRAINT fk_ref_user FOREIGN KEY (processed_by) REFERENCES users(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 28. settings
CREATE TABLE settings (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  setting_key VARCHAR(120) NOT NULL UNIQUE,
  setting_value LONGTEXT NULL,
  created_at TIMESTAMP NULL,
  updated_at TIMESTAMP NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 29. file_attachments
CREATE TABLE file_attachments (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  owner_user_id BIGINT UNSIGNED NULL,
  entity_type VARCHAR(80) NOT NULL,
  entity_id VARCHAR(60) NOT NULL,
  original_name VARCHAR(255) NOT NULL,
  mime_type VARCHAR(100) NOT NULL,
  file_size BIGINT UNSIGNED NOT NULL DEFAULT 0,
  storage_path VARCHAR(255) NOT NULL,
  created_at TIMESTAMP NULL,
  INDEX idx_attach_entity (entity_type, entity_id),
  CONSTRAINT fk_attach_user FOREIGN KEY (owner_user_id) REFERENCES users(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

SET FOREIGN_KEY_CHECKS = 1;
`;
var LARAVEL_MVC_BLUEPRINT = `app/
\u251C\u2500\u2500 Http/
\u2502   \u251C\u2500\u2500 Controllers/
\u2502   \u2502   \u251C\u2500\u2500 Auth/RegisteredUserController.php (Guest & Agent Register + Login)
\u2502   \u2502   \u251C\u2500\u2500 SuperAdmin/DashboardController.php (KPI, Charts, Approvals, Settings, Audit)
\u2502   \u2502   \u251C\u2500\u2500 Admin/BookingController.php, PaymentController.php, TicketController.php, ReportController.php
\u2502   \u2502   \u251C\u2500\u2500 Agent/AgentBookingController.php, CommissionController.php
\u2502   \u2502   \u2514\u2500\u2500 Guest/GuestPortalController.php, TicketVerifyController.php
\u2502   \u2514\u2500\u2500 Middleware/RoleMiddleware.php (super_admin, admin, agent, guest)
\u251C\u2500\u2500 Models/ (29 Eloquent Models matching 29 MySQL Tables with Foreign Keys)
\u251C\u2500\u2500 Services/ (PaymentLedgerService, TicketQrService, CommissionService, FinancialSummaryService)
database/
\u251C\u2500\u2500 migrations/ (2026_01_01_000001..000029_* matching MYSQL_SCHEMA_SQL)
\u2514\u2500\u2500 seeders/ (RolePermissionSeeder, AdminUserSeeder, TripScheduleSeeder)
resources/views/ (Blade + Bootstrap 5 / Tailwind CSS + Chart.js CDN)
routes/web.php & routes/api.php (REST API + Sanctum/Session Auth)`;
var CPANEL_DEPLOYMENT_GUIDE = `# Panduan Deployment Shared Hosting cPanel (Travelerspapua \xB7 Laravel + MySQL)

1. Persiapan Hosting & PHP (Tanpa Node.js di Production)
   - Pastikan cPanel memakai PHP 8.2 / 8.3 dengan ekstensi: pdo_mysql, mbstring, openssl, fileinfo, gd, curl, zip.
   - Aktifkan AutoSSL / Let's Encrypt pada domain utama.

2. Pembuatan Database MySQL (29 Tabel Terstruktur)
   - Buka cPanel -> MySQL Databases -> buat database (misal: tp_travelerspapua) & user dengan ALL PRIVILEGES.
   - Buka phpMyAdmin -> Import skema 29 tabel dari file SQL Travelerspapua (MYSQL_SCHEMA_SQL).

3. Struktur Laravel MVC di Luar public_html
   - Upload source Laravel ke /home/username/travelerspapua_app/.
   - Salin isi public/ ke /home/username/public_html/ dan arahkan index.php ke ../travelerspapua_app/vendor/autoload.php & bootstrap/app.php.
   - File .env, vendor/, dan storage/ aman di luar public_html.

4. Konfigurasi .env Produksi
   APP_NAME=Travelerspapua
   APP_ENV=production
   APP_DEBUG=false
   APP_URL=https://travelerspapua.com
   DB_CONNECTION=mysql
   DB_HOST=127.0.0.1
   DB_PORT=3306
   DB_DATABASE=tp_travelerspapua
   DB_USERNAME=tp_user
   DB_PASSWORD=PASSWORD_KUAT_ANDA
   QUEUE_CONNECTION=database

5. Perintah Final & Cron Queue
   - php artisan key:generate
   - php artisan storage:link
   - php artisan config:cache && php artisan route:cache && php artisan view:cache
   - Cron cPanel (opsional queue): * * * * * /usr/local/bin/php /home/username/travelerspapua_app/artisan schedule:run >> /dev/null 2>&1
`;

// src/utils/validation.ts
var EMAIL_REGEX2 = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
var PHONE_REGEX2 = /^[+\d\s()-]{8,22}$/;
function validateBookingInput(input) {
  const errors = {};
  if (!input.service_id || Number(input.service_id) <= 0) {
    errors.service_id = "Silakan pilih layanan terlebih dahulu.";
  }
  if (!input.full_name || input.full_name.trim().length < 2) {
    errors.full_name = "Nama lengkap minimal 2 karakter.";
  }
  if (!input.email || !EMAIL_REGEX2.test(input.email.trim())) {
    errors.email = "Format email tidak valid.";
  }
  if (!input.whatsapp || !PHONE_REGEX2.test(input.whatsapp.trim())) {
    errors.whatsapp = "Nomor WhatsApp harus valid (8\u201322 digit).";
  }
  if (!input.country || input.country.trim().length < 2) {
    errors.country = "Negara asal wajib diisi.";
  }
  if (!input.arrival_date) {
    errors.arrival_date = "Tanggal kedatangan wajib diisi.";
  }
  if (!input.departure_date) {
    errors.departure_date = "Tanggal selesai wajib diisi.";
  }
  if (input.arrival_date && input.departure_date) {
    const start = new Date(input.arrival_date);
    const end = new Date(input.departure_date);
    if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) {
      errors.arrival_date = "Format tanggal tidak valid.";
    } else if (end < start) {
      errors.departure_date = "Tanggal selesai harus sama atau setelah tanggal kedatangan.";
    }
  }
  if (!input.guests_count || Number(input.guests_count) < 1 || Number(input.guests_count) > 100) {
    errors.guests_count = "Jumlah orang minimal 1 dan maksimal 100.";
  }
  if (input.rooms_count !== void 0 && (Number(input.rooms_count) < 0 || Number(input.rooms_count) > 50)) {
    errors.rooms_count = "Jumlah kamar tidak valid.";
  }
  return { valid: Object.keys(errors).length === 0, errors };
}
function validateContactInput(input) {
  const errors = {};
  if (!input.name || input.name.trim().length < 2) {
    errors.name = "Nama wajib diisi (minimal 2 karakter).";
  }
  if (!input.email || !EMAIL_REGEX2.test(input.email.trim())) {
    errors.email = "Alamat email tidak valid.";
  }
  if (!input.whatsapp || !PHONE_REGEX2.test(input.whatsapp.trim())) {
    errors.whatsapp = "Nomor WhatsApp tidak valid.";
  }
  if (!input.subject || input.subject.trim().length < 3) {
    errors.subject = "Subjek pesan minimal 3 karakter.";
  }
  if (!input.message || input.message.trim().length < 10) {
    errors.message = "Pesan minimal 10 karakter.";
  }
  return { valid: Object.keys(errors).length === 0, errors };
}
function validateContactMessageEdit(input) {
  const errors = {};
  if (!input.name || input.name.trim().length < 2) {
    errors.name = "Nama pengirim minimal 2 karakter.";
  }
  if (!input.email || !EMAIL_REGEX2.test(input.email.trim())) {
    errors.email = "Alamat email tidak valid.";
  }
  if (!input.whatsapp || !PHONE_REGEX2.test(input.whatsapp.trim())) {
    errors.whatsapp = "Nomor WhatsApp tidak valid.";
  }
  if (!input.subject || input.subject.trim().length < 3) {
    errors.subject = "Subjek pesan minimal 3 karakter.";
  }
  if (!input.message || input.message.trim().length < 3) {
    errors.message = "Isi pesan minimal 3 karakter.";
  }
  return { valid: Object.keys(errors).length === 0, errors };
}
function validateEbookOrderInput(input) {
  const errors = {};
  if (!input.ebook_id || Number(input.ebook_id) <= 0) {
    errors.ebook_id = "E-book tidak valid.";
  }
  if (input.currency !== "IDR" && input.currency !== "USD") {
    errors.currency = "Pilih mata uang IDR atau USD.";
  }
  if (!input.quantity || Number(input.quantity) < 1 || Number(input.quantity) > 20) {
    errors.quantity = "Jumlah pesanan antara 1 hingga 20.";
  }
  if (!input.buyer_name || input.buyer_name.trim().length < 2) {
    errors.buyer_name = "Nama lengkap minimal 2 karakter.";
  }
  if (!input.buyer_email || !EMAIL_REGEX2.test(input.buyer_email.trim())) {
    errors.buyer_email = "Format email tidak valid (untuk pengiriman PDF).";
  }
  if (!input.buyer_whatsapp || !PHONE_REGEX2.test(input.buyer_whatsapp.trim())) {
    errors.buyer_whatsapp = "Nomor WhatsApp harus valid (8\u201322 digit).";
  }
  return { valid: Object.keys(errors).length === 0, errors };
}
function validateTestimonialInput(input) {
  const errors = {};
  if (!input.guest_name || input.guest_name.trim().length < 2) {
    errors.guest_name = "Nama minimal 2 karakter.";
  }
  if (!input.origin_country || input.origin_country.trim().length < 2) {
    errors.origin_country = "Negara asal minimal 2 karakter.";
  }
  const rating = Number(input.rating);
  if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
    errors.rating = "Pilih rating antara 1 hingga 5 bintang.";
  }
  if (!input.quote || input.quote.trim().length < 5) {
    errors.quote = "Tulisan ulasan minimal 5 karakter.";
  } else if (input.quote.trim().length > 600) {
    errors.quote = "Tulisan ulasan maksimal 600 karakter.";
  }
  return { valid: Object.keys(errors).length === 0, errors };
}
function validateNewUserInput(input) {
  const errors = {};
  if (!input.name || input.name.trim().length < 2) {
    errors.name = "Nama lengkap minimal 2 karakter.";
  }
  if (!input.email || !EMAIL_REGEX2.test(input.email.trim())) {
    errors.email = "Format email tidak valid.";
  }
  if (!input.password || String(input.password).length < 8) {
    errors.password = "Password minimal 8 karakter.";
  }
  if (!input.role_id || Number(input.role_id) <= 0) {
    errors.role_id = "Pilih role pengguna terlebih dahulu.";
  }
  return { valid: Object.keys(errors).length === 0, errors };
}
function summarizeRegisteredUsers(users) {
  const total = users.length;
  let active = 0;
  let inactive = 0;
  let superAdmins = 0;
  let admins = 0;
  let loggedIn = 0;
  for (const u of users) {
    if (u.is_active) active += 1;
    else inactive += 1;
    if (u.role_slug === "super_admin") superAdmins += 1;
    else admins += 1;
    if (u.last_login_at) loggedIn += 1;
  }
  return {
    total,
    active,
    inactive,
    superAdmins,
    admins,
    loggedIn,
    neverLoggedIn: Math.max(0, total - loggedIn)
  };
}
function canDeleteUser(users, targetId, actingUserId) {
  const target = users.find((u) => u.id === targetId);
  if (!target) {
    return { allowed: false, reason: "User tidak ditemukan." };
  }
  if (target.id === actingUserId) {
    return { allowed: false, reason: "Tidak dapat menghapus akun yang sedang Anda gunakan login." };
  }
  if (target.role_slug === "super_admin") {
    const remainingSuperAdmins = users.filter((u) => u.role_slug === "super_admin" && u.is_active && u.id !== target.id);
    if (remainingSuperAdmins.length === 0) {
      return { allowed: false, reason: "Minimal harus tersisa satu akun Super Admin aktif." };
    }
  }
  return { allowed: true };
}
function generateBookingCode(now = /* @__PURE__ */ new Date(), randomSuffix) {
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  const rand = randomSuffix ?? Math.random().toString(36).substring(2, 6).toUpperCase();
  return `TP-${y}${m}${d}-${rand}`;
}
function generateEbookOrderCode(now = /* @__PURE__ */ new Date(), randomSuffix) {
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  const rand = randomSuffix ?? Math.random().toString(36).substring(2, 6).toUpperCase();
  return `TP-EBK-${y}${m}${d}-${rand}`;
}
function formatIdr(amount) {
  if (amount === null || amount === void 0 || Number.isNaN(amount)) {
    return "Hubungi untuk tarif";
  }
  return `Rp${new Intl.NumberFormat("id-ID").format(amount)}`;
}
function formatUsd(amount) {
  if (amount === null || amount === void 0 || Number.isNaN(amount)) {
    return "Contact for price";
  }
  const formatted = new Intl.NumberFormat("en-US", {
    minimumFractionDigits: Number.isInteger(amount) ? 0 : 2,
    maximumFractionDigits: 2
  }).format(amount);
  return `$${formatted} USD`;
}
function formatEbookPrice(currency, amount) {
  return currency === "USD" ? formatUsd(amount) : formatIdr(amount);
}
function calculateEbookOrderTotal(currency, priceIdr, priceUsd, quantity) {
  const safeQty = Math.max(1, Math.min(20, Math.floor(Number(quantity) || 1)));
  const unitPrice = currency === "USD" ? Number(priceUsd) : Number(priceIdr);
  const totalAmount = Number((unitPrice * safeQty).toFixed(currency === "USD" ? 2 : 0));
  return {
    unitPrice,
    totalAmount,
    formattedUnit: formatEbookPrice(currency, unitPrice),
    formattedTotal: formatEbookPrice(currency, totalAmount)
  };
}
function slugify(text) {
  return text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
}
function escapeCsvCell(value) {
  const str = String(value ?? "");
  if (str.includes('"') || str.includes(",") || str.includes("\n") || str.includes("\r")) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}
function hasPermission(user, perm) {
  if (!user) return false;
  if (user.role_slug === "super_admin") return true;
  return user.permissions.includes(perm);
}
var BOOKING_STATUS_ORDER = [
  "pending",
  "awaiting_confirmation",
  "confirmed",
  "awaiting_payment",
  "dp_paid",
  "paid",
  "ongoing",
  "completed",
  "rejected",
  "cancelled"
];

// server/shared.ts
var import_node_fs2 = __toESM(require("node:fs"), 1);
var import_node_path2 = __toESM(require("node:path"), 1);
var APP_ROOT2 = typeof __dirname !== "undefined" && import_node_fs2.default.existsSync(import_node_path2.default.resolve(__dirname, "package.json")) ? __dirname : import_node_path2.default.resolve(process.cwd());
var UPLOADS_DIR = import_node_path2.default.resolve(APP_ROOT2, "uploads");
if (!import_node_fs2.default.existsSync(UPLOADS_DIR)) {
  import_node_fs2.default.mkdirSync(UPLOADS_DIR, { recursive: true });
}
var sessions = /* @__PURE__ */ new Map();
var rateBuckets = /* @__PURE__ */ new Map();
function rateLimit(keyPrefix, maxRequests, windowMs) {
  return (req, res, next) => {
    const ip = req.ip || req.socket.remoteAddress || "unknown";
    const key = `${keyPrefix}:${ip}`;
    const now = Date.now();
    const bucket = rateBuckets.get(key);
    if (!bucket || now > bucket.resetAt) {
      rateBuckets.set(key, { count: 1, resetAt: now + windowMs });
      next();
      return;
    }
    if (bucket.count >= maxRequests) {
      res.status(429).json({ error: "Terlalu banyak permintaan. Silakan coba beberapa saat lagi." });
      return;
    }
    bucket.count += 1;
    next();
  };
}
function parseCookies(cookieHeader) {
  const result = {};
  if (!cookieHeader) return result;
  for (const part of cookieHeader.split(";")) {
    const idx = part.indexOf("=");
    if (idx > 0) {
      const k = part.slice(0, idx).trim();
      const v = decodeURIComponent(part.slice(idx + 1).trim());
      result[k] = v;
    }
  }
  return result;
}
function getSessionToken(req) {
  const authHeader = req.headers.authorization;
  if (authHeader && authHeader.startsWith("Bearer ")) {
    return authHeader.slice(7).trim();
  }
  const cookies = parseCookies(req.headers.cookie);
  return cookies.tp_session || null;
}
function destroyUserSessions(userId) {
  for (const [token, sess] of sessions.entries()) {
    if (sess.userId === userId) {
      sessions.delete(token);
    }
  }
}
function sanitizeUser(u) {
  const { password_hash: _ignored, ...safe } = u;
  return safe;
}
function requireAuth(req, res, next) {
  const token = getSessionToken(req);
  if (!token) {
    res.status(401).json({ error: "Autentikasi diperlukan." });
    return;
  }
  const entry = sessions.get(token);
  if (!entry || Date.now() > entry.expiresAt) {
    sessions.delete(token);
    res.status(401).json({ error: "Sesi login telah berakhir." });
    return;
  }
  const db = getDb();
  const user = db.users.find((u) => u.id === entry.userId && u.is_active);
  if (!user) {
    res.status(401).json({ error: "Akun tidak aktif atau tidak ditemukan." });
    return;
  }
  const role = db.roles.find((r) => r.id === user.role_id);
  const effectiveUser = {
    ...sanitizeUser(user),
    role_slug: role?.slug ?? user.role_slug,
    permissions: role?.slug === "super_admin" ? user.permissions : role?.permissions ?? user.permissions
  };
  req.authUser = effectiveUser;
  next();
}
function requireRole(...allowed) {
  return (req, res, next) => {
    if (!req.authUser || !allowed.includes(req.authUser.role_slug)) {
      res.status(403).json({ error: "Anda tidak memiliki hak akses ke portal ini." });
      return;
    }
    next();
  };
}
function requirePermission(perm) {
  return (req, res, next) => {
    if (!req.authUser || req.authUser.role_slug !== "super_admin" && req.authUser.role_slug !== "admin") {
      res.status(403).json({ error: "Akses khusus tim operasional / Super Admin." });
      return;
    }
    if (!hasPermission(req.authUser, perm)) {
      res.status(403).json({ error: "Anda tidak memiliki izin untuk mengakses fitur ini." });
      return;
    }
    next();
  };
}
function requireSuperAdmin(req, res, next) {
  if (!req.authUser || req.authUser.role_slug !== "super_admin") {
    res.status(403).json({ error: "Hanya Super Admin yang diizinkan melakukan tindakan ini." });
    return;
  }
  next();
}
function pushNotification(db, params) {
  db.notifications.unshift({
    id: nextId(db.notifications),
    ...params,
    is_read: false,
    created_at: (/* @__PURE__ */ new Date()).toISOString()
  });
  if (db.notifications.length > 300) {
    db.notifications = db.notifications.slice(0, 300);
  }
}
function saveUploadedDataUrl(filename, dataUrl) {
  if (!filename || !dataUrl || !dataUrl.startsWith("data:")) {
    return { ok: false, error: "Format file upload tidak valid." };
  }
  const match = dataUrl.match(/^data:(image\/(png|jpeg|jpg|webp)|application\/pdf);base64,(.+)$/i);
  if (!match) {
    return { ok: false, error: "Hanya file PNG, JPG, WEBP, atau PDF yang diperbolehkan." };
  }
  const mime = match[1].toLowerCase();
  const buf = Buffer.from(match[3], "base64");
  if (buf.length > 10 * 1024 * 1024) {
    return { ok: false, error: "Ukuran file maksimal 10MB." };
  }
  const ext = mime === "application/pdf" ? "pdf" : mime.split("/")[1].replace("jpeg", "jpg");
  const safeName = `${Date.now()}-${slugify(import_node_path2.default.parse(filename).name).slice(0, 40) || "file"}.${ext}`;
  import_node_fs2.default.writeFileSync(import_node_path2.default.join(UPLOADS_DIR, safeName), buf);
  return { ok: true, url: `/uploads/${safeName}`, filename: safeName };
}
function syncBookingPaymentLedger(db, bookingId) {
  const booking = db.bookings.find((b) => b.id === bookingId);
  if (!booking) return;
  const txns = db.payments.filter((p) => p.booking_id === bookingId);
  const refunds = db.refunds.filter((r) => r.booking_id === bookingId);
  const ledger = computeBookingPaymentLedger({
    totalAmount: booking.total_amount,
    dpRequiredAmount: booking.dp_required_amount,
    transactions: txns,
    refunds
  });
  booking.paid_amount = ledger.paidAmount;
  booking.remaining_amount = ledger.remainingAmount;
  booking.payment_status = ledger.paymentStatus;
  if (booking.status !== "cancelled" && booking.status !== "rejected" && booking.status !== "completed") {
    if (ledger.paymentStatus === "paid") {
      booking.status = booking.status === "ongoing" ? "ongoing" : "paid";
    } else if (ledger.paymentStatus === "dp_received") {
      booking.status = "dp_paid";
    } else if (ledger.paymentStatus === "awaiting_verification") {
      if (booking.status === "pending" || booking.status === "awaiting_payment") {
        booking.status = "awaiting_confirmation";
      }
    }
  }
  const ticket = db.tickets.find((t) => t.booking_id === bookingId);
  if (ticket) {
    ticket.payment_status = ledger.paymentStatus;
    ticket.updated_at = (/* @__PURE__ */ new Date()).toISOString();
  }
  booking.updated_at = (/* @__PURE__ */ new Date()).toISOString();
}
function syncAgentCommission(db, bookingId) {
  const booking = db.bookings.find((b) => b.id === bookingId);
  if (!booking || !booking.agent_id) return;
  const agent = db.agent_profiles.find((a) => a.id === booking.agent_id);
  if (!agent) return;
  const existing = db.commissions.find((c) => c.booking_id === bookingId);
  const isCancelled = booking.status === "cancelled" || booking.status === "rejected";
  const isEligible = booking.payment_status === "dp_received" || booking.payment_status === "paid";
  const amount = calculateCommissionAmount({
    bookingTotal: booking.total_amount,
    guestsCount: booking.guests_count,
    commissionType: agent.commission_type,
    rate: agent.commission_rate
  });
  const now = (/* @__PURE__ */ new Date()).toISOString();
  if (!existing) {
    if (isCancelled) return;
    db.commissions.unshift({
      id: nextId(db.commissions),
      commission_code: generateSerialCode("COM"),
      agent_id: agent.id,
      agent_name: agent.agency_name,
      booking_id: booking.id,
      booking_code: booking.booking_code,
      service_name: booking.service_name,
      guests_count: booking.guests_count,
      booking_total: booking.total_amount,
      commission_type: agent.commission_type,
      rate_applied: agent.commission_rate,
      commission_amount: amount,
      status: isEligible ? "eligible" : "pending",
      created_at: now,
      updated_at: now
    });
  } else if (existing.status !== "paid") {
    existing.commission_amount = amount;
    existing.booking_total = booking.total_amount;
    existing.guests_count = booking.guests_count;
    existing.status = isCancelled ? "cancelled" : isEligible ? "eligible" : "pending";
    existing.updated_at = now;
  }
}
function logWithSnapshot(db, req, params) {
  appendLog(db, {
    user_id: req.authUser?.id ?? null,
    user_name: req.authUser?.name ?? "System",
    user_role: req.authUser?.role_slug,
    action: params.action,
    entity_type: params.entity_type,
    entity_id: params.entity_id,
    details: params.details,
    before_data: params.before !== void 0 ? JSON.stringify(params.before) : void 0,
    after_data: params.after !== void 0 ? JSON.stringify(params.after) : void 0,
    ip_address: req.ip || ""
  });
}
function buildMinimalPdfBuffer(title, subtitle, linesInput) {
  const sanitizeAscii = (s) => s.replace(/[^\x20-\x7E]/g, " ").replace(/[()\\]/g, (m) => `\\${m}`);
  const wrappedLines = [
    sanitizeAscii(title),
    sanitizeAscii(subtitle),
    "------------------------------------------------------------------------"
  ];
  for (const rawLine of linesInput) {
    const clean = sanitizeAscii(rawLine);
    const parts = clean.match(/.{1,78}/g) ?? [""];
    wrappedLines.push(...parts);
  }
  wrappedLines.push("------------------------------------------------------------------------");
  wrappedLines.push("Travelerspapua | WhatsApp: +62 821-4959-955 | travelerspapua@gmail.com");
  let stream = "BT\n/F1 11 Tf\n48 752 Td\n15 TL\n";
  for (const line of wrappedLines.slice(0, 44)) {
    stream += `(${line}) Tj T*
`;
  }
  stream += "ET";
  const objects = [
    "1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n",
    "2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n",
    "3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >>\nendobj\n",
    `4 0 obj
<< /Length ${Buffer.byteLength(stream, "utf8")} >>
stream
${stream}
endstream
endobj
`,
    "5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n"
  ];
  let pdf = "%PDF-1.4\n";
  const offsets = [0];
  for (const obj of objects) {
    offsets.push(Buffer.byteLength(pdf, "utf8"));
    pdf += obj;
  }
  const xrefOffset = Buffer.byteLength(pdf, "utf8");
  pdf += `xref
0 ${objects.length + 1}
0000000000 65535 f 
`;
  for (let i = 1; i <= objects.length; i++) {
    pdf += `${String(offsets[i]).padStart(10, "0")} 00000 n 
`;
  }
  pdf += `trailer
<< /Size ${objects.length + 1} /Root 1 0 R >>
startxref
${xrefOffset}
%%EOF
`;
  return Buffer.from(pdf, "utf8");
}

// server/routes/portalRoutes.ts
function registerPortalRoutes(app) {
  app.get("/api/public/schedules", (_req, res) => {
    const db = getDb();
    const schedules = db.trip_schedules.filter((s) => s.status === "open" || s.status === "full").sort((a, b) => a.departure_date.localeCompare(b.departure_date));
    res.json({ schedules });
  });
  app.get("/api/public/payment-info", (_req, res) => {
    const db = getDb();
    res.json({
      payment_banks: (db.website_settings.payment_banks || []).filter((b) => b.is_active),
      min_dp_percentage: db.website_settings.min_dp_percentage ?? 30,
      settlement_deadline_days: db.website_settings.settlement_deadline_days ?? 7,
      whatsapp_number: db.website_settings.whatsapp_number,
      whatsapp_link: db.website_settings.whatsapp_link
    });
  });
  app.get("/api/public/verify-ticket/:code", rateLimit("verify_ticket", 60, 6e4), (req, res) => {
    const code = decodeURIComponent(String(req.params.code || "")).trim();
    const db = getDb();
    const lookup = resolveGuestTicketLookup(code, db.tickets, db.bookings);
    if (lookup.outcome !== "ticket_registered" || !lookup.ticket) {
      res.json(lookup);
      return;
    }
    const t = lookup.ticket;
    res.json({
      ...lookup,
      ticket: {
        ...t,
        guest_email: "",
        guest_phone: ""
      }
    });
  });
  app.post("/api/auth/register-guest", rateLimit("register_guest", 15, 6e4), (req, res) => {
    const validation = validateGuestRegistration(req.body || {});
    if (!validation.valid) {
      const firstErr = Object.values(validation.errors)[0] || "Data pendaftaran tamu tidak valid.";
      res.status(400).json({ error: firstErr, errors: validation.errors });
      return;
    }
    const db = getDb();
    const rawEmail = String(req.body.email || "").trim().toLowerCase();
    const rawPhone = String(req.body.phone || "").trim();
    const email = rawEmail || `${rawPhone.replace(/[^\d]/g, "")}@guest.travelerspapua.local`;
    if (db.users.some((u) => u.email.toLowerCase() === email)) {
      res.status(400).json({ error: "Email sudah terdaftar. Silakan login atau gunakan email lain." });
      return;
    }
    const now = (/* @__PURE__ */ new Date()).toISOString();
    const guestRole = db.roles.find((r) => r.slug === "guest");
    const newUser = {
      id: nextId(db.users),
      name: String(req.body.name).trim(),
      email,
      phone: rawPhone || void 0,
      role_id: guestRole?.id ?? 3,
      role_slug: "guest",
      permissions: [],
      is_active: true,
      password_hash: hashPassword(String(req.body.password)),
      created_at: now,
      updated_at: now
    };
    db.users.push(newUser);
    db.guest_profiles.push({
      id: nextId(db.guest_profiles),
      user_id: newUser.id,
      full_name: newUser.name,
      email: newUser.email,
      phone: rawPhone,
      whatsapp: rawPhone,
      country: String(req.body.country || "Indonesia").trim(),
      identity_number: "",
      address: "",
      notes: "",
      created_at: now,
      updated_at: now
    });
    pushNotification(db, {
      recipient_user_id: null,
      recipient_role: "admin",
      title: "Tamu Baru Mendaftar",
      message: `${newUser.name} baru saja membuat akun Tamu di Travelerspapua.`,
      category: "system"
    });
    saveDb(db);
    res.status(201).json({
      message: "Pendaftaran akun Tamu berhasil. Silakan login dengan akun Anda.",
      user: sanitizeUser(newUser)
    });
  });
  app.post("/api/auth/register-agent", rateLimit("register_agent", 10, 6e4), (req, res) => {
    const validation = validateAgentRegistration(req.body || {});
    if (!validation.valid) {
      const firstErr = Object.values(validation.errors)[0] || "Data pendaftaran Agent belum lengkap.";
      res.status(400).json({ error: firstErr, errors: validation.errors });
      return;
    }
    const db = getDb();
    const email = String(req.body.email).trim().toLowerCase();
    if (db.users.some((u) => u.email.toLowerCase() === email)) {
      res.status(400).json({ error: "Email sudah terdaftar di sistem." });
      return;
    }
    const now = (/* @__PURE__ */ new Date()).toISOString();
    const agentRole = db.roles.find((r) => r.slug === "agent");
    const newUser = {
      id: nextId(db.users),
      name: String(req.body.agency_name).trim(),
      email,
      phone: String(req.body.phone).trim(),
      role_id: agentRole?.id ?? 4,
      role_slug: "agent",
      permissions: [],
      is_active: false,
      // Activated upon Super Admin verification
      password_hash: hashPassword(String(req.body.password)),
      created_at: now,
      updated_at: now
    };
    db.users.push(newUser);
    const agentId = nextId(db.agent_profiles);
    const agentProfile = {
      id: agentId,
      user_id: newUser.id,
      agent_code: `AGT-TP-${String(agentId).padStart(3, "0")}`,
      agency_name: String(req.body.agency_name).trim(),
      pic_name: String(req.body.pic_name).trim(),
      email,
      phone: String(req.body.phone).trim(),
      address: String(req.body.address).trim(),
      city: String(req.body.city).trim(),
      province: String(req.body.province).trim(),
      bank_name: String(req.body.bank_name).trim(),
      bank_account_number: String(req.body.bank_account_number).trim(),
      bank_account_holder: String(req.body.bank_account_holder).trim(),
      commission_type: db.website_settings.default_agent_commission_type || "percentage",
      commission_rate: db.website_settings.default_agent_commission_rate ?? 10,
      verification_status: "pending",
      bank_history: [],
      created_at: now,
      updated_at: now
    };
    db.agent_profiles.push(agentProfile);
    pushNotification(db, {
      recipient_user_id: null,
      recipient_role: "super_admin",
      title: "Pendaftar Agent Baru Menunggu Verifikasi",
      message: `${agentProfile.agency_name} (${agentProfile.city}, ${agentProfile.province}) mengajukan aktivasi akun Agent.`,
      category: "agent",
      link_tab: "agents"
    });
    saveDb(db);
    res.status(201).json({
      message: "Pendaftaran Agent berhasil dikirim. Akun akan aktif setelah diverifikasi oleh Super Admin.",
      agent: agentProfile
    });
  });
  app.post("/api/portal/upload", requireAuth, (req, res) => {
    const { filename, dataUrl } = req.body;
    const saved = saveUploadedDataUrl(filename || "", dataUrl || "");
    if (!saved.ok) {
      res.status(400).json({ error: saved.error });
      return;
    }
    const db = getDb();
    logWithSnapshot(db, req, {
      action: "PORTAL_FILE_UPLOADED",
      entity_type: "upload",
      entity_id: saved.filename,
      details: `Mengunggah dokumen ${saved.filename}.`
    });
    saveDb(db);
    res.json({ url: saved.url, filename: saved.filename });
  });
  app.get("/api/portal/notifications", requireAuth, (req, res) => {
    const db = getDb();
    const user = req.authUser;
    const list = db.notifications.filter((n) => isNotificationForUser(n, user)).slice(0, 40);
    res.json({
      notifications: list,
      unread_count: list.filter((n) => !n.is_read).length
    });
  });
  app.patch("/api/portal/notifications/:id/read", requireAuth, (req, res) => {
    const id = Number(req.params.id);
    const db = getDb();
    const user = req.authUser;
    const item = db.notifications.find((n) => n.id === id);
    if (!item || !isNotificationForUser(item, user)) {
      res.status(404).json({ error: "Notifikasi tidak ditemukan." });
      return;
    }
    item.is_read = true;
    saveDb(db);
    res.json({ ok: true });
  });
  app.post("/api/portal/notifications/read-all", requireAuth, (req, res) => {
    const db = getDb();
    const user = req.authUser;
    for (const n of db.notifications) {
      if (isNotificationForUser(n, user)) {
        n.is_read = true;
      }
    }
    saveDb(db);
    res.json({ ok: true });
  });
  app.get("/api/tickets/:ticketNumber/pdf", requireAuth, (req, res) => {
    const ticketNumber = decodeURIComponent(String(req.params.ticketNumber || "")).trim();
    const db = getDb();
    const ticket = db.tickets.find((t) => t.ticket_number === ticketNumber);
    if (!ticket) {
      res.status(404).json({ error: "E-Ticket tidak ditemukan." });
      return;
    }
    const booking = db.bookings.find((b) => b.id === ticket.booking_id);
    const user = req.authUser;
    const isStaff = user.role_slug === "super_admin" || user.role_slug === "admin";
    const isGuestOwner = user.role_slug === "guest" && booking && (booking.guest_user_id === user.id || booking.email.toLowerCase() === user.email.toLowerCase());
    const agentProf = db.agent_profiles.find((a) => a.user_id === user.id);
    const isAgentOwner = user.role_slug === "agent" && booking && agentProf && booking.agent_id === agentProf.id;
    if (!isStaff && !isGuestOwner && !isAgentOwner) {
      res.status(403).json({ error: "Anda tidak memiliki akses untuk mengunduh tiket ini." });
      return;
    }
    const buf = buildMinimalPdfBuffer(
      `E-TICKET TRAVELERSPAPUA: ${ticket.ticket_number}`,
      `Kode Booking: ${ticket.booking_code} | Status Tiket: ${ticket.status.toUpperCase()}`,
      [
        `Nama Tamu: ${ticket.guest_name}`,
        `Email / HP: ${ticket.guest_email} / ${ticket.guest_phone}`,
        `Paket / Layanan: ${ticket.service_name}`,
        `Tanggal Keberangkatan: ${ticket.departure_date} s/d ${ticket.return_date}`,
        `Jumlah Peserta: ${ticket.guests_count} orang`,
        `Daftar Peserta: ${ticket.participant_names.join(", ") || ticket.guest_name}`,
        `Status Pembayaran: ${ticket.payment_status}`,
        `Titik Kumpul: ${ticket.meeting_point}`,
        `Kontak Admin: ${ticket.admin_contact}`,
        `QR Verifikasi: ${ticket.qr_payload}`,
        `Syarat & Ketentuan: ${ticket.terms}`
      ]
    );
    res.setHeader("Content-Type", "application/pdf");
    res.setHeader("Content-Disposition", `attachment; filename="${ticket.ticket_number}.pdf"`);
    res.send(buf);
  });
  app.get("/api/guest/dashboard", requireAuth, requireRole("guest"), (req, res) => {
    const db = getDb();
    const user = req.authUser;
    const profile = db.guest_profiles.find((g) => g.user_id === user.id) || null;
    const myBookings = db.bookings.filter(
      (b) => !b.deleted_at && (b.guest_user_id === user.id || b.email.toLowerCase() === user.email.toLowerCase())
    );
    const myBookingIds = new Set(myBookings.map((b) => b.id));
    const myPayments = db.payments.filter((p) => myBookingIds.has(p.booking_id));
    const myTickets = db.tickets.filter((t) => myBookingIds.has(t.booking_id));
    res.json({
      profile,
      bookings: myBookings,
      payments: myPayments,
      tickets: myTickets,
      payment_banks: (db.website_settings.payment_banks || []).filter((b) => b.is_active),
      min_dp_percentage: db.website_settings.min_dp_percentage ?? 30
    });
  });
  app.put("/api/guest/profile", requireAuth, requireRole("guest"), (req, res) => {
    const db = getDb();
    const user = req.authUser;
    const storedUser = db.users.find((u) => u.id === user.id);
    if (storedUser && req.body.full_name) {
      storedUser.name = String(req.body.full_name).trim();
      storedUser.phone = String(req.body.phone || storedUser.phone || "").trim();
      storedUser.updated_at = (/* @__PURE__ */ new Date()).toISOString();
    }
    let profile = db.guest_profiles.find((g) => g.user_id === user.id);
    const now = (/* @__PURE__ */ new Date()).toISOString();
    if (!profile) {
      profile = {
        id: nextId(db.guest_profiles),
        user_id: user.id,
        full_name: String(req.body.full_name || user.name).trim(),
        email: user.email,
        phone: String(req.body.phone || "").trim(),
        whatsapp: String(req.body.whatsapp || req.body.phone || "").trim(),
        country: String(req.body.country || "Indonesia").trim(),
        identity_number: String(req.body.identity_number || "").trim(),
        address: String(req.body.address || "").trim(),
        notes: "",
        created_at: now,
        updated_at: now
      };
      db.guest_profiles.push(profile);
    } else {
      profile.full_name = String(req.body.full_name || profile.full_name).trim();
      profile.phone = String(req.body.phone ?? profile.phone).trim();
      profile.whatsapp = String(req.body.whatsapp ?? profile.whatsapp).trim();
      profile.country = String(req.body.country ?? profile.country).trim();
      profile.identity_number = String(req.body.identity_number ?? profile.identity_number).trim();
      profile.address = String(req.body.address ?? profile.address).trim();
      profile.updated_at = now;
    }
    saveDb(db);
    res.json({ profile });
  });
  app.post("/api/guest/bookings", requireAuth, requireRole("guest"), (req, res) => {
    const validation = validateBookingInput(req.body);
    if (!validation.valid) {
      res.status(400).json({ error: "Validasi formulir booking gagal.", errors: validation.errors });
      return;
    }
    const db = getDb();
    const user = req.authUser;
    const service = db.services.find((s) => s.id === Number(req.body.service_id) && !s.deleted_at && s.is_published);
    if (!service) {
      res.status(404).json({ error: "Trip / layanan tidak ditemukan." });
      return;
    }
    const scheduleId = req.body.schedule_id ? Number(req.body.schedule_id) : null;
    const guestsCount = Number(req.body.guests_count);
    const adultsCount = Number(req.body.adults_count ?? guestsCount);
    const childrenCount = Number(req.body.children_count ?? 0);
    let unitPrice = service.price_idr || 15e5;
    let childPrice = Math.round(unitPrice * 0.75);
    const schedule = scheduleId ? db.trip_schedules.find((sc) => sc.id === scheduleId) : void 0;
    if (schedule) {
      const capCheck = checkScheduleCapacity(schedule, guestsCount);
      if (!capCheck.ok) {
        res.status(400).json({ error: capCheck.error });
        return;
      }
      unitPrice = schedule.adult_price_idr || unitPrice;
      childPrice = schedule.child_price_idr || childPrice;
      schedule.booked_seats += guestsCount;
      if (schedule.booked_seats >= schedule.capacity) {
        schedule.status = "full";
      }
      schedule.updated_at = (/* @__PURE__ */ new Date()).toISOString();
    }
    const { totalAmount, dpRequiredAmount } = computeBookingAmounts({
      unitPriceIdr: unitPrice,
      adultsCount,
      childrenCount,
      childPriceIdr: childPrice,
      minDpPercentage: db.website_settings.min_dp_percentage ?? 30
    });
    const now = (/* @__PURE__ */ new Date()).toISOString();
    const prefix = db.website_settings.booking_code_prefix || "TP";
    const bookingCode = generateBookingCode(/* @__PURE__ */ new Date()).replace(/^TP/, prefix);
    const participantsRaw = Array.isArray(req.body.participants) ? req.body.participants : [];
    const participants = participantsRaw.map((p, idx) => ({
      id: idx + 1,
      full_name: String(p.full_name || req.body.full_name).trim(),
      identity_type: p.identity_type || "KTP",
      identity_number: String(p.identity_number || "").trim(),
      age_group: p.age_group === "child" ? "child" : "adult",
      phone: String(p.phone || "").trim(),
      emergency_contact: String(p.emergency_contact || "").trim()
    }));
    const hasInitialProof = Boolean(req.body.initial_payment_proof_url && Number(req.body.initial_payment_amount) > 0);
    const newBooking = {
      id: nextId(db.bookings),
      booking_code: bookingCode,
      service_id: service.id,
      service_name: service.name,
      schedule_id: schedule?.id ?? null,
      source: "guest",
      guest_user_id: user.id,
      agent_id: null,
      full_name: String(req.body.full_name).trim(),
      email: String(req.body.email || user.email).trim(),
      whatsapp: String(req.body.whatsapp).trim(),
      country: String(req.body.country || "Indonesia").trim(),
      arrival_date: schedule?.departure_date || String(req.body.arrival_date),
      departure_date: schedule?.return_date || String(req.body.departure_date),
      guests_count: guestsCount,
      adults_count: adultsCount,
      children_count: childrenCount,
      rooms_count: Number(req.body.rooms_count || 0),
      special_request: String(req.body.special_request || "").trim(),
      payment_choice: req.body.payment_choice === "full" ? "full" : "dp",
      total_amount: totalAmount,
      dp_required_amount: dpRequiredAmount,
      paid_amount: 0,
      remaining_amount: totalAmount,
      payment_status: hasInitialProof ? "awaiting_verification" : "unpaid",
      status: "awaiting_confirmation",
      participants,
      documents: [],
      notes: [],
      created_at: now,
      updated_at: now,
      deleted_at: null
    };
    db.bookings.unshift(newBooking);
    if (hasInitialProof) {
      const kind = req.body.payment_choice === "full" ? "full" : "dp";
      db.payments.unshift({
        id: nextId(db.payments),
        payment_code: generateSerialCode("PAY"),
        booking_id: newBooking.id,
        booking_code: newBooking.booking_code,
        customer_name: newBooking.full_name,
        payment_kind: kind,
        amount: Math.max(0, Number(req.body.initial_payment_amount)),
        transfer_date: String(req.body.initial_transfer_date || now.slice(0, 10)),
        sender_name: String(req.body.initial_sender_name || newBooking.full_name).trim(),
        bank_method: String(req.body.initial_bank_method || "Transfer Bank").trim(),
        proof_url: String(req.body.initial_payment_proof_url),
        status: "awaiting_verification",
        is_locked: false,
        created_by_user_id: user.id,
        created_at: now,
        updated_at: now
      });
    }
    pushNotification(db, {
      recipient_user_id: null,
      recipient_role: "admin",
      title: "Booking Baru dari Tamu",
      message: `${newBooking.full_name} membuat booking ${newBooking.booking_code} (${service.name}).`,
      category: "booking",
      link_tab: "bookings"
    });
    pushNotification(db, {
      recipient_user_id: user.id,
      recipient_role: "guest",
      title: `Booking ${newBooking.booking_code} Terdaftar`,
      message: `Pesanan ${service.name} berhasil masuk dan menunggu konfirmasi tim kami.`,
      category: "booking",
      link_tab: "bookings"
    });
    logWithSnapshot(db, req, {
      action: "GUEST_BOOKING_CREATED",
      entity_type: "booking",
      entity_id: newBooking.booking_code,
      details: `Booking oleh tamu ${newBooking.full_name} untuk ${service.name}.`
    });
    saveDb(db);
    res.status(201).json({ booking: newBooking });
  });
  app.post("/api/guest/bookings/:id/payments", requireAuth, requireRole("guest"), (req, res) => {
    const id = Number(req.params.id);
    const db = getDb();
    const user = req.authUser;
    const booking = db.bookings.find(
      (b) => b.id === id && !b.deleted_at && (b.guest_user_id === user.id || b.email.toLowerCase() === user.email.toLowerCase())
    );
    if (!booking) {
      res.status(404).json({ error: "Booking tidak ditemukan pada akun Anda." });
      return;
    }
    const amount = Number(req.body.amount);
    const senderName = String(req.body.sender_name || "").trim();
    const bankMethod = String(req.body.bank_method || "").trim();
    const transferDate = String(req.body.transfer_date || (/* @__PURE__ */ new Date()).toISOString().slice(0, 10));
    const proofUrl = String(req.body.proof_url || "").trim();
    const paymentKind = req.body.payment_kind === "full" || req.body.payment_kind === "settlement" ? req.body.payment_kind : "dp";
    if (!Number.isFinite(amount) || amount <= 0 || !senderName || !bankMethod || !proofUrl) {
      res.status(400).json({ error: "Nominal, nama pengirim, bank tujuan, dan bukti transfer wajib diisi." });
      return;
    }
    const now = (/* @__PURE__ */ new Date()).toISOString();
    const payment = {
      id: nextId(db.payments),
      payment_code: generateSerialCode("PAY"),
      booking_id: booking.id,
      booking_code: booking.booking_code,
      customer_name: booking.full_name,
      payment_kind: paymentKind,
      amount: Math.round(amount),
      transfer_date: transferDate,
      sender_name: senderName,
      bank_method: bankMethod,
      proof_url: proofUrl,
      status: "awaiting_verification",
      is_locked: false,
      created_by_user_id: user.id,
      created_at: now,
      updated_at: now
    };
    db.payments.unshift(payment);
    syncBookingPaymentLedger(db, booking.id);
    pushNotification(db, {
      recipient_user_id: null,
      recipient_role: "admin",
      title: "Bukti Pembayaran Baru",
      message: `${booking.full_name} mengunggah bukti ${paymentKind.toUpperCase()} Rp${payment.amount.toLocaleString("id-ID")} (${booking.booking_code}).`,
      category: "payment",
      link_tab: "payments"
    });
    pushNotification(db, {
      recipient_user_id: user.id,
      recipient_role: "guest",
      title: `Bukti Pembayaran ${payment.payment_code} Diterima`,
      message: `Bukti ${paymentKind.toUpperCase()} Rp${payment.amount.toLocaleString("id-ID")} untuk booking ${booking.booking_code} sedang diverifikasi admin.`,
      category: "payment",
      link_tab: "bookings"
    });
    logWithSnapshot(db, req, {
      action: "GUEST_PAYMENT_SUBMITTED",
      entity_type: "payment",
      entity_id: payment.payment_code,
      details: `Tamu mengunggah bukti transfer ${payment.payment_kind} senilai Rp${payment.amount}.`
    });
    saveDb(db);
    res.status(201).json({ payment, booking });
  });
  app.get("/api/agent/dashboard", requireAuth, requireRole("agent"), (req, res) => {
    const db = getDb();
    const user = req.authUser;
    const profile = db.agent_profiles.find((a) => a.user_id === user.id);
    if (!profile) {
      res.status(404).json({ error: "Profil agent tidak ditemukan." });
      return;
    }
    const myBookings = db.bookings.filter((b) => !b.deleted_at && b.agent_id === profile.id);
    const myBookingIds = new Set(myBookings.map((b) => b.id));
    const myPayments = db.payments.filter((p) => myBookingIds.has(p.booking_id));
    const myTickets = db.tickets.filter((t) => myBookingIds.has(t.booking_id));
    const myCommissions = db.commissions.filter((c) => c.agent_id === profile.id);
    const myPayouts = db.commission_payouts.filter((p) => p.agent_id === profile.id);
    res.json({
      profile,
      bookings: myBookings,
      payments: myPayments,
      tickets: myTickets,
      commissions: myCommissions,
      payouts: myPayouts,
      payment_banks: (db.website_settings.payment_banks || []).filter((b) => b.is_active),
      min_dp_percentage: db.website_settings.min_dp_percentage ?? 30
    });
  });
  app.put("/api/agent/profile", requireAuth, requireRole("agent"), (req, res) => {
    const db = getDb();
    const user = req.authUser;
    const profile = db.agent_profiles.find((a) => a.user_id === user.id);
    if (!profile) {
      res.status(404).json({ error: "Profil agent tidak ditemukan." });
      return;
    }
    const before = {
      phone: profile.phone,
      address: profile.address,
      bank_name: profile.bank_name,
      bank_account_number: profile.bank_account_number,
      bank_account_holder: profile.bank_account_holder
    };
    const bankChanged = req.body.bank_name && req.body.bank_name !== profile.bank_name || req.body.bank_account_number && req.body.bank_account_number !== profile.bank_account_number || req.body.bank_account_holder && req.body.bank_account_holder !== profile.bank_account_holder;
    if (req.body.pic_name) profile.pic_name = String(req.body.pic_name).trim();
    if (req.body.phone) profile.phone = String(req.body.phone).trim();
    if (req.body.address) profile.address = String(req.body.address).trim();
    if (req.body.city) profile.city = String(req.body.city).trim();
    if (req.body.province) profile.province = String(req.body.province).trim();
    if (req.body.bank_name) profile.bank_name = String(req.body.bank_name).trim();
    if (req.body.bank_account_number) profile.bank_account_number = String(req.body.bank_account_number).trim();
    if (req.body.bank_account_holder) profile.bank_account_holder = String(req.body.bank_account_holder).trim();
    profile.updated_at = (/* @__PURE__ */ new Date()).toISOString();
    if (bankChanged) {
      profile.bank_history = profile.bank_history || [];
      profile.bank_history.unshift({
        changed_at: profile.updated_at,
        changed_by: user.name,
        summary: `Rekening diubah dari ${before.bank_name} (${before.bank_account_number}) ke ${profile.bank_name} (${profile.bank_account_number}).`
      });
    }
    logWithSnapshot(db, req, {
      action: "AGENT_PROFILE_UPDATED",
      entity_type: "agent",
      entity_id: profile.agent_code,
      details: `Agent ${profile.agency_name} memperbarui profil/rekening.`,
      before,
      after: {
        phone: profile.phone,
        bank_name: profile.bank_name,
        bank_account_number: profile.bank_account_number
      }
    });
    saveDb(db);
    res.json({ profile });
  });
  app.post("/api/agent/bookings", requireAuth, requireRole("agent"), (req, res) => {
    const db = getDb();
    const user = req.authUser;
    const agent = db.agent_profiles.find((a) => a.user_id === user.id);
    if (!agent || agent.verification_status !== "approved") {
      res.status(403).json({ error: "Akun Agent belum terverifikasi atau sedang ditangguhkan." });
      return;
    }
    const validation = validateBookingInput(req.body);
    if (!validation.valid) {
      res.status(400).json({ error: "Validasi data tamu & trip gagal.", errors: validation.errors });
      return;
    }
    const service = db.services.find((s) => s.id === Number(req.body.service_id) && !s.deleted_at && s.is_published);
    if (!service) {
      res.status(404).json({ error: "Layanan trip tidak ditemukan." });
      return;
    }
    const scheduleId = req.body.schedule_id ? Number(req.body.schedule_id) : null;
    const guestsCount = Number(req.body.guests_count);
    const adultsCount = Number(req.body.adults_count ?? guestsCount);
    const childrenCount = Number(req.body.children_count ?? 0);
    let unitPrice = service.price_idr || 15e5;
    let childPrice = Math.round(unitPrice * 0.75);
    const schedule = scheduleId ? db.trip_schedules.find((sc) => sc.id === scheduleId) : void 0;
    if (schedule) {
      const capCheck = checkScheduleCapacity(schedule, guestsCount);
      if (!capCheck.ok) {
        res.status(400).json({ error: capCheck.error });
        return;
      }
      unitPrice = schedule.adult_price_idr || unitPrice;
      childPrice = schedule.child_price_idr || childPrice;
      schedule.booked_seats += guestsCount;
      if (schedule.booked_seats >= schedule.capacity) {
        schedule.status = "full";
      }
      schedule.updated_at = (/* @__PURE__ */ new Date()).toISOString();
    }
    const { totalAmount, dpRequiredAmount } = computeBookingAmounts({
      unitPriceIdr: unitPrice,
      adultsCount,
      childrenCount,
      childPriceIdr: childPrice,
      minDpPercentage: db.website_settings.min_dp_percentage ?? 30
    });
    const now = (/* @__PURE__ */ new Date()).toISOString();
    const prefix = db.website_settings.booking_code_prefix || "TP";
    const bookingCode = generateBookingCode(/* @__PURE__ */ new Date()).replace(/^TP/, prefix);
    const participantsRaw = Array.isArray(req.body.participants) ? req.body.participants : [];
    const participants = participantsRaw.map((p, idx) => ({
      id: idx + 1,
      full_name: String(p.full_name || req.body.full_name).trim(),
      identity_type: p.identity_type || "KTP",
      identity_number: String(p.identity_number || "").trim(),
      age_group: p.age_group === "child" ? "child" : "adult",
      phone: String(p.phone || "").trim()
    }));
    const hasInitialProof = Boolean(req.body.initial_payment_proof_url && Number(req.body.initial_payment_amount) > 0);
    const newBooking = {
      id: nextId(db.bookings),
      booking_code: bookingCode,
      service_id: service.id,
      service_name: service.name,
      schedule_id: schedule?.id ?? null,
      source: "agent",
      guest_user_id: null,
      agent_id: agent.id,
      agent_name: agent.agency_name,
      full_name: String(req.body.full_name).trim(),
      email: String(req.body.email).trim(),
      whatsapp: String(req.body.whatsapp).trim(),
      country: String(req.body.country || "Indonesia").trim(),
      arrival_date: schedule?.departure_date || String(req.body.arrival_date),
      departure_date: schedule?.return_date || String(req.body.departure_date),
      guests_count: guestsCount,
      adults_count: adultsCount,
      children_count: childrenCount,
      rooms_count: Number(req.body.rooms_count || 0),
      special_request: String(req.body.special_request || "").trim(),
      payment_choice: req.body.payment_choice === "full" ? "full" : "dp",
      total_amount: totalAmount,
      dp_required_amount: dpRequiredAmount,
      paid_amount: 0,
      remaining_amount: totalAmount,
      payment_status: hasInitialProof ? "awaiting_verification" : "unpaid",
      status: "awaiting_confirmation",
      participants,
      documents: req.body.ktp_doc_url ? [
        {
          id: 1,
          doc_type: "ktp",
          file_name: "identitas-tamu",
          file_url: String(req.body.ktp_doc_url),
          uploaded_by: agent.agency_name,
          created_at: now
        }
      ] : [],
      notes: [],
      created_at: now,
      updated_at: now,
      deleted_at: null
    };
    db.bookings.unshift(newBooking);
    if (hasInitialProof) {
      const kind = req.body.payment_choice === "full" ? "full" : "dp";
      db.payments.unshift({
        id: nextId(db.payments),
        payment_code: generateSerialCode("PAY"),
        booking_id: newBooking.id,
        booking_code: newBooking.booking_code,
        customer_name: newBooking.full_name,
        payment_kind: kind,
        amount: Math.max(0, Number(req.body.initial_payment_amount)),
        transfer_date: String(req.body.initial_transfer_date || now.slice(0, 10)),
        sender_name: String(req.body.initial_sender_name || agent.agency_name).trim(),
        bank_method: String(req.body.initial_bank_method || "Transfer Bank").trim(),
        proof_url: String(req.body.initial_payment_proof_url),
        status: "awaiting_verification",
        is_locked: false,
        created_by_user_id: user.id,
        created_at: now,
        updated_at: now
      });
    }
    syncAgentCommission(db, newBooking.id);
    pushNotification(db, {
      recipient_user_id: null,
      recipient_role: "admin",
      title: "Booking Baru dari Agent",
      message: `${agent.agency_name} mendaftarkan tamu ${newBooking.full_name} (${newBooking.booking_code}).`,
      category: "booking",
      link_tab: "bookings"
    });
    logWithSnapshot(db, req, {
      action: "AGENT_BOOKING_CREATED",
      entity_type: "booking",
      entity_id: newBooking.booking_code,
      details: `Agent ${agent.agency_name} membuat booking ${newBooking.booking_code} untuk ${newBooking.full_name}.`
    });
    saveDb(db);
    res.status(201).json({ booking: newBooking });
  });
  app.post("/api/agent/bookings/:id/payments", requireAuth, requireRole("agent"), (req, res) => {
    const id = Number(req.params.id);
    const db = getDb();
    const user = req.authUser;
    const agent = db.agent_profiles.find((a) => a.user_id === user.id);
    const booking = db.bookings.find(
      (b) => b.id === id && !b.deleted_at && agent && b.agent_id === agent.id
    );
    if (!booking) {
      res.status(404).json({ error: "Booking tidak ditemukan pada daftar agent Anda." });
      return;
    }
    const amount = Number(req.body.amount);
    const senderName = String(req.body.sender_name || "").trim();
    const bankMethod = String(req.body.bank_method || "").trim();
    const transferDate = String(req.body.transfer_date || (/* @__PURE__ */ new Date()).toISOString().slice(0, 10));
    const proofUrl = String(req.body.proof_url || "").trim();
    const paymentKind = req.body.payment_kind === "full" || req.body.payment_kind === "settlement" ? req.body.payment_kind : "dp";
    if (!Number.isFinite(amount) || amount <= 0 || !senderName || !bankMethod || !proofUrl) {
      res.status(400).json({ error: "Nominal, nama pengirim, bank tujuan, dan bukti transfer wajib diisi." });
      return;
    }
    const now = (/* @__PURE__ */ new Date()).toISOString();
    const payment = {
      id: nextId(db.payments),
      payment_code: generateSerialCode("PAY"),
      booking_id: booking.id,
      booking_code: booking.booking_code,
      customer_name: booking.full_name,
      payment_kind: paymentKind,
      amount: Math.round(amount),
      transfer_date: transferDate,
      sender_name: senderName,
      bank_method: bankMethod,
      proof_url: proofUrl,
      status: "awaiting_verification",
      is_locked: false,
      created_by_user_id: user.id,
      created_at: now,
      updated_at: now
    };
    db.payments.unshift(payment);
    syncBookingPaymentLedger(db, booking.id);
    pushNotification(db, {
      recipient_user_id: null,
      recipient_role: "admin",
      title: "Bukti Transfer Agent Baru",
      message: `${agent.agency_name} mengunggah ${paymentKind.toUpperCase()} Rp${payment.amount.toLocaleString("id-ID")} untuk ${booking.booking_code}.`,
      category: "payment",
      link_tab: "payments"
    });
    saveDb(db);
    res.status(201).json({ payment, booking });
  });
}

// server/routes/operationsRoutes.ts
function registerOperationsRoutes(app) {
  app.get("/api/admin/stats", requireAuth, (req, res) => {
    if (req.authUser.role_slug !== "super_admin" && req.authUser.role_slug !== "admin") {
      res.status(403).json({ error: "Akses khusus Admin / Super Admin." });
      return;
    }
    const db = getDb();
    const filter = {
      dateFrom: req.query.dateFrom ? String(req.query.dateFrom) : void 0,
      dateTo: req.query.dateTo ? String(req.query.dateTo) : void 0,
      month: req.query.month ? String(req.query.month) : void 0,
      year: req.query.year ? String(req.query.year) : void 0,
      adminId: req.query.adminId ? Number(req.query.adminId) : null,
      agentId: req.query.agentId ? Number(req.query.agentId) : null,
      serviceId: req.query.serviceId ? Number(req.query.serviceId) : null
    };
    const activeBookings = db.bookings.filter((b) => {
      if (b.deleted_at) return false;
      return matchesAnalyticsFilter(
        b.created_at,
        { adminId: b.assigned_admin_id ?? null, agentId: b.agent_id ?? null, serviceId: b.service_id },
        filter
      );
    });
    const filteredBookingIds = new Set(activeBookings.map((b) => b.id));
    const hasFilter = Boolean(
      filter.dateFrom || filter.dateTo || filter.month || filter.year || filter.adminId || filter.agentId || filter.serviceId
    );
    const filteredPayments = db.payments.filter((p) => {
      if (hasFilter && !filteredBookingIds.has(p.booking_id)) return false;
      return matchesAnalyticsFilter(p.transfer_date || p.created_at, {}, {
        dateFrom: filter.dateFrom,
        dateTo: filter.dateTo,
        month: filter.month,
        year: filter.year
      });
    });
    const filteredExpenses = db.expenses.filter(
      (e) => matchesAnalyticsFilter(e.expense_date || e.created_at, { adminId: e.created_by_id }, {
        dateFrom: filter.dateFrom,
        dateTo: filter.dateTo,
        month: filter.month,
        year: filter.year,
        adminId: filter.adminId
      })
    );
    const filteredCommissions = db.commissions.filter((c) => {
      if (filter.agentId && c.agent_id !== filter.agentId) return false;
      if (hasFilter && !filteredBookingIds.has(c.booking_id)) return false;
      return true;
    });
    const filteredRefunds = db.refunds.filter((r) => hasFilter ? filteredBookingIds.has(r.booking_id) : true);
    const financial = computeFinancialSummary({
      bookings: activeBookings,
      payments: filteredPayments,
      expenses: filteredExpenses,
      commissions: filteredCommissions,
      refunds: filteredRefunds
    });
    const monthMap = /* @__PURE__ */ new Map();
    for (const b of activeBookings) {
      const m = b.created_at.slice(0, 7);
      const cur = monthMap.get(m) || { count: 0, revenue: 0 };
      cur.count += 1;
      if (b.status !== "cancelled" && b.status !== "rejected") {
        cur.revenue += b.total_amount || 0;
      }
      monthMap.set(m, cur);
    }
    const monthly_bookings = Array.from(monthMap.entries()).sort(([a], [b]) => a.localeCompare(b)).map(([month, v]) => ({ month, count: v.count, revenue: v.revenue }));
    const payMonthMap = /* @__PURE__ */ new Map();
    for (const p of filteredPayments.filter((x) => x.status === "verified")) {
      const m = (p.transfer_date || p.created_at).slice(0, 7);
      const cur = payMonthMap.get(m) || { dp: 0, settlement: 0 };
      if (p.payment_kind === "dp") cur.dp += p.amount;
      else cur.settlement += p.amount;
      payMonthMap.set(m, cur);
    }
    const monthly_payments = Array.from(payMonthMap.entries()).sort(([a], [b]) => a.localeCompare(b)).map(([month, v]) => ({ month, dp: v.dp, settlement: v.settlement }));
    const agentPerfMap = /* @__PURE__ */ new Map();
    for (const b of activeBookings) {
      if (!b.agent_id) continue;
      const label = b.agent_name || `Agent #${b.agent_id}`;
      const cur = agentPerfMap.get(label) || { bookings: 0, revenue: 0, commission: 0 };
      cur.bookings += 1;
      cur.revenue += b.total_amount || 0;
      agentPerfMap.set(label, cur);
    }
    for (const c of filteredCommissions) {
      const cur = agentPerfMap.get(c.agent_name) || { bookings: 0, revenue: 0, commission: 0 };
      cur.commission += c.commission_amount;
      agentPerfMap.set(c.agent_name, cur);
    }
    const agent_performance = Array.from(agentPerfMap.entries()).map(([agent_name, v]) => ({ agent_name, ...v })).sort((a, b) => b.revenue - a.revenue).slice(0, 8);
    const srvMap = /* @__PURE__ */ new Map();
    for (const b of activeBookings) {
      const cur = srvMap.get(b.service_name) || { count: 0, revenue: 0 };
      cur.count += 1;
      if (b.status !== "cancelled" && b.status !== "rejected") {
        cur.revenue += b.total_amount || 0;
      }
      srvMap.set(b.service_name, cur);
    }
    const popular_services = Array.from(srvMap.entries()).map(([name, v]) => ({ name, count: v.count, revenue: v.revenue })).sort((a, b) => b.count - a.count).slice(0, 6);
    const bookings_by_status = BOOKING_STATUS_ORDER.map((status) => ({
      status,
      count: activeBookings.filter((b) => b.status === status).length
    }));
    const stats = {
      total_bookings: activeBookings.length,
      new_bookings: activeBookings.filter((b) => b.status === "pending" || b.status === "awaiting_confirmation").length,
      pending_bookings: activeBookings.filter((b) => b.status === "pending" || b.status === "awaiting_confirmation").length,
      awaiting_payment_bookings: activeBookings.filter(
        (b) => b.status === "awaiting_payment" || b.payment_status === "unpaid" || b.payment_status === "awaiting_verification"
      ).length,
      dp_bookings: activeBookings.filter((b) => b.status === "dp_paid" || b.payment_status === "dp_received").length,
      confirmed_bookings: activeBookings.filter((b) => b.status === "confirmed" || b.status === "dp_paid" || b.status === "paid").length,
      paid_bookings: activeBookings.filter((b) => b.status === "paid" || b.payment_status === "paid").length,
      ongoing_trips: activeBookings.filter((b) => b.status === "ongoing").length + db.trip_schedules.filter((s) => s.status === "ongoing").length,
      upcoming_trips: db.trip_schedules.filter((s) => s.status === "open" || s.status === "full").length,
      completed_bookings: activeBookings.filter((b) => b.status === "completed").length,
      rejected_bookings: activeBookings.filter((b) => b.status === "rejected").length,
      cancelled_bookings: activeBookings.filter((b) => b.status === "cancelled").length,
      total_guests: db.users.filter((u) => u.role_slug === "guest").length + db.guest_profiles.length,
      total_agents: db.agent_profiles.length,
      pending_agents: db.agent_profiles.filter((a) => a.verification_status === "pending").length,
      total_tickets: db.tickets.length,
      pending_reports: db.trip_reports.filter((r) => r.approval_status === "pending").length,
      pending_payments_count: db.payments.filter((p) => p.status === "awaiting_verification").length,
      total_services: db.services.filter((s) => !s.deleted_at).length,
      total_articles: db.articles.filter((a) => !a.deleted_at).length,
      total_visitors: db.website_settings.visitor_count || 0,
      unread_messages: db.contact_messages.filter((m) => !m.is_read).length,
      financial,
      monthly_bookings,
      monthly_payments,
      agent_performance,
      popular_services,
      bookings_by_status
    };
    res.json({ stats });
  });
  app.get("/api/admin/search", requireAuth, (req, res) => {
    if (req.authUser.role_slug !== "super_admin" && req.authUser.role_slug !== "admin") {
      res.status(403).json({ error: "Akses ditolak." });
      return;
    }
    const q = String(req.query.q || "").trim().toLowerCase();
    if (!q) {
      res.json({ bookings: [], tickets: [], agents: [], guests: [] });
      return;
    }
    const db = getDb();
    const bookings = db.bookings.filter((b) => !b.deleted_at && `${b.booking_code} ${b.full_name} ${b.email} ${b.service_name}`.toLowerCase().includes(q)).slice(0, 8);
    const tickets = db.tickets.filter((t) => `${t.ticket_number} ${t.booking_code} ${t.guest_name} ${t.service_name}`.toLowerCase().includes(q)).slice(0, 8);
    const agents = db.agent_profiles.filter((a) => `${a.agent_code} ${a.agency_name} ${a.pic_name} ${a.email}`.toLowerCase().includes(q)).slice(0, 6);
    const guests = db.guest_profiles.filter((g) => `${g.full_name} ${g.email} ${g.whatsapp}`.toLowerCase().includes(q)).slice(0, 6);
    res.json({ bookings, tickets, agents, guests });
  });
  app.get("/api/admin/schedules", requireAuth, requirePermission("manage_schedules"), (_req, res) => {
    const db = getDb();
    res.json({ schedules: db.trip_schedules });
  });
  app.post("/api/admin/schedules", requireAuth, requirePermission("manage_schedules"), (req, res) => {
    const db = getDb();
    const service = db.services.find((s) => s.id === Number(req.body.service_id) && !s.deleted_at);
    if (!service) {
      res.status(400).json({ error: "Pilih produk trip yang valid." });
      return;
    }
    const departureDate = String(req.body.departure_date || "").trim();
    const returnDate = String(req.body.return_date || departureDate).trim();
    const capacity = Math.max(1, Number(req.body.capacity || 10));
    if (!departureDate) {
      res.status(400).json({ error: "Tanggal keberangkatan wajib diisi." });
      return;
    }
    const now = (/* @__PURE__ */ new Date()).toISOString();
    const schedule = {
      id: nextId(db.trip_schedules),
      service_id: service.id,
      service_name: service.name,
      schedule_code: generateSerialCode("SCH"),
      departure_date: departureDate,
      return_date: returnDate,
      meeting_point: String(req.body.meeting_point || "Dermaga Pelabuhan Waisai").trim(),
      guide_name: String(req.body.guide_name || "Tim Lapangan Waisai").trim(),
      adult_price_idr: Math.max(0, Number(req.body.adult_price_idr ?? service.price_idr ?? 15e5)),
      child_price_idr: Math.max(0, Number(req.body.child_price_idr ?? Math.round((service.price_idr || 15e5) * 0.75))),
      capacity,
      booked_seats: 0,
      status: "open",
      notes: String(req.body.notes || "").trim(),
      created_at: now,
      updated_at: now
    };
    db.trip_schedules.unshift(schedule);
    logWithSnapshot(db, req, {
      action: "SCHEDULE_CREATED",
      entity_type: "trip_schedule",
      entity_id: schedule.schedule_code,
      details: `Membuat jadwal ${schedule.service_name} (${schedule.departure_date}, kuota ${schedule.capacity}).`
    });
    saveDb(db);
    res.status(201).json({ schedule });
  });
  app.put("/api/admin/schedules/:id", requireAuth, requirePermission("manage_schedules"), (req, res) => {
    const id = Number(req.params.id);
    const db = getDb();
    const sched = db.trip_schedules.find((s) => s.id === id);
    if (!sched) {
      res.status(404).json({ error: "Jadwal tidak ditemukan." });
      return;
    }
    const newCapacity = req.body.capacity !== void 0 ? Math.max(sched.booked_seats, Number(req.body.capacity)) : sched.capacity;
    sched.departure_date = String(req.body.departure_date ?? sched.departure_date);
    sched.return_date = String(req.body.return_date ?? sched.return_date);
    sched.meeting_point = String(req.body.meeting_point ?? sched.meeting_point);
    sched.guide_name = String(req.body.guide_name ?? sched.guide_name);
    sched.adult_price_idr = req.body.adult_price_idr !== void 0 ? Number(req.body.adult_price_idr) : sched.adult_price_idr;
    sched.child_price_idr = req.body.child_price_idr !== void 0 ? Number(req.body.child_price_idr) : sched.child_price_idr;
    sched.capacity = newCapacity;
    if (req.body.status) sched.status = req.body.status;
    else if (sched.booked_seats >= sched.capacity) sched.status = "full";
    sched.notes = String(req.body.notes ?? sched.notes);
    sched.updated_at = (/* @__PURE__ */ new Date()).toISOString();
    saveDb(db);
    res.json({ schedule: sched });
  });
  app.delete("/api/admin/schedules/:id", requireAuth, requirePermission("manage_schedules"), (req, res) => {
    const id = Number(req.params.id);
    const db = getDb();
    db.trip_schedules = db.trip_schedules.filter((s) => s.id !== id);
    saveDb(db);
    res.json({ ok: true });
  });
  app.post("/api/admin/bookings/:id/reject", requireAuth, requirePermission("manage_bookings"), (req, res) => {
    const id = Number(req.params.id);
    const reason = String(req.body.reason || "").trim();
    if (!reason) {
      res.status(400).json({ error: "Alasan penolakan booking wajib diisi." });
      return;
    }
    const db = getDb();
    const booking = db.bookings.find((b) => b.id === id && !b.deleted_at);
    if (!booking) {
      res.status(404).json({ error: "Booking tidak ditemukan." });
      return;
    }
    const before = { status: booking.status };
    booking.status = "rejected";
    booking.rejection_reason = reason;
    booking.updated_at = (/* @__PURE__ */ new Date()).toISOString();
    if (booking.schedule_id) {
      const sched = db.trip_schedules.find((s) => s.id === booking.schedule_id);
      if (sched) {
        sched.booked_seats = Math.max(0, sched.booked_seats - booking.guests_count);
        if (sched.status === "full" && sched.booked_seats < sched.capacity) {
          sched.status = "open";
        }
      }
    }
    syncAgentCommission(db, booking.id);
    if (booking.guest_user_id) {
      pushNotification(db, {
        recipient_user_id: booking.guest_user_id,
        recipient_role: "guest",
        title: `Booking ${booking.booking_code} Ditolak`,
        message: `Mohon maaf, booking Anda ditolak dengan alasan: ${reason}`,
        category: "booking"
      });
    }
    if (booking.agent_id) {
      const ag = db.agent_profiles.find((a) => a.id === booking.agent_id);
      if (ag) {
        pushNotification(db, {
          recipient_user_id: ag.user_id,
          recipient_role: "agent",
          title: `Booking ${booking.booking_code} Ditolak`,
          message: `Alasan: ${reason}`,
          category: "booking"
        });
      }
    }
    logWithSnapshot(db, req, {
      action: "BOOKING_REJECTED",
      entity_type: "booking",
      entity_id: booking.booking_code,
      details: `Booking ditolak: ${reason}`,
      before,
      after: { status: "rejected", reason }
    });
    saveDb(db);
    res.json({ booking });
  });
  app.get("/api/admin/payments", requireAuth, requirePermission("manage_payments"), (_req, res) => {
    const db = getDb();
    res.json({ payments: db.payments, refunds: db.refunds });
  });
  app.post("/api/admin/payments/:id/verify", requireAuth, requirePermission("manage_payments"), (req, res) => {
    const id = Number(req.params.id);
    const decision = req.body.decision;
    const note = String(req.body.note || "").trim();
    if (decision !== "verified" && decision !== "rejected") {
      res.status(400).json({ error: "Keputusan verifikasi harus verified atau rejected." });
      return;
    }
    const db = getDb();
    const payment = db.payments.find((p) => p.id === id);
    if (!payment) {
      res.status(404).json({ error: "Transaksi pembayaran tidak ditemukan." });
      return;
    }
    if (payment.is_locked && req.authUser.role_slug !== "super_admin") {
      res.status(400).json({ error: "Transaksi yang sudah terverifikasi tidak dapat diubah langsung." });
      return;
    }
    const now = (/* @__PURE__ */ new Date()).toISOString();
    const before = { status: payment.status, amount: payment.amount };
    payment.status = decision;
    payment.verified_by_id = req.authUser.id;
    payment.verified_by_name = req.authUser.name;
    payment.verified_at = now;
    if (decision === "verified") {
      payment.is_locked = true;
      payment.rejection_note = "";
    } else {
      payment.rejection_note = note || "Bukti transfer tidak sesuai atau belum masuk mutasi.";
    }
    payment.updated_at = now;
    syncBookingPaymentLedger(db, payment.booking_id);
    syncAgentCommission(db, payment.booking_id);
    const booking = db.bookings.find((b) => b.id === payment.booking_id);
    if (booking?.guest_user_id) {
      pushNotification(db, {
        recipient_user_id: booking.guest_user_id,
        recipient_role: "guest",
        title: decision === "verified" ? "Pembayaran Diverifikasi" : "Pembayaran Ditolak",
        message: decision === "verified" ? `Pembayaran ${payment.payment_code} senilai Rp${payment.amount.toLocaleString("id-ID")} telah diverifikasi.` : `Pembayaran ${payment.payment_code} ditolak: ${payment.rejection_note}`,
        category: "payment"
      });
    }
    if (booking?.agent_id) {
      const ag = db.agent_profiles.find((a) => a.id === booking.agent_id);
      if (ag) {
        pushNotification(db, {
          recipient_user_id: ag.user_id,
          recipient_role: "agent",
          title: decision === "verified" ? "Pembayaran Tamu Diverifikasi" : "Pembayaran Tamu Ditolak",
          message: `Booking ${booking.booking_code}: ${payment.payment_code} (${decision}).`,
          category: "payment"
        });
      }
    }
    logWithSnapshot(db, req, {
      action: decision === "verified" ? "PAYMENT_VERIFIED" : "PAYMENT_REJECTED",
      entity_type: "payment",
      entity_id: payment.payment_code,
      details: `${decision === "verified" ? "Memverifikasi" : "Menolak"} transaksi ${payment.payment_code} Rp${payment.amount.toLocaleString("id-ID")}.`,
      before,
      after: { status: payment.status, note }
    });
    saveDb(db);
    res.json({ payment, booking });
  });
  app.post("/api/admin/payments/:id/correct", requireAuth, requirePermission("manage_payments"), (req, res) => {
    const id = Number(req.params.id);
    const correctedAmount = Number(req.body.amount);
    const correctionNote = String(req.body.correction_note || "").trim();
    if (!Number.isFinite(correctedAmount) || correctedAmount <= 0 || correctionNote.length < 5) {
      res.status(400).json({ error: "Nominal koreksi valid dan catatan alasan koreksi (min 5 karakter) wajib diisi." });
      return;
    }
    const db = getDb();
    const payment = db.payments.find((p) => p.id === id);
    if (!payment) {
      res.status(404).json({ error: "Transaksi tidak ditemukan." });
      return;
    }
    const before = { amount: payment.amount, correction_note: payment.correction_note };
    payment.amount = Math.round(correctedAmount);
    payment.correction_note = `${correctionNote} (oleh ${req.authUser.name})`;
    payment.updated_at = (/* @__PURE__ */ new Date()).toISOString();
    syncBookingPaymentLedger(db, payment.booking_id);
    syncAgentCommission(db, payment.booking_id);
    logWithSnapshot(db, req, {
      action: "PAYMENT_CORRECTED",
      entity_type: "payment",
      entity_id: payment.payment_code,
      details: `Koreksi nominal transaksi dari Rp${before.amount} menjadi Rp${payment.amount}. Alasan: ${correctionNote}`,
      before,
      after: { amount: payment.amount, correction_note: payment.correction_note }
    });
    saveDb(db);
    res.json({ payment });
  });
  app.put("/api/admin/payments/:id", requireAuth, requireSuperAdmin, (req, res) => {
    const id = Number(req.params.id);
    const db = getDb();
    const payment = db.payments.find((p) => p.id === id);
    if (!payment) {
      res.status(404).json({ error: "Transaksi pembayaran tidak ditemukan." });
      return;
    }
    const nextAmount = req.body.amount !== void 0 ? Number(req.body.amount) : payment.amount;
    if (!Number.isFinite(nextAmount) || nextAmount <= 0) {
      res.status(400).json({ error: "Nominal pembayaran harus lebih dari 0." });
      return;
    }
    const nextKind = req.body.payment_kind;
    if (nextKind && !["dp", "settlement", "full"].includes(nextKind)) {
      res.status(400).json({ error: "Jenis pembayaran tidak valid." });
      return;
    }
    const nextStatus = req.body.status;
    if (nextStatus && !["awaiting_verification", "verified", "rejected"].includes(nextStatus)) {
      res.status(400).json({ error: "Status pembayaran tidak valid." });
      return;
    }
    const before = {
      amount: payment.amount,
      payment_kind: payment.payment_kind,
      status: payment.status,
      sender_name: payment.sender_name,
      bank_method: payment.bank_method,
      transfer_date: payment.transfer_date
    };
    payment.amount = Math.round(nextAmount);
    if (nextKind) payment.payment_kind = nextKind;
    if (nextStatus) {
      payment.status = nextStatus;
      if (nextStatus === "verified") {
        payment.is_locked = true;
        payment.verified_by_id = payment.verified_by_id || req.authUser.id;
        payment.verified_by_name = payment.verified_by_name || req.authUser.name;
        payment.verified_at = payment.verified_at || (/* @__PURE__ */ new Date()).toISOString();
      } else if (nextStatus === "awaiting_verification") {
        payment.is_locked = false;
      }
    }
    if (req.body.transfer_date !== void 0) payment.transfer_date = String(req.body.transfer_date).trim();
    if (req.body.sender_name !== void 0) payment.sender_name = String(req.body.sender_name).trim();
    if (req.body.bank_method !== void 0) payment.bank_method = String(req.body.bank_method).trim();
    if (req.body.proof_url !== void 0) payment.proof_url = String(req.body.proof_url).trim();
    if (req.body.rejection_note !== void 0) payment.rejection_note = String(req.body.rejection_note).trim();
    if (req.body.correction_note !== void 0) payment.correction_note = String(req.body.correction_note).trim();
    payment.updated_at = (/* @__PURE__ */ new Date()).toISOString();
    syncBookingPaymentLedger(db, payment.booking_id);
    syncAgentCommission(db, payment.booking_id);
    logWithSnapshot(db, req, {
      action: "PAYMENT_SUPERADMIN_EDITED",
      entity_type: "payment",
      entity_id: payment.payment_code,
      details: `Super Admin memperbarui transaksi ${payment.payment_code} (${formatAmountText(payment.amount)}).`,
      before,
      after: {
        amount: payment.amount,
        payment_kind: payment.payment_kind,
        status: payment.status,
        sender_name: payment.sender_name,
        bank_method: payment.bank_method,
        transfer_date: payment.transfer_date
      }
    });
    saveDb(db);
    res.json({ payment });
  });
  app.delete("/api/admin/payments/:id", requireAuth, requireSuperAdmin, (req, res) => {
    const id = Number(req.params.id);
    const db = getDb();
    const idx = db.payments.findIndex((p) => p.id === id);
    if (idx === -1) {
      res.status(404).json({ error: "Transaksi pembayaran tidak ditemukan." });
      return;
    }
    const [removed] = db.payments.splice(idx, 1);
    syncBookingPaymentLedger(db, removed.booking_id);
    syncAgentCommission(db, removed.booking_id);
    logWithSnapshot(db, req, {
      action: "PAYMENT_SUPERADMIN_DELETED",
      entity_type: "payment",
      entity_id: removed.payment_code,
      details: `Super Admin menghapus transaksi ${removed.payment_code} (${removed.booking_code}) senilai ${formatAmountText(removed.amount)}.`,
      before: removed
    });
    saveDb(db);
    res.json({ ok: true });
  });
  app.post("/api/admin/refunds", requireAuth, requirePermission("manage_payments"), (req, res) => {
    const db = getDb();
    const bookingId = Number(req.body.booking_id);
    const amount = Number(req.body.amount);
    const reason = String(req.body.reason || "").trim();
    const bankDest = String(req.body.bank_destination || "").trim();
    const booking = db.bookings.find((b) => b.id === bookingId && !b.deleted_at);
    if (!booking) {
      res.status(404).json({ error: "Booking tidak ditemukan." });
      return;
    }
    if (!Number.isFinite(amount) || amount <= 0 || !reason || !bankDest) {
      res.status(400).json({ error: "Nominal refund, alasan, dan rekening tujuan wajib diisi." });
      return;
    }
    const now = (/* @__PURE__ */ new Date()).toISOString();
    const refund = {
      id: nextId(db.refunds),
      refund_code: generateSerialCode("RFD"),
      booking_id: booking.id,
      booking_code: booking.booking_code,
      customer_name: booking.full_name,
      amount: Math.round(amount),
      reason,
      bank_destination: bankDest,
      status: "processing",
      proof_url: String(req.body.proof_url || ""),
      processed_by_name: req.authUser.name,
      created_at: now,
      updated_at: now
    };
    db.refunds.unshift(refund);
    syncBookingPaymentLedger(db, booking.id);
    logWithSnapshot(db, req, {
      action: "REFUND_CREATED",
      entity_type: "refund",
      entity_id: refund.refund_code,
      details: `Pengajuan refund ${booking.booking_code} senilai Rp${refund.amount.toLocaleString("id-ID")}.`
    });
    saveDb(db);
    res.status(201).json({ refund });
  });
  app.patch("/api/admin/refunds/:id", requireAuth, requirePermission("manage_payments"), (req, res) => {
    const id = Number(req.params.id);
    const db = getDb();
    const refund = db.refunds.find((r) => r.id === id);
    if (!refund) {
      res.status(404).json({ error: "Data refund tidak ditemukan." });
      return;
    }
    if (req.body.status) refund.status = req.body.status;
    if (req.body.proof_url) refund.proof_url = String(req.body.proof_url);
    if (refund.status === "completed") {
      refund.processed_at = (/* @__PURE__ */ new Date()).toISOString();
    }
    refund.updated_at = (/* @__PURE__ */ new Date()).toISOString();
    syncBookingPaymentLedger(db, refund.booking_id);
    logWithSnapshot(db, req, {
      action: "REFUND_UPDATED",
      entity_type: "refund",
      entity_id: refund.refund_code,
      details: `Status refund diubah menjadi ${refund.status}.`
    });
    saveDb(db);
    res.json({ refund });
  });
  app.put("/api/admin/refunds/:id", requireAuth, requireSuperAdmin, (req, res) => {
    const id = Number(req.params.id);
    const db = getDb();
    const refund = db.refunds.find((r) => r.id === id);
    if (!refund) {
      res.status(404).json({ error: "Data refund tidak ditemukan." });
      return;
    }
    const nextAmount = req.body.amount !== void 0 ? Number(req.body.amount) : refund.amount;
    if (!Number.isFinite(nextAmount) || nextAmount <= 0) {
      res.status(400).json({ error: "Nominal refund harus lebih dari 0." });
      return;
    }
    const nextStatus = req.body.status;
    if (nextStatus && !["processing", "completed", "rejected"].includes(nextStatus)) {
      res.status(400).json({ error: "Status refund tidak valid." });
      return;
    }
    const before = { ...refund };
    refund.amount = Math.round(nextAmount);
    if (req.body.reason !== void 0) refund.reason = String(req.body.reason).trim();
    if (req.body.bank_destination !== void 0) refund.bank_destination = String(req.body.bank_destination).trim();
    if (req.body.proof_url !== void 0) refund.proof_url = String(req.body.proof_url).trim();
    if (nextStatus) {
      refund.status = nextStatus;
      if (nextStatus === "completed") {
        refund.processed_at = refund.processed_at || (/* @__PURE__ */ new Date()).toISOString();
      }
    }
    refund.updated_at = (/* @__PURE__ */ new Date()).toISOString();
    syncBookingPaymentLedger(db, refund.booking_id);
    logWithSnapshot(db, req, {
      action: "REFUND_SUPERADMIN_EDITED",
      entity_type: "refund",
      entity_id: refund.refund_code,
      details: `Super Admin memperbarui refund ${refund.refund_code}.`,
      before,
      after: refund
    });
    saveDb(db);
    res.json({ refund });
  });
  app.delete("/api/admin/refunds/:id", requireAuth, requireSuperAdmin, (req, res) => {
    const id = Number(req.params.id);
    const db = getDb();
    const idx = db.refunds.findIndex((r) => r.id === id);
    if (idx === -1) {
      res.status(404).json({ error: "Data refund tidak ditemukan." });
      return;
    }
    const [removed] = db.refunds.splice(idx, 1);
    syncBookingPaymentLedger(db, removed.booking_id);
    logWithSnapshot(db, req, {
      action: "REFUND_SUPERADMIN_DELETED",
      entity_type: "refund",
      entity_id: removed.refund_code,
      details: `Super Admin menghapus refund ${removed.refund_code} (${removed.booking_code}).`,
      before: removed
    });
    saveDb(db);
    res.json({ ok: true });
  });
  app.get("/api/admin/tickets", requireAuth, requirePermission("manage_tickets"), (_req, res) => {
    const db = getDb();
    res.json({ tickets: db.tickets, checkins: db.ticket_checkins });
  });
  app.post("/api/admin/tickets/issue", requireAuth, requirePermission("manage_tickets"), (req, res) => {
    const bookingId = Number(req.body.booking_id);
    const db = getDb();
    const booking = db.bookings.find((b) => b.id === bookingId && !b.deleted_at);
    if (!booking) {
      res.status(404).json({ error: "Booking tidak ditemukan." });
      return;
    }
    const check = canIssueETicket(booking);
    if (!check.allowed) {
      res.status(400).json({ error: check.reason });
      return;
    }
    const existing = db.tickets.find((t) => t.booking_id === booking.id);
    if (existing) {
      res.json({ ticket: existing, already_exists: true });
      return;
    }
    const schedule = booking.schedule_id ? db.trip_schedules.find((s) => s.id === booking.schedule_id) : void 0;
    const now = (/* @__PURE__ */ new Date()).toISOString();
    const ticketNumber = generateSerialCode("TKT-TP");
    const participantNames = booking.participants && booking.participants.length > 0 ? booking.participants.map((p) => p.full_name) : [booking.full_name];
    const ticket = {
      id: nextId(db.tickets),
      ticket_number: ticketNumber,
      booking_id: booking.id,
      booking_code: booking.booking_code,
      service_name: booking.service_name,
      guest_name: booking.full_name,
      guest_email: booking.email,
      guest_phone: booking.whatsapp,
      departure_date: booking.arrival_date,
      return_date: booking.departure_date,
      guests_count: booking.guests_count,
      participant_names: participantNames,
      payment_status: booking.payment_status,
      status: "valid",
      qr_payload: `TRAVELERSPAPUA|${ticketNumber}|${booking.booking_code}|${booking.arrival_date}`,
      meeting_point: String(req.body.meeting_point || schedule?.meeting_point || "Dermaga Pelabuhan Waisai").trim(),
      admin_contact: String(req.body.admin_contact || `${db.website_settings.whatsapp_number} (${req.authUser.name})`).trim(),
      terms: String(req.body.terms || db.website_settings.ticket_terms || "Bawa KTP/Paspor & Kartu BLUD saat check-in.").trim(),
      issued_by_name: req.authUser.name,
      issued_at: now,
      sent_to_guest_at: now,
      created_at: now,
      updated_at: now
    };
    db.tickets.unshift(ticket);
    if (booking.guest_user_id) {
      pushNotification(db, {
        recipient_user_id: booking.guest_user_id,
        recipient_role: "guest",
        title: "E-Ticket Anda Telah Terbit",
        message: `Tiket ${ticket.ticket_number} untuk ${booking.service_name} telah aktif di dashboard Anda.`,
        category: "ticket",
        link_tab: "tickets"
      });
    }
    if (booking.agent_id) {
      const ag = db.agent_profiles.find((a) => a.id === booking.agent_id);
      if (ag) {
        pushNotification(db, {
          recipient_user_id: ag.user_id,
          recipient_role: "agent",
          title: `E-Ticket Terbit (${booking.booking_code})`,
          message: `E-Ticket ${ticket.ticket_number} untuk tamu ${booking.full_name} sudah tersedia.`,
          category: "ticket",
          link_tab: "tickets"
        });
      }
    }
    logWithSnapshot(db, req, {
      action: "ETICKET_ISSUED",
      entity_type: "ticket",
      entity_id: ticket.ticket_number,
      details: `Menerbitkan E-Ticket ${ticket.ticket_number} untuk booking ${booking.booking_code}.`
    });
    saveDb(db);
    res.status(201).json({ ticket });
  });
  app.patch("/api/admin/tickets/:id/status", requireAuth, requirePermission("manage_tickets"), (req, res) => {
    const id = Number(req.params.id);
    const status = req.body.status;
    if (!["valid", "used", "cancelled", "invalid"].includes(status)) {
      res.status(400).json({ error: "Status tiket tidak valid." });
      return;
    }
    const db = getDb();
    const ticket = db.tickets.find((t) => t.id === id);
    if (!ticket) {
      res.status(404).json({ error: "Tiket tidak ditemukan." });
      return;
    }
    ticket.status = status;
    ticket.updated_at = (/* @__PURE__ */ new Date()).toISOString();
    logWithSnapshot(db, req, {
      action: "ETICKET_STATUS_UPDATED",
      entity_type: "ticket",
      entity_id: ticket.ticket_number,
      details: `Mengubah status tiket menjadi ${status}.`
    });
    saveDb(db);
    res.json({ ticket });
  });
  app.put("/api/admin/tickets/:id", requireAuth, requireSuperAdmin, (req, res) => {
    const id = Number(req.params.id);
    const db = getDb();
    const ticket = db.tickets.find((t) => t.id === id);
    if (!ticket) {
      res.status(404).json({ error: "E-Ticket tidak ditemukan." });
      return;
    }
    const nextStatus = req.body.status;
    if (nextStatus && !["valid", "used", "cancelled", "invalid"].includes(nextStatus)) {
      res.status(400).json({ error: "Status E-Ticket tidak valid." });
      return;
    }
    const nextGuestsCount = req.body.guests_count !== void 0 ? Number(req.body.guests_count) : ticket.guests_count;
    if (!Number.isFinite(nextGuestsCount) || nextGuestsCount < 1) {
      res.status(400).json({ error: "Jumlah peserta minimal 1 orang." });
      return;
    }
    const before = { ...ticket };
    if (req.body.service_name !== void 0) ticket.service_name = String(req.body.service_name).trim();
    if (req.body.guest_name !== void 0) ticket.guest_name = String(req.body.guest_name).trim();
    if (req.body.guest_email !== void 0) ticket.guest_email = String(req.body.guest_email).trim();
    if (req.body.guest_phone !== void 0) ticket.guest_phone = String(req.body.guest_phone).trim();
    if (req.body.departure_date !== void 0) ticket.departure_date = String(req.body.departure_date).trim();
    if (req.body.return_date !== void 0) ticket.return_date = String(req.body.return_date).trim();
    ticket.guests_count = Math.round(nextGuestsCount);
    if (Array.isArray(req.body.participant_names)) {
      ticket.participant_names = req.body.participant_names.map((n) => String(n).trim()).filter(Boolean);
    }
    if (nextStatus) ticket.status = nextStatus;
    if (req.body.meeting_point !== void 0) ticket.meeting_point = String(req.body.meeting_point).trim();
    if (req.body.admin_contact !== void 0) ticket.admin_contact = String(req.body.admin_contact).trim();
    if (req.body.terms !== void 0) ticket.terms = String(req.body.terms).trim();
    ticket.qr_payload = `TRAVELERSPAPUA|${ticket.ticket_number}|${ticket.booking_code}|${ticket.departure_date}`;
    ticket.updated_at = (/* @__PURE__ */ new Date()).toISOString();
    logWithSnapshot(db, req, {
      action: "ETICKET_SUPERADMIN_EDITED",
      entity_type: "ticket",
      entity_id: ticket.ticket_number,
      details: `Super Admin memperbarui E-Ticket ${ticket.ticket_number} (${ticket.guest_name}).`,
      before,
      after: ticket
    });
    saveDb(db);
    res.json({ ticket });
  });
  app.delete("/api/admin/tickets/:id", requireAuth, requireSuperAdmin, (req, res) => {
    const id = Number(req.params.id);
    const db = getDb();
    const idx = db.tickets.findIndex((t) => t.id === id);
    if (idx === -1) {
      res.status(404).json({ error: "E-Ticket tidak ditemukan." });
      return;
    }
    const [removed] = db.tickets.splice(idx, 1);
    db.ticket_checkins = db.ticket_checkins.filter((c) => c.ticket_id !== id);
    logWithSnapshot(db, req, {
      action: "ETICKET_SUPERADMIN_DELETED",
      entity_type: "ticket",
      entity_id: removed.ticket_number,
      details: `Super Admin menghapus E-Ticket ${removed.ticket_number} (${removed.booking_code}).`,
      before: removed
    });
    saveDb(db);
    res.json({ ok: true });
  });
  app.post("/api/admin/tickets/verify-qr", requireAuth, requirePermission("manage_tickets"), (req, res) => {
    const rawCode = String(req.body.code || "").trim();
    const extracted = rawCode.includes("|") ? rawCode.split("|")[1] || rawCode : rawCode;
    const db = getDb();
    const ticket = db.tickets.find(
      (t) => t.ticket_number.toUpperCase() === extracted.toUpperCase() || t.booking_code.toUpperCase() === extracted.toUpperCase()
    );
    const evalRes = evaluateTicketScan(ticket);
    if (!ticket) {
      res.status(404).json(evalRes);
      return;
    }
    if (evalRes.valid && req.body.mark_used !== false) {
      const now = (/* @__PURE__ */ new Date()).toISOString();
      ticket.status = "used";
      ticket.checked_in_at = now;
      ticket.checked_in_by = req.authUser.name;
      ticket.updated_at = now;
      db.ticket_checkins.unshift({
        id: nextId(db.ticket_checkins),
        ticket_id: ticket.id,
        ticket_number: ticket.ticket_number,
        checked_by_user_id: req.authUser.id,
        checked_by_name: req.authUser.name,
        location_note: String(req.body.location_note || ticket.meeting_point),
        status: "checked_in",
        checked_at: now
      });
      logWithSnapshot(db, req, {
        action: "ETICKET_CHECKIN",
        entity_type: "ticket",
        entity_id: ticket.ticket_number,
        details: `Check-in QR berhasil untuk ${ticket.guest_name} (${ticket.guests_count} peserta).`
      });
      saveDb(db);
    }
    res.json({ ...evalRes, ticket });
  });
  app.get("/api/admin/agents", requireAuth, (req, res) => {
    if (req.authUser.role_slug !== "super_admin" && !req.authUser.permissions.includes("manage_agents")) {
      res.status(403).json({ error: "Akses ditolak." });
      return;
    }
    const db = getDb();
    res.json({
      agents: db.agent_profiles,
      guests: db.guest_profiles,
      commissions: db.commissions,
      payouts: db.commission_payouts
    });
  });
  app.patch("/api/admin/agents/:id/verify", requireAuth, requireSuperAdmin, (req, res) => {
    const id = Number(req.params.id);
    const status = req.body.status;
    if (!["approved", "rejected", "suspended", "pending"].includes(status)) {
      res.status(400).json({ error: "Status verifikasi agent tidak valid." });
      return;
    }
    const db = getDb();
    const agent = db.agent_profiles.find((a) => a.id === id);
    if (!agent) {
      res.status(404).json({ error: "Agent tidak ditemukan." });
      return;
    }
    const now = (/* @__PURE__ */ new Date()).toISOString();
    agent.verification_status = status;
    agent.verified_by = req.authUser.name;
    agent.verified_at = now;
    agent.rejection_reason = status === "rejected" || status === "suspended" ? String(req.body.reason || "") : void 0;
    agent.updated_at = now;
    const user = db.users.find((u) => u.id === agent.user_id);
    if (user) {
      user.is_active = status === "approved";
      user.updated_at = now;
      if (!user.is_active) destroyUserSessions(user.id);
    }
    pushNotification(db, {
      recipient_user_id: agent.user_id,
      recipient_role: "agent",
      title: status === "approved" ? "Akun Agent Disetujui" : "Pembaruan Status Akun Agent",
      message: status === "approved" ? "Selamat! Akun Agent Anda telah diverifikasi Super Admin dan siap menerima booking." : `Status akun Agent Anda diubah menjadi: ${status}.`,
      category: "agent"
    });
    logWithSnapshot(db, req, {
      action: "AGENT_VERIFICATION_UPDATED",
      entity_type: "agent",
      entity_id: agent.agent_code,
      details: `Status agent ${agent.agency_name} diubah menjadi ${status}.`
    });
    saveDb(db);
    res.json({ agent });
  });
  app.patch("/api/admin/agents/:id/commission", requireAuth, requireSuperAdmin, (req, res) => {
    const id = Number(req.params.id);
    const db = getDb();
    const agent = db.agent_profiles.find((a) => a.id === id);
    if (!agent) {
      res.status(404).json({ error: "Agent tidak ditemukan." });
      return;
    }
    const before = { commission_type: agent.commission_type, commission_rate: agent.commission_rate };
    if (req.body.commission_type === "percentage" || req.body.commission_type === "fixed_per_guest") {
      agent.commission_type = req.body.commission_type;
    }
    if (req.body.commission_rate !== void 0 && Number(req.body.commission_rate) >= 0) {
      agent.commission_rate = Number(req.body.commission_rate);
    }
    agent.updated_at = (/* @__PURE__ */ new Date()).toISOString();
    logWithSnapshot(db, req, {
      action: "AGENT_COMMISSION_UPDATED",
      entity_type: "agent",
      entity_id: agent.agent_code,
      details: `Mengatur tarif komisi ${agent.agency_name} menjadi ${agent.commission_rate} (${agent.commission_type}).`,
      before,
      after: { commission_type: agent.commission_type, commission_rate: agent.commission_rate }
    });
    saveDb(db);
    res.json({ agent });
  });
  app.post("/api/admin/commissions/payout", requireAuth, requireSuperAdmin, (req, res) => {
    const db = getDb();
    const agentId = Number(req.body.agent_id);
    const commissionIds = Array.isArray(req.body.commission_ids) ? req.body.commission_ids.map(Number) : [];
    const agent = db.agent_profiles.find((a) => a.id === agentId);
    if (!agent) {
      res.status(404).json({ error: "Agent tidak ditemukan." });
      return;
    }
    const targets = db.commissions.filter(
      (c) => c.agent_id === agentId && c.status === "eligible" && (commissionIds.length === 0 || commissionIds.includes(c.id))
    );
    if (targets.length === 0) {
      res.status(400).json({ error: "Tidak ada komisi eligible yang dapat dibayarkan untuk agent ini." });
      return;
    }
    const totalAmount = targets.reduce((s, c) => s + c.commission_amount, 0);
    const now = (/* @__PURE__ */ new Date()).toISOString();
    const payout = {
      id: nextId(db.commission_payouts),
      payout_code: generateSerialCode("PAYCOM"),
      agent_id: agent.id,
      agent_name: agent.agency_name,
      commission_ids: targets.map((t) => t.id),
      total_amount: totalAmount,
      bank_name: agent.bank_name,
      bank_account_number: agent.bank_account_number,
      bank_account_holder: agent.bank_account_holder,
      transfer_date: String(req.body.transfer_date || now.slice(0, 10)),
      proof_url: String(req.body.proof_url || ""),
      paid_by_name: req.authUser.name,
      notes: String(req.body.notes || "Pembayaran komisi partner agent").trim(),
      created_at: now
    };
    db.commission_payouts.unshift(payout);
    for (const c of targets) {
      c.status = "paid";
      c.payout_id = payout.id;
      c.updated_at = now;
    }
    pushNotification(db, {
      recipient_user_id: agent.user_id,
      recipient_role: "agent",
      title: "Komisi Telah Dibayarkan",
      message: `Pencairan komisi ${payout.payout_code} senilai Rp${totalAmount.toLocaleString("id-ID")} dikirim ke ${agent.bank_name} (${agent.bank_account_number}).`,
      category: "commission",
      link_tab: "commissions"
    });
    logWithSnapshot(db, req, {
      action: "COMMISSION_PAID",
      entity_type: "commission_payout",
      entity_id: payout.payout_code,
      details: `Membayar komisi ${agent.agency_name} total Rp${totalAmount.toLocaleString("id-ID")}.`
    });
    saveDb(db);
    res.status(201).json({ payout });
  });
  app.put("/api/admin/commissions/:id", requireAuth, requireSuperAdmin, (req, res) => {
    const id = Number(req.params.id);
    const db = getDb();
    const commission = db.commissions.find((c) => c.id === id);
    if (!commission) {
      res.status(404).json({ error: "Data komisi tidak ditemukan." });
      return;
    }
    const nextStatus = req.body.status;
    if (nextStatus && !["pending", "eligible", "paid", "cancelled"].includes(nextStatus)) {
      res.status(400).json({ error: "Status komisi tidak valid." });
      return;
    }
    const nextAmount = req.body.commission_amount !== void 0 ? Number(req.body.commission_amount) : commission.commission_amount;
    const nextBookingTotal = req.body.booking_total !== void 0 ? Number(req.body.booking_total) : commission.booking_total;
    const nextGuests = req.body.guests_count !== void 0 ? Number(req.body.guests_count) : commission.guests_count;
    const nextRate = req.body.rate_applied !== void 0 ? Number(req.body.rate_applied) : commission.rate_applied;
    if (!Number.isFinite(nextAmount) || nextAmount < 0 || !Number.isFinite(nextBookingTotal) || nextBookingTotal < 0 || !Number.isFinite(nextGuests) || nextGuests < 1 || !Number.isFinite(nextRate) || nextRate < 0) {
      res.status(400).json({ error: "Nilai komisi, tarif, total booking, dan peserta harus valid." });
      return;
    }
    const before = { ...commission };
    if (req.body.service_name !== void 0) commission.service_name = String(req.body.service_name).trim();
    if (req.body.commission_type === "percentage" || req.body.commission_type === "fixed_per_guest") {
      commission.commission_type = req.body.commission_type;
    }
    commission.guests_count = Math.round(nextGuests);
    commission.booking_total = Math.round(nextBookingTotal);
    commission.rate_applied = nextRate;
    commission.commission_amount = Math.round(nextAmount);
    if (nextStatus) {
      commission.status = nextStatus;
      if (nextStatus !== "paid") {
        commission.payout_id = null;
      }
    }
    commission.updated_at = (/* @__PURE__ */ new Date()).toISOString();
    logWithSnapshot(db, req, {
      action: "COMMISSION_SUPERADMIN_EDITED",
      entity_type: "commission",
      entity_id: commission.commission_code,
      details: `Super Admin memperbarui komisi ${commission.commission_code}.`,
      before,
      after: commission
    });
    saveDb(db);
    res.json({ commission });
  });
  app.delete("/api/admin/commissions/:id", requireAuth, requireSuperAdmin, (req, res) => {
    const id = Number(req.params.id);
    const db = getDb();
    const idx = db.commissions.findIndex((c) => c.id === id);
    if (idx === -1) {
      res.status(404).json({ error: "Data komisi tidak ditemukan." });
      return;
    }
    const [removed] = db.commissions.splice(idx, 1);
    for (const p of db.commission_payouts) {
      if (p.commission_ids.includes(id)) {
        p.commission_ids = p.commission_ids.filter((cid) => cid !== id);
      }
    }
    logWithSnapshot(db, req, {
      action: "COMMISSION_SUPERADMIN_DELETED",
      entity_type: "commission",
      entity_id: removed.commission_code,
      details: `Super Admin menghapus komisi ${removed.commission_code} (${removed.agent_name}).`,
      before: removed
    });
    saveDb(db);
    res.json({ ok: true });
  });
  app.put("/api/admin/commission-payouts/:id", requireAuth, requireSuperAdmin, (req, res) => {
    const id = Number(req.params.id);
    const db = getDb();
    const payout = db.commission_payouts.find((p) => p.id === id);
    if (!payout) {
      res.status(404).json({ error: "Data pencairan komisi tidak ditemukan." });
      return;
    }
    const nextTotal = req.body.total_amount !== void 0 ? Number(req.body.total_amount) : payout.total_amount;
    if (!Number.isFinite(nextTotal) || nextTotal <= 0) {
      res.status(400).json({ error: "Nominal pencairan harus lebih dari 0." });
      return;
    }
    const before = { ...payout };
    payout.total_amount = Math.round(nextTotal);
    if (req.body.bank_name !== void 0) payout.bank_name = String(req.body.bank_name).trim();
    if (req.body.bank_account_number !== void 0) payout.bank_account_number = String(req.body.bank_account_number).trim();
    if (req.body.bank_account_holder !== void 0) payout.bank_account_holder = String(req.body.bank_account_holder).trim();
    if (req.body.transfer_date !== void 0) payout.transfer_date = String(req.body.transfer_date).trim();
    if (req.body.proof_url !== void 0) payout.proof_url = String(req.body.proof_url).trim();
    if (req.body.notes !== void 0) payout.notes = String(req.body.notes).trim();
    logWithSnapshot(db, req, {
      action: "COMMISSION_PAYOUT_SUPERADMIN_EDITED",
      entity_type: "commission_payout",
      entity_id: payout.payout_code,
      details: `Super Admin memperbarui pencairan komisi ${payout.payout_code}.`,
      before,
      after: payout
    });
    saveDb(db);
    res.json({ payout });
  });
  app.delete("/api/admin/commission-payouts/:id", requireAuth, requireSuperAdmin, (req, res) => {
    const id = Number(req.params.id);
    const db = getDb();
    const idx = db.commission_payouts.findIndex((p) => p.id === id);
    if (idx === -1) {
      res.status(404).json({ error: "Data pencairan komisi tidak ditemukan." });
      return;
    }
    const [removed] = db.commission_payouts.splice(idx, 1);
    const now = (/* @__PURE__ */ new Date()).toISOString();
    for (const c of db.commissions) {
      if (c.payout_id === id || removed.commission_ids.includes(c.id)) {
        c.status = "eligible";
        c.payout_id = null;
        c.updated_at = now;
      }
    }
    logWithSnapshot(db, req, {
      action: "COMMISSION_PAYOUT_SUPERADMIN_DELETED",
      entity_type: "commission_payout",
      entity_id: removed.payout_code,
      details: `Super Admin menghapus pencairan komisi ${removed.payout_code} (${removed.agent_name}).`,
      before: removed
    });
    saveDb(db);
    res.json({ ok: true });
  });
  app.get("/api/admin/expenses", requireAuth, requirePermission("manage_expenses"), (_req, res) => {
    const db = getDb();
    res.json({ expenses: db.expenses });
  });
  app.post("/api/admin/expenses", requireAuth, requirePermission("manage_expenses"), (req, res) => {
    const db = getDb();
    const title = String(req.body.title || "").trim();
    const amount = Number(req.body.amount);
    if (!title || !Number.isFinite(amount) || amount <= 0) {
      res.status(400).json({ error: "Judul pengeluaran dan nominal yang valid wajib diisi." });
      return;
    }
    const now = (/* @__PURE__ */ new Date()).toISOString();
    const isSuper = req.authUser.role_slug === "super_admin";
    const expense = {
      id: nextId(db.expenses),
      expense_code: generateSerialCode("EXP"),
      category: req.body.category || "other",
      title,
      service_name: String(req.body.service_name || "").trim() || void 0,
      schedule_id: req.body.schedule_id ? Number(req.body.schedule_id) : null,
      expense_date: String(req.body.expense_date || now.slice(0, 10)),
      amount: Math.round(amount),
      receipt_url: String(req.body.receipt_url || ""),
      notes: String(req.body.notes || "").trim(),
      created_by_id: req.authUser.id,
      created_by_name: req.authUser.name,
      approval_status: isSuper ? "approved" : "pending",
      approved_by_name: isSuper ? req.authUser.name : void 0,
      created_at: now,
      updated_at: now
    };
    db.expenses.unshift(expense);
    if (!isSuper) {
      pushNotification(db, {
        recipient_user_id: null,
        recipient_role: "super_admin",
        title: "Pengajuan Pengeluaran Baru",
        message: `${req.authUser.name} mengajukan biaya ${title} (Rp${expense.amount.toLocaleString("id-ID")}).`,
        category: "report",
        link_tab: "approvals"
      });
    }
    logWithSnapshot(db, req, {
      action: "EXPENSE_CREATED",
      entity_type: "expense",
      entity_id: expense.expense_code,
      details: `Mencatat pengeluaran ${title} sebesar Rp${expense.amount.toLocaleString("id-ID")}.`
    });
    saveDb(db);
    res.status(201).json({ expense });
  });
  app.patch("/api/admin/expenses/:id/approve", requireAuth, requireSuperAdmin, (req, res) => {
    const id = Number(req.params.id);
    const status = req.body.status;
    if (!["approved", "rejected", "revision_requested"].includes(status)) {
      res.status(400).json({ error: "Status persetujuan tidak valid." });
      return;
    }
    const db = getDb();
    const exp = db.expenses.find((e) => e.id === id);
    if (!exp) {
      res.status(404).json({ error: "Pengeluaran tidak ditemukan." });
      return;
    }
    exp.approval_status = status;
    exp.approved_by_name = req.authUser.name;
    exp.approval_note = String(req.body.note || "").trim();
    exp.updated_at = (/* @__PURE__ */ new Date()).toISOString();
    logWithSnapshot(db, req, {
      action: "EXPENSE_REVIEWED",
      entity_type: "expense",
      entity_id: exp.expense_code,
      details: `Pengeluaran ${exp.expense_code} di-${status} oleh Super Admin.`
    });
    saveDb(db);
    res.json({ expense: exp });
  });
  app.put("/api/admin/expenses/:id", requireAuth, requireSuperAdmin, (req, res) => {
    const id = Number(req.params.id);
    const db = getDb();
    const exp = db.expenses.find((e) => e.id === id);
    if (!exp) {
      res.status(404).json({ error: "Pengeluaran tidak ditemukan." });
      return;
    }
    const title = req.body.title !== void 0 ? String(req.body.title).trim() : exp.title;
    const amount = req.body.amount !== void 0 ? Number(req.body.amount) : exp.amount;
    if (!title || !Number.isFinite(amount) || amount <= 0) {
      res.status(400).json({ error: "Judul pengeluaran dan nominal valid wajib diisi." });
      return;
    }
    const allowedCategories = [
      "boat_fuel",
      "homestay_partner",
      "guide_fee",
      "port_retribution",
      "marketing",
      "office",
      "other"
    ];
    if (req.body.category && !allowedCategories.includes(req.body.category)) {
      res.status(400).json({ error: "Kategori pengeluaran tidak valid." });
      return;
    }
    const nextApproval = req.body.approval_status;
    if (nextApproval && !["pending", "approved", "rejected", "revision_requested"].includes(nextApproval)) {
      res.status(400).json({ error: "Status persetujuan pengeluaran tidak valid." });
      return;
    }
    const before = { ...exp };
    exp.title = title;
    exp.amount = Math.round(amount);
    if (req.body.category) exp.category = req.body.category;
    if (req.body.service_name !== void 0) exp.service_name = String(req.body.service_name).trim() || void 0;
    if (req.body.expense_date !== void 0) exp.expense_date = String(req.body.expense_date).trim();
    if (req.body.receipt_url !== void 0) exp.receipt_url = String(req.body.receipt_url).trim();
    if (req.body.notes !== void 0) exp.notes = String(req.body.notes).trim();
    if (req.body.approval_note !== void 0) exp.approval_note = String(req.body.approval_note).trim();
    if (nextApproval) {
      exp.approval_status = nextApproval;
      if (nextApproval !== "pending") {
        exp.approved_by_name = req.authUser.name;
      }
    }
    exp.updated_at = (/* @__PURE__ */ new Date()).toISOString();
    logWithSnapshot(db, req, {
      action: "EXPENSE_SUPERADMIN_EDITED",
      entity_type: "expense",
      entity_id: exp.expense_code,
      details: `Super Admin memperbarui pengeluaran ${exp.expense_code} (${exp.title}).`,
      before,
      after: exp
    });
    saveDb(db);
    res.json({ expense: exp });
  });
  app.delete("/api/admin/expenses/:id", requireAuth, requireSuperAdmin, (req, res) => {
    const id = Number(req.params.id);
    const db = getDb();
    const idx = db.expenses.findIndex((e) => e.id === id);
    if (idx === -1) {
      res.status(404).json({ error: "Pengeluaran tidak ditemukan." });
      return;
    }
    const [removed] = db.expenses.splice(idx, 1);
    logWithSnapshot(db, req, {
      action: "EXPENSE_SUPERADMIN_DELETED",
      entity_type: "expense",
      entity_id: removed.expense_code,
      details: `Super Admin menghapus pengeluaran ${removed.expense_code} (${removed.title}).`,
      before: removed
    });
    saveDb(db);
    res.json({ ok: true });
  });
  app.get("/api/admin/reports", requireAuth, requirePermission("view_reports"), (_req, res) => {
    const db = getDb();
    res.json({ reports: db.trip_reports });
  });
  app.post("/api/admin/reports", requireAuth, requirePermission("view_reports"), (req, res) => {
    const db = getDb();
    const title = String(req.body.title || "").trim();
    const summaryNotes = String(req.body.summary_notes || "").trim();
    if (!title || !summaryNotes) {
      res.status(400).json({ error: "Judul laporan dan ringkasan operasional wajib diisi." });
      return;
    }
    const now = (/* @__PURE__ */ new Date()).toISOString();
    const report = {
      id: nextId(db.trip_reports),
      report_code: generateSerialCode("RPT"),
      report_type: req.body.report_type || "trip",
      title,
      period_label: String(req.body.period_label || now.slice(0, 7)),
      service_name: String(req.body.service_name || "").trim() || void 0,
      departure_date: String(req.body.departure_date || "").trim() || void 0,
      guide_name: String(req.body.guide_name || "").trim() || void 0,
      total_participants: Number(req.body.total_participants || 0),
      total_bookings: Number(req.body.total_bookings || 0),
      total_revenue: Number(req.body.total_revenue || 0),
      total_expense: Number(req.body.total_expense || 0),
      execution_status: req.body.execution_status || "completed",
      summary_notes: summaryNotes,
      field_issues: String(req.body.field_issues || "").trim(),
      attachment_url: String(req.body.attachment_url || ""),
      created_by_id: req.authUser.id,
      created_by_name: req.authUser.name,
      approval_status: "pending",
      is_locked: false,
      revision_history: [
        {
          version: 1,
          actor_name: req.authUser.name,
          action: "SUBMITTED",
          note: "Laporan dikirim untuk persetujuan Super Admin.",
          timestamp: now
        }
      ],
      created_at: now,
      updated_at: now
    };
    db.trip_reports.unshift(report);
    pushNotification(db, {
      recipient_user_id: null,
      recipient_role: "super_admin",
      title: "Laporan Admin Baru Menunggu Review",
      message: `${req.authUser.name} mengirim laporan "${report.title}" (${report.report_code}).`,
      category: "report",
      link_tab: "approvals"
    });
    logWithSnapshot(db, req, {
      action: "REPORT_SUBMITTED",
      entity_type: "trip_report",
      entity_id: report.report_code,
      details: `Mengirim laporan ${report.title} untuk persetujuan Super Admin.`
    });
    saveDb(db);
    res.status(201).json({ report });
  });
  app.put("/api/admin/reports/:id", requireAuth, requirePermission("view_reports"), (req, res) => {
    const id = Number(req.params.id);
    const db = getDb();
    const report = db.trip_reports.find((r) => r.id === id);
    if (!report) {
      res.status(404).json({ error: "Laporan tidak ditemukan." });
      return;
    }
    const isSuper = req.authUser.role_slug === "super_admin";
    if (report.is_locked && !isSuper) {
      res.status(403).json({
        error: "Laporan yang sudah disetujui terkunci. Perubahan hanya diizinkan oleh Super Admin."
      });
      return;
    }
    const now = (/* @__PURE__ */ new Date()).toISOString();
    const before = {
      title: report.title,
      report_type: report.report_type,
      period_label: report.period_label,
      total_revenue: report.total_revenue,
      total_expense: report.total_expense,
      approval_status: report.approval_status,
      is_locked: report.is_locked
    };
    if (req.body.report_type && ["trip", "booking", "financial", "agent"].includes(req.body.report_type)) {
      report.report_type = req.body.report_type;
    }
    if (req.body.title !== void 0 && String(req.body.title).trim()) {
      report.title = String(req.body.title).trim();
    }
    if (req.body.period_label !== void 0) report.period_label = String(req.body.period_label).trim();
    if (req.body.service_name !== void 0) report.service_name = String(req.body.service_name).trim() || void 0;
    if (req.body.departure_date !== void 0) report.departure_date = String(req.body.departure_date).trim() || void 0;
    if (req.body.guide_name !== void 0) report.guide_name = String(req.body.guide_name).trim() || void 0;
    if (req.body.total_participants !== void 0) {
      report.total_participants = Math.max(0, Number(req.body.total_participants) || 0);
    }
    if (req.body.total_bookings !== void 0) {
      report.total_bookings = Math.max(0, Number(req.body.total_bookings) || 0);
    }
    if (req.body.total_revenue !== void 0) {
      report.total_revenue = Math.max(0, Number(req.body.total_revenue) || 0);
    }
    if (req.body.total_expense !== void 0) {
      report.total_expense = Math.max(0, Number(req.body.total_expense) || 0);
    }
    if (req.body.execution_status && ["scheduled", "ongoing", "completed", "incident"].includes(req.body.execution_status)) {
      report.execution_status = req.body.execution_status;
    }
    if (req.body.summary_notes !== void 0 && String(req.body.summary_notes).trim()) {
      report.summary_notes = String(req.body.summary_notes).trim();
    }
    if (req.body.field_issues !== void 0) report.field_issues = String(req.body.field_issues).trim();
    if (req.body.attachment_url !== void 0) report.attachment_url = String(req.body.attachment_url).trim();
    if (isSuper) {
      if (req.body.approval_status && ["pending", "approved", "rejected", "revision_requested"].includes(req.body.approval_status)) {
        report.approval_status = req.body.approval_status;
        report.is_locked = req.body.is_locked !== void 0 ? Boolean(req.body.is_locked) : report.approval_status === "approved";
      } else if (req.body.is_locked !== void 0) {
        report.is_locked = Boolean(req.body.is_locked);
      }
      if (req.body.review_note !== void 0) report.review_note = String(req.body.review_note).trim();
    } else {
      report.approval_status = "pending";
    }
    report.updated_at = now;
    report.revision_history.push({
      version: report.revision_history.length + 1,
      actor_name: req.authUser.name,
      action: isSuper ? "SUPERADMIN_EDITED" : "REVISED_RESUBMITTED",
      note: String(req.body.revision_note || (isSuper ? "Diperbarui oleh Super Admin." : "Revisi laporan dikirim ulang.")),
      timestamp: now
    });
    logWithSnapshot(db, req, {
      action: isSuper ? "REPORT_SUPERADMIN_EDITED" : "REPORT_RESUBMITTED",
      entity_type: "trip_report",
      entity_id: report.report_code,
      details: `${isSuper ? "Super Admin memperbarui" : "Mengirim revisi"} laporan ${report.report_code}.`,
      before,
      after: {
        title: report.title,
        total_revenue: report.total_revenue,
        total_expense: report.total_expense,
        approval_status: report.approval_status,
        is_locked: report.is_locked
      }
    });
    saveDb(db);
    res.json({ report });
  });
  app.delete("/api/admin/reports/:id", requireAuth, requireSuperAdmin, (req, res) => {
    const id = Number(req.params.id);
    const db = getDb();
    const idx = db.trip_reports.findIndex((r) => r.id === id);
    if (idx === -1) {
      res.status(404).json({ error: "Laporan tidak ditemukan." });
      return;
    }
    const [removed] = db.trip_reports.splice(idx, 1);
    logWithSnapshot(db, req, {
      action: "REPORT_SUPERADMIN_DELETED",
      entity_type: "trip_report",
      entity_id: removed.report_code,
      details: `Super Admin menghapus laporan ${removed.report_code} (${removed.title}).`,
      before: removed
    });
    saveDb(db);
    res.json({ ok: true });
  });
  app.post("/api/admin/reports/:id/review", requireAuth, requireSuperAdmin, (req, res) => {
    const id = Number(req.params.id);
    const decision = req.body.decision;
    const note = String(req.body.note || "").trim();
    if (!["approved", "rejected", "revision_requested"].includes(decision)) {
      res.status(400).json({ error: "Keputusan harus approved, rejected, atau revision_requested." });
      return;
    }
    const db = getDb();
    const report = db.trip_reports.find((r) => r.id === id);
    if (!report) {
      res.status(404).json({ error: "Laporan tidak ditemukan." });
      return;
    }
    const now = (/* @__PURE__ */ new Date()).toISOString();
    const before = { approval_status: report.approval_status, is_locked: report.is_locked };
    report.approval_status = decision;
    report.is_locked = decision === "approved";
    report.reviewed_by_name = req.authUser.name;
    report.reviewed_at = now;
    report.review_note = note;
    report.updated_at = now;
    report.revision_history.push({
      version: report.revision_history.length + 1,
      actor_name: req.authUser.name,
      action: decision.toUpperCase(),
      note: note || `Keputusan Super Admin: ${decision}`,
      timestamp: now
    });
    pushNotification(db, {
      recipient_user_id: report.created_by_id,
      recipient_role: "admin",
      title: `Laporan ${report.report_code} ${decision === "approved" ? "Disetujui" : decision === "revision_requested" ? "Perlu Revisi" : "Ditolak"}`,
      message: note || `Super Admin meninjau laporan ${report.title}.`,
      category: "report",
      link_tab: "finance"
    });
    logWithSnapshot(db, req, {
      action: `REPORT_${decision.toUpperCase()}`,
      entity_type: "trip_report",
      entity_id: report.report_code,
      details: `Laporan ${report.report_code} (${report.title}) di-${decision}.`,
      before,
      after: { approval_status: report.approval_status, is_locked: report.is_locked, note }
    });
    saveDb(db);
    res.json({ report });
  });
  app.get("/api/admin/payments/export/csv", requireAuth, requirePermission("export_data"), (_req, res) => {
    const db = getDb();
    const headers = ["Kode Pembayaran", "Kode Booking", "Pelanggan", "Jenis", "Nominal", "Tanggal Transfer", "Pengirim", "Metode", "Status", "Verifikator"];
    const lines = [
      headers.map(escapeCsvCell).join(","),
      ...db.payments.map(
        (p) => [p.payment_code, p.booking_code, p.customer_name, p.payment_kind, p.amount, p.transfer_date, p.sender_name, p.bank_method, p.status, p.verified_by_name || "-"].map(escapeCsvCell).join(",")
      )
    ];
    res.setHeader("Content-Type", "text/csv; charset=utf-8");
    res.setHeader("Content-Disposition", 'attachment; filename="travelerspapua-payments.csv"');
    res.send("\uFEFF" + lines.join("\r\n"));
  });
  app.get("/api/admin/commissions/export/csv", requireAuth, requirePermission("export_data"), (_req, res) => {
    const db = getDb();
    const headers = ["Kode Komisi", "Agent", "Kode Booking", "Trip", "Peserta", "Nilai Booking", "Tarif", "Nominal Komisi", "Status"];
    const lines = [
      headers.map(escapeCsvCell).join(","),
      ...db.commissions.map(
        (c) => [c.commission_code, c.agent_name, c.booking_code, c.service_name, c.guests_count, c.booking_total, `${c.rate_applied} (${c.commission_type})`, c.commission_amount, c.status].map(escapeCsvCell).join(",")
      )
    ];
    res.setHeader("Content-Type", "text/csv; charset=utf-8");
    res.setHeader("Content-Disposition", 'attachment; filename="travelerspapua-commissions.csv"');
    res.send("\uFEFF" + lines.join("\r\n"));
  });
}
function formatAmountText(amount) {
  return `Rp${Math.round(amount).toLocaleString("id-ID")}`;
}

// server.ts
var PORT = Number(process.env.PORT) || 3e3;
async function startServer() {
  const app = (0, import_express.default)();
  app.set("trust proxy", 1);
  app.use(import_express.default.json({ limit: "15mb" }));
  app.use("/uploads", import_express.default.static(UPLOADS_DIR));
  getDb();
  app.get("/api/public/bootstrap", (_req, res) => {
    const db = getDb();
    res.json({
      settings: db.website_settings,
      translations: db.translations,
      categories: db.service_categories.filter((c) => c.is_active).sort((a, b) => a.sort_order - b.sort_order),
      services: db.services.filter((s) => !s.deleted_at && s.is_published).sort((a, b) => a.sort_order - b.sort_order),
      ebooks: db.ebooks.filter((e) => !e.deleted_at && e.is_active).sort((a, b) => a.sort_order - b.sort_order),
      travel_guides: db.travel_guides.filter((g) => g.is_active).sort((a, b) => a.sort_order - b.sort_order),
      article_categories: db.article_categories,
      articles: db.articles.filter((a) => !a.deleted_at && a.status === "published").sort((a, b) => b.published_at.localeCompare(a.published_at)),
      team_members: db.team_members.filter((t) => t.is_active).sort((a, b) => a.sort_order - b.sort_order),
      galleries: db.galleries.filter((g) => g.is_active).sort((a, b) => a.sort_order - b.sort_order),
      testimonials: db.testimonials.filter((t) => t.is_published && t.consent_verified).sort((a, b) => b.created_at.localeCompare(a.created_at) || b.id - a.id)
    });
  });
  app.post("/api/public/track-visit", (_req, res) => {
    const db = getDb();
    db.website_settings.visitor_count = (db.website_settings.visitor_count || 0) + 1;
    saveDb(db);
    res.json({ ok: true });
  });
  app.post("/api/public/auto-translate", rateLimit("auto_translate", 30, 6e4), async (req, res) => {
    const rawLocale = String(req.body?.locale || "").trim();
    if (!TARGET_LOCALES.includes(rawLocale)) {
      res.json({ ok: true, updated: false });
      return;
    }
    const locale = rawLocale;
    try {
      const db = getDb();
      const updated = await translateDatabaseForLocale(db, locale);
      if (updated) {
        saveDb(db);
      }
      res.json({ ok: true, updated });
    } catch {
      res.json({ ok: false, updated: false });
    }
  });
  app.get("/api/public/ebooks/:id/download", (req, res) => {
    const db = getDb();
    const id = Number(req.params.id);
    const ebook = db.ebooks.find((e) => e.id === id && !e.deleted_at && e.is_active);
    if (!ebook) {
      res.status(404).json({ error: "E-book tidak ditemukan." });
      return;
    }
    if (ebook.pdf_url && ebook.pdf_url.startsWith("/uploads/")) {
      const localPath = import_node_path3.default.resolve(APP_ROOT2, ebook.pdf_url.slice(1));
      if (import_node_fs3.default.existsSync(localPath)) {
        res.download(localPath, `${slugify(ebook.title)}.pdf`);
        return;
      }
    }
    const pdfBuf = buildMinimalPdfBuffer(
      ebook.title,
      ebook.subtitle,
      [
        ebook.description,
        `Resmi disusun tim lapangan Travelerspapua di Sorong & Waisai. Kunjungi ${db.website_settings.whatsapp_link} untuk konsultasi langsung jadwal kapal cepat Sorong-Waisai, penginapan Selat Dampier, serta pengurusan retribusi resmi.`
      ]
    );
    res.setHeader("Content-Type", "application/pdf");
    res.setHeader("Content-Disposition", `attachment; filename="${slugify(ebook.title)}.pdf"`);
    res.send(pdfBuf);
  });
  app.post("/api/public/bookings", rateLimit("booking", 15, 6e4), (req, res) => {
    const validation = validateBookingInput(req.body);
    if (!validation.valid) {
      res.status(400).json({ error: "Validasi formulir gagal.", errors: validation.errors });
      return;
    }
    const db = getDb();
    const serviceId = Number(req.body.service_id);
    const service = db.services.find((s) => s.id === serviceId && !s.deleted_at && s.is_published);
    if (!service) {
      res.status(404).json({ error: "Layanan tidak ditemukan atau tidak aktif." });
      return;
    }
    const now = (/* @__PURE__ */ new Date()).toISOString();
    const prefix = db.website_settings.booking_code_prefix || "TP";
    const bookingCode = generateBookingCode().replace(/^TP/, prefix);
    const guestsCount = Number(req.body.guests_count);
    const { totalAmount, dpRequiredAmount } = computeBookingAmounts({
      unitPriceIdr: service.price_idr || 15e5,
      adultsCount: guestsCount,
      minDpPercentage: db.website_settings.min_dp_percentage ?? 30
    });
    const newBooking = {
      id: nextId(db.bookings),
      booking_code: bookingCode,
      service_id: service.id,
      service_name: service.name,
      schedule_id: null,
      source: "public",
      guest_user_id: null,
      agent_id: null,
      full_name: String(req.body.full_name).trim(),
      email: String(req.body.email).trim(),
      whatsapp: String(req.body.whatsapp).trim(),
      country: String(req.body.country).trim(),
      arrival_date: String(req.body.arrival_date),
      departure_date: String(req.body.departure_date),
      guests_count: guestsCount,
      adults_count: guestsCount,
      children_count: 0,
      rooms_count: Number(req.body.rooms_count || 0),
      special_request: String(req.body.special_request || "").trim(),
      payment_choice: "dp",
      total_amount: totalAmount,
      dp_required_amount: dpRequiredAmount,
      paid_amount: 0,
      remaining_amount: totalAmount,
      payment_status: "unpaid",
      status: "awaiting_confirmation",
      participants: [],
      documents: [],
      notes: [],
      created_at: now,
      updated_at: now,
      deleted_at: null
    };
    db.bookings.unshift(newBooking);
    pushNotification(db, {
      recipient_user_id: null,
      recipient_role: "admin",
      title: "Permintaan Booking Website Baru",
      message: `${newBooking.full_name} mengajukan booking ${newBooking.booking_code} untuk ${service.name}.`,
      category: "booking",
      link_tab: "bookings"
    });
    appendLog(db, {
      user_id: null,
      user_name: newBooking.full_name,
      action: "BOOKING_CREATED",
      entity_type: "booking",
      entity_id: newBooking.booking_code,
      details: `Permintaan booking baru untuk ${service.name} (${newBooking.guests_count} orang).`,
      ip_address: req.ip || ""
    });
    saveDb(db);
    res.status(201).json({
      booking: newBooking,
      message: "Permintaan booking berhasil dikirim dan sedang menunggu konfirmasi tim kami bersama mitra lokal."
    });
  });
  app.post("/api/public/contact", rateLimit("contact", 15, 6e4), (req, res) => {
    const validation = validateContactInput(req.body);
    if (!validation.valid) {
      res.status(400).json({ error: "Validasi formulir gagal.", errors: validation.errors });
      return;
    }
    const db = getDb();
    const now = (/* @__PURE__ */ new Date()).toISOString();
    const msg = {
      id: nextId(db.contact_messages),
      name: String(req.body.name).trim(),
      email: String(req.body.email).trim(),
      whatsapp: String(req.body.whatsapp).trim(),
      subject: String(req.body.subject).trim(),
      message: String(req.body.message).trim(),
      is_read: false,
      admin_reply_note: "",
      created_at: now,
      updated_at: now
    };
    db.contact_messages.unshift(msg);
    saveDb(db);
    res.status(201).json({ message: msg });
  });
  app.post("/api/public/testimonials", rateLimit("testimonial", 15, 6e4), (req, res) => {
    const validation = validateTestimonialInput(req.body);
    if (!validation.valid) {
      res.status(400).json({ error: "Validasi formulir ulasan gagal.", errors: validation.errors });
      return;
    }
    const db = getDb();
    const now = (/* @__PURE__ */ new Date()).toISOString();
    const rating = Math.max(1, Math.min(5, Math.round(Number(req.body.rating))));
    const item = {
      id: nextId(db.testimonials),
      guest_name: String(req.body.guest_name).trim(),
      origin_country: String(req.body.origin_country).trim(),
      service_visited: String(req.body.service_visited || "").trim(),
      rating,
      quote: String(req.body.quote).trim(),
      consent_verified: true,
      is_published: true,
      visit_date: now.slice(0, 10),
      created_at: now,
      updated_at: now
    };
    db.testimonials.unshift(item);
    appendLog(db, {
      user_id: null,
      user_name: item.guest_name,
      action: "TESTIMONIAL_CREATED",
      entity_type: "testimonial",
      entity_id: String(item.id),
      details: `Ulasan baru ${rating}\u2605 dari ${item.guest_name} (${item.origin_country}).`,
      ip_address: req.ip || ""
    });
    saveDb(db);
    scheduleAutoTranslateAllLocales();
    res.status(201).json({ testimonial: item });
  });
  app.post("/api/public/ebook-orders", rateLimit("ebook_order", 20, 6e4), (req, res) => {
    const validation = validateEbookOrderInput(req.body);
    if (!validation.valid) {
      res.status(400).json({ error: "Validasi formulir order e-book gagal.", errors: validation.errors });
      return;
    }
    const db = getDb();
    const ebookId = Number(req.body.ebook_id);
    const ebook = db.ebooks.find((e) => e.id === ebookId && !e.deleted_at && e.is_active);
    if (!ebook) {
      res.status(404).json({ error: "E-book tidak ditemukan atau tidak aktif." });
      return;
    }
    const currency = req.body.currency;
    const quantity = Math.max(1, Math.min(20, Math.floor(Number(req.body.quantity))));
    const calc = calculateEbookOrderTotal(
      currency,
      ebook.price_idr ?? 15e4,
      ebook.price_usd ?? 10,
      quantity
    );
    const now = (/* @__PURE__ */ new Date()).toISOString();
    const order = {
      id: nextId(db.ebook_orders),
      order_code: generateEbookOrderCode(),
      ebook_id: ebook.id,
      ebook_title: ebook.title,
      currency,
      unit_price: calc.unitPrice,
      quantity,
      total_amount: calc.totalAmount,
      buyer_name: String(req.body.buyer_name).trim(),
      buyer_email: String(req.body.buyer_email).trim(),
      buyer_whatsapp: String(req.body.buyer_whatsapp).trim(),
      notes: String(req.body.notes || "").trim(),
      status: "pending",
      created_at: now,
      updated_at: now
    };
    db.ebook_orders.unshift(order);
    appendLog(db, {
      user_id: null,
      user_name: order.buyer_name,
      action: "EBOOK_ORDER_CREATED",
      entity_type: "ebook_order",
      entity_id: order.order_code,
      details: `Order e-book ${ebook.title} (${quantity}x \xB7 ${calc.formattedTotal}).`,
      ip_address: req.ip || ""
    });
    saveDb(db);
    res.status(201).json({
      order,
      message: "Order e-book berhasil dibuat. Silakan lanjutkan konfirmasi ke WhatsApp Admin."
    });
  });
  app.post("/api/auth/login", rateLimit("login", 10, 6e4), (req, res) => {
    const email = String(req.body.email || "").trim().toLowerCase();
    const password = String(req.body.password || "");
    if (!email || !password) {
      res.status(400).json({ error: "Email dan password wajib diisi." });
      return;
    }
    const db = getDb();
    const user = db.users.find((u) => u.email.toLowerCase() === email);
    if (!user || !verifyPassword(password, user.password_hash)) {
      res.status(401).json({ error: "Email atau password salah." });
      return;
    }
    if (!user.is_active) {
      if (user.role_slug === "agent") {
        const agentProf = db.agent_profiles.find((a) => a.user_id === user.id);
        const msg = agentProf?.verification_status === "pending" ? "Akun Agent Anda sedang menunggu verifikasi Super Admin." : "Akun Agent Anda sedang dinonaktifkan / ditolak.";
        res.status(403).json({ error: msg });
        return;
      }
      res.status(403).json({ error: "Akun Anda sedang dinonaktifkan oleh administrator." });
      return;
    }
    const token = import_node_crypto2.default.randomBytes(32).toString("hex");
    sessions.set(token, { userId: user.id, expiresAt: Date.now() + 1e3 * 60 * 60 * 12 });
    user.last_login_at = (/* @__PURE__ */ new Date()).toISOString();
    appendLog(db, {
      user_id: user.id,
      user_name: user.name,
      user_role: user.role_slug,
      action: "LOGIN",
      entity_type: "auth",
      entity_id: String(user.id),
      details: `Login sebagai ${user.role_slug}.`,
      ip_address: req.ip || ""
    });
    saveDb(db);
    const role = db.roles.find((r) => r.id === user.role_id);
    const safeUser = {
      ...sanitizeUser(user),
      role_slug: role?.slug ?? user.role_slug,
      permissions: role?.slug === "super_admin" ? user.permissions : role?.permissions ?? user.permissions
    };
    res.setHeader("Set-Cookie", `tp_session=${token}; Path=/; HttpOnly; SameSite=Lax; Max-Age=43200`);
    res.json({ token, user: safeUser });
  });
  app.post("/api/auth/logout", (req, res) => {
    const token = getSessionToken(req);
    if (token) sessions.delete(token);
    res.setHeader("Set-Cookie", "tp_session=; Path=/; HttpOnly; Max-Age=0");
    res.json({ ok: true });
  });
  app.get("/api/auth/me", requireAuth, (req, res) => {
    res.json({ user: req.authUser });
  });
  app.post("/api/auth/change-password", requireAuth, (req, res) => {
    const currentPassword = String(req.body.current_password || "");
    const newPassword = String(req.body.new_password || "");
    if (newPassword.length < 8) {
      res.status(400).json({ error: "Password baru minimal 8 karakter." });
      return;
    }
    const db = getDb();
    const user = db.users.find((u) => u.id === req.authUser.id);
    if (!user || !verifyPassword(currentPassword, user.password_hash)) {
      res.status(400).json({ error: "Password saat ini tidak sesuai." });
      return;
    }
    user.password_hash = hashPassword(newPassword);
    user.updated_at = (/* @__PURE__ */ new Date()).toISOString();
    appendLog(db, {
      user_id: user.id,
      user_name: user.name,
      action: "PASSWORD_CHANGED",
      entity_type: "user",
      entity_id: String(user.id),
      details: "Mengubah kata sandi akun.",
      ip_address: req.ip || ""
    });
    saveDb(db);
    res.json({ ok: true });
  });
  registerPortalRoutes(app);
  registerOperationsRoutes(app);
  app.post("/api/admin/upload", requireAuth, (req, res) => {
    const { filename, dataUrl } = req.body;
    if (!filename || !dataUrl || !dataUrl.startsWith("data:")) {
      res.status(400).json({ error: "Format file upload tidak valid." });
      return;
    }
    const match = dataUrl.match(/^data:(image\/(png|jpeg|jpg|webp)|application\/pdf);base64,(.+)$/i);
    if (!match) {
      res.status(400).json({ error: "Hanya file PNG, JPG, WEBP, atau PDF yang diperbolehkan." });
      return;
    }
    const mime = match[1].toLowerCase();
    const base64Data = match[3];
    const buf = Buffer.from(base64Data, "base64");
    if (buf.length > 10 * 1024 * 1024) {
      res.status(400).json({ error: "Ukuran file maksimal 10MB." });
      return;
    }
    const ext = mime === "application/pdf" ? "pdf" : mime.split("/")[1].replace("jpeg", "jpg");
    const safeName = `${Date.now()}-${slugify(import_node_path3.default.parse(filename).name).slice(0, 40) || "file"}.${ext}`;
    import_node_fs3.default.writeFileSync(import_node_path3.default.join(UPLOADS_DIR, safeName), buf);
    const db = getDb();
    appendLog(db, {
      user_id: req.authUser.id,
      user_name: req.authUser.name,
      action: "FILE_UPLOADED",
      entity_type: "upload",
      entity_id: safeName,
      details: `Mengunggah file ${safeName}.`,
      ip_address: req.ip || ""
    });
    saveDb(db);
    res.json({ url: `/uploads/${safeName}` });
  });
  app.get("/api/admin/bookings", requireAuth, requirePermission("manage_bookings"), (_req, res) => {
    const db = getDb();
    res.json({ bookings: db.bookings.filter((b) => !b.deleted_at) });
  });
  app.patch("/api/admin/bookings/:id/status", requireAuth, requirePermission("manage_bookings"), (req, res) => {
    const id = Number(req.params.id);
    const status = req.body.status;
    if (!BOOKING_STATUS_ORDER.includes(status)) {
      res.status(400).json({ error: "Status booking tidak valid." });
      return;
    }
    const db = getDb();
    const booking = db.bookings.find((b) => b.id === id && !b.deleted_at);
    if (!booking) {
      res.status(404).json({ error: "Booking tidak ditemukan." });
      return;
    }
    const prev = booking.status;
    booking.status = status;
    booking.updated_at = (/* @__PURE__ */ new Date()).toISOString();
    const targetGuestUserId = booking.guest_user_id ?? db.users.find((u) => u.role_slug === "guest" && u.email.toLowerCase() === booking.email.toLowerCase())?.id ?? null;
    if (prev !== status && targetGuestUserId) {
      pushNotification(db, {
        recipient_user_id: targetGuestUserId,
        recipient_role: "guest",
        title: `Pembaruan Booking ${booking.booking_code}`,
        message: `Status pesanan ${booking.service_name} Anda diperbarui menjadi: ${status}.`,
        category: "booking",
        link_tab: "bookings"
      });
    }
    appendLog(db, {
      user_id: req.authUser.id,
      user_name: req.authUser.name,
      action: "BOOKING_STATUS_UPDATED",
      entity_type: "booking",
      entity_id: booking.booking_code,
      details: `Status diubah dari ${prev} ke ${status}.`,
      ip_address: req.ip || ""
    });
    saveDb(db);
    res.json({ booking });
  });
  app.post("/api/admin/bookings/:id/notes", requireAuth, requirePermission("manage_bookings"), (req, res) => {
    const id = Number(req.params.id);
    const noteText = String(req.body.note || "").trim();
    if (!noteText) {
      res.status(400).json({ error: "Catatan tidak boleh kosong." });
      return;
    }
    const db = getDb();
    const booking = db.bookings.find((b) => b.id === id && !b.deleted_at);
    if (!booking) {
      res.status(404).json({ error: "Booking tidak ditemukan." });
      return;
    }
    booking.notes = booking.notes || [];
    const newNote = {
      id: nextId(booking.notes),
      booking_id: booking.id,
      author_name: req.authUser.name,
      note: noteText,
      created_at: (/* @__PURE__ */ new Date()).toISOString()
    };
    booking.notes.push(newNote);
    booking.updated_at = (/* @__PURE__ */ new Date()).toISOString();
    saveDb(db);
    res.status(201).json({ note: newNote, booking });
  });
  app.delete("/api/admin/bookings/:id", requireAuth, requirePermission("manage_bookings"), (req, res) => {
    const id = Number(req.params.id);
    const db = getDb();
    const booking = db.bookings.find((b) => b.id === id && !b.deleted_at);
    if (!booking) {
      res.status(404).json({ error: "Booking tidak ditemukan." });
      return;
    }
    booking.deleted_at = (/* @__PURE__ */ new Date()).toISOString();
    appendLog(db, {
      user_id: req.authUser.id,
      user_name: req.authUser.name,
      action: "BOOKING_DELETED",
      entity_type: "booking",
      entity_id: booking.booking_code,
      details: `Menghapus booking ${booking.full_name}.`,
      ip_address: req.ip || ""
    });
    saveDb(db);
    res.json({ ok: true });
  });
  app.get("/api/admin/bookings/export/csv", requireAuth, requirePermission("export_data"), (_req, res) => {
    const db = getDb();
    const rows = db.bookings.filter((b) => !b.deleted_at);
    const headers = [
      "Kode Booking",
      "Nama Lengkap",
      "Email",
      "WhatsApp",
      "Negara",
      "Layanan",
      "Tanggal Kedatangan",
      "Tanggal Selesai",
      "Jumlah Orang",
      "Jumlah Kamar",
      "Status",
      "Permintaan Khusus",
      "Tanggal Pesan"
    ];
    const lines = [
      headers.map(escapeCsvCell).join(","),
      ...rows.map(
        (b) => [
          b.booking_code,
          b.full_name,
          b.email,
          b.whatsapp,
          b.country,
          b.service_name,
          b.arrival_date,
          b.departure_date,
          b.guests_count,
          b.rooms_count,
          b.status,
          b.special_request,
          b.created_at
        ].map(escapeCsvCell).join(",")
      )
    ];
    res.setHeader("Content-Type", "text/csv; charset=utf-8");
    res.setHeader("Content-Disposition", 'attachment; filename="travelerspapua-bookings.csv"');
    res.send("\uFEFF" + lines.join("\r\n"));
  });
  app.get("/api/admin/services", requireAuth, requirePermission("manage_services"), (_req, res) => {
    const db = getDb();
    res.json({
      services: db.services.filter((s) => !s.deleted_at),
      categories: db.service_categories
    });
  });
  app.post("/api/admin/services", requireAuth, requirePermission("manage_services"), (req, res) => {
    const db = getDb();
    const { name, category_id, short_description, full_description, price_idr, price_label, location } = req.body;
    if (!name || !category_id || !short_description || !location) {
      res.status(400).json({ error: "Nama layanan, kategori, deskripsi singkat, dan lokasi wajib diisi." });
      return;
    }
    const category = db.service_categories.find((c) => c.id === Number(category_id));
    if (!category) {
      res.status(400).json({ error: "Kategori layanan tidak valid." });
      return;
    }
    const now = (/* @__PURE__ */ new Date()).toISOString();
    const baseSlug = slugify(String(name));
    const uniqueSlug = db.services.some((s) => s.slug === baseSlug) ? `${baseSlug}-${Date.now()}` : baseSlug;
    const defaultImg = "/src/assets/images/dampier_homestay_1796791820739.jpg";
    const galleryImages = normalizeServicePhotos(
      Array.isArray(req.body.gallery_images) ? req.body.gallery_images : [],
      String(req.body.featured_image || "").trim() || defaultImg
    );
    const featuredImage = galleryImages[0] || defaultImg;
    const item = {
      id: nextId(db.services),
      category_id: category.id,
      category_name: category.name,
      category_slug: category.slug,
      name: String(name).trim(),
      slug: uniqueSlug,
      short_description: String(short_description).trim(),
      full_description: String(full_description || short_description).trim(),
      price_idr: price_idr !== null && price_idr !== void 0 && price_idr !== "" ? Number(price_idr) : null,
      price_label: String(price_label || "Hubungi kami untuk tarif").trim(),
      location: String(location).trim(),
      duration_label: String(req.body.duration_label || "").trim(),
      meeting_point: String(req.body.meeting_point || "").trim(),
      itinerary: normalizeItinerary(req.body.itinerary),
      exclusions: normalizeItinerary(req.body.exclusions),
      requirements: normalizeItinerary(req.body.requirements),
      facilities: normalizeItinerary(req.body.facilities),
      additional_info: String(req.body.additional_info || "").trim(),
      cancellation_policy: String(req.body.cancellation_policy || "").trim(),
      contact_whatsapp: String(req.body.contact_whatsapp || db.website_settings.whatsapp_link).trim(),
      featured_image: featuredImage,
      gallery_images: galleryImages.length > 0 ? galleryImages : [featuredImage],
      is_published: req.body.is_published !== false,
      is_featured: Boolean(req.body.is_featured),
      sort_order: Number(req.body.sort_order || db.services.length + 1),
      created_at: now,
      updated_at: now,
      deleted_at: null
    };
    db.services.push(item);
    appendLog(db, {
      user_id: req.authUser.id,
      user_name: req.authUser.name,
      action: "SERVICE_CREATED",
      entity_type: "service",
      entity_id: String(item.id),
      details: `Menambahkan layanan ${item.name}.`,
      ip_address: req.ip || ""
    });
    saveDb(db);
    scheduleAutoTranslateAllLocales();
    res.status(201).json({ service: item });
  });
  app.put("/api/admin/services/:id", requireAuth, requirePermission("manage_services"), (req, res) => {
    const id = Number(req.params.id);
    const db = getDb();
    const idx = db.services.findIndex((s) => s.id === id && !s.deleted_at);
    if (idx === -1) {
      res.status(404).json({ error: "Layanan tidak ditemukan." });
      return;
    }
    const existing = db.services[idx];
    const catId = Number(req.body.category_id ?? existing.category_id);
    const category = db.service_categories.find((c) => c.id === catId);
    const incomingGallery = Array.isArray(req.body.gallery_images) ? req.body.gallery_images : existing.gallery_images;
    const incomingFeatured = req.body.featured_image !== void 0 ? String(req.body.featured_image || "").trim() : existing.featured_image;
    const galleryImages = normalizeServicePhotos(incomingGallery, incomingFeatured);
    const featuredImage = galleryImages[0] || incomingFeatured || existing.featured_image;
    const itinerary = req.body.itinerary !== void 0 ? normalizeItinerary(req.body.itinerary) : existing.itinerary || [];
    const facilities = req.body.facilities !== void 0 ? normalizeItinerary(req.body.facilities) : existing.facilities || [];
    const exclusions = req.body.exclusions !== void 0 ? normalizeItinerary(req.body.exclusions) : existing.exclusions || [];
    const requirements = req.body.requirements !== void 0 ? normalizeItinerary(req.body.requirements) : existing.requirements || [];
    const nextDuration = req.body.duration_label !== void 0 ? String(req.body.duration_label || "").trim() : existing.duration_label || "";
    const nextMeetingPoint = req.body.meeting_point !== void 0 ? String(req.body.meeting_point || "").trim() : existing.meeting_point || "";
    const nextAdditionalInfo = req.body.additional_info !== void 0 ? String(req.body.additional_info || "").trim() : existing.additional_info || "";
    const nextCancellationPolicy = req.body.cancellation_policy !== void 0 ? String(req.body.cancellation_policy || "").trim() : existing.cancellation_policy || "";
    const nextWhatsapp = req.body.contact_whatsapp !== void 0 ? String(req.body.contact_whatsapp || "").trim() : existing.contact_whatsapp || "";
    const updatedBase = {
      ...existing,
      ...req.body,
      id: existing.id,
      category_id: catId,
      category_name: category?.name ?? existing.category_name,
      category_slug: category?.slug ?? existing.category_slug,
      duration_label: nextDuration,
      meeting_point: nextMeetingPoint,
      additional_info: nextAdditionalInfo,
      cancellation_policy: nextCancellationPolicy,
      contact_whatsapp: nextWhatsapp,
      featured_image: featuredImage,
      gallery_images: galleryImages.length > 0 ? galleryImages : [featuredImage],
      itinerary,
      facilities,
      exclusions,
      requirements,
      updated_at: (/* @__PURE__ */ new Date()).toISOString()
    };
    const strChanged = (a, b) => (a || "").trim() !== (b || "").trim();
    const arrChanged = (a, b) => JSON.stringify(a || []) !== JSON.stringify(b || []);
    const preservedTranslations = existing.translations ? { ...existing.translations } : void 0;
    if (preservedTranslations) {
      for (const locKey of Object.keys(preservedTranslations)) {
        const entry = { ...preservedTranslations[locKey] || {} };
        if (strChanged(existing.name, updatedBase.name)) delete entry.name;
        if (strChanged(existing.category_name, updatedBase.category_name)) delete entry.category_name;
        if (strChanged(existing.location, updatedBase.location)) delete entry.location;
        if (strChanged(existing.short_description, updatedBase.short_description)) delete entry.short_description;
        if (strChanged(existing.full_description, updatedBase.full_description)) delete entry.full_description;
        if (strChanged(existing.price_label, updatedBase.price_label)) delete entry.price_label;
        if (strChanged(existing.duration_label, updatedBase.duration_label)) delete entry.duration_label;
        if (strChanged(existing.meeting_point, updatedBase.meeting_point)) delete entry.meeting_point;
        if (strChanged(existing.additional_info, updatedBase.additional_info)) delete entry.additional_info;
        if (strChanged(existing.cancellation_policy, updatedBase.cancellation_policy)) delete entry.cancellation_policy;
        if (arrChanged(existing.itinerary, updatedBase.itinerary)) delete entry.itinerary;
        if (arrChanged(existing.facilities, updatedBase.facilities)) delete entry.facilities;
        if (arrChanged(existing.exclusions, updatedBase.exclusions)) delete entry.exclusions;
        if (arrChanged(existing.requirements, updatedBase.requirements)) delete entry.requirements;
        preservedTranslations[locKey] = entry;
      }
    }
    const updated = {
      ...updatedBase,
      translations: preservedTranslations
    };
    db.services[idx] = updated;
    appendLog(db, {
      user_id: req.authUser.id,
      user_name: req.authUser.name,
      action: "SERVICE_UPDATED",
      entity_type: "service",
      entity_id: String(id),
      details: `Memperbarui layanan ${updated.name}.`,
      ip_address: req.ip || ""
    });
    saveDb(db);
    scheduleAutoTranslateAllLocales();
    res.json({ service: updated });
  });
  app.delete("/api/admin/services/:id", requireAuth, requirePermission("manage_services"), (req, res) => {
    const id = Number(req.params.id);
    const db = getDb();
    const item = db.services.find((s) => s.id === id && !s.deleted_at);
    if (!item) {
      res.status(404).json({ error: "Layanan tidak ditemukan." });
      return;
    }
    item.deleted_at = (/* @__PURE__ */ new Date()).toISOString();
    saveDb(db);
    res.json({ ok: true });
  });
  app.post("/api/admin/categories", requireAuth, requirePermission("manage_services"), (req, res) => {
    const db = getDb();
    const name = String(req.body.name || "").trim();
    if (!name) {
      res.status(400).json({ error: "Nama kategori wajib diisi." });
      return;
    }
    const now = (/* @__PURE__ */ new Date()).toISOString();
    const cat = {
      id: nextId(db.service_categories),
      name,
      slug: slugify(name),
      description: String(req.body.description || "").trim(),
      sort_order: Number(req.body.sort_order || db.service_categories.length + 1),
      is_active: req.body.is_active !== false,
      created_at: now,
      updated_at: now
    };
    db.service_categories.push(cat);
    saveDb(db);
    scheduleAutoTranslateAllLocales();
    res.status(201).json({ category: cat });
  });
  app.get("/api/admin/ebooks", requireAuth, requirePermission("manage_ebooks"), (_req, res) => {
    const db = getDb();
    res.json({ ebooks: db.ebooks.filter((e) => !e.deleted_at).sort((a, b) => a.sort_order - b.sort_order) });
  });
  app.post("/api/admin/ebooks", requireAuth, requirePermission("manage_ebooks"), (req, res) => {
    const db = getDb();
    const {
      title,
      subtitle,
      description,
      cover_image,
      pdf_url,
      price_idr,
      price_usd,
      cta_label,
      external_link,
      sort_order,
      is_active
    } = req.body;
    if (!title || !description) {
      res.status(400).json({ error: "Judul dan deskripsi ebook wajib diisi." });
      return;
    }
    const now = (/* @__PURE__ */ new Date()).toISOString();
    const id = nextId(db.ebooks);
    const ebook = {
      id,
      title: String(title).trim(),
      subtitle: String(subtitle || "").trim(),
      description: String(description).trim(),
      cover_image: String(cover_image || "/src/assets/images/ebook_raja_ampat_cover_1796791821949.jpg"),
      pdf_url: String(pdf_url || `/api/public/ebooks/${id}/download`),
      price_idr: Number(price_idr ?? 15e4),
      price_usd: Number(price_usd ?? 10),
      cta_label: String(cta_label || "Order via WhatsApp Admin"),
      external_link: String(external_link || ""),
      sort_order: Number(sort_order || db.ebooks.length + 1),
      is_active: is_active !== false,
      created_at: now,
      updated_at: now,
      deleted_at: null
    };
    db.ebooks.push(ebook);
    saveDb(db);
    scheduleAutoTranslateAllLocales();
    res.status(201).json({ ebook });
  });
  app.put("/api/admin/ebooks/:id", requireAuth, requirePermission("manage_ebooks"), (req, res) => {
    const id = Number(req.params.id);
    const db = getDb();
    const idx = db.ebooks.findIndex((e) => e.id === id && !e.deleted_at);
    if (idx === -1) {
      res.status(404).json({ error: "E-book tidak ditemukan." });
      return;
    }
    db.ebooks[idx] = clearEntityTranslations({
      ...db.ebooks[idx],
      ...req.body,
      id,
      price_idr: req.body.price_idr !== void 0 ? Number(req.body.price_idr) : db.ebooks[idx].price_idr,
      price_usd: req.body.price_usd !== void 0 ? Number(req.body.price_usd) : db.ebooks[idx].price_usd,
      updated_at: (/* @__PURE__ */ new Date()).toISOString()
    });
    saveDb(db);
    scheduleAutoTranslateAllLocales();
    res.json({ ebook: db.ebooks[idx] });
  });
  app.delete("/api/admin/ebooks/:id", requireAuth, requirePermission("manage_ebooks"), (req, res) => {
    const id = Number(req.params.id);
    const db = getDb();
    const ebook = db.ebooks.find((e) => e.id === id && !e.deleted_at);
    if (!ebook) {
      res.status(404).json({ error: "E-book tidak ditemukan." });
      return;
    }
    ebook.deleted_at = (/* @__PURE__ */ new Date()).toISOString();
    saveDb(db);
    res.json({ ok: true });
  });
  app.get("/api/admin/ebook-orders", requireAuth, requirePermission("manage_ebooks"), (_req, res) => {
    const db = getDb();
    res.json({ orders: db.ebook_orders });
  });
  app.patch("/api/admin/ebook-orders/:id", requireAuth, requirePermission("manage_ebooks"), (req, res) => {
    const id = Number(req.params.id);
    const db = getDb();
    const order = db.ebook_orders.find((o) => o.id === id);
    if (!order) {
      res.status(404).json({ error: "Order e-book tidak ditemukan." });
      return;
    }
    const allowed = ["pending", "paid", "delivered", "cancelled"];
    if (req.body.status && allowed.includes(req.body.status)) {
      order.status = req.body.status;
    }
    order.updated_at = (/* @__PURE__ */ new Date()).toISOString();
    appendLog(db, {
      user_id: req.authUser.id,
      user_name: req.authUser.name,
      action: "EBOOK_ORDER_UPDATED",
      entity_type: "ebook_order",
      entity_id: order.order_code,
      details: `Memperbarui status order e-book menjadi ${order.status}.`,
      ip_address: req.ip || ""
    });
    saveDb(db);
    res.json({ order });
  });
  app.get("/api/admin/guides", requireAuth, requirePermission("manage_guides"), (_req, res) => {
    const db = getDb();
    res.json({ guides: db.travel_guides.sort((a, b) => a.sort_order - b.sort_order) });
  });
  app.put("/api/admin/guides/:id", requireAuth, requirePermission("manage_guides"), (req, res) => {
    const id = Number(req.params.id);
    const db = getDb();
    const idx = db.travel_guides.findIndex((g) => g.id === id);
    if (idx === -1) {
      res.status(404).json({ error: "Panduan tidak ditemukan." });
      return;
    }
    db.travel_guides[idx] = clearEntityTranslations({
      ...db.travel_guides[idx],
      ...req.body,
      id,
      updated_at: (/* @__PURE__ */ new Date()).toISOString()
    });
    appendLog(db, {
      user_id: req.authUser.id,
      user_name: req.authUser.name,
      action: "GUIDE_UPDATED",
      entity_type: "travel_guide",
      entity_id: String(id),
      details: `Memperbarui poin panduan: ${db.travel_guides[idx].title}.`,
      ip_address: req.ip || ""
    });
    saveDb(db);
    scheduleAutoTranslateAllLocales();
    res.json({ guide: db.travel_guides[idx] });
  });
  app.post("/api/admin/guides", requireAuth, requirePermission("manage_guides"), (req, res) => {
    const db = getDb();
    const { title, summary, content, details } = req.body;
    if (!title || !content) {
      res.status(400).json({ error: "Judul dan isi panduan wajib diisi." });
      return;
    }
    const id = nextId(db.travel_guides);
    const step = {
      id,
      step_number: db.travel_guides.length + 1,
      title: String(title).trim(),
      summary: String(summary || "").trim(),
      content: String(content).trim(),
      details: Array.isArray(details) ? details : [],
      is_active: true,
      sort_order: db.travel_guides.length + 1,
      updated_at: (/* @__PURE__ */ new Date()).toISOString()
    };
    db.travel_guides.push(step);
    saveDb(db);
    scheduleAutoTranslateAllLocales();
    res.status(201).json({ guide: step });
  });
  app.get("/api/admin/articles", requireAuth, requirePermission("manage_articles"), (_req, res) => {
    const db = getDb();
    res.json({
      articles: db.articles.filter((a) => !a.deleted_at),
      categories: db.article_categories
    });
  });
  app.post("/api/admin/articles", requireAuth, requirePermission("manage_articles"), (req, res) => {
    const db = getDb();
    const { title, category_id, excerpt, content, featured_image, status, tags, seo_title, meta_description, published_at } = req.body;
    if (!title || !content) {
      res.status(400).json({ error: "Judul dan isi artikel wajib diisi." });
      return;
    }
    const cat = db.article_categories.find((c) => c.id === Number(category_id)) || db.article_categories[0];
    const now = (/* @__PURE__ */ new Date()).toISOString();
    const baseSlug = slugify(String(title));
    const slug = db.articles.some((a) => a.slug === baseSlug) ? `${baseSlug}-${Date.now()}` : baseSlug;
    const article = {
      id: nextId(db.articles),
      category_id: cat.id,
      category_name: cat.name,
      title: String(title).trim(),
      slug,
      excerpt: String(excerpt || "").trim(),
      content: String(content),
      featured_image: String(featured_image || "/src/assets/images/hero_raja_ampat_1796791820892.jpg"),
      author_name: req.authUser.name,
      tags: Array.isArray(tags) ? tags : [],
      status: status || "draft",
      published_at: published_at || now,
      seo_title: String(seo_title || title).trim(),
      meta_description: String(meta_description || excerpt || "").trim(),
      created_at: now,
      updated_at: now,
      deleted_at: null
    };
    db.articles.unshift(article);
    saveDb(db);
    scheduleAutoTranslateAllLocales();
    res.status(201).json({ article });
  });
  app.put("/api/admin/articles/:id", requireAuth, requirePermission("manage_articles"), (req, res) => {
    const id = Number(req.params.id);
    const db = getDb();
    const idx = db.articles.findIndex((a) => a.id === id && !a.deleted_at);
    if (idx === -1) {
      res.status(404).json({ error: "Artikel tidak ditemukan." });
      return;
    }
    const catId = Number(req.body.category_id ?? db.articles[idx].category_id);
    const cat = db.article_categories.find((c) => c.id === catId);
    db.articles[idx] = clearEntityTranslations({
      ...db.articles[idx],
      ...req.body,
      id,
      category_id: catId,
      category_name: cat?.name ?? db.articles[idx].category_name,
      updated_at: (/* @__PURE__ */ new Date()).toISOString()
    });
    saveDb(db);
    scheduleAutoTranslateAllLocales();
    res.json({ article: db.articles[idx] });
  });
  app.delete("/api/admin/articles/:id", requireAuth, requirePermission("manage_articles"), (req, res) => {
    const id = Number(req.params.id);
    const db = getDb();
    const item = db.articles.find((a) => a.id === id && !a.deleted_at);
    if (!item) {
      res.status(404).json({ error: "Artikel tidak ditemukan." });
      return;
    }
    item.deleted_at = (/* @__PURE__ */ new Date()).toISOString();
    saveDb(db);
    res.json({ ok: true });
  });
  app.get("/api/admin/team", requireAuth, requirePermission("manage_team"), (_req, res) => {
    const db = getDb();
    res.json({ team: db.team_members.sort((a, b) => a.sort_order - b.sort_order) });
  });
  app.post("/api/admin/team", requireAuth, requirePermission("manage_team"), (req, res) => {
    const db = getDb();
    const { name, role_title, bio, photo, instagram, facebook, linkedin, whatsapp, sort_order, is_active } = req.body;
    if (!name || !role_title) {
      res.status(400).json({ error: "Nama dan jabatan anggota tim wajib diisi." });
      return;
    }
    const now = (/* @__PURE__ */ new Date()).toISOString();
    const member = {
      id: nextId(db.team_members),
      name: String(name).trim(),
      role_title: String(role_title).trim(),
      bio: String(bio || "").trim(),
      photo: String(photo || "/src/assets/images/team_papua_field_1796791822819.jpg"),
      instagram: String(instagram || ""),
      facebook: String(facebook || ""),
      linkedin: String(linkedin || ""),
      whatsapp: String(whatsapp || ""),
      sort_order: Number(sort_order || db.team_members.length + 1),
      is_active: is_active !== false,
      created_at: now,
      updated_at: now
    };
    db.team_members.push(member);
    saveDb(db);
    scheduleAutoTranslateAllLocales();
    res.status(201).json({ member });
  });
  app.put("/api/admin/team/:id", requireAuth, requirePermission("manage_team"), (req, res) => {
    const id = Number(req.params.id);
    const db = getDb();
    const idx = db.team_members.findIndex((m) => m.id === id);
    if (idx === -1) {
      res.status(404).json({ error: "Anggota tim tidak ditemukan." });
      return;
    }
    db.team_members[idx] = clearEntityTranslations({
      ...db.team_members[idx],
      ...req.body,
      id,
      updated_at: (/* @__PURE__ */ new Date()).toISOString()
    });
    saveDb(db);
    scheduleAutoTranslateAllLocales();
    res.json({ member: db.team_members[idx] });
  });
  app.delete("/api/admin/team/:id", requireAuth, requirePermission("manage_team"), (req, res) => {
    const id = Number(req.params.id);
    const db = getDb();
    db.team_members = db.team_members.filter((m) => m.id !== id);
    saveDb(db);
    res.json({ ok: true });
  });
  app.get("/api/admin/galleries", requireAuth, requirePermission("manage_galleries"), (_req, res) => {
    res.json({ galleries: getDb().galleries });
  });
  app.post("/api/admin/galleries", requireAuth, requirePermission("manage_galleries"), (req, res) => {
    const db = getDb();
    const now = (/* @__PURE__ */ new Date()).toISOString();
    const item = {
      id: nextId(db.galleries),
      title: String(req.body.title || "Dokumentasi Raja Ampat").trim(),
      location: String(req.body.location || "Raja Ampat").trim(),
      caption: String(req.body.caption || "").trim(),
      image_url: String(req.body.image_url || "/src/assets/images/hero_raja_ampat_1796791820892.jpg"),
      sort_order: Number(req.body.sort_order || db.galleries.length + 1),
      is_active: true,
      created_at: now,
      updated_at: now
    };
    db.galleries.push(item);
    saveDb(db);
    scheduleAutoTranslateAllLocales();
    res.status(201).json({ gallery: item });
  });
  app.delete("/api/admin/galleries/:id", requireAuth, requirePermission("manage_galleries"), (req, res) => {
    const id = Number(req.params.id);
    const db = getDb();
    db.galleries = db.galleries.filter((g) => g.id !== id);
    saveDb(db);
    res.json({ ok: true });
  });
  app.get("/api/admin/testimonials", requireAuth, requirePermission("manage_testimonials"), (_req, res) => {
    res.json({ testimonials: getDb().testimonials });
  });
  app.post("/api/admin/testimonials", requireAuth, requirePermission("manage_testimonials"), (req, res) => {
    const db = getDb();
    if (!req.body.consent_verified) {
      res.status(400).json({ error: "Testimoni hanya dapat disimpan jika telah mendapat persetujuan pelanggan." });
      return;
    }
    const now = (/* @__PURE__ */ new Date()).toISOString();
    const rawRating = Number(req.body.rating ?? 5);
    const rating = Number.isFinite(rawRating) ? Math.max(1, Math.min(5, Math.round(rawRating))) : 5;
    const item = {
      id: nextId(db.testimonials),
      guest_name: String(req.body.guest_name || "").trim(),
      origin_country: String(req.body.origin_country || "").trim(),
      service_visited: String(req.body.service_visited || "").trim(),
      rating,
      quote: String(req.body.quote || "").trim(),
      consent_verified: true,
      is_published: req.body.is_published !== false,
      visit_date: String(req.body.visit_date || now.slice(0, 10)),
      created_at: now,
      updated_at: now
    };
    db.testimonials.unshift(item);
    saveDb(db);
    scheduleAutoTranslateAllLocales();
    res.status(201).json({ testimonial: item });
  });
  app.put("/api/admin/testimonials/:id", requireAuth, requirePermission("manage_testimonials"), (req, res) => {
    const id = Number(req.params.id);
    const db = getDb();
    const idx = db.testimonials.findIndex((t) => t.id === id);
    if (idx === -1) {
      res.status(404).json({ error: "Ulasan tidak ditemukan." });
      return;
    }
    const existing = db.testimonials[idx];
    const rawRating = req.body.rating !== void 0 ? Number(req.body.rating) : existing.rating ?? 5;
    const rating = Number.isFinite(rawRating) ? Math.max(1, Math.min(5, Math.round(rawRating))) : 5;
    db.testimonials[idx] = clearEntityTranslations({
      ...existing,
      ...req.body,
      id: existing.id,
      rating,
      updated_at: (/* @__PURE__ */ new Date()).toISOString()
    });
    saveDb(db);
    scheduleAutoTranslateAllLocales();
    res.json({ testimonial: db.testimonials[idx] });
  });
  app.delete("/api/admin/testimonials/:id", requireAuth, requirePermission("manage_testimonials"), (req, res) => {
    const id = Number(req.params.id);
    const db = getDb();
    db.testimonials = db.testimonials.filter((t) => t.id !== id);
    saveDb(db);
    res.json({ ok: true });
  });
  app.get("/api/admin/messages", requireAuth, requirePermission("manage_messages"), (_req, res) => {
    res.json({ messages: getDb().contact_messages });
  });
  app.patch("/api/admin/messages/:id", requireAuth, requirePermission("manage_messages"), (req, res) => {
    const id = Number(req.params.id);
    const db = getDb();
    const msg = db.contact_messages.find((m) => m.id === id);
    if (!msg) {
      res.status(404).json({ error: "Pesan tidak ditemukan." });
      return;
    }
    if (typeof req.body.is_read === "boolean") {
      msg.is_read = req.body.is_read;
    }
    if (typeof req.body.admin_reply_note === "string") {
      const nextReply = req.body.admin_reply_note.trim();
      msg.admin_reply_note = nextReply;
      if (nextReply) {
        msg.replied_by = req.authUser?.name || "Super Admin";
        msg.replied_at = (/* @__PURE__ */ new Date()).toISOString();
        if (typeof req.body.is_read !== "boolean") {
          msg.is_read = true;
        }
        appendLog(db, {
          user_id: req.authUser.id,
          user_name: req.authUser.name,
          user_role: req.authUser.role_slug,
          action: "MESSAGE_REPLIED",
          entity_type: "contact_message",
          entity_id: String(id),
          details: `Membalas pesan kontak dari ${msg.name} (${msg.subject}).`,
          ip_address: req.ip || ""
        });
      }
    }
    msg.updated_at = (/* @__PURE__ */ new Date()).toISOString();
    saveDb(db);
    res.json({ message: msg });
  });
  app.put("/api/admin/messages/:id", requireAuth, requireSuperAdmin, (req, res) => {
    const id = Number(req.params.id);
    const db = getDb();
    const idx = db.contact_messages.findIndex((m) => m.id === id);
    if (idx === -1) {
      res.status(404).json({ error: "Pesan tidak ditemukan." });
      return;
    }
    const check = validateContactMessageEdit(req.body);
    if (!check.valid) {
      res.status(400).json({ error: Object.values(check.errors)[0], errors: check.errors });
      return;
    }
    const existing = db.contact_messages[idx];
    const nextReply = typeof req.body.admin_reply_note === "string" ? req.body.admin_reply_note.trim() : existing.admin_reply_note;
    const replyChanged = nextReply !== (existing.admin_reply_note || "");
    const updated = {
      ...existing,
      name: String(req.body.name).trim(),
      email: String(req.body.email).trim(),
      whatsapp: String(req.body.whatsapp).trim(),
      subject: String(req.body.subject).trim(),
      message: String(req.body.message).trim(),
      is_read: typeof req.body.is_read === "boolean" ? req.body.is_read : existing.is_read,
      admin_reply_note: nextReply,
      replied_by: nextReply && replyChanged ? req.authUser?.name || existing.replied_by : existing.replied_by,
      replied_at: nextReply && replyChanged ? (/* @__PURE__ */ new Date()).toISOString() : existing.replied_at,
      updated_at: (/* @__PURE__ */ new Date()).toISOString()
    };
    db.contact_messages[idx] = updated;
    appendLog(db, {
      user_id: req.authUser.id,
      user_name: req.authUser.name,
      user_role: req.authUser.role_slug,
      action: "MESSAGE_UPDATED",
      entity_type: "contact_message",
      entity_id: String(id),
      details: `Memperbarui pesan kontak dari ${updated.name} (${updated.subject}).`,
      ip_address: req.ip || ""
    });
    saveDb(db);
    res.json({ message: updated });
  });
  app.delete("/api/admin/messages/:id", requireAuth, requireSuperAdmin, (req, res) => {
    const id = Number(req.params.id);
    const db = getDb();
    const idx = db.contact_messages.findIndex((m) => m.id === id);
    if (idx === -1) {
      res.status(404).json({ error: "Pesan tidak ditemukan." });
      return;
    }
    const [removed] = db.contact_messages.splice(idx, 1);
    appendLog(db, {
      user_id: req.authUser.id,
      user_name: req.authUser.name,
      user_role: req.authUser.role_slug,
      action: "MESSAGE_DELETED",
      entity_type: "contact_message",
      entity_id: String(id),
      details: `Menghapus pesan kontak dari ${removed.name} (${removed.subject}).`,
      ip_address: req.ip || ""
    });
    saveDb(db);
    res.json({ ok: true });
  });
  app.put("/api/admin/settings", requireAuth, requirePermission("manage_settings"), (req, res) => {
    const db = getDb();
    db.website_settings = clearEntityTranslations({
      ...db.website_settings,
      ...req.body,
      updated_at: (/* @__PURE__ */ new Date()).toISOString()
    });
    appendLog(db, {
      user_id: req.authUser.id,
      user_name: req.authUser.name,
      action: "SETTINGS_UPDATED",
      entity_type: "website_settings",
      entity_id: "global",
      details: "Memperbarui pengaturan website, identitas, kontak, atau SEO.",
      ip_address: req.ip || ""
    });
    saveDb(db);
    scheduleAutoTranslateAllLocales();
    res.json({ settings: db.website_settings });
  });
  app.put("/api/admin/translations", requireAuth, requirePermission("manage_languages"), (req, res) => {
    const { locale, entries } = req.body;
    const db = getDb();
    db.translations[locale] = {
      ...db.translations[locale] || {},
      ...entries
    };
    saveDb(db);
    res.json({ translations: db.translations });
  });
  app.post("/api/admin/auto-translate-all", requireAuth, requirePermission("manage_languages"), async (req, res) => {
    try {
      const forceReset = Boolean(req.body?.forceReset);
      const updated = await translateAllTargetLocales(forceReset);
      const db = getDb();
      appendLog(db, {
        user_id: req.authUser.id,
        user_name: req.authUser.name,
        action: "AUTO_TRANSLATE_SYNC",
        entity_type: "translations",
        entity_id: "all",
        details: forceReset ? "Sinkronisasi ulang seluruh terjemahan otomatis 6 bahasa dari konten Bahasa Indonesia." : "Menyelaraskan terjemahan otomatis 6 bahasa untuk konten terbaru.",
        ip_address: req.ip || ""
      });
      saveDb(db);
      res.json({ ok: true, updated });
    } catch {
      res.status(500).json({ error: "Gagal menyinkronkan terjemahan otomatis." });
    }
  });
  app.get("/api/admin/users", requireAuth, requireSuperAdmin, (_req, res) => {
    const db = getDb();
    const safeUsers = db.users.map(sanitizeUser);
    res.json({
      users: safeUsers,
      roles: db.roles,
      summary: summarizeRegisteredUsers(safeUsers)
    });
  });
  app.get("/api/admin/users/export/csv", requireAuth, requireSuperAdmin, (_req, res) => {
    const db = getDb();
    const safeUsers = db.users.map(sanitizeUser);
    const headers = [
      "ID User",
      "Nama Lengkap",
      "Email",
      "Role",
      "Status Akun",
      "Login Terakhir",
      "Tanggal Terdaftar"
    ];
    const lines = [
      headers.map(escapeCsvCell).join(","),
      ...safeUsers.map(
        (u) => [
          u.id,
          u.name,
          u.email,
          u.role_slug === "super_admin" ? "Super Admin" : u.role_slug === "admin" ? "Admin Operasional" : u.role_slug === "agent" ? "Agent Travel" : "Guest / Tamu",
          u.is_active ? "Aktif" : "Nonaktif",
          u.last_login_at ? new Date(u.last_login_at).toLocaleString("id-ID") : "Belum pernah login",
          new Date(u.created_at).toLocaleString("id-ID")
        ].map(escapeCsvCell).join(",")
      )
    ];
    res.setHeader("Content-Type", "text/csv; charset=utf-8");
    res.setHeader("Content-Disposition", 'attachment; filename="travelerspapua-users-report.csv"');
    res.send("\uFEFF" + lines.join("\r\n"));
  });
  app.post("/api/admin/users", requireAuth, requireSuperAdmin, (req, res) => {
    const validation = validateNewUserInput({
      name: req.body?.name,
      email: req.body?.email,
      password: req.body?.password,
      role_id: Number(req.body?.role_id)
    });
    if (!validation.valid) {
      const firstErr = Object.values(validation.errors)[0] || "Data user tidak valid.";
      res.status(400).json({ error: firstErr, errors: validation.errors });
      return;
    }
    const db = getDb();
    const { name, email, password, role_id, permissions } = req.body;
    const normalizedEmail = String(email).trim().toLowerCase();
    if (db.users.some((u) => u.email.toLowerCase() === normalizedEmail)) {
      res.status(400).json({ error: "Email sudah terdaftar." });
      return;
    }
    const role = db.roles.find((r) => r.id === Number(role_id));
    if (!role) {
      res.status(400).json({ error: "Role tidak ditemukan." });
      return;
    }
    const now = (/* @__PURE__ */ new Date()).toISOString();
    const user = {
      id: nextId(db.users),
      name: String(name).trim(),
      email: normalizedEmail,
      role_id: role.id,
      role_slug: role.slug,
      permissions: Array.isArray(permissions) ? permissions : role.permissions,
      is_active: true,
      password_hash: hashPassword(String(password)),
      created_at: now,
      updated_at: now
    };
    db.users.push(user);
    appendLog(db, {
      user_id: req.authUser.id,
      user_name: req.authUser.name,
      action: "ADMIN_CREATED",
      entity_type: "user",
      entity_id: String(user.id),
      details: `Membuat akun ${user.email} (${role.name}).`,
      ip_address: req.ip || ""
    });
    saveDb(db);
    res.status(201).json({ user: sanitizeUser(user) });
  });
  app.patch("/api/admin/users/:id", requireAuth, requireSuperAdmin, (req, res) => {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      res.status(400).json({ error: "ID user tidak valid." });
      return;
    }
    const db = getDb();
    const user = db.users.find((u) => u.id === id);
    if (!user) {
      res.status(404).json({ error: "User tidak ditemukan." });
      return;
    }
    if (typeof req.body?.is_active === "boolean") {
      if (!req.body.is_active && user.id === req.authUser.id) {
        res.status(400).json({ error: "Tidak dapat menonaktifkan akun yang sedang Anda gunakan." });
        return;
      }
      if (!req.body.is_active && user.role_slug === "super_admin") {
        const otherActive = db.users.filter((u) => u.role_slug === "super_admin" && u.is_active && u.id !== user.id);
        if (otherActive.length === 0) {
          res.status(400).json({ error: "Minimal harus tersisa satu Super Admin aktif." });
          return;
        }
      }
      user.is_active = req.body.is_active;
      if (!user.is_active) {
        destroyUserSessions(user.id);
      }
    }
    user.updated_at = (/* @__PURE__ */ new Date()).toISOString();
    appendLog(db, {
      user_id: req.authUser.id,
      user_name: req.authUser.name,
      action: "USER_STATUS_UPDATED",
      entity_type: "user",
      entity_id: String(user.id),
      details: `Memperbarui status ${user.email} menjadi ${user.is_active ? "Aktif" : "Nonaktif"}.`,
      ip_address: req.ip || ""
    });
    saveDb(db);
    res.json({ user: sanitizeUser(user) });
  });
  app.delete("/api/admin/users/:id", requireAuth, requireSuperAdmin, (req, res) => {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      res.status(400).json({ error: "ID user tidak valid." });
      return;
    }
    const db = getDb();
    const check = canDeleteUser(db.users, id, req.authUser.id);
    if (!check.allowed) {
      res.status(400).json({ error: check.reason || "User tidak dapat dihapus." });
      return;
    }
    const target = db.users.find((u) => u.id === id);
    db.users = db.users.filter((u) => u.id !== id);
    destroyUserSessions(id);
    appendLog(db, {
      user_id: req.authUser.id,
      user_name: req.authUser.name,
      action: "USER_DELETED",
      entity_type: "user",
      entity_id: String(id),
      details: `Menghapus akun user ${target.email} (${target.name}).`,
      ip_address: req.ip || ""
    });
    saveDb(db);
    res.json({ ok: true, deleted_id: id });
  });
  app.put("/api/admin/roles/:id/permissions", requireAuth, requireSuperAdmin, (req, res) => {
    const id = Number(req.params.id);
    const db = getDb();
    const role = db.roles.find((r) => r.id === id);
    if (!role || role.slug === "super_admin") {
      res.status(400).json({ error: "Role tidak dapat diubah." });
      return;
    }
    role.permissions = Array.isArray(req.body.permissions) ? req.body.permissions : role.permissions;
    role.updated_at = (/* @__PURE__ */ new Date()).toISOString();
    for (const u of db.users) {
      if (u.role_id === role.id) {
        u.permissions = role.permissions;
      }
    }
    saveDb(db);
    res.json({ role });
  });
  app.get("/api/admin/logs", requireAuth, requireSuperAdmin, (_req, res) => {
    res.json({ logs: getDb().activity_logs.slice(0, 150) });
  });
  app.get("/api/admin/backup", requireAuth, requireSuperAdmin, (_req, res) => {
    const db = getDb();
    const safeBackup = {
      ...db,
      users: db.users.map(sanitizeUser)
    };
    res.setHeader("Content-Type", "application/json");
    res.setHeader("Content-Disposition", 'attachment; filename="travelerspapua-backup.json"');
    res.send(JSON.stringify(safeBackup, null, 2));
  });
  app.get("/api/admin/cpanel-blueprint", requireAuth, (_req, res) => {
    res.json({
      mysql_schema_sql: MYSQL_SCHEMA_SQL,
      laravel_mvc_blueprint: LARAVEL_MVC_BLUEPRINT,
      cpanel_guide: CPANEL_DEPLOYMENT_GUIDE
    });
  });
  app.get("/robots.txt", (req, res) => {
    const base = `${req.protocol}://${req.get("host")}`;
    res.type("text/plain").send(`User-agent: *
Allow: /
Disallow: /admin
Sitemap: ${base}/sitemap.xml
`);
  });
  app.get("/sitemap.xml", (req, res) => {
    const db = getDb();
    const base = `${req.protocol}://${req.get("host")}`;
    const staticRoutes = ["/", "/jelajah", "/tentang-kami", "/berita", "/kontak"];
    const serviceUrls = db.services.filter((s) => !s.deleted_at && s.is_published).map((s) => `/jelajah/${s.slug}`);
    const articleUrls = db.articles.filter((a) => !a.deleted_at && a.status === "published").map((a) => `/berita/${a.slug}`);
    const allUrls = [...staticRoutes, ...serviceUrls, ...articleUrls];
    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allUrls.map((u) => `  <url><loc>${base}${u}</loc><changefreq>weekly</changefreq></url>`).join("\n")}
</urlset>`;
    res.type("application/xml").send(xml);
  });
  app.use("/api", (_req, res) => {
    res.status(404).json({ error: "Endpoint API tidak ditemukan." });
  });
  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa"
    });
    app.use(vite.middlewares);
  } else {
    const distDir = import_node_path3.default.resolve(APP_ROOT2, "dist");
    app.use(import_express.default.static(distDir));
    app.get("*", (_req, res) => {
      res.sendFile(import_node_path3.default.join(distDir, "index.html"));
    });
  }
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Travelerspapua server listening on port ${PORT}`);
  });
}
startServer();
