/* ==========================================================================
   i18n.js - language dictionary + switcher, mobile navigation
   --------------------------------------------------------------------------
   No dependencies, no cookies, no tracking. The chosen language is kept in
   localStorage under "forge-lang" (a functional preference only).

   Markup contract:
     data-i18n="key" -> replaces textContent
     data-i18n-html="key" -> replaces innerHTML (for <strong> inside copy)
     data-i18n-attr="attr:key" -> sets an attribute; several pairs separated
                                    by ";" e.g. "content:meta.home.desc"
   ========================================================================== */

(function () {
  "use strict";

  var DEFAULT_LANG = "en"; /* English is the default language */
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
      "common.brandSub": "Historical forge & bowyer, Staphorst",
      "common.menu": "Menu",
      "common.navLabel": "Main navigation",
      "common.langSwitch": "Switch to Dutch",
      "common.footer": "\u00A9 2026 Talen Workshop - Staphorst, The Netherlands. Handcrafted historical arms, shields, and longbows.",

      "nav.home": "Home",
      "nav.products": "Craft & Pricing",
      "nav.forge": "The Forge",
      "nav.care": "Care & Warranty",
      "nav.legal": "Legal & Shipping",
      "nav.inquire": "Inquire",

      /* -- page metadata ------------------------------------------------ */
      "meta.home.title": "Talen Workshop - Historical Arms, Shields & Longbows | Staphorst",
      "meta.home.desc": "Custom Viking Age and Medieval longbows, shields, spears and swords, forged and tillered by hand in Staphorst, the Netherlands.",
      "meta.products.title": "Craft & Pricing - Talen Workshop",
      "meta.products.desc": "Indicative starting prices and lead times for handmade longbows, shields, spears and swords.",
      "meta.forge.title": "The Forge - Talen Workshop",
      "meta.forge.desc": "The workshop in Staphorst: forging, heat treatment, bow tillering and the historical sources behind each piece.",
      "meta.care.title": "Care & Warranty - Talen Workshop",
      "meta.care.desc": "What the warranty covers, how to maintain steel, bows and shields, and how to arrange a repair.",
      "meta.legal.title": "Legal, Safety & Shipping - Talen Workshop",
      "meta.legal.desc": "Age verification by UPS at the door, import responsibility, shipping and pickup in Staphorst.",
      "meta.inquire.title": "Request a Commission - Talen Workshop",
      "meta.inquire.desc": "Send the details of your commission: era, dimensions and intended use.",

      /* -- home --------------------------------------------------------- */
      "home.hero.eyebrow": "Staphorst - Overijssel, the Netherlands",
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
      "home.cat.shields.text": "Constructed for weight, balance, and authenticity - finished with rawhide or linen.",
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
      "products.shields.text": "Plank-built or laminated wooden cores tailored to your historical era - center-grip round shields for the Viking Age, kite or heater shields for Medieval periods. Finished with rawhide rimming, linen facing, and hand-forged bosses where applicable.",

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
      "forge.s1.title": "The Workshop (Staphorst)",
      "forge.s1.text": "Space reserved for an overview of the forge, anvil setup, and working environment. The shop runs on a coal forge, one anvil, a post vice, and a grinding bench - the photographs will show it as it is, not staged.",
      "forge.s2.title": "Forging & Heat Treatment",
      "forge.s2.text": "Space reserved for step-by-step documentation of shaping steel, normalizing, quenching, and tempering. In plain words: the steel is hammered to shape while hot, heated and cooled three times to settle its grain, quenched hard in oil, and then warmed again to take the brittleness back out.",
      "forge.s3.title": "Bow Tillering",
      "forge.s3.text": "Space reserved for stave selection, floor tillering, and final string balance. Tillering is the slow part: the bow hangs on a wooden frame and is pulled down a few centimetres at a time, with wood scraped away wherever a limb bends too little, until both limbs curve evenly at the draw weight asked for.",
      "forge.s4.title": "Historical Sources",
      "forge.s4.text": "Space reserved for reference books, museum finds, and period reconstructions. Most pieces start from a published find - a grave inventory, a museum catalogue number, a drawing with a scale bar - and that reference is named in the quote, so you know what your piece is based on.",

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
      "media.caption": "Illustration - photographs from the workshop will replace this",
      "media.alt.longbow": "Line illustration of a longbow with three matched arrows",
      "media.alt.shield": "Line illustration of a plank-built round shield with a hand-forged boss",
      "media.alt.spear": "Line illustration of a leaf-shaped socketed spearhead on an ash shaft",
      "media.alt.sword": "Line illustration of a single-handed sword with crossguard and pommel",
      "media.alt.workshop": "Line illustration of the workshop: anvil on a stump, tool rack and slack tub",
      "media.alt.forging": "Line illustration of hot steel on the anvil, held in tongs, hammer mid-swing",
      "media.alt.tillering": "Line illustration of a bow on the tillering tree, string drawn into a notch",
      "media.alt.sources": "Line illustration of reference books and an open book with a spearhead drawing",

      "products.bows.more": "Staves are air-dried ash, elm, or yew, chosen for the era and the draw weight you are after. The bow is roughed out by eye and then bent in small steps on the tillering tree, so both limbs take an even curve before the bow ever reaches full draw. Nocks of horn or hardwood go on last.",
      "products.bows.more2": "Tell us your draw length, the draw weight you want at that length, and whether the bow is for target shooting, field use, or display. A bow tillered too heavy cannot be made lighter afterwards without changing its profile, so the weight is set once and set right.",
      "products.tiller.heading": "What tillering means",
      "products.tiller.text": "Tillering is the slow part of bow making. The half-finished bow is hung on a wooden frame - the tillering tree - and pulled down a few centimetres at a time. After every pull, wood is scraped away wherever a limb bends too little, until both limbs bend in the same even curve and the bow reaches exactly the draw weight asked for. Rush it and the bow takes a set, or breaks.",
      "products.shields.more": "Boards are planked from spruce, pine, or linden and tapered from the centre outwards, which is how a shield of full historical diameter stays light enough to carry through a day of fighting. The face is covered with linen laid in hide glue; the rim is rawhide, stitched wet so it shrinks tight as it dries.",
      "products.shields.more2": "Viking round shields are built around a hand-forged iron boss with a single central grip; kite and heater shields are strapped to the forearm instead. Tell us which group or event standard you fight under and the build is set to those rules - edge thickness and rim material are usually where the differences sit.",
      "products.spears.more": "Heads are forged on the anvil and drawn out from the socket rather than cut from plate, so the socket wall is forged round instead of rolled shut. Each head is normalized, hardened, and then tempered back to a working temper that will bend before it snaps.",
      "products.spears.more2": "Blunt heads get a rolled edge and a rounded point for controlled reenactment combat. Sharp heads are finished for collection or display and are not safe to fight with. Ash shafts are supplied on pickup or by arrangement: a mounted spear is longer than ordinary parcel services will carry.",
      "products.swords.more": "Blades are forged and ground from carbon or spring steel, normalized three times, quenched, and tempered. The distal taper - the blade growing thinner towards the point - is cut in before the final grind. That taper is what brings the balance point back towards the hand and makes a sword feel alive rather than dead in the grip.",
      "products.swords.more2": "Hilts are fitted dry and peened over the pommel: no epoxy, no threaded nuts, so the sword can be taken apart and re-hilted years later. Say whether the sword is for display, cutting practice, or blunt reenactment combat - the edge geometry and the tempering differ for each.",

      "forge.location.heading": "Where Staphorst is",
      "forge.location.text": "Staphorst is a village in the province of Overijssel, in the east of the Netherlands, between Zwolle and Meppel. By car it is roughly an hour and a half from Amsterdam, a little over an hour from the German border at Enschede, and twenty minutes from Zwolle station. Pickup is by appointment; everything else goes by insured UPS.",
      "nav.typology": "Typologies",
      "meta.typology.title": "Typologies & references - Talen Workshop",
      "meta.typology.desc": "The typologies, literature and museum collections behind the pieces made in Staphorst.",

      "meta.notfound.title": "Page not found - Talen Workshop",
      "notfound.code": "404",
      "notfound.heading": "That page is not here",
      "notfound.text": "The link is wrong, or the page moved. The four below cover everything on this site.",
      "typo.eyebrow": "Reference",
      "typo.heading": "Typologies & references",
      "typo.intro": "Not sure yet what to ask for? Work backwards from the finds. This page is the shelf behind the bench: the shapes, the books, and the collections most commissions start from.",
      "typo.what.heading": "What a typology is",
      "typo.what.text": "Archaeologists sort finds into families by shape, then hang a code on each family. It is a filing system, nothing more, but it is the one everybody in this trade speaks. Say \"a tenth-century sword with a tea-cosy pommel\" instead of \"a Viking sword\" and the quote comes back faster, and much closer to what you had in mind.",
      "typo.what.text2": "You do not need the codes to order something. A photograph of a museum case, a page from a book, a rough sketch on the back of an envelope: all of it works. The codes just save a few rounds of email.",
      "typo.note": "The plates on this page were drawn for this site. They show shape families by rough date, not the numbered types of any published typology. Where a code matters - on an invoice, in a group\u2019s kit standard - check it against the literature below rather than against these drawings.",

      "typo.spears.heading": "Spearheads, 8th to 11th century",
      "typo.spears.text": "A word on the dates first, because the label on the plate is a date range and not a period. The eighth century still belongs to the Merovingian and Vendel periods; the Viking Age proper runs from the 790s to the 1060s, so only the later shapes here are Viking in any strict sense. Solberg titled her study after both periods for exactly that reason.",
      "typo.spears.text1b": "Within that span the spear is the ordinary weapon, and the shapes move with the centuries. Early heads tend to be narrow and lance-like. Through the ninth century the blade broadens, some get wings at the socket, and by the eleventh the heaviest heads are wide enough to be mistaken at a glance for a short sword on a pole.",
      "typo.spears.text2": "That matters for a commission in one practical way: a narrow eighth-century head and a broad eleventh-century head feel completely different on the same shaft. If the spear is for fighting rather than display, say so early, because the balance follows the head.",

      "typo.swords.heading": "Sword hilts, 9th to 15th century",
      "typo.swords.text": "Blades change slowly; hilts change constantly, which is why dating a sword usually starts at the pommel. The lobed pommels of the ninth century give way to the solid tea-cosy shape, then to the brazil-nut, and after that the long straight guard and disc pommel that most people picture when they hear the word knight.",
      "typo.swords.text2": "Grip length is the other giveaway. A Viking Age grip is short enough that the hand is nearly pinched between guard and pommel; by the fifteenth century there is room for a second hand. Decide which century you are in before you decide anything else.",

      "typo.shields.heading": "Round shields",
      "typo.shields.text": "The round shields recovered from the Gokstad ship are the usual reference: a flat board of planks, roughly 94 centimetres across, with a hole in the middle, a single grip behind it and an iron boss over the hand. No arm straps. The board is thin - thinner than most people expect - and that is deliberate, because a shield that survives every blow is too heavy to carry all day.",
      "typo.shields.text2": "Reenactment groups usually set their own rules on edge thickness, rim material and boss depth, and those rules override the archaeology. Send the standard you fight under and the build follows it.",

      "typo.bows.heading": "Bows",
      "typo.bows.text": "Two traditions sit behind almost every bow ordered here. The flatbow of the northern finds - broad limbs, flat belly, the Holmegaard bows in Copenhagen being the famous example - and the deep D-sectioned English warbow, best known from the staves raised with the Mary Rose.",
      "typo.bows.text2": "The difference is not decoration. A flatbow spreads the strain over a wide limb and tolerates a shorter draw; a D-section stacks the wood deep and wants a long draw and a strong archer. Pick the tradition first, then the weight.",

      "typo.museums.heading": "Collections worth the trip",
      "typo.museums.text": "<a href=\"https://www.nationalmuseet.dk\" target=\"_blank\" rel=\"noopener noreferrer\">Nationalmuseet</a> in Copenhagen and <a href=\"https://historiska.se\" target=\"_blank\" rel=\"noopener noreferrer\">Statens historiska museer</a> in Stockholm hold the deepest Viking Age collections, and the Norwegian university museums put much of their material online through <a href=\"https://www.unimus.no\" target=\"_blank\" rel=\"noopener noreferrer\">unimus.no</a>. Closer to the workshop: the <a href=\"https://www.rmo.nl\" target=\"_blank\" rel=\"noopener noreferrer\">Rijksmuseum van Oudheden</a> in Leiden for the national archaeology, and the <a href=\"https://drentsmuseum.nl\" target=\"_blank\" rel=\"noopener noreferrer\">Drents Museum</a> in Assen for the bog and grave finds of the northern Netherlands. Both are an easy day from Staphorst.",

      "typo.refs.label": "Reading",
      "typo.ref.petersen": "The volume everyone still cites. Sorts Norwegian sword hilts into lettered types, and does the same for spearheads.",
      "typo.ref.solberg": "A finer chronology for spearheads than Petersen managed, and the reason so many spear discussions quote numbered types.",
      "typo.ref.hjardar": "Readable, well drawn, and a sane place to start before opening a dissertation.",
      "typo.ref.oakeshott1": "The medieval reference: blade and hilt types set against dated examples.",
      "typo.ref.oakeshott2": "Older and broader, and still the best single introduction to how weapons develop.",
      "typo.ref.peirce": "Photographs and measurements of surviving blades, which is what you actually need for weight and balance.",
      "typo.ref.geibig": "German, rigorous, and the clearest account of what happens as the Viking Age ends.",
      "typo.ref.moilanen": "On pattern-welded and inlaid blades, with the metallurgy kept honest.",
      "typo.ref.nicolaysen": "The original excavation report for the Gokstad ship and its shields; long out of copyright and easy to find scanned.",
      "typo.ref.tbb": "Four volumes of practical bowyery: stave selection, tillering, and why a bow takes a set.",
      "typo.ref.hardy": "How the warbow was used, drawn, and lost, written for readers rather than specialists.",
      "typo.ref.maryrose": "The bows and arrows raised with the ship, measured and published.",

      "typo.link.scan": "Full scan, archive.org",
      "typo.link.record": "Catalogue record, Open Library",
      "typo.link.none": "No digital edition traced",
      "typo.cta.heading": "Found something?",
      "typo.cta.text": "Send the reference with your inquiry - a book page, a museum number, a photograph of a case. The closer the starting point, the shorter the conversation.",

      "media.alt.typospears": "Drawn plate: seven spearhead shapes placed against a date axis from 700 to 1100 AD",
      "media.alt.typoswords": "Drawn plate: six sword hilts from the lobed pommel of the 9th century to a 15th-century hand-and-a-half grip",
      "media.alt.typoshield": "Drawn cross-section of a round shield showing board taper, iron boss, central grip and rawhide rim",
      "media.caption.plate": "Drawn for this site, after the shapes described in the literature below",
      "inquire.mail.text": "Write directly and attach your drawings or reference photos."
    },

    /* ====================== NEDERLANDS ================================= */
    nl: {
      /* -- gedeeld ------------------------------------------------------ */
      "common.skip": "Naar de inhoud",
      "common.brandSub": "Historische smederij & boogmakerij, Staphorst",
      "common.menu": "Menu",
      "common.navLabel": "Hoofdnavigatie",
      "common.langSwitch": "Schakel over naar Engels",
      "common.footer": "\u00A9 2026 Talen Workshop - Staphorst, Nederland. Handgemaakte historische wapens, schilden en langbogen.",

      "nav.home": "Home",
      "nav.products": "Aanbod & prijzen",
      "nav.forge": "De smederij",
      "nav.care": "Onderhoud & garantie",
      "nav.legal": "Juridisch & verzending",
      "nav.inquire": "Aanvraag",

      /* -- paginametadata ----------------------------------------------- */
      "meta.home.title": "Talen Workshop - Historische wapens, schilden & langbogen | Staphorst",
      "meta.home.desc": "Op maat gemaakte langbogen, schilden, speren en zwaarden uit de Vikingtijd tot de Middeleeuwen, met de hand gesmeed en getillerd in Staphorst.",
      "meta.products.title": "Aanbod & prijzen - Talen Workshop",
      "meta.products.desc": "Richtprijzen en levertijden voor handgemaakte langbogen, schilden, speren en zwaarden.",
      "meta.forge.title": "De smederij - Talen Workshop",
      "meta.forge.desc": "De werkplaats in Staphorst: smeden, warmtebehandeling, tilleren en de historische bronnen achter elk stuk.",
      "meta.care.title": "Onderhoud & garantie - Talen Workshop",
      "meta.care.desc": "Wat de garantie dekt, hoe je staal, bogen en schilden onderhoudt en hoe je een reparatie regelt.",
      "meta.legal.title": "Juridisch, veiligheid & verzending - Talen Workshop",
      "meta.legal.desc": "Leeftijdscontrole door UPS aan de deur, importverantwoordelijkheid, verzending en afhalen in Staphorst.",
      "meta.inquire.title": "Offerte aanvragen - Talen Workshop",
      "meta.inquire.desc": "Stuur de details van je opdracht door: periode, afmetingen en beoogd gebruik.",

      /* -- home --------------------------------------------------------- */
      "home.hero.eyebrow": "Staphorst - Overijssel, Nederland",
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
      "home.cat.shields.text": "Gebouwd voor gewicht, balans en authenticiteit - afgewerkt met perkament of linnen.",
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
      "products.shields.text": "Houten kernen van planken of laminaat, afgestemd op jouw historische periode - ronde schilden met centrale greep voor de Vikingtijd, kite- of heaterschilden voor de middeleeuwen. Afgewerkt met een perkamenten rand, linnen bespanning en waar van toepassing een handgesmede schildknop.",

      "products.spears.title": "Speren",
      "products.spears.price": "Vanaf \u20AC160 (alleen punt of gemonteerd)",
      "products.spears.lead": "4\u20138 weken",
      "products.spears.text": "Handgesmede speerpunten met schachtkoker, gebaseerd op archeologische vondsten. Leverbaar bot voor gecontroleerd reenactmentgebruik of scherp voor de collectie. Schachten worden lokaal geleverd of in overleg, vanwege de lengte bij verzending.",

      "products.swords.title": "Zwaarden",
      "products.swords.price": "Vanaf \u20AC650",
      "products.swords.lead": "12\u201320 weken",
      "products.swords.text": "Periodegetrouwe eenhandige zwaarden uit de Vikingtijd, arming swords en laatmiddeleeuwse klingen. De nadruk ligt op distale taps, balanspunt, warmtebehandeling en een degelijk samengesteld gevest - geen muurdecoratie.",

      "products.film.heading": "Film- en fantasy-verzoeken",
      "products.film.text": "Verzoeken ge\u00EFnspireerd op film, series of fantasy zijn soms mogelijk, mits de constructie historisch geloofwaardig en technisch deugdelijk blijft. Onrealistische of zuiver fictieve constructies worden afgewezen.",

      /* -- smederij ----------------------------------------------------- */
      "forge.eyebrow": "De werkplaats",
      "forge.heading": "De smederij",
      "forge.intro": "Er wordt een beeldverslag van de werkplaats in Staphorst samengesteld. De secties hieronder zijn gereserveerd voor foto\u2019s, video en aantekeningen uit de werkplaats.",
      "forge.s1.title": "De werkplaats (Staphorst)",
      "forge.s1.text": "Ruimte gereserveerd voor een overzicht van de smederij, de aambeeldopstelling en de werkomgeving. De werkplaats draait op een kolenvuur, \u00E9\u00E9n aambeeld, een staande bankschroef en een slijpbank - de foto\u2019s laten het zien zoals het is, niet in sc\u00E8ne gezet.",
      "forge.s2.title": "Smeden & warmtebehandeling",
      "forge.s2.text": "Ruimte gereserveerd voor documentatie stap voor stap: staal vormen, normaliseren, harden en ontlaten. In gewone woorden: het staal wordt heet in vorm gehamerd, drie keer verhit en afgekoeld om de korrel te laten rusten, in olie hard afgeschrikt en daarna opnieuw verwarmd om de brosheid eruit te halen.",
      "forge.s3.title": "Bogen tilleren",
      "forge.s3.text": "Ruimte gereserveerd voor stafselectie, het voortilleren en de uiteindelijke balans met pees. Tilleren is het trage deel: de boog hangt in een houten frame en wordt telkens een paar centimeter verder uitgetrokken, waarbij hout wordt weggeschraapt op elke plek waar een blad te weinig buigt, tot beide bladen gelijkmatig krommen op het gevraagde trekgewicht.",
      "forge.s4.title": "Historische bronnen",
      "forge.s4.text": "Ruimte gereserveerd voor naslagwerken, museumvondsten en periodereconstructies. De meeste stukken beginnen bij een gepubliceerde vondst - een grafinventaris, een museumnummer, een tekening met schaalbalk - en die bron wordt in de offerte genoemd, zodat je weet waarop jouw stuk is gebaseerd.",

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
      "media.caption": "Illustratie - foto\u2019s uit de werkplaats komen hiervoor in de plaats",
      "media.alt.longbow": "Lijnillustratie van een langboog met drie bijpassende pijlen",
      "media.alt.shield": "Lijnillustratie van een rond schild van planken met handgesmede schildknop",
      "media.alt.spear": "Lijnillustratie van een bladvormige speerpunt met koker op een essen schacht",
      "media.alt.sword": "Lijnillustratie van een eenhandig zwaard met pareerstang en pommel",
      "media.alt.workshop": "Lijnillustratie van de werkplaats: aambeeld op een blok, gereedschapsrek en koelvat",
      "media.alt.forging": "Lijnillustratie van heet staal op het aambeeld, vastgehouden met een tang, hamer in beweging",
      "media.alt.tillering": "Lijnillustratie van een boog op de tillerbank, pees in een inkeping getrokken",
      "media.alt.sources": "Lijnillustratie van naslagwerken en een opengeslagen boek met een tekening van een speerpunt",

      "products.bows.more": "De stafhouten zijn luchtgedroogd essen-, iepen- of taxushout, gekozen op de periode en het trekgewicht dat je wilt. De boog wordt op het oog voorgevormd en daarna stap voor stap op de tillerbank gebogen, zodat beide bladen een gelijkmatige kromming aannemen voordat de boog ooit volledig wordt uitgetrokken. De nokken van hoorn of hardhout gaan er als laatste op.",
      "products.bows.more2": "Geef je treklengte door, het trekgewicht dat je op die lengte wilt, en of de boog bedoeld is voor doelschieten, veldgebruik of display. Een boog die te zwaar is getillerd, kan achteraf niet lichter worden gemaakt zonder het profiel aan te tasten; het gewicht wordt dus in \u00E9\u00E9n keer goed gezet.",
      "products.tiller.heading": "Wat tilleren betekent",
      "products.tiller.text": "Tilleren is het trage deel van het bogen maken. De halfafgewerkte boog wordt in een houten frame gehangen - de tillerbank - en telkens een paar centimeter verder uitgetrokken. Na elke trek wordt er hout weggeschraapt op de plekken waar een blad te weinig buigt, net zolang tot beide bladen dezelfde gelijkmatige kromming maken en de boog precies op het gevraagde trekgewicht uitkomt. Ga je te snel, dan zet de boog zich of breekt hij.",
      "products.shields.more": "De schildborden worden geplankt uit vuren-, grenen- of lindehout en van het midden naar de rand toe dunner gemaakt. Zo blijft een schild met een volledige historische diameter licht genoeg om een dag vechten vol te houden. Het front wordt bespannen met linnen in huidlijm; de rand is perkament, nat genaaid zodat het bij het drogen strak krimpt.",
      "products.shields.more2": "Ronde Vikingschilden worden opgebouwd rond een handgesmede ijzeren schildknop met \u00E9\u00E9n centrale greep; kite- en heaterschilden worden juist aan de onderarm gegespt. Geef door onder welke groeps- of evenementsregels je vecht, dan wordt de bouw daarop afgestemd - meestal zit het verschil in de randdikte en het randmateriaal.",
      "products.spears.more": "De punten worden op het aambeeld gesmeed en vanuit de koker uitgerekt in plaats van uit plaatstaal gesneden; de kokerwand wordt dus rondgesmeed en niet dichtgerold. Elke punt wordt genormaliseerd, gehard en daarna ontlaten tot een gebruikstoestand die liever buigt dan breekt.",
      "products.spears.more2": "Botte punten krijgen een omgezette snede en een afgeronde punt voor gecontroleerd reenactmentgevecht. Scherpe punten worden afgewerkt voor collectie of display en zijn niet veilig om mee te vechten. Essen schachten worden bij afhalen meegegeven of in overleg geleverd: een gemonteerde speer is langer dan gewone pakketdiensten vervoeren.",
      "products.swords.more": "Klingen worden gesmeed en geslepen uit koolstof- of verenstaal, drie keer genormaliseerd, gehard en ontlaten. De distale taps - de kling die naar de punt toe dunner wordt - wordt v\u00F3\u00F3r het eindslijpen aangebracht. Juist die taps haalt het balanspunt terug naar de hand en zorgt dat een zwaard levend aanvoelt in plaats van dood in de greep.",
      "products.swords.more2": "Gevesten worden droog gepast en over de pommel geklonken: geen epoxy, geen schroefdraad, zodat het zwaard jaren later uit elkaar kan en opnieuw gemonteerd kan worden. Geef door of het zwaard bedoeld is voor display, snijoefening of bot reenactmentgevecht - de snedegeometrie en de warmtebehandeling verschillen per doel.",

      "forge.location.heading": "Waar Staphorst ligt",
      "forge.location.text": "Staphorst is een dorp in Overijssel, in het oosten van Nederland, tussen Zwolle en Meppel. Met de auto is het ongeveer anderhalf uur vanaf Amsterdam, iets meer dan een uur vanaf de Duitse grens bij Enschede en twintig minuten vanaf station Zwolle. Afhalen gaat op afspraak; al het andere gaat met verzekerd UPS-transport.",
      "nav.typology": "Typologie\u00EBn",
      "meta.typology.title": "Typologie\u00EBn & bronnen - Talen Workshop",
      "meta.typology.desc": "De typologie\u00EBn, literatuur en museumcollecties achter de stukken die in Staphorst gemaakt worden.",

      "meta.notfound.title": "Pagina niet gevonden - Talen Workshop",
      "notfound.code": "404",
      "notfound.heading": "Die pagina staat hier niet",
      "notfound.text": "De link klopt niet, of de pagina is verplaatst. De vier hieronder dekken alles op deze site.",
      "typo.eyebrow": "Naslag",
      "typo.heading": "Typologie\u00EBn & bronnen",
      "typo.intro": "Nog geen idee wat je precies wilt vragen? Werk terug vanaf de vondsten. Deze pagina is de boekenplank achter de werkbank: de vormen, de boeken en de collecties waar de meeste opdrachten bij beginnen.",
      "typo.what.heading": "Wat een typologie is",
      "typo.what.text": "Archeologen sorteren vondsten op vorm in families en plakken op elke familie een code. Meer dan een archiefsysteem is het niet, maar het is wel het systeem dat iedereen in dit vak spreekt. Zeg \"een tiende-eeuws zwaard met een theemuts-pommel\" in plaats van \"een Vikingzwaard\" en de offerte komt sneller terug, en veel dichter bij wat je voor ogen had.",
      "typo.what.text2": "Je hebt die codes niet nodig om iets te bestellen. Een foto van een vitrine, een bladzijde uit een boek, een schets op de achterkant van een envelop: het werkt allemaal. De codes schelen alleen een paar rondjes mailen.",
      "typo.note": "De platen op deze pagina zijn voor deze site getekend. Ze tonen vormfamilies bij benadering op datum, niet de genummerde types van een gepubliceerde typologie. Waar een code er echt toe doet - op een factuur, in de kitregels van een groep - controleer die dan in de literatuur hieronder en niet aan de hand van deze tekeningen.",

      "typo.spears.heading": "Speerpunten, 8e tot 11e eeuw",
      "typo.spears.text": "Eerst iets over de datering, want het opschrift bij de plaat is een periode in jaren en geen tijdvak. De achtste eeuw hoort nog bij de Merovingische tijd en de Vendeltijd; de Vikingtijd zelf loopt van de jaren 790 tot de jaren 1060, dus alleen de latere vormen hier zijn in strikte zin Vikings. Solberg noemde haar studie niet voor niets naar allebei de tijdvakken.",
      "typo.spears.text1b": "Binnen die eeuwen is de speer het gewone wapen, en de vormen schuiven mee met de tijd. Vroege punten zijn meestal smal en lansachtig. In de loop van de negende eeuw wordt het blad breder, sommige krijgen vleugels bij de koker, en in de elfde eeuw zijn de zwaarste punten breed genoeg om op het eerste gezicht door te gaan voor een kort zwaard op een stok.",
      "typo.spears.text2": "Voor een opdracht maakt dat op \u00E9\u00E9n praktisch punt verschil: een smalle achtste-eeuwse punt en een brede elfde-eeuwse punt voelen op dezelfde schacht totaal anders. Is de speer bedoeld om mee te vechten in plaats van om te tonen, zeg dat dan meteen, want de balans volgt de punt.",

      "typo.swords.heading": "Zwaardgevesten, 9e tot 15e eeuw",
      "typo.swords.text": "Klingen veranderen langzaam, gevesten voortdurend; daarom begint het dateren van een zwaard bijna altijd bij de pommel. De gelobde pommels van de negende eeuw maken plaats voor de massieve theemutsvorm, daarna voor de paranoot, en vervolgens voor de lange rechte pareerstang met schijfpommel die de meeste mensen voor zich zien bij het woord ridder.",
      "typo.swords.text2": "De greeplengte is de tweede verklikker. Een Vikinggreep is zo kort dat de hand bijna klem zit tussen pareerstang en pommel; in de vijftiende eeuw is er ruimte voor een tweede hand. Kies dus eerst de eeuw, pas daarna de rest.",

      "typo.shields.heading": "Ronde schilden",
      "typo.shields.text": "De ronde schilden uit het Gokstadschip zijn de gebruikelijke maatstaf: een plat bord van planken, ongeveer 94 centimeter in doorsnee, met een gat in het midden, daarachter \u00E9\u00E9n greep en daaroverheen een ijzeren schildknop. Geen armriemen. Het bord is dun - dunner dan de meeste mensen verwachten - en dat is met opzet, want een schild dat elke klap overleeft is te zwaar om een hele dag te dragen.",
      "typo.shields.text2": "Reenactmentgroepen stellen meestal hun eigen regels aan randdikte, randmateriaal en de diepte van de schildknop, en die regels gaan v\u00F3\u00F3r de archeologie. Stuur de standaard waaronder je vecht en de bouw volgt die.",

      "typo.bows.heading": "Bogen",
      "typo.bows.text": "Achter vrijwel elke boog die hier besteld wordt zitten twee tradities. De flatbow van de noordelijke vondsten - brede bladen, platte buik, met de Holmegaardbogen in Kopenhagen als beroemdste voorbeeld - en de diepe Engelse warbow met D-profiel, het best bekend van de stafhouten die met de Mary Rose zijn geborgen.",
      "typo.bows.text2": "Dat verschil is geen versiering. Een flatbow verdeelt de spanning over een breed blad en verdraagt een kortere trek; een D-profiel stapelt het hout in de diepte en vraagt om een lange trek en een sterke schutter. Kies eerst de traditie, dan pas het gewicht.",

      "typo.museums.heading": "Collecties die de reis waard zijn",
      "typo.museums.text": "<a href=\"https://www.nationalmuseet.dk\" target=\"_blank\" rel=\"noopener noreferrer\">Nationalmuseet</a> in Kopenhagen en <a href=\"https://historiska.se\" target=\"_blank\" rel=\"noopener noreferrer\">Statens historiska museer</a> in Stockholm hebben de diepste Vikingtijdcollecties, en de Noorse universiteitsmusea zetten veel van hun materiaal online via <a href=\"https://www.unimus.no\" target=\"_blank\" rel=\"noopener noreferrer\">unimus.no</a>. Dichter bij de werkplaats: het <a href=\"https://www.rmo.nl\" target=\"_blank\" rel=\"noopener noreferrer\">Rijksmuseum van Oudheden</a> in Leiden voor de landelijke archeologie, en het <a href=\"https://drentsmuseum.nl\" target=\"_blank\" rel=\"noopener noreferrer\">Drents Museum</a> in Assen voor de veen- en grafvondsten van Noord-Nederland. Allebei goed te doen op een dag vanuit Staphorst.",

      "typo.refs.label": "Literatuur",
      "typo.ref.petersen": "Het werk dat iedereen nog steeds aanhaalt. Sorteert Noorse zwaardgevesten in lettertypes, en doet hetzelfde voor speerpunten.",
      "typo.ref.solberg": "Een fijnere chronologie voor speerpunten dan Petersen voor elkaar kreeg, en de reden dat speerdiscussies zo vaak genummerde types noemen.",
      "typo.ref.hjardar": "Leesbaar, goed getekend, en een verstandig begin voordat je een proefschrift opslaat.",
      "typo.ref.oakeshott1": "Het middeleeuwse standaardwerk: kling- en gevesttypes naast gedateerde voorbeelden.",
      "typo.ref.oakeshott2": "Ouder en breder, en nog altijd de beste enkele inleiding op hoe wapens zich ontwikkelen.",
      "typo.ref.peirce": "Foto\u2019s en maten van bewaard gebleven klingen, precies wat je nodig hebt voor gewicht en balans.",
      "typo.ref.geibig": "Duits, streng, en het helderste verhaal over wat er gebeurt als de Vikingtijd afloopt.",
      "typo.ref.moilanen": "Over damasten en ingelegde klingen, met de metallurgie eerlijk gehouden.",
      "typo.ref.nicolaysen": "Het oorspronkelijke opgravingsverslag van het Gokstadschip en zijn schilden; allang rechtenvrij en makkelijk gescand te vinden.",
      "typo.ref.tbb": "Vier delen praktische boogmakerij: stafselectie, tilleren, en waarom een boog zich zet.",
      "typo.ref.hardy": "Hoe de warbow gebruikt, getrokken en verloren werd, geschreven voor lezers in plaats van specialisten.",
      "typo.ref.maryrose": "De bogen en pijlen die met het schip zijn geborgen, opgemeten en gepubliceerd.",

      "typo.link.scan": "Volledige scan, archive.org",
      "typo.link.record": "Catalogusvermelding, Open Library",
      "typo.link.none": "Geen digitale editie gevonden",
      "typo.cta.heading": "Iets gevonden?",
      "typo.cta.text": "Stuur de bron mee met je aanvraag - een boekpagina, een museumnummer, een foto van een vitrine. Hoe scherper het beginpunt, hoe korter het gesprek.",

      "media.alt.typospears": "Getekende plaat: zeven vormen speerpunt uitgezet tegen een tijdbalk van 700 tot 1100 na Chr.",
      "media.alt.typoswords": "Getekende plaat: zes zwaardgevesten, van de gelobde pommel uit de 9e eeuw tot een anderhalfhandsgreep uit de 15e eeuw",
      "media.alt.typoshield": "Getekende doorsnede van een rond schild met verlopende borddikte, ijzeren schildknop, centrale greep en perkamenten rand",
      "media.caption.plate": "Voor deze site getekend, naar de vormen uit de literatuur hieronder",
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

    /* the switcher shows the language you would move to, not the current one */
    each("[data-lang-toggle]", function (btn) {
      var other = lang === "en" ? "nl" : "en";
      btn.setAttribute("data-lang", other);
      btn.textContent = other.toUpperCase();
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
    each("[data-lang-toggle]", function (btn) {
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
