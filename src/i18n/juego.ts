import type { Locale } from "./config";
import type { ThemeId } from "@/domain/juego/stages";

/**
 * Textos del juego "Etapa del día" (/juego, /en/game, /pt/game…).
 * Regla: el juego no se llama como la carrera ni usa su nombre en títulos, botones o textos para compartir.
 * Solo aparece en la explicación de en qué se inspira (hay un test que lo vigila).
 * Van en cadenas con {huecos} y no en funciones: se pasan del servidor al navegador.
 */
export type GameT = {
  seoTitle: string; seoDescription: string; crumb: string; title: string; lead: string;
  play: string; playStage: string; todayIs: string; prologue: string; stage: string; training: string;
  themes: Record<ThemeId, string>;
  refuge: string;
  inspired: string; trainingNote: string;
  stagesTitle: string; stagesLead: string; opens: string; best: string; testing: string;
  howTitle: string; steps: { title: string; text: string }[];
  guideCta: string; guideText: string;
  faqTitle: string; faqs: { q: string; a: string }[];
  cardTitle: string; cardText: string;
  hud: {
    loading: string; start: string; go: string; touch: string; keys: string; tip: string;
    left: string; right: string; straight: string; ditch: string; offPiste: string; rejoin: string; zoneIn: string; zoneOut: string; finish: string; startBox: string;
    trip: string; heading: string; wpOk: string; missed: string; hit: string; crash: string; speeding: string; lost: string; reset: string; resetDone: string;
    pause: string; resume: string; restart: string; exit: string; sound: string; gas: string; brake: string; steer: string; noWebgl: string;
  };
  result: {
    title: string; time: string; penalties: string; waypoints: string; resets: string; speeding: string; total: string; clean: string; record: string;
    gold: string; silver: string; bronze: string; none: string; nextMedal: string;
    whatsapp: string; share: string; copied: string; again: string; close: string; tomorrow: string; wear: string; shop: string;
    story: string; storyHint: string; challenge: string;
  };
  ranking: { title: string; empty: string; enter: string; letter: string; up: string; down: string; save: string; saving: string; rank: string; out: string; bad: string; error: string };
};

