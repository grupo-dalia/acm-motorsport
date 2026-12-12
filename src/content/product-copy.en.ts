/**
 * English product copy, by the same slug as src/content/product-copy.ts.
 * Designs with Spanish slogans keep their name and explain the joke in the description.
 */
export type LocalizedProductCopy = { name: string; tagline: string; description: string; details?: string[] };

const TEE = "Bella+Canvas 3001 unisex tee: soft 145 g combed cotton, modern fit";
const DTG = "High-resolution direct-to-garment (DTG) print that survives the wash";
const HOODIE = "Cotton Heritage M2580 unisex hoodie: heavy brushed fleece and kangaroo pocket";
const BACK = "Small ACM Motorsport logo on the chest and the big design on the back";
const LIGHT = "Looks best on light colours";
const d = (design: string, ...extra: string[]) => [TEE, DTG, ...extra, `ACM Motorsport design: ${design}`];
const h = (design: string) => [HOODIE, DTG, BACK, `ACM Motorsport design: ${design}`];

export const productCopyEn: Record<string, LocalizedProductCopy> = {
  "camiseta-dunas-retro-4x4": {
    name: "Rey de las Dunas 4x4 T-shirt",
    tagline: "A classic 4x4 flying over the dune under an 80s retro sun.",
    description: "A classic off-roader jumping a dune in front of a striped 80s sun. \"Rey de las dunas\" is Spanish for \"king of the dunes\". For weekends on trails, raids and sand, and for the friend whose 4x4 is cleaner outside than inside.",
    details: d("Rey de las dunas"),
  },
  "camiseta-vadeo-sin-miedo-4x4": {
    name: "Vadeo Sin Miedo 4x4 T-shirt",
    tagline: "River, rocks and water up to the bumper. No bridge, no problem.",
    description: "A classic 4x4 crossing a river through the splashes, with mountains and a sunset behind. \"Vadeo sin miedo\" means \"fearless water crossing\" in Spanish. For people who check the river before the GPS and know the snorkel isn't just for looks.",
    details: d("Vadeo sin miedo"),
  },
  "camiseta-no-bridge-needed-4x4": {
    name: "No Bridge Needed 4x4 T-shirt",
    tagline: "Who needs a bridge when you have a snorkel.",
    description: "A classic 4x4 ploughing through a river, no bridge in sight. For international raids, overland trips and anyone who reads a river crossing as an invitation.",
    details: d("No Bridge Needed"),
  },
  "camiseta-dune-king-4x4": {
    name: "Dune King 4x4 T-shirt",
    tagline: "The king of the dunes, under a synthwave sun.",
    description: "A classic off-roader launching off a dune over an 80s synthwave sun. For those who head to Morocco for a raid and come back with stories.",
    details: d("Dune King"),
  },
  "camiseta-sin-miedo-a-la-arena-4x4": {
    name: "Sin Miedo a la Arena 4x4 T-shirt",
    tagline: "Full throttle, sand flying, four wheels in the air.",
    description: "An 80s 4x4 mid-jump with a retro sun and a cloud of sand. \"Sin miedo a la arena\" is Spanish for \"not afraid of sand\". For whoever airs down before anyone tells them and climbs the dune first time.",
    details: d("Sin miedo a la arena"),
  },
  "camiseta-send-it-4x4": {
    name: "Send It 4x4 T-shirt",
    tagline: "Send it. Worry about the suspension later.",
    description: "A classic 4x4 jumping a dune under a synthwave sun. Every driver's philosophy in two words.",
    details: d("Send It"),
  },
  "camiseta-ruta-al-atardecer-4x4": {
    name: "Ruta al Atardecer 4x4 T-shirt",
    tagline: "Vintage badge: mountains, pines and a 4x4 climbing at sunset.",
    description: "A national-park style round badge with a classic 4x4 crawling between rocks and pines as the sun goes down. \"Ruta al atardecer\" means \"sunset trail\" in Spanish. For forest tracks, camping and trips with no signal.",
    details: d("Ruta al atardecer"),
  },
  "camiseta-sunset-trail-4x4": {
    name: "Sunset Trail 4x4 T-shirt",
    tagline: "The vintage mountain badge, in English.",
    description: "A vintage overland badge with a classic 4x4 between mountains and pines at sunset. Made for people who travel with a rooftop tent and a 12 V fridge.",
    details: d("Sunset Trail"),
  },
  "camiseta-mas-barro-menos-asfalto": {
    name: "Más Barro, Menos Asfalto T-shirt",
    tagline: "Mud up to the roof and a grin from ear to ear.",
    description: "A classic 4x4 bursting out of a mud pit in a spray of orange. The slogan means \"more mud, less asphalt\". For people who wash the car once a year, under protest, and always pick the trail over the motorway.",
    details: d("Más barro, menos asfalto"),
  },
  "camiseta-mud-over-asphalt-4x4": {
    name: "Mud Over Asphalt 4x4 T-shirt",
    tagline: "The off-road philosophy, in three words.",
    description: "A classic 4x4 going through the mud flat out. For raids, club meets and anyone whose floor mats carry dirt from three different regions.",
    details: d("Mud Over Asphalt"),
  },
  "camiseta-sol-naciente-4x4": {
    name: "Sol Naciente 4x4 T-shirt",
    tagline: "Ukiyo-e style: waves, a snowy peak and a classic 4x4.",
    description: "Inspired by Japanese woodblock prints: a classic off-roader breaking through the waves with the snowy mountain and the red sun behind. \"Sol naciente\" is Spanish for \"rising sun\". For fans of 80s and 90s Japanese 4x4s who know their engine code by heart.",
    details: d("Sol naciente 4x4"),
  },
  "camiseta-rising-sun-4x4": {
    name: "Rising Sun 4x4 T-shirt",
    tagline: "A 4x4 between Japanese waves, in English.",
    description: "A Japanese woodblock-style design with a classic off-roader among the waves, a snowy peak and a red sun. For lifelong lovers of Japanese 4x4s.",
    details: d("Rising Sun 4x4"),
  },
  "camiseta-acm-street-racing-japan": {
    name: "ACM Street Racing Japan T-shirt",
    tagline: "ACM Street Racing Division, with katakana and sakura.",
    description: "A classic 4x4 drifting through a Japanese city with cherry blossoms, a snowy mountain and katakana lettering. Pure JDM style for people who mix off-road and Japanese car culture.",
    details: d("Street Racing Division"),
  },
  "camiseta-ficha-tecnica-4x4": {
    name: "Ficha Técnica 4x4 T-shirt",
    tagline: "Technical drawing of a classic 4x4: views, dimensions and chassis.",
    description: "A white tee with the blueprint of a classic five-door off-roader: side, front, rear and chassis views in flat blue and red. \"Ficha técnica\" means \"spec sheet\" in Spanish. For mechanics, engineers and anyone who knows their 4x4's torque settings by heart.",
    details: d("Ficha técnica 4x4", LIGHT),
  },
  "camiseta-4x4-blueprint": {
    name: "4x4 Blueprint T-shirt",
    tagline: "The technical drawing, in English.",
    description: "Blueprint of a classic off-roader with views and dimensions, English version. For the workshop, the garage and fans of real mechanics.",
    details: d("4x4 Blueprint", LIGHT),
  },
  "camiseta-club-del-cambio-manual": {
    name: "Club del Cambio Manual T-shirt",
    tagline: "The manual gearbox club: for those who won't give up the third pedal.",
    description: "A retro crest with a 5-speed gear knob between laurels, racing checks and the motto \"Nacidos para conducir\" (born to drive). For people who downshift before the corner and give automatics a funny look.",
    details: d("Club del Cambio", BACK),
  },
  "sudadera-club-del-cambio-manual": {
    name: "Club del Cambio Manual Hoodie",
    tagline: "The manual gearbox club, now with long sleeves.",
    description: "Hoodie with the Club del Cambio crest on the back: 5-speed knob, laurels and \"Nacidos para conducir\" (born to drive). For car meets, winter track days and early rally stages.",
    details: h("Club del Cambio"),
  },
  "camiseta-overland-division-4x4": {
    name: "Overland Division 4x4 T-shirt",
    tagline: "Loaded roof rack, low sun and no hurry.",
    description: "A classic five-door off-roader with a roof rack and luggage, mountains and a red sun. \"Go far, stay dirty\". For 4x4 travellers, rooftop campers and people who measure holidays in kilometres of gravel.",
    details: d("Overland Division", BACK),
  },
  "sudadera-overland-division-4x4": {
    name: "Overland Division 4x4 Hoodie",
    tagline: "Overland Division for cold camping nights.",
    description: "Overland hoodie with a classic off-roader, roof rack, mountains and red sun on the back, and the ACM logo on the chest. The one you'll wear by the fire when the temperature drops in the mountains.",
    details: h("Overland Division"),
  },
  "camiseta-beyond-the-road-4x4": {
    name: "Beyond The Road 4x4 T-shirt",
    tagline: "Where the tarmac ends, the good part starts.",
    description: "A classic off-roader climbing through rocks, pines and mountains with the words \"Beyond The Road\". Outdoor style for people who leave the marked path whenever they can.",
    details: d("Beyond The Road", BACK),
  },
  "camiseta-rey-del-barro-4x4": {
    name: "Rey del Barro 4x4 T-shirt",
    tagline: "King of the mud: dust, dents and glory.",
    description: "A classic 4x4 splashing mud between mountains, with \"Rey del Barro\" (king of the mud) and \"Polvo, golpes y gloria\" (dust, dents and glory). For whoever always comes back from the trail with an unrecognisable car and a huge grin.",
    details: d("Rey del Barro", BACK),
  },
  "sudadera-rey-del-barro-4x4": {
    name: "Rey del Barro 4x4 Hoodie",
    tagline: "King of the mud, for winter trails.",
    description: "Hoodie with the mud-covered 4x4 and \"Polvo, golpes y gloria\" (dust, dents and glory) on the back. For winter trails, club runs and getting dirty without worrying.",
    details: h("Rey del Barro"),
  },
  "camiseta-racing-culture-acm": {
    name: "Racing Culture T-shirt",
    tagline: "Racing Culture: cars, people, passion.",
    description: "Motorsport tee with big \"Racing Culture\" lettering, chequered flags and the ACM Motorsport logo. For people who live racing on and off the track.",
    details: d("Racing Culture", BACK),
  },
  "sudadera-racing-culture-acm": {
    name: "Racing Culture Hoodie",
    tagline: "Racing Culture hoodie for the paddock.",
    description: "\"Racing Culture\" hoodie with chequered flags and the ACM logo. For the paddock, winter track days or the sofa watching the rally at 3 a.m.",
    details: h("Racing Culture"),
  },
  "camiseta-gasolina-en-las-venas": {
    name: "Gasolina en las Venas T-shirt",
    tagline: "Petrol in my veins: there's no cure and we're not looking for one.",
    description: "\"Gasolina en las venas\" means \"petrol in my veins\", painted in red and cream brush lettering with racing checks. An easy gift for the one who talks about cars at every family dinner.",
    details: d("Gasolina en las venas", BACK),
  },
  "sudadera-gasolina-en-las-venas": {
    name: "Gasolina en las Venas Hoodie",
    tagline: "Petrol in my veins, now with a hood.",
    description: "Hoodie with \"Gasolina en las venas\" (petrol in my veins) on the back and the ACM logo on the chest. For people who smell of petrol even straight out of the shower.",
    details: h("Gasolina en las venas"),
  },
  "camiseta-mas-gas-menos-drama": {
    name: "Más Gas, Menos Drama T-shirt",
    tagline: "More throttle, less drama.",
    description: "\"Más gas, menos drama\" in brush lettering: a life philosophy in four words. If there's a problem, you floor it and keep going.",
    details: d("Más gas, menos drama", BACK),
  },
  "camiseta-la-calle-es-mi-circuito": {
    name: "La Calle es mi Circuito T-shirt",
    tagline: "The street is my circuit (within the law, of course).",
    description: "Street racing tee with \"La calle es mi circuito\" (the street is my circuit), red stripes, chequered flags and Japanese text. Street car culture style for meets and shows.",
    details: d("La calle es mi circuito", BACK),
  },
  "camiseta-no-es-ruido-es-musica": {
    name: "No es Ruido, es Música T-shirt",
    tagline: "It's not noise, it's music.",
    description: "For people who turn the exhaust up and the radio down: \"No es ruido, es música\" (it's not noise, it's music) in big letters with racing checks. The perfect gift for whoever defends their exhaust at every neighbours' meeting.",
    details: d("No es ruido, es música", BACK),
  },
  "camiseta-built-not-bought": {
    name: "Built Not Bought T-shirt",
    tagline: "Built not bought: late nights, dirty hands.",
    description: "Workshop tee with a crossed spanner and con-rod and the motto \"Built Not Bought\". For people who build their car piece by piece in the garage, at night, with black hands.",
    details: d("Built Not Bought", BACK),
  },
  "camiseta-save-the-manuals": {
    name: "Save The Manuals T-shirt",
    tagline: "Save the manuals: three pedals, full soul.",
    description: "\"Save The Manuals – Three pedals. Full soul.\" For defenders of the manual gearbox in the age of automatics and EVs.",
    details: d("Save The Manuals", BACK),
  },
  "camiseta-eat-sleep-race-repeat": {
    name: "Eat Sleep Race Repeat T-shirt",
    tagline: "Eat, sleep, race, repeat.",
    description: "The classic \"Eat Sleep Race Repeat\" in big type, with \"Race\" in red and the ACM Motorsport logo. For rally, karting, track and sim racing drivers.",
    details: d("Eat Sleep Race Repeat", BACK),
  },
};
