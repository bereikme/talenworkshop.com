/* ==========================================================================
   i18n.js — language dictionary + switcher, mobile navigation
   --------------------------------------------------------------------------
   No dependencies, no cookies, no tracking. The chosen language is kept in
   localStorage under "forge-lang" (a functional preference only).

   Markup contract:
     data-i18n="key"             -> replaces textContent
     data-i18n-html="key"        -> replaces innerHTML (for <strong> inside copy)
     data-i18n-attr="attr:key"   -> sets an attribute; several pairs separated
                                    by ";" e.g. "content:meta.home.desc"
   ========================================================================== */

(function () {
  "use strict";

  var DEFAULT_LANG = "en";          /* English is the default language        */
  var STORAGE_KEY = "forge-lang";
  var SUPPORTED = ["en", "nl"];

  /* ======================================================================
     DICTIONARY
     ====================================================================== */

  var DICT = {

    /* ====================== ENGLISH ==================================== */
    en: {
      /* -- shared ------------------------------------------------------- */
      "common.skip": "Skip to content",
      "common.brandSub": "Staphorst Historical Forge",
      "common.menu": "Menu",
      "common.navLabel": "Main navigation",
      "common.langLabel": "Language",
      "common.footer": "\u00A9 2026 [Forge Name] \u2014 Staphorst, The Netherlands. Handcrafted historical arms, shields, and longbows.",

      "nav.home": "Home",
      "nav.products": "Craft & Pricing",
      "nav.forge": "The Forge",
      "nav.care": "Care & Warranty",
      "nav.legal": "Legal & Shipping",
      "nav.inquire": "Inquire",

      /* -- page metadata ------------------------------------------------ */
      "meta.home.title": "[Forge Name] \u2014 Historical Arms, Shields & Longbows | Staphorst",
      "meta.home.desc": "Custom Viking Age and Medieval longbows, shields, spears and swords, forged and tillered by hand in Staphorst, the Netherlands.",
      "meta.products.title": "Craft & Pricing \u2014 [Forge Name]",
      "meta.products.desc": "Indicative starting prices and lead times for handmade longbows, shields, spears and swords.",
      "meta.forge.title": "The Forge \u2014 [Forge Name]",
      "meta.forge.desc": "The workshop in Staphorst: forging, heat treatment, bow tillering and the historical sources behind each piece.",
      "meta.care.title": "Care & Warranty \u2014 [Forge Name]",
      "meta.care.desc": "What the warranty covers, how to maintain steel, bows and shields, and how to arrange a repair.",
      "meta.legal.title": "Legal, Safety & Shipping \u2014 [Forge Name]",
      "meta.legal.desc": "Age verification by UPS at the door, import responsibility, shipping and pickup in Staphorst.",
      "meta.inquire.title": "Request a Commission \u2014 [Forge Name]",
      "meta.inquire.desc": "Send the details of your commission: era, dimensions and intended use.",

      /* -- home --------------------------------------------------------- */
      "home.hero.eyebrow": "Staphorst, the Netherlands",
      "home.hero.title": "Historical Iron & Wood, Built to Endure.",
      "home.hero.sub": "Custom Viking Age and Medieval longbows, shields, spears, and swords. Forged and tillered by hand in Staphorst, Netherlands.",
      "home.cta.primary": "Request a Commission",
      "home.cta.secondary": "View Craft & Prices",

      "home.cats.eyebrow": "The craft",
      "home.cats.heading": "What we make",
      "home.cats.intro": "Four disciplines, one workshop. Every piece is made to order for a stated era, a stated use, and the person who will carry it.",
      "home.cats.link": "View details",

      "home.cat.bows.title": "Longbows",
      "home.cat.bows.text": "Historically inspired profiles, tillered to your draw length and weight.",
      "home.cat.shields.title": "Shields",
      "home.cat.shields.text": "Constructed for weight, balance, and authenticity\u2014finished with rawhide or linen.",
      "home.cat.spears.title": "Spears",
      "home.cat.spears.text": "Socketed historical heads, hand-forged for reenactment, collection, or display.",
      "home.cat.swords.title": "Swords",
      "home.cat.swords.text": "Viking Age through late Medieval geometry, properly balanced and heat-treated.",

      "home.steps.eyebrow": "Process",
      "home.steps.heading": "How commissioning works",
      "home.steps.intro": "From first message to insured delivery, the route is the same for every commission.",
      "home.step1.title": "Inquiry",
      "home.step1.text": "Share your idea, era, dimensions, and intended use.",
      "home.step2.title": "Quote & Slot",
      "home.step2.text": "Receive a final quote including lead time and shipping.",
      "home.step3.title": "50% Deposit",
      "home.step3.text": "A 50% upfront deposit secures your place in the forge schedule.",
      "home.step4.title": "Build",
      "home.step4.text": "Your piece is forged, ground, or tillered in Staphorst.",
      "home.step5.title": "Balance & Delivery",
      "home.step5.text": "Remaining 50% due upon completion prior to insured UPS shipping or pickup.",

      "home.band.heading": "Have a piece in mind?",
      "home.band.text": "Describe the era, the dimensions, and what it is for. You will receive a quote with a lead time and a slot in the schedule.",

      /* -- products ----------------------------------------------------- */
      "products.eyebrow": "Craft & pricing",
      "products.heading": "Craft, indicative prices & lead times",
      "products.intro": "Everything below is made to order. Dimensions, draw weight, era, and finish are set per commission.",
      "products.waitlist.label": "Waitlist",
      "products.waitlist.text": "Current waitlist indication: 4\u20136 weeks before new commission slots open.",
      "products.disclaimer": "All prices listed below are indicative starting prices and subject to a final custom quote.",
      "products.label.price": "Indicative price",
      "products.label.lead": "Lead time",
      "products.photo": "[Photo placeholder \u2014 coming soon]",

      "products.bows.title": "Longbows",
      "products.bows.price": "From \u20AC280",
      "products.bows.lead": "8\u201314 weeks (arrows: 2\u20134 weeks)",
      "products.bows.intro": "Staves are selected per bow and tillered to the draw length and draw weight you specify.",
      "products.bows.s1.title": "Viking Age Flatbow / Holmegaard-inspired",
      "products.bows.s1.text": "Broad limbs, fast recovery, suited for historical shooting.",
      "products.bows.s2.title": "Medieval English Longbow (D-section)",
      "products.bows.s2.text": "Traditional heavy profile tillered to your requested draw weight.",
      "products.bows.s3.title": "Custom Matched Arrows",
      "products.bows.s3.text": "Hand-fletched wooden shafts matched to bow spine and historical point styles.",

      "products.shields.title": "Shields",
      "products.shields.price": "From \u20AC220",
      "products.shields.lead": "6\u201310 weeks",
      "products.shields.text": "Plank-built or laminated wooden cores tailored to your historical era\u2014center-grip round shields for the Viking Age, kite or heater shields for Medieval periods. Finished with rawhide rimming, linen facing, and hand-forged bosses where applicable.",

      "products.spears.title": "Spears",
      "products.spears.price": "From \u20AC160 (head only or mounted)",
      "products.spears.lead": "4\u20138 weeks",
      "products.spears.text": "Hand-forged socketed spearheads based on archaeological finds. Available blunt for controlled reenactment use or sharp for historical collection. Shafts are supplied locally or by arrangement due to shipping length.",

      "products.swords.title": "Swords",
      "products.swords.price": "From \u20AC650",
      "products.swords.lead": "12\u201320 weeks",
      "products.swords.text": "Period-accurate single-handed Viking Age swords, arming swords, and late Medieval blades. Focused on distal taper, point of balance, heat treatment, and solid hilt assembly rather than wall-hanger aesthetics.",

      "products.film.heading": "Film & Fantasy Requests",
      "products.film.text": "Requests inspired by film, television, or fantasy settings can sometimes be accommodated if the underlying geometry remains historically plausible and structurally sound. Unrealistic, oversized, or purely fictional constructions are declined.",

      /* -- forge -------------------------------------------------------- */
      "forge.eyebrow": "The workshop",
      "forge.heading": "The Forge",
      "forge.intro": "A record of the workshop in Staphorst is being put together. The sections below are reserved for photography, video, and notes from the bench.",
      "forge.photo": "[Photo / Video placeholder \u2014 coming soon]",
      "forge.s1.title": "The Workshop (Staphorst)",
      "forge.s1.text": "Space reserved for an overview of the forge, anvil setup, and working environment.",
      "forge.s2.title": "Forging & Heat Treatment",
      "forge.s2.text": "Space reserved for step-by-step documentation of shaping steel, normalizing, quenching, and tempering.",
      "forge.s3.title": "Bow Tillering",
      "forge.s3.text": "Space reserved for stave selection, floor tillering, and final string balance.",
      "forge.s4.title": "Historical Sources",
      "forge.s4.text": "Space reserved for reference books, museum finds, and period reconstructions.",

      /* -- warranty & care ---------------------------------------------- */
      "care.eyebrow": "Ownership",
      "care.heading": "Warranty, Care & Repair",
      "care.wear.heading": "Normal Use vs. Wear & Tear",
      "care.wear.text": "Every piece is built to function within its intended historical role. However, wood, rawhide, bowstrings, leather, and steel are natural materials that experience wear through use. Structural manufacturing defects are covered under warranty; normal wear, battle nicks on shields, string replacement, surface rust from neglect, or misuse (such as dry-firing a bow or striking metal edges intentionally) are excluded.",
      "care.maint.heading": "Maintenance Guidelines",
      "care.maint.steel.term": "Steel (Swords & Spears)",
      "care.maint.steel.text": "Keep dry; wipe with a thin film of neutral oil (e.g., Ballistol or mineral oil) after handling.",
      "care.maint.bows.term": "Longbows",
      "care.maint.bows.text": "Never dry-fire. Unstring after shooting. Store horizontally in a stable, non-heated room away from direct radiators or dampness.",
      "care.maint.shields.term": "Shields",
      "care.maint.shields.text": "Store upright or flat in dry air; oil rawhide edges occasionally to prevent brittleness.",
      "care.repair.heading": "Repair & Restoration Service",
      "care.repair.text": "Damage from active use happens. Send clear photos via email or WhatsApp to discuss repair, re-hilting, rimming replacement, or refurbishment options.",
      "care.repair.email": "Send photos by email",
      "care.repair.whatsapp": "Message on WhatsApp",

      /* -- legal -------------------------------------------------------- */
      "legal.eyebrow": "Before you order",
      "legal.heading": "Legal, Safety & Shipping",
      "legal.age.heading": "18+ Age Requirement & UPS Door Verification",
      "legal.age.text": "All swords, spears, and bladed items are sold exclusively to adults aged <strong>18 years or older</strong>. <strong>Age verification is carried out directly by UPS at the door</strong> upon delivery (Adult Signature Required with valid ID).",
      "legal.refund.heading": "Strict No-Refund Policy for Age Fraud",
      "legal.refund.text": "If age details are falsified during the inquiry or order process, or if UPS cannot complete delivery due to failing age verification, <strong>no refund will be issued</strong>.",
      "legal.import.heading": "International Import & Weapons Laws",
      "legal.import.text": "We ship internationally. However, laws regarding swords, spears, and bows vary widely by country and state. It is strictly the buyer's responsibility to verify and comply with all local import regulations before placing an order. We cannot be held liable for items delayed, seized, or returned by customs.",
      "legal.shipping.heading": "Shipping & Pickup",
      "legal.shipping.text": "Shipping costs are calculated in the final quote based on package length, weight, and destination (insured UPS transport in protective packaging). Pickup by appointment in Staphorst, Netherlands is also available.",

      /* -- inquire ------------------------------------------------------ */
      "inquire.eyebrow": "Commission",
      "inquire.heading": "Custom Commission Inquiry",
      "inquire.intro": "Tell us what you need made. The more precise the era, the dimensions, and the intended use, the faster a firm quote can follow.",
      "inquire.form.name": "Name",
      "inquire.form.email": "Email",
      "inquire.form.country": "Country",
      "inquire.form.category": "Product Category",
      "inquire.form.details": "Project Details & Dimensions",
      "inquire.form.details.ph": "Era, draw weight and draw length, shield diameter, blade length, intended use (reenactment, shooting, collection)\u2026",
      "inquire.form.refs": "Reference Links",
      "inquire.form.refs.ph": "Links to museum finds, drawings or photos (optional)",
      "inquire.form.opt.bow": "Longbow",
      "inquire.form.opt.shield": "Shield",
      "inquire.form.opt.spear": "Spear",
      "inquire.form.opt.sword": "Sword",
      "inquire.form.opt.other": "Arrows / Other",
      "inquire.form.opt.choose": "Choose a category\u2026",
      "inquire.form.note": "Shipping costs are calculated in the final quote. Custom commissions require a <strong>50% upfront deposit</strong> upon quote approval, with the remaining <strong>50% due upon completion</strong> before shipping.",
      "inquire.form.check1": "I confirm that I am 18 years or older, understand that UPS will verify my age at the door, and acknowledge that no refund is issued if age information is falsified.",
      "inquire.form.check2": "I confirm that I am solely responsible for complying with local weapons and import laws in my country.",
      "inquire.form.submit": "Send Inquiry",
      "inquire.form.required": "Fields marked with * are required.",
      "inquire.form.optional": "optional",
      "inquire.form.mailnote": "Sending opens your own email program with the inquiry filled in. Nothing is stored on this website.",
      "inquire.form.mailsubject": "Commission inquiry",
      "inquire.form.sent.title": "Did your email program not open?",
      "inquire.form.sent.text": "Copy the text below and send it to the address beside this form.",
      "inquire.form.copy": "Copy text",
      "inquire.form.copied": "Copied",
      "inquire.aside.legal.text": "Bladed items are delivered with an adult signature and an ID check by UPS. Import rules remain the responsibility of the buyer.",
      "inquire.wa.heading": "Quick Question or Reference Photo?",
      "inquire.wa.text": "For a quick check, sketch, or validation before submitting a formal inquiry, you can reach us directly on WhatsApp.",
      "inquire.wa.button": "Message on WhatsApp",
      "inquire.mail.heading": "Prefer plain email?",
      "inquire.mail.text": "Write directly and attach your drawings or reference photos."
    },

    /* ====================== NEDERLANDS ================================= */
    nl: {
      /* -- gedeeld ------------------------------------------------------ */
      "common.skip": "Naar de inhoud",
      "common.brandSub": "Staphorst Historical Forge",
      "common.menu": "Menu",
      "common.navLabel": "Hoofdnavigatie",
      "common.langLabel": "Taal",
      "common.footer": "\u00A9 2026 [Forge Name] \u2014 Staphorst, Nederland. Handgemaakte historische wapens, schilden en langbogen.",

      "nav.home": "Home",
      "nav.products": "Aanbod & prijzen",
      "nav.forge": "De smederij",
      "nav.care": "Onderhoud & garantie",
      "nav.legal": "Juridisch & verzending",
      "nav.inquire": "Aanvraag",

      /* -- paginametadata ----------------------------------------------- */
      "meta.home.title": "[Forge Name] \u2014 Historische wapens, schilden & langbogen | Staphorst",
      "meta.home.desc": "Op maat gemaakte langbogen, schilden, speren en zwaarden uit de Vikingtijd tot de Middeleeuwen, met de hand gesmeed en getillerd in Staphorst.",
      "meta.products.title": "Aanbod & prijzen \u2014 [Forge Name]",
      "meta.products.desc": "Richtprijzen en levertijden voor handgemaakte langbogen, schilden, speren en zwaarden.",
      "meta.forge.title": "De smederij \u2014 [Forge Name]",
      "meta.forge.desc": "De werkplaats in Staphorst: smeden, warmtebehandeling, tilleren en de historische bronnen achter elk stuk.",
      "meta.care.title": "Onderhoud & garantie \u2014 [Forge Name]",
      "meta.care.desc": "Wat de garantie dekt, hoe je staal, bogen en schilden onderhoudt en hoe je een reparatie regelt.",
      "meta.legal.title": "Juridisch, veiligheid & verzending \u2014 [Forge Name]",
      "meta.legal.desc": "Leeftijdscontrole door UPS aan de deur, importverantwoordelijkheid, verzending en afhalen in Staphorst.",
      "meta.inquire.title": "Offerte aanvragen \u2014 [Forge Name]",
      "meta.inquire.desc": "Stuur de details van je opdracht door: periode, afmetingen en beoogd gebruik.",

      /* -- home --------------------------------------------------------- */
      "home.hero.eyebrow": "Staphorst, Nederland",
      "home.hero.title": "Historisch ijzer & hout, gebouwd om te blijven.",
      "home.hero.sub": "Op maat gemaakte langbogen, schilden, speren en zwaarden uit de Vikingtijd tot de Middeleeuwen. Met de hand gesmeed en getillerd in Staphorst.",
      "home.cta.primary": "Vraag een offerte aan",
      "home.cta.secondary": "Bekijk aanbod & prijzen",

      "home.cats.eyebrow": "Het vakwerk",
      "home.cats.heading": "Wat wij maken",
      "home.cats.intro": "Vier disciplines, \u00E9\u00E9n werkplaats. Elk stuk wordt op bestelling gemaakt voor een vastgelegde periode, een vastgelegd gebruik en degene die het draagt.",
      "home.cats.link": "Bekijk details",

      "home.cat.bows.title": "Langbogen",
      "home.cat.bows.text": "Historisch ge\u00EFnspireerde profielen, getillerd op jouw treklengte en trekgewicht.",
      "home.cat.shields.title": "Schilden",
      "home.cat.shields.text": "Gebouwd voor gewicht, balans en authenticiteit\u2014afgewerkt met perkament of linnen.",
      "home.cat.spears.title": "Speren",
      "home.cat.spears.text": "Handgesmede historisch gevormde speerpunten voor reenactment, collectie of display.",
      "home.cat.swords.title": "Zwaarden",
      "home.cat.swords.text": "Geometrie van de Vikingtijd tot de late Middeleeuwen, correct gebalanceerd en gehard.",

      "home.steps.eyebrow": "Werkwijze",
      "home.steps.heading": "Hoe een opdracht verloopt",
      "home.steps.intro": "Van eerste bericht tot verzekerde levering volgt elke opdracht dezelfde route.",
      "home.step1.title": "Aanvraag",
      "home.step1.text": "Deel je idee, de periode, de afmetingen en het beoogde gebruik.",
      "home.step2.title": "Offerte & planning",
      "home.step2.text": "Je ontvangt een definitieve offerte inclusief levertijd en verzending.",
      "home.step3.title": "50% aanbetaling",
      "home.step3.text": "Een aanbetaling van 50% reserveert je plek in de werkplaatsplanning.",
      "home.step4.title": "Vervaardiging",
      "home.step4.text": "Je stuk wordt in Staphorst gesmeed, geslepen of getillerd.",
      "home.step5.title": "Restant & levering",
      "home.step5.text": "De resterende 50% wordt voldaan bij gereedmelding, v\u00F3\u00F3r verzekerd UPS-transport of afhalen.",

      "home.band.heading": "Heb je een stuk in gedachten?",
      "home.band.text": "Beschrijf de periode, de afmetingen en waarvoor het bedoeld is. Je krijgt een offerte met levertijd en een plek in de planning.",

      /* -- aanbod ------------------------------------------------------- */
      "products.eyebrow": "Aanbod & prijzen",
      "products.heading": "Aanbod, richtprijzen & levertijden",
      "products.intro": "Alles hieronder wordt op bestelling gemaakt. Afmetingen, trekgewicht, periode en afwerking worden per opdracht bepaald.",
      "products.waitlist.label": "Wachtlijst",
      "products.waitlist.text": "Actuele wachtlijstindicatie: 4\u20136 weken voordat nieuwe maatwerkplekken starten.",
      "products.disclaimer": "Alle onderstaande prijzen zijn richtprijzen (\u201Cvanaf\u201D) en onder voorbehoud van een definitieve offerte.",
      "products.label.price": "Richtprijs",
      "products.label.lead": "Levertijd",
      "products.photo": "[Fotoplaatshouder \u2014 binnenkort]",

      "products.bows.title": "Langbogen",
      "products.bows.price": "Vanaf \u20AC280",
      "products.bows.lead": "8\u201314 weken (pijlen: 2\u20134 weken)",
      "products.bows.intro": "Per boog wordt een staf uitgezocht en getillerd op de treklengte en het trekgewicht die jij opgeeft.",
      "products.bows.s1.title": "Vikingtijd-flatbow / Holmegaard-ge\u00EFnspireerd",
      "products.bows.s1.text": "Brede bladen, snel herstel, geschikt voor historisch schieten.",
      "products.bows.s2.title": "Middeleeuwse Engelse langboog (D-profiel)",
      "products.bows.s2.text": "Traditioneel zwaar profiel, getillerd op het door jou gevraagde trekgewicht.",
      "products.bows.s3.title": "Bijpassende pijlen op maat",
      "products.bows.s3.text": "Handgevederde houten schachten, afgestemd op de spine van de boog, met historische puntvormen.",

      "products.shields.title": "Schilden",
      "products.shields.price": "Vanaf \u20AC220",
      "products.shields.lead": "6\u201310 weken",
      "products.shields.text": "Houten kernen van planken of laminaat, afgestemd op jouw historische periode\u2014ronde schilden met centrale greep voor de Vikingtijd, kite- of heaterschilden voor de middeleeuwen. Afgewerkt met een perkamenten rand, linnen bespanning en waar van toepassing een handgesmede schildknop.",

      "products.spears.title": "Speren",
      "products.spears.price": "Vanaf \u20AC160 (alleen punt of gemonteerd)",
      "products.spears.lead": "4\u20138 weken",
      "products.spears.text": "Handgesmede speerpunten met schachtkoker, gebaseerd op archeologische vondsten. Leverbaar bot voor gecontroleerd reenactmentgebruik of scherp voor de collectie. Schachten worden lokaal geleverd of in overleg, vanwege de lengte bij verzending.",

      "products.swords.title": "Zwaarden",
      "products.swords.price": "Vanaf \u20AC650",
      "products.swords.lead": "12\u201320 weken",
      "products.swords.text": "Periodegetrouwe eenhandige zwaarden uit de Vikingtijd, arming swords en laatmiddeleeuwse klingen. De nadruk ligt op distale taps, balanspunt, warmtebehandeling en een degelijk samengesteld gevest\u2014geen muurdecoratie.",

      "products.film.heading": "Film- en fantasy-verzoeken",
      "products.film.text": "Verzoeken ge\u00EFnspireerd op film, series of fantasy zijn soms mogelijk, mits de constructie historisch geloofwaardig en technisch deugdelijk blijft. Onrealistische of zuiver fictieve constructies worden afgewezen.",

      /* -- smederij ----------------------------------------------------- */
      "forge.eyebrow": "De werkplaats",
      "forge.heading": "De smederij",
      "forge.intro": "Er wordt een beeldverslag van de werkplaats in Staphorst samengesteld. De secties hieronder zijn gereserveerd voor foto\u2019s, video en aantekeningen uit de werkplaats.",
      "forge.photo": "[Foto-/videoplaatshouder \u2014 binnenkort]",
      "forge.s1.title": "De werkplaats (Staphorst)",
      "forge.s1.text": "Ruimte gereserveerd voor een overzicht van de smederij, de aambeeldopstelling en de werkomgeving.",
      "forge.s2.title": "Smeden & warmtebehandeling",
      "forge.s2.text": "Ruimte gereserveerd voor documentatie stap voor stap: staal vormen, normaliseren, harden en ontlaten.",
      "forge.s3.title": "Bogen tilleren",
      "forge.s3.text": "Ruimte gereserveerd voor stafselectie, het voortilleren en de uiteindelijke balans met pees.",
      "forge.s4.title": "Historische bronnen",
      "forge.s4.text": "Ruimte gereserveerd voor naslagwerken, museumvondsten en periodereconstructies.",

      /* -- onderhoud & garantie ----------------------------------------- */
      "care.eyebrow": "Eigendom",
      "care.heading": "Garantie, onderhoud & reparatie",
      "care.wear.heading": "Normaal gebruik versus slijtage",
      "care.wear.text": "Elk stuk wordt gebouwd voor het beoogde historische gebruik. Hout, perkament, pezen, leer en staal zijn echter natuurlijke materialen die door gebruik slijten. Constructiefouten vallen onder de garantie; normale slijtage, impactsporen op schilden, vervanging van pezen, vliegroest door gebrekkig onderhoud en onjuist gebruik (zoals het droog afschieten van een boog) zijn uitgesloten.",
      "care.maint.heading": "Onderhoudsrichtlijnen",
      "care.maint.steel.term": "Staal (zwaarden & speren)",
      "care.maint.steel.text": "Droog houden; breng na gebruik een dun laagje neutrale olie aan (bijvoorbeeld Ballistol of minerale olie).",
      "care.maint.bows.term": "Langbogen",
      "care.maint.bows.text": "Nooit droog afschieten. Na het schieten ontspannen. Liggend bewaren in een stabiele, niet-verwarmde ruimte, niet naast een radiator en niet in het vocht.",
      "care.maint.shields.term": "Schilden",
      "care.maint.shields.text": "Rechtop of plat bewaren in droge lucht; olie de perkamenten randen af en toe in zodat ze niet verbrossen.",
      "care.repair.heading": "Reparatie & restauratie",
      "care.repair.text": "Schade door actief gebruik kan gebeuren. Stuur duidelijke foto\u2019s via e-mail of WhatsApp om reparatie, nieuwe montage of onderhoudsopties te bespreken.",
      "care.repair.email": "Stuur foto\u2019s per e-mail",
      "care.repair.whatsapp": "Stuur een WhatsApp",

      /* -- juridisch ---------------------------------------------------- */
      "legal.eyebrow": "Voor je bestelt",
      "legal.heading": "Juridisch, veiligheid & verzending",
      "legal.age.heading": "18+-vereiste & leeftijdscontrole door UPS aan de deur",
      "legal.age.text": "Alle zwaarden, speren en blanke wapens worden uitsluitend verkocht aan personen van <strong>18 jaar of ouder</strong>. <strong>De leeftijdsvalidatie wordt door UPS aan de deur uitgevoerd</strong> bij aflevering (handtekening voor ontvangst met geldig identiteitsbewijs).",
      "legal.refund.heading": "Geen restitutie bij onjuiste leeftijdsopgave",
      "legal.refund.text": "Indien er tijdens de aanvraag of bestelling wordt gesjoemeld met de opgegeven leeftijd, of indien UPS de levering weigert door het ontbreken van een geldige 18+-verificatie aan de deur, wordt <strong>geen refund verstrekt</strong>.",
      "legal.import.heading": "Internationale import- en wapenwetgeving",
      "legal.import.text": "Wij verzenden internationaal. Wetgeving rondom zwaarden, speren en bogen verschilt echter sterk per land. Het is strikt de verantwoordelijkheid van de koper om vooraf de lokale wapen- en importregels te controleren en na te leven. Wij zijn niet aansprakelijk voor zendingen die door de douane worden vastgehouden, in beslag genomen of teruggestuurd.",
      "legal.shipping.heading": "Verzending & afhalen",
      "legal.shipping.text": "Verzendkosten worden berekend in de definitieve offerte op basis van lengte, gewicht en bestemming (verzekerd UPS-transport in beschermende verpakking). Afhalen op afspraak in Staphorst is eveneens mogelijk.",

      /* -- aanvraag ----------------------------------------------------- */
      "inquire.eyebrow": "Maatwerk",
      "inquire.heading": "Aanvraag voor maatwerk",
      "inquire.intro": "Vertel wat je gemaakt wilt hebben. Hoe preciezer de periode, de afmetingen en het beoogde gebruik, hoe sneller er een vaste offerte volgt.",
      "inquire.form.name": "Naam",
      "inquire.form.email": "E-mail",
      "inquire.form.country": "Land",
      "inquire.form.category": "Productgroep",
      "inquire.form.details": "Omschrijving & afmetingen",
      "inquire.form.details.ph": "Periode, trekgewicht en treklengte, schilddiameter, kling lengte, beoogd gebruik (reenactment, schieten, collectie)\u2026",
      "inquire.form.refs": "Referentielinks",
      "inquire.form.refs.ph": "Links naar museumvondsten, tekeningen of foto\u2019s (optioneel)",
      "inquire.form.opt.bow": "Langboog",
      "inquire.form.opt.shield": "Schild",
      "inquire.form.opt.spear": "Speer",
      "inquire.form.opt.sword": "Zwaard",
      "inquire.form.opt.other": "Pijlen / Anders",
      "inquire.form.opt.choose": "Kies een productgroep\u2026",
      "inquire.form.note": "Verzendkosten worden in de definitieve offerte berekend. Maatwerk vereist een <strong>aanbetaling van 50% vooraf</strong> bij akkoord op de offerte; het restant van <strong>50% wordt voldaan bij gereedmelding</strong> v\u00F3\u00F3r verzending.",
      "inquire.form.check1": "Ik verklaar dat ik 18 jaar of ouder ben, begrijp dat UPS mijn leeftijd aan de deur verifieert en erken dat er geen refund wordt gegeven als er met de leeftijd wordt gesjoemeld.",
      "inquire.form.check2": "Ik verklaar dat ik zelf verantwoordelijk ben voor het naleven van de lokale wapen- en importwetgeving in mijn land.",
      "inquire.form.submit": "Verstuur aanvraag",
      "inquire.form.required": "Velden met * zijn verplicht.",
      "inquire.form.optional": "optioneel",
      "inquire.form.mailnote": "Bij verzenden opent je eigen e-mailprogramma met de aanvraag ingevuld. Er wordt niets op deze website opgeslagen.",
      "inquire.form.mailsubject": "Aanvraag maatwerk",
      "inquire.form.sent.title": "Opende je e-mailprogramma niet?",
      "inquire.form.sent.text": "Kopieer de tekst hieronder en stuur die naar het adres naast dit formulier.",
      "inquire.form.copy": "Kopieer tekst",
      "inquire.form.copied": "Gekopieerd",
      "inquire.aside.legal.text": "Blanke wapens worden geleverd met handtekening en ID-controle door UPS. Importregels blijven de verantwoordelijkheid van de koper.",
      "inquire.wa.heading": "Snelle vraag of referentiefoto?",
      "inquire.wa.text": "Voor een snelle check, schets of validatie voordat je een aanvraag instuurt, kun je direct contact opnemen via WhatsApp.",
      "inquire.wa.button": "Stuur een WhatsApp",
      "inquire.mail.heading": "Liever gewoon e-mail?",
      "inquire.mail.text": "Schrijf direct en voeg je tekeningen of referentiefoto\u2019s toe."
    }
  };

  /* ======================================================================
     ENGINE
     ====================================================================== */

  function translate(lang, key) {
    var table = DICT[lang] || DICT[DEFAULT_LANG];
    if (Object.prototype.hasOwnProperty.call(table, key)) return table[key];
    if (Object.prototype.hasOwnProperty.call(DICT[DEFAULT_LANG], key)) return DICT[DEFAULT_LANG][key];
    return null;
  }

  function applyLanguage(lang) {
    if (SUPPORTED.indexOf(lang) === -1) lang = DEFAULT_LANG;

    document.documentElement.setAttribute("lang", lang);

    /* plain text nodes */
    each("[data-i18n]", function (el) {
      var value = translate(lang, el.getAttribute("data-i18n"));
      if (value !== null) el.textContent = value;
    });

    /* copy that contains inline markup such as <strong> */
    each("[data-i18n-html]", function (el) {
      var value = translate(lang, el.getAttribute("data-i18n-html"));
      if (value !== null) el.innerHTML = value;
    });

    /* attributes: "attr:key" pairs, separated by ";" */
    each("[data-i18n-attr]", function (el) {
      el.getAttribute("data-i18n-attr").split(";").forEach(function (pair) {
        var bits = pair.split(":");
        if (bits.length < 2) return;
        var attr = bits[0].trim();
        var value = translate(lang, bits.slice(1).join(":").trim());
        if (attr && value !== null) el.setAttribute(attr, value);
      });
    });

    /* switcher state */
    each(".lang-btn", function (btn) {
      btn.setAttribute("aria-pressed", btn.getAttribute("data-lang") === lang ? "true" : "false");
    });

    try { window.localStorage.setItem(STORAGE_KEY, lang); } catch (e) { /* storage blocked */ }

    document.dispatchEvent(new CustomEvent("languagechange", { detail: { lang: lang } }));
  }

  function each(selector, fn) {
    Array.prototype.forEach.call(document.querySelectorAll(selector), fn);
  }

  function storedLanguage() {
    try {
      var saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved && SUPPORTED.indexOf(saved) !== -1) return saved;
    } catch (e) { /* storage blocked */ }
    return DEFAULT_LANG;
  }

  /* --- mobile navigation ------------------------------------------------ */

  function initNav() {
    var toggle = document.getElementById("navToggle");
    var nav = document.getElementById("siteNav");
    if (!toggle || !nav) return;

    function close() {
      nav.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    }

    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });

    each("#siteNav a", function (link) { link.addEventListener("click", close); });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") close();
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 900) close();
    });
  }

  /* --- boot ------------------------------------------------------------- */

  function init() {
    each(".lang-btn", function (btn) {
      btn.addEventListener("click", function () {
        applyLanguage(btn.getAttribute("data-lang"));
      });
    });

    initNav();
    applyLanguage(storedLanguage());
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }

  /* exposed for form.js */
  window.ForgeI18n = {
    t: function (key) { return translate(document.documentElement.lang || DEFAULT_LANG, key); },
    lang: function () { return document.documentElement.lang || DEFAULT_LANG; }
  };
})();