const es: GameT = {
  seoTitle: "Juego de rally raid gratis: conduce con roadbook en el móvil",
  seoDescription: "Etapa del día: cada día una etapa nueva de rally raid, la misma para todos. Conduce un 4x4 clásico con roadbook, CAP y waypoints. Gratis y sin instalar nada.",
  crumb: "Etapa del día", title: "Etapa del día.",
  lead: "Un Pajero de 1989, un roadbook y una etapa nueva cada día. La misma para todos, así que no hay excusas.",
  play: "Correr la etapa", playStage: "Correr", todayIs: "Hoy toca", prologue: "Prólogo", stage: "Etapa {n}", training: "Entrenamiento",
  themes: { algarve: "Tierra roja y monte bajo", steppe: "Meseta de piedra y esparto", hamada: "Pedregal y lenguas de arena", atlas: "Pistas de montaña", sahara: "Dunas y arena abierta", palmeral: "Palmeral y tierra roja" },
  refuge: "Refugio",
  inspired: "Recorrido aproximado, inspirado en el Dakar 2027: {route}, unos {km} km cronometrados en la carrera de verdad. El trazado real no es público (el roadbook se entrega justo antes de salir), así que este terreno lo hemos generado nosotros.",
  trainingNote: "Hoy no hay etapa de carrera: toca entrenar en un terreno inventado. Mañana, otro.",
  stagesTitle: "Las etapas", stagesLead: "Del 9 al 23 de enero de 2027 se abre una por día de carrera, a la vez que la de verdad. Las que ya están abiertas se quedan para repetirlas.",
  opens: "Se abre el {date}", best: "Tu mejor tiempo", testing: "Versión de prueba: todas las etapas abiertas",
  howTitle: "Cómo se juega",
  steps: [
    { title: "Mira la viñeta", text: "Arriba tienes el roadbook. El dibujo se lee de abajo arriba: tú llegas por el punto y sales por la flecha. Las pistas finas son para despistarte." },
    { title: "Clava el CAP", text: "Es el rumbo de salida en grados. Donde se acaba la pista solo te queda eso: iguala tu rumbo al CAP que sale abajo en amarillo y tira recto. En verde, vas clavado." },
    { title: "Valida los waypoints", text: "La flecha solo aparece cuando estás cerca, como en carrera. Cada waypoint que te saltas son 30 segundos." },
    { title: "Cuenta las exclamaciones", text: "Una avisa. Con tres, o frenas o te dejas media suspensión en la zanja. Y en la aldea, a 50." },
  ],
  guideCta: "Cómo leer un roadbook", guideText: "¿Quieres entenderlo de verdad? Lo contamos en la guía, con lo que hemos aprendido en el Pajero.",
  faqTitle: "Preguntas frecuentes",
  faqs: [
    { q: "¿El recorrido es el de la carrera de verdad?", a: "No. Lo único público son las ciudades, las fechas y los kilómetros, y eso es lo que usamos. El trazado y el terreno son aproximados y los generamos nosotros. Este juego no tiene relación con la organización del Dakar." },
    { q: "¿Cuándo sale la etapa nueva?", a: "Cada medianoche, hora peninsular española. En los días de carrera toca la etapa que corresponde y el resto, un entrenamiento distinto." },
    { q: "¿Hay que instalar algo o registrarse?", a: "No. Se juega en el navegador, en el móvil o en el ordenador. Tus tiempos se guardan en tu dispositivo y, si quieres salir en la tabla, pones tres iniciales como en las recreativas." },
    { q: "¿Cómo se maneja?", a: "En el móvil, dirección con el pulgar izquierdo y gas y freno con el derecho. En el ordenador, flechas o WASD, y la R para volver a la ruta." },
  ],
  cardTitle: "Etapa del día: el juego", cardText: "Conduce el Pajero con roadbook. Cada día, una etapa nueva, y la misma para todos.",
  hud: {
    loading: "Preparando la etapa…", start: "Salida", go: "¡Dale!", touch: "Pulgar izquierdo, dirección. Pulgar derecho, gas y freno.", keys: "Flechas o WASD para conducir. R para volver a la ruta.", tip: "La viñeta se lee de abajo arriba. Sigue la flecha gorda.",
    left: "Izquierda", right: "Derecha", straight: "Recto", ditch: "Zanja", offPiste: "Fuera de pista", rejoin: "Enlaza pista", zoneIn: "Zona de 50", zoneOut: "Fin de zona", finish: "Meta", startBox: "Salida",
    trip: "Trip", heading: "Rumbo", wpOk: "Waypoint validado", missed: "Waypoint perdido, +30 s", hit: "¡Golpe!", crash: "¡Ahí había algo!", speeding: "¡Vas a más de 50!", lost: "Te has salido de la ruta", reset: "Volver a la ruta (+15 s)", resetDone: "De vuelta a la ruta, +15 s",
    pause: "Pausa", resume: "Seguir", restart: "Empezar de nuevo", exit: "Salir", sound: "Sonido", gas: "Gas", brake: "Freno", steer: "Dirección", noWebgl: "Tu navegador no puede mostrar gráficos 3D. Prueba con otro o actualízalo.",
  },
  result: {
    title: "Etapa terminada", time: "Tiempo", penalties: "Penalización", waypoints: "Waypoints perdidos", resets: "Vueltas a la ruta", speeding: "Exceso en la aldea", total: "Total", clean: "Ni un waypoint perdido. Buen copiloto.", record: "Tu mejor tiempo hasta ahora",
    gold: "Oro", silver: "Plata", bronze: "Bronce", none: "Has llegado, que no es poco", nextMedal: "Para {medal}: menos de {time}",
    whatsapp: "Pasar por WhatsApp", share: "Compartir", copied: "Copiado", again: "Otra vez", close: "Volver", tomorrow: "Mañana, etapa nueva.", wear: "La camiseta de esta etapa", shop: "Ver la tienda",
    story: "Subir a historias", storyHint: "Enlace copiado. En la historia, añade el sticker «Enlace» y pégalo: así tus amigos entran de un toque.", challenge: "¿Me ganas?",
  },
  ranking: { title: "Los 10 mejores de hoy", empty: "Nadie en la tabla todavía. Tienes la primera línea libre.", enter: "Pon tus iniciales", letter: "Letra", up: "Subir letra", down: "Bajar letra", save: "A la tabla", saving: "Guardando…", rank: "Puesto {n}", out: "Fuera de los 100 mejores, por ahora", bad: "Prueba con otras tres letras.", error: "No se ha podido guardar. Prueba otra vez." },
};

const en: GameT = {
  seoTitle: "Free rally raid game: drive with a roadbook on your phone",
  seoDescription: "Stage of the Day: a new rally raid stage every day, the same for everyone. Drive a classic 4x4 with roadbook, CAP headings and waypoints. Free, no install.",
  crumb: "Stage of the Day", title: "Stage of the Day.",
  lead: "A 1989 Pajero, a roadbook and a new stage every day. It's the same one for everybody, so no excuses.",
  play: "Drive today's stage", playStage: "Drive", todayIs: "Today", prologue: "Prologue", stage: "Stage {n}", training: "Training",
  themes: { algarve: "Red dirt and scrubland", steppe: "Stony plateau and esparto grass", hamada: "Rock fields and tongues of sand", atlas: "Mountain tracks", sahara: "Dunes and open sand", palmeral: "Palm groves and red earth" },
  refuge: "Refuge",
  inspired: "Approximate route, inspired by the 2027 Dakar: {route}, around {km} timed km in the real race. The actual course isn't public (crews get the roadbook just before the start), so we generated this terrain ourselves.",
  trainingNote: "No race stage today, so it's training on made-up terrain. A different one tomorrow.",
  stagesTitle: "The stages", stagesLead: "From 9 to 23 January 2027 one opens on each race day, alongside the real thing. Once a stage is open, it stays open.",
  opens: "Opens {date}", best: "Your best time", testing: "Test version: all stages unlocked",
  howTitle: "How to play",
  steps: [
    { title: "Read the box", text: "The roadbook sits at the top. Read the drawing from the bottom up: you arrive at the dot and leave by the arrow. The thin tracks are there to fool you." },
    { title: "Hold the CAP", text: "It's the exit heading in degrees. Where the track runs out it's all you've got: match your heading to the yellow CAP at the bottom and drive straight. Green means you're spot on." },
    { title: "Hit the waypoints", text: "The arrow only shows up when you're close, just like in a race. Every waypoint you miss costs 30 seconds." },
    { title: "Count the exclamation marks", text: "One is a warning. Three means brake, or leave half your suspension in the ditch. And it's 50 km/h through the village." },
  ],
  guideCta: "How to read a roadbook", guideText: "Want to understand it properly? It's all in our guide, with what we've learned in the Pajero.",
  faqTitle: "FAQ",
  faqs: [
    { q: "Is this the real race route?", a: "No. Only the towns, dates and distances are public, and that's what we use. The course and the terrain are approximate and generated by us. This game has no connection with the Dakar organisers." },
    { q: "When does the new stage come out?", a: "Every midnight, Spanish mainland time. On race days you get the matching stage; on the others, a different training run." },
    { q: "Do I need to install anything or sign up?", a: "No. It runs in your browser, on a phone or a computer. Your times stay on your device and, if you want to be on the board, you enter three initials, arcade style." },
    { q: "What are the controls?", a: "On a phone, steer with your left thumb and use your right one for throttle and brake. On a computer, arrow keys or WASD, and R to get back to the route." },
  ],
  cardTitle: "Stage of the Day: the game", cardText: "Drive the Pajero by roadbook. A new stage every day, the same for everyone.",
  hud: {
    loading: "Getting the stage ready…", start: "Start", go: "Go!", touch: "Left thumb steers. Right thumb for throttle and brake.", keys: "Arrow keys or WASD to drive. R to get back to the route.", tip: "Read the box from the bottom up. Follow the thick arrow.",
    left: "Left", right: "Right", straight: "Straight on", ditch: "Ditch", offPiste: "Off-piste", rejoin: "Rejoin track", zoneIn: "50 zone", zoneOut: "End of zone", finish: "Finish", startBox: "Start",
    trip: "Trip", heading: "Heading", wpOk: "Waypoint validated", missed: "Waypoint missed, +30 s", hit: "Big hit!", crash: "That was solid!", speeding: "You're over 50!", lost: "You're off the route", reset: "Back to the route (+15 s)", resetDone: "Back on the route, +15 s",
    pause: "Pause", resume: "Resume", restart: "Start over", exit: "Exit", sound: "Sound", gas: "Throttle", brake: "Brake", steer: "Steering", noWebgl: "Your browser can't show 3D graphics. Try another one or update it.",
  },
  result: {
    title: "Stage complete", time: "Time", penalties: "Penalties", waypoints: "Missed waypoints", resets: "Returns to route", speeding: "Speeding in the village", total: "Total", clean: "Not a single waypoint missed. Good co-driver.", record: "Your best time so far",
    gold: "Gold", silver: "Silver", bronze: "Bronze", none: "You made it, and that counts", nextMedal: "For {medal}: under {time}",
    whatsapp: "Send on WhatsApp", share: "Share", copied: "Copied", again: "Again", close: "Back", tomorrow: "New stage tomorrow.", wear: "The t-shirt for this stage", shop: "See the shop",
    story: "Post to stories", storyHint: "Link copied. In your story, add the “Link” sticker and paste it, so friends can jump in with one tap.", challenge: "Can you beat me?",
  },
  ranking: { title: "Today's top 10", empty: "Nobody on the board yet. The top line is all yours.", enter: "Enter your initials", letter: "Letter", up: "Next letter", down: "Previous letter", save: "Save score", saving: "Saving…", rank: "You're number {n}", out: "Outside the top 100, for now", bad: "Try three different letters.", error: "Couldn't save it. Try again." },
};

const pt: GameT = {
  seoTitle: "Jogo de rally raid grátis: conduz com roadbook no telemóvel",
  seoDescription: "Etapa do dia: todos os dias uma etapa nova de rally raid, igual para todos. Conduz um 4x4 clássico com roadbook, CAP e waypoints. Grátis e sem instalar.",
  crumb: "Etapa do dia", title: "Etapa do dia.",
  lead: "Um Pajero de 1989, um roadbook e uma etapa nova todos os dias. É igual para todos, por isso não há desculpas.",
  play: "Correr a etapa", playStage: "Correr", todayIs: "Hoje", prologue: "Prólogo", stage: "Etapa {n}", training: "Treino",
  themes: { algarve: "Terra vermelha e mato", steppe: "Planalto de pedra e esparto", hamada: "Pedra e línguas de areia", atlas: "Pistas de montanha", sahara: "Dunas e areia aberta", palmeral: "Palmeiral e terra vermelha" },
  refuge: "Refúgio",
  inspired: "Percurso aproximado, inspirado no Dakar 2027: {route}, cerca de {km} km cronometrados na corrida a sério. O traçado real não é público (o roadbook é entregue mesmo antes da partida), por isso este terreno foi gerado por nós.",
  trainingNote: "Hoje não há etapa de corrida: é dia de treino num terreno inventado. Amanhã há outro.",
  stagesTitle: "As etapas", stagesLead: "De 9 a 23 de janeiro de 2027 abre uma em cada dia de corrida, ao mesmo tempo que a verdadeira. As que já abriram ficam abertas para repetir.",
  opens: "Abre a {date}", best: "O teu melhor tempo", testing: "Versão de teste: todas as etapas abertas",
  howTitle: "Como se joga",
  steps: [
    { title: "Olha para a vinheta", text: "O roadbook está em cima. O desenho lê-se de baixo para cima: chegas pelo ponto e sais pela seta. As pistas finas estão lá para te enganar." },
    { title: "Mantém o CAP", text: "É o rumo de saída em graus. Onde a pista acaba, só tens isso: iguala o teu rumo ao CAP a amarelo em baixo e segue a direito. A verde, vais certinho." },
    { title: "Valida os waypoints", text: "A seta só aparece quando estás perto, como na corrida. Cada waypoint falhado são 30 segundos." },
    { title: "Conta os pontos de exclamação", text: "Um avisa. Com três, ou travas ou deixas meia suspensão na vala. E na aldeia, a 50." },
  ],
  guideCta: "Como ler um roadbook", guideText: "Queres perceber a sério? Está tudo no nosso guia, com o que aprendemos no Pajero.",
  faqTitle: "Perguntas frequentes",
  faqs: [
    { q: "O percurso é o da corrida verdadeira?", a: "Não. Só as cidades, as datas e os quilómetros são públicos, e é isso que usamos. O traçado e o terreno são aproximados e gerados por nós. Este jogo não tem ligação à organização do Dakar." },
    { q: "Quando sai a etapa nova?", a: "Todos os dias à meia-noite de Espanha continental (23h em Portugal continental). Nos dias de corrida sai a etapa correspondente; nos outros, um treino diferente." },
    { q: "É preciso instalar alguma coisa ou registar-me?", a: "Não. Joga-se no navegador, no telemóvel ou no computador. Os teus tempos ficam no teu dispositivo e, se quiseres aparecer na tabela, escreves três iniciais, como nas máquinas de arcada." },
    { q: "Como se conduz?", a: "No telemóvel, direção com o polegar esquerdo, acelerador e travão com o direito. No computador, setas ou WASD, e R para voltar à rota." },
  ],
  cardTitle: "Etapa do dia: o jogo", cardText: "Conduz o Pajero com roadbook. Todos os dias uma etapa nova, igual para todos.",
  hud: {
    loading: "A preparar a etapa…", start: "Partida", go: "Vai!", touch: "Polegar esquerdo, direção. Polegar direito, acelerador e travão.", keys: "Setas ou WASD para conduzir. R para voltar à rota.", tip: "A vinheta lê-se de baixo para cima. Segue a seta grossa.",
    left: "Esquerda", right: "Direita", straight: "Em frente", ditch: "Vala", offPiste: "Fora de pista", rejoin: "Retoma a pista", zoneIn: "Zona de 50", zoneOut: "Fim de zona", finish: "Meta", startBox: "Partida",
    trip: "Trip", heading: "Rumo", wpOk: "Waypoint validado", missed: "Waypoint falhado, +30 s", hit: "Pancada!", crash: "Havia ali qualquer coisa!", speeding: "Vais a mais de 50!", lost: "Saíste da rota", reset: "Voltar à rota (+15 s)", resetDone: "De volta à rota, +15 s",
    pause: "Pausa", resume: "Continuar", restart: "Recomeçar", exit: "Sair", sound: "Som", gas: "Acelerador", brake: "Travão", steer: "Direção", noWebgl: "O teu navegador não consegue mostrar gráficos 3D. Experimenta outro ou atualiza-o.",
  },
  result: {
    title: "Etapa concluída", time: "Tempo", penalties: "Penalização", waypoints: "Waypoints falhados", resets: "Regressos à rota", speeding: "Excesso na aldeia", total: "Total", clean: "Nem um waypoint falhado. Bom navegador.", record: "O teu melhor tempo até agora",
    gold: "Ouro", silver: "Prata", bronze: "Bronze", none: "Chegaste, e já não é pouco", nextMedal: "Para {medal}: menos de {time}",
    whatsapp: "Enviar por WhatsApp", share: "Partilhar", copied: "Copiado", again: "Outra vez", close: "Voltar", tomorrow: "Amanhã há etapa nova.", wear: "A t-shirt desta etapa", shop: "Ver a loja",
    story: "Publicar nas histórias", storyHint: "Ligação copiada. Na história, adiciona o autocolante de ligação e cola-a: assim os teus amigos entram com um toque.", challenge: "Consegues bater-me?",
  },
  ranking: { title: "Os 10 melhores de hoje", empty: "Ainda ninguém na tabela. A primeira linha está livre para ti.", enter: "Escreve as tuas iniciais", letter: "Letra", up: "Letra seguinte", down: "Letra anterior", save: "Para a tabela", saving: "A guardar…", rank: "{n}.º lugar", out: "Fora dos 100 melhores, por agora", bad: "Experimenta outras três letras.", error: "Não foi possível guardar. Tenta outra vez." },
};

const fr: GameT = {
  seoTitle: "Jeu de rallye-raid gratuit : pilote au roadbook sur mobile",
  seoDescription: "L'étape du jour : chaque jour une nouvelle étape de rallye-raid, la même pour tous. Un 4x4 ancien, un roadbook, un CAP et des waypoints. Gratuit.",
  crumb: "L'étape du jour", title: "L'étape du jour.",
  lead: "Un Pajero de 1989, un roadbook et une nouvelle étape chaque jour. La même pour tout le monde, donc pas d'excuses.",
  play: "Prendre le départ", playStage: "Rouler", todayIs: "Aujourd'hui", prologue: "Prologue", stage: "Étape {n}", training: "Entraînement",
  themes: { algarve: "Terre rouge et maquis", steppe: "Plateau caillouteux et alfa", hamada: "Cailloux et langues de sable", atlas: "Pistes de montagne", sahara: "Dunes et sable ouvert", palmeral: "Palmeraie et terre rouge" },
  refuge: "Refuge",
  inspired: "Parcours approximatif, inspiré du Dakar 2027 : {route}, environ {km} km chronométrés dans la vraie course. Le tracé réel n'est pas public (le roadbook est remis juste avant le départ), alors nous avons généré ce terrain nous-mêmes.",
  trainingNote: "Pas d'étape de course aujourd'hui : on s'entraîne sur un terrain inventé. Un autre demain.",
  stagesTitle: "Les étapes", stagesLead: "Du 9 au 23 janvier 2027, une étape ouvre chaque jour de course, en même temps que la vraie. Une fois ouverte, elle le reste.",
  opens: "Ouvre le {date}", best: "Ton meilleur temps", testing: "Version de test : toutes les étapes sont ouvertes",
  howTitle: "Comment jouer",
  steps: [
    { title: "Lis la case", text: "Le roadbook est en haut. Le dessin se lit de bas en haut : tu arrives par le point et repars par la flèche. Les pistes fines sont là pour te piéger." },
    { title: "Tiens le CAP", text: "C'est la direction de sortie en degrés. Quand la piste disparaît, il ne reste que ça : aligne ton cap sur le CAP affiché en jaune en bas et file tout droit. En vert, tu es pile dessus." },
    { title: "Valide les waypoints", text: "La flèche n'apparaît que quand tu es proche, comme en course. Chaque waypoint manqué coûte 30 secondes." },
    { title: "Compte les points d'exclamation", text: "Un seul prévient. À trois, freine ou laisse la moitié de la suspension dans le fossé. Et dans le village, 50 maxi." },
  ],
  guideCta: "Comment lire un roadbook", guideText: "Envie de vraiment comprendre ? Tout est dans notre guide, avec ce que nous avons appris dans le Pajero.",
  faqTitle: "Questions fréquentes",
  faqs: [
    { q: "Est-ce le parcours de la vraie course ?", a: "Non. Seuls les villes, les dates et les kilométrages sont publics, et c'est ce que nous utilisons. Le tracé et le terrain sont approximatifs et générés par nos soins. Ce jeu n'a aucun lien avec l'organisation du Dakar." },
    { q: "Quand sort la nouvelle étape ?", a: "Chaque nuit à minuit, heure de Paris et de Madrid. Les jours de course, c'est l'étape correspondante ; les autres jours, un entraînement différent." },
    { q: "Faut-il installer quelque chose ou s'inscrire ?", a: "Non. Le jeu tourne dans le navigateur, sur mobile ou ordinateur. Tes temps restent sur ton appareil et, si tu veux figurer au tableau, tu entres trois initiales comme sur une borne d'arcade." },
    { q: "Quelles sont les commandes ?", a: "Sur mobile, direction au pouce gauche, accélérateur et frein au pouce droit. Sur ordinateur, flèches ou WASD, et R pour revenir sur la route." },
  ],
  cardTitle: "L'étape du jour : le jeu", cardText: "Pilote le Pajero au roadbook. Une nouvelle étape chaque jour, la même pour tous.",
  hud: {
    loading: "Préparation de l'étape…", start: "Départ", go: "Vas-y !", touch: "Pouce gauche, direction. Pouce droit, accélérateur et frein.", keys: "Flèches ou WASD pour piloter. R pour revenir sur la route.", tip: "La case se lit de bas en haut. Suis la grosse flèche.",
    left: "À gauche", right: "À droite", straight: "Tout droit", ditch: "Fossé", offPiste: "Hors-piste", rejoin: "Reprendre la piste", zoneIn: "Zone à 50", zoneOut: "Fin de zone", finish: "Arrivée", startBox: "Départ",
    trip: "Trip", heading: "Cap", wpOk: "Waypoint validé", missed: "Waypoint manqué, +30 s", hit: "Gros choc !", crash: "Il y avait quelque chose !", speeding: "Tu dépasses 50 !", lost: "Tu as quitté la route", reset: "Revenir sur la route (+15 s)", resetDone: "De retour sur la route, +15 s",
    pause: "Pause", resume: "Reprendre", restart: "Recommencer", exit: "Quitter", sound: "Son", gas: "Gaz", brake: "Frein", steer: "Direction", noWebgl: "Ton navigateur ne peut pas afficher la 3D. Essaies-en un autre ou mets-le à jour.",
  },
  result: {
    title: "Étape terminée", time: "Temps", penalties: "Pénalités", waypoints: "Waypoints manqués", resets: "Retours sur la route", speeding: "Excès dans le village", total: "Total", clean: "Aucun waypoint manqué. Bon copilote.", record: "Ton meilleur temps à ce jour",
    gold: "Or", silver: "Argent", bronze: "Bronze", none: "Arrivée franchie, c'est déjà ça", nextMedal: "{medal} : moins de {time}",
    whatsapp: "Envoyer sur WhatsApp", share: "Partager", copied: "Copié", again: "Encore", close: "Retour", tomorrow: "Nouvelle étape demain.", wear: "Le t-shirt de cette étape", shop: "Voir la boutique",
    story: "Publier en story", storyHint: "Lien copié. Dans ta story, ajoute le sticker « Lien » et colle-le : tes amis entrent en un geste.", challenge: "Tu fais mieux ?",
  },
  ranking: { title: "Les 10 meilleurs du jour", empty: "Personne au tableau pour l'instant. La première ligne est à toi.", enter: "Entre tes initiales", letter: "Lettre", up: "Lettre suivante", down: "Lettre précédente", save: "Au tableau", saving: "Enregistrement…", rank: "Place n° {n}", out: "Hors du top 100, pour l'instant", bad: "Essaie trois autres lettres.", error: "Enregistrement impossible. Réessaie." },
};

const it: GameT = {
  seoTitle: "Gioco di rally raid gratis: guida col roadbook dal telefono",
  seoDescription: "Tappa del giorno: ogni giorno una nuova tappa di rally raid, uguale per tutti. Guida un 4x4 classico con roadbook, CAP e waypoint. Gratis, senza installare.",
  crumb: "Tappa del giorno", title: "Tappa del giorno.",
  lead: "Un Pajero del 1989, un roadbook e una tappa nuova ogni giorno. È la stessa per tutti, quindi niente scuse.",
  play: "Corri la tappa", playStage: "Corri", todayIs: "Oggi", prologue: "Prologo", stage: "Tappa {n}", training: "Allenamento",
  themes: { algarve: "Terra rossa e macchia", steppe: "Altopiano sassoso e sparto", hamada: "Pietraie e lingue di sabbia", atlas: "Piste di montagna", sahara: "Dune e sabbia aperta", palmeral: "Palmeto e terra rossa" },
  refuge: "Rifugio",
  inspired: "Percorso approssimativo, ispirato alla Dakar 2027: {route}, circa {km} km cronometrati nella gara vera. Il tracciato reale non è pubblico (il roadbook viene consegnato poco prima del via), quindi questo terreno l'abbiamo generato noi.",
  trainingNote: "Oggi non c'è tappa di gara: ci si allena su un terreno inventato. Domani un altro.",
  stagesTitle: "Le tappe", stagesLead: "Dal 9 al 23 gennaio 2027 ne apre una per ogni giorno di gara, insieme a quella vera. Quelle già aperte restano disponibili.",
  opens: "Apre il {date}", best: "Il tuo miglior tempo", testing: "Versione di prova: tutte le tappe aperte",
  howTitle: "Come si gioca",
  steps: [
    { title: "Guarda la vignetta", text: "In alto c'è il roadbook. Il disegno si legge dal basso verso l'alto: arrivi dal punto ed esci dalla freccia. Le piste sottili servono a ingannarti." },
    { title: "Tieni il CAP", text: "È la direzione di uscita in gradi. Dove la pista finisce hai solo quello: porta la tua rotta sul CAP in giallo in basso e vai dritto. Se è verde, sei perfetto." },
    { title: "Convalida i waypoint", text: "La freccia compare solo quando sei vicino, come in gara. Ogni waypoint saltato costa 30 secondi." },
    { title: "Conta i punti esclamativi", text: "Uno avvisa. Con tre, o freni o lasci mezza sospensione nel fosso. E nel villaggio, a 50." },
  ],
  guideCta: "Come leggere un roadbook", guideText: "Vuoi capirlo davvero? È tutto nella nostra guida, con quello che abbiamo imparato sul Pajero.",
  faqTitle: "Domande frequenti",
  faqs: [
    { q: "È il percorso della gara vera?", a: "No. Di pubblico ci sono solo città, date e chilometri, ed è quello che usiamo. Il tracciato e il terreno sono approssimativi e generati da noi. Questo gioco non ha alcun legame con l'organizzazione della Dakar." },
    { q: "Quando esce la nuova tappa?", a: "Ogni notte a mezzanotte, ora italiana. Nei giorni di gara esce la tappa corrispondente; negli altri, un allenamento diverso." },
    { q: "Devo installare qualcosa o registrarmi?", a: "No. Si gioca nel browser, dal telefono o dal computer. I tuoi tempi restano sul tuo dispositivo e, se vuoi comparire in classifica, inserisci tre iniziali come nei cabinati." },
    { q: "Come si guida?", a: "Sul telefono, sterzo con il pollice sinistro, gas e freno con il destro. Sul computer, frecce o WASD, e R per tornare sul percorso." },
  ],
  cardTitle: "Tappa del giorno: il gioco", cardText: "Guida il Pajero col roadbook. Ogni giorno una tappa nuova, uguale per tutti.",
  hud: {
    loading: "Preparo la tappa…", start: "Partenza", go: "Via!", touch: "Pollice sinistro, sterzo. Pollice destro, gas e freno.", keys: "Frecce o WASD per guidare. R per tornare sul percorso.", tip: "La vignetta si legge dal basso verso l'alto. Segui la freccia spessa.",
    left: "Sinistra", right: "Destra", straight: "Dritto", ditch: "Fosso", offPiste: "Fuori pista", rejoin: "Riprendi la pista", zoneIn: "Zona 50", zoneOut: "Fine zona", finish: "Arrivo", startBox: "Partenza",
    trip: "Trip", heading: "Rotta", wpOk: "Waypoint convalidato", missed: "Waypoint saltato, +30 s", hit: "Che botta!", crash: "Lì c'era qualcosa!", speeding: "Superi i 50!", lost: "Sei fuori percorso", reset: "Torna sul percorso (+15 s)", resetDone: "Di nuovo sul percorso, +15 s",
    pause: "Pausa", resume: "Riprendi", restart: "Ricomincia", exit: "Esci", sound: "Audio", gas: "Gas", brake: "Freno", steer: "Sterzo", noWebgl: "Il tuo browser non può mostrare la grafica 3D. Provane un altro o aggiornalo.",
  },
  result: {
    title: "Tappa conclusa", time: "Tempo", penalties: "Penalità", waypoints: "Waypoint saltati", resets: "Ritorni sul percorso", speeding: "Eccesso nel villaggio", total: "Totale", clean: "Nemmeno un waypoint saltato. Bravo navigatore.", record: "Il tuo miglior tempo finora",
    gold: "Oro", silver: "Argento", bronze: "Bronzo", none: "Sei arrivato, e non è poco", nextMedal: "Per {medal}: meno di {time}",
    whatsapp: "Manda su WhatsApp", share: "Condividi", copied: "Copiato", again: "Ancora", close: "Indietro", tomorrow: "Domani, tappa nuova.", wear: "La maglietta di questa tappa", shop: "Vedi il negozio",
    story: "Pubblica nelle storie", storyHint: "Link copiato. Nella storia aggiungi l'adesivo «Link» e incollalo: così i tuoi amici entrano con un tocco.", challenge: "Mi batti?",
  },
  ranking: { title: "I 10 migliori di oggi", empty: "Ancora nessuno in classifica. La prima riga è libera.", enter: "Inserisci le tue iniziali", letter: "Lettera", up: "Lettera successiva", down: "Lettera precedente", save: "In classifica", saving: "Salvo…", rank: "Posizione {n}", out: "Fuori dai primi 100, per ora", bad: "Prova con altre tre lettere.", error: "Non è stato possibile salvare. Riprova." },
};

const de: GameT = {
  seoTitle: "Rallye-Raid-Spiel gratis: mit Roadbook am Handy fahren",
  seoDescription: "Etappe des Tages: jeden Tag eine neue Rallye-Raid-Etappe, für alle dieselbe. Klassischer Geländewagen, Roadbook, CAP und Wegpunkte. Gratis, ohne Installation.",
  crumb: "Etappe des Tages", title: "Etappe des Tages.",
  lead: "Ein Pajero von 1989, ein Roadbook und jeden Tag eine neue Etappe. Für alle dieselbe, also keine Ausreden.",
  play: "Etappe fahren", playStage: "Fahren", todayIs: "Heute", prologue: "Prolog", stage: "Etappe {n}", training: "Training",
  themes: { algarve: "Rote Erde und Buschland", steppe: "Steinige Hochebene mit Steppengras", hamada: "Geröll und Sandzungen", atlas: "Bergpisten", sahara: "Dünen und offener Sand", palmeral: "Palmenhain und rote Erde" },
  refuge: "Refugium",
  inspired: "Ungefähre Strecke, inspiriert von der Dakar 2027: {route}, rund {km} gewertete Kilometer im echten Rennen. Der tatsächliche Verlauf ist nicht öffentlich (das Roadbook gibt es erst kurz vor dem Start), deshalb haben wir dieses Gelände selbst erzeugt.",
  trainingNote: "Heute ist keine Rennetappe, also wird auf erfundenem Gelände trainiert. Morgen auf einem anderen.",
  stagesTitle: "Die Etappen", stagesLead: "Vom 9. bis 23. Januar 2027 öffnet an jedem Renntag eine, parallel zur echten. Was offen ist, bleibt offen.",
  opens: "Ab {date}", best: "Deine Bestzeit", testing: "Testversion: alle Etappen offen",
  howTitle: "So wird gespielt",
  steps: [
    { title: "Lies das Kästchen", text: "Oben ist das Roadbook. Die Zeichnung liest man von unten nach oben: Du kommst am Punkt an und fährst am Pfeil weiter. Die dünnen Pisten sollen dich täuschen." },
    { title: "Halte den CAP", text: "Das ist der Kurs in Grad, mit dem du weiterfährst. Wo die Piste aufhört, hast du nur ihn: Bring deinen Kurs auf den gelben CAP unten und fahr geradeaus. Bei Grün passt es genau." },
    { title: "Hol die Wegpunkte", text: "Der Pfeil erscheint erst, wenn du nah dran bist, wie im Rennen. Jeder verpasste Wegpunkt kostet 30 Sekunden." },
    { title: "Zähl die Ausrufezeichen", text: "Eins ist eine Warnung. Bei dreien bremst du, oder die halbe Federung bleibt im Graben. Und im Dorf gilt Tempo 50." },
  ],
  guideCta: "Roadbook lesen lernen", guideText: "Willst du es richtig verstehen? Steht alles in unserem Ratgeber, mit dem, was wir im Pajero gelernt haben.",
  faqTitle: "Häufige Fragen",
  faqs: [
    { q: "Ist das die echte Rennstrecke?", a: "Nein. Öffentlich sind nur Orte, Termine und Kilometer, und genau die verwenden wir. Verlauf und Gelände sind ungefähr und von uns erzeugt. Dieses Spiel hat nichts mit dem Veranstalter der Dakar zu tun." },
    { q: "Wann kommt die neue Etappe?", a: "Jede Nacht um Mitternacht deutscher Zeit. An Renntagen kommt die passende Etappe, an den anderen ein neues Training." },
    { q: "Muss ich etwas installieren oder mich anmelden?", a: "Nein. Das Spiel läuft im Browser, am Handy oder am Computer. Deine Zeiten bleiben auf deinem Gerät. Willst du auf die Liste, gibst du drei Initialen ein, wie am Spielautomaten." },
    { q: "Wie steuert man?", a: "Am Handy lenkst du mit dem linken Daumen, Gas und Bremse sind rechts. Am Computer Pfeiltasten oder WASD, und mit R geht es zurück auf die Strecke." },
  ],
  cardTitle: "Etappe des Tages: das Spiel", cardText: "Fahr den Pajero nach Roadbook. Jeden Tag eine neue Etappe, für alle dieselbe.",
  hud: {
    loading: "Etappe wird vorbereitet…", start: "Start", go: "Los!", touch: "Linker Daumen lenkt. Rechter Daumen für Gas und Bremse.", keys: "Pfeiltasten oder WASD zum Fahren. R bringt dich zurück auf die Strecke.", tip: "Das Kästchen liest man von unten nach oben. Folge dem dicken Pfeil.",
    left: "Links", right: "Rechts", straight: "Geradeaus", ditch: "Graben", offPiste: "Ohne Piste", rejoin: "Zurück auf Piste", zoneIn: "Tempo 50", zoneOut: "Ende der Zone", finish: "Ziel", startBox: "Start",
    trip: "Trip", heading: "Kurs", wpOk: "Wegpunkt gewertet", missed: "Wegpunkt verpasst, +30 s", hit: "Harter Schlag!", crash: "Da stand was!", speeding: "Du fährst über 50!", lost: "Du bist von der Strecke ab", reset: "Zurück zur Strecke (+15 s)", resetDone: "Wieder auf der Strecke, +15 s",
    pause: "Pause", resume: "Weiter", restart: "Neu starten", exit: "Beenden", sound: "Ton", gas: "Gas", brake: "Bremse", steer: "Lenkung", noWebgl: "Dein Browser kann keine 3D-Grafik anzeigen. Probier einen anderen oder aktualisiere ihn.",
  },
  result: {
    title: "Etappe geschafft", time: "Zeit", penalties: "Strafzeit", waypoints: "Verpasste Wegpunkte", resets: "Rückkehr zur Strecke", speeding: "Zu schnell im Dorf", total: "Gesamt", clean: "Kein Wegpunkt verpasst. Guter Beifahrer.", record: "Deine bisherige Bestzeit",
    gold: "Gold", silver: "Silber", bronze: "Bronze", none: "Angekommen, und das zählt", nextMedal: "Für {medal}: unter {time}",
    whatsapp: "Per WhatsApp senden", share: "Teilen", copied: "Kopiert", again: "Nochmal", close: "Zurück", tomorrow: "Morgen kommt eine neue Etappe.", wear: "Das T-Shirt zu dieser Etappe", shop: "Zum Shop",
    story: "In die Story", storyHint: "Link kopiert. Füge in deiner Story den Link-Sticker hinzu und setz ihn dort ein: So sind deine Freunde mit einem Tippen dabei.", challenge: "Schlägst du mich?",
  },
  ranking: { title: "Die 10 Besten von heute", empty: "Noch niemand auf der Liste. Die erste Zeile gehört dir.", enter: "Gib deine Initialen ein", letter: "Buchstabe", up: "Nächster Buchstabe", down: "Vorheriger Buchstabe", save: "Auf die Liste", saving: "Wird gespeichert…", rank: "Platz {n}", out: "Noch nicht unter den besten 100", bad: "Probier drei andere Buchstaben.", error: "Konnte nicht gespeichert werden. Versuch es noch mal." },
};

const dict: Record<Locale, GameT> = { es, en, pt, fr, it, de };
export const gameT = (locale: Locale) => dict[locale];
export const fill = (s: string, v: Record<string, string | number>) => s.replace(/\{(\w+)\}/g, (m, k: string) => String(v[k] ?? m));
