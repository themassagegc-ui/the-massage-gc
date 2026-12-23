import type { Locale } from '../i18n/locales';
import type { TreatmentCopy } from '../i18n/types';

/**
 * PACKS DE MASAJE — fuente única de verdad.
 *
 * Para añadir, quitar, cambiar precios o duraciones basta con editar este array.
 * La web ordena los packs de mayor a menor precio y marca automáticamente como
 * «Premium» los que tienen el precio más alto. Cada pack debe tener su texto en
 * los 6 idiomas (copia en `copy`).
 */
export interface Treatment {
  id: string;
  /** Precio en euros. */
  price: number;
  /** Duración en minutos. */
  minutes: number;
  copy: Record<Locale, TreatmentCopy>;
}

export const treatments: Treatment[] = [
  {
    id: 'deep-tissue-full',
    price: 105,
    minutes: 90,
    copy: {
      en: {
        name: 'Deep Tissue Massage Full Body',
        summary:
          'Slow, firm bodywork that reaches the deeper layers of muscle and connective tissue. Built to loosen stubborn knots, ease chronic tightness and give you back a body that moves freely.',
        highlights: [
          'Releases deep muscular tension and stiffness',
          'Improves tissue mobility across the whole body',
          'Ideal for athletes, active bodies and long-standing tightness',
        ],
      },
      es: {
        name: 'Masaje de tejido profundo, cuerpo completo',
        summary:
          'Trabajo manual lento y firme que llega a las capas más profundas del músculo y del tejido conectivo. Pensado para soltar nudos resistentes, aliviar la rigidez crónica y devolverte un cuerpo que se mueve con libertad.',
        highlights: [
          'Libera tensión muscular profunda y rigidez',
          'Mejora la movilidad de los tejidos en todo el cuerpo',
          'Ideal para deportistas, personas activas y tensiones persistentes',
        ],
      },
      de: {
        name: 'Ganzkörper-Tiefengewebsmassage',
        summary:
          'Langsame, kräftige Handarbeit, die bis in die tieferen Schichten von Muskeln und Bindegewebe reicht. Löst hartnäckige Knoten, lindert chronische Verspannungen und schenkt Ihnen ein Gefühl von freier Bewegung.',
        highlights: [
          'Löst tiefe Muskelverspannungen und Steifheit',
          'Verbessert die Gewebebeweglichkeit am ganzen Körper',
          'Ideal für Sportler, aktive Menschen und hartnäckige Verspannungen',
        ],
      },
      it: {
        name: 'Massaggio profondo a tutto il corpo',
        summary:
          'Lavoro manuale lento e deciso che raggiunge gli strati più profondi di muscoli e tessuto connettivo. Scioglie i nodi più ostinati, allevia la rigidità cronica e restituisce al corpo movimenti più liberi.',
        highlights: [
          'Rilascia tensioni muscolari profonde e rigidità',
          'Migliora la mobilità dei tessuti in tutto il corpo',
          'Ideale per sportivi, persone attive e tensioni durature',
        ],
      },
      no: {
        name: 'Dypvevsmassasje, hele kroppen',
        summary:
          'Rolig, fast håndarbeid som når de dypere lagene av muskler og bindevev. Løser gjenstridige knuter, lindrer kronisk stivhet og gir kroppen tilbake en friere bevegelse.',
        highlights: [
          'Løser dype muskelspenninger og stivhet',
          'Bedrer bevegeligheten i vevet i hele kroppen',
          'Ideelt for idrettsutøvere, aktive og langvarige spenninger',
        ],
      },
      sv: {
        name: 'Djupvävnadsmassage, hela kroppen',
        summary:
          'Långsamt, fast hantverk som når de djupare lagren av muskler och bindväv. Lossar envisa knutar, lindrar kronisk stelhet och ger kroppen tillbaka en friare rörelse.',
        highlights: [
          'Löser djupa muskelspänningar och stelhet',
          'Förbättrar vävnadernas rörlighet i hela kroppen',
          'Perfekt för idrottare, aktiva och långvariga spänningar',
        ],
      },
    },
  },
  {
    id: 'deep-relax',
    price: 105,
    minutes: 90,
    copy: {
      en: {
        name: 'Deep Relax & Tissue Release',
        summary:
          'The best of both worlds: a warm, flowing relaxation massage that eases into focused deep tissue work where you need it most, then closes with techniques that quiet the nervous system.',
        highlights: [
          'Starts with gentle, warming movements',
          'Targeted work on tight muscles and adhesions',
          'Calming finish to reduce stress and restore calm',
        ],
      },
      es: {
        name: 'Deep Relax & Tissue Release',
        summary:
          'Lo mejor de los dos mundos: un masaje relajante, cálido y fluido que da paso a un trabajo de tejido profundo donde más lo necesitas y termina con técnicas que calman el sistema nervioso.',
        highlights: [
          'Empieza con movimientos suaves que calientan',
          'Trabajo dirigido en músculos tensos y adherencias',
          'Final relajante para reducir el estrés y recuperar la calma',
        ],
      },
      de: {
        name: 'Deep Relax & Tissue Release',
        summary:
          'Das Beste aus beiden Welten: eine warme, fließende Entspannungsmassage, die dort in gezielte Tiefengewebsarbeit übergeht, wo Sie sie am meisten brauchen, und mit Techniken endet, die das Nervensystem beruhigen.',
        highlights: [
          'Beginnt mit sanften, wärmenden Bewegungen',
          'Gezielte Arbeit an verspannten Muskeln und Verklebungen',
          'Ruhiger Abschluss, der Stress abbaut und Gelassenheit schenkt',
        ],
      },
      it: {
        name: 'Deep Relax & Tissue Release',
        summary:
          'Il meglio di entrambi i mondi: un massaggio rilassante, caldo e fluido che lascia spazio al lavoro profondo dove serve di più e si chiude con tecniche che calmano il sistema nervoso.',
        highlights: [
          'Inizia con movimenti delicati che riscaldano',
          'Lavoro mirato su muscoli tesi e aderenze',
          'Finale rilassante per ridurre lo stress e ritrovare la calma',
        ],
      },
      no: {
        name: 'Deep Relax & Tissue Release',
        summary:
          'Det beste fra to verdener: en varm, flytende avslapningsmassasje som går over i målrettet dypvevsarbeid der du trenger det mest, og avsluttes med teknikker som roer nervesystemet.',
        highlights: [
          'Starter med myke, varmende bevegelser',
          'Målrettet arbeid på stramme muskler og sammenvoksninger',
          'Rolig avslutning som reduserer stress og gir ro',
        ],
      },
      sv: {
        name: 'Deep Relax & Tissue Release',
        summary:
          'Det bästa av två världar: en varm, flytande avslappningsmassage som övergår i riktad djupvävnadsmassage där du behöver det mest och avslutas med tekniker som lugnar nervsystemet.',
        highlights: [
          'Börjar med mjuka, värmande rörelser',
          'Riktat arbete på spända muskler och sammanväxningar',
          'Lugn avslutning som minskar stress och ger ro',
        ],
      },
    },
  },
  {
    id: 'relax-restore',
    price: 100,
    minutes: 90,
    copy: {
      en: {
        name: 'Relax & Restore Full Body',
        summary:
          'A full-body reset for body and mind. Long, rhythmic strokes, soft kneading and unhurried pressure help you switch off, boost circulation and leave the everyday behind.',
        highlights: [
          'Deeply relaxing from head to toe',
          'Improves circulation and eases everyday tension',
          'For anyone who needs to slow down and recharge',
        ],
      },
      es: {
        name: 'Relax & Restore, cuerpo completo',
        summary:
          'Un reinicio de cuerpo y mente. Pasadas largas y rítmicas, amasamientos suaves y una presión sin prisa te ayudan a desconectar, mejorar la circulación y dejar atrás el día a día.',
        highlights: [
          'Relajación profunda de pies a cabeza',
          'Mejora la circulación y alivia la tensión cotidiana',
          'Para quien necesita bajar el ritmo y recargar energía',
        ],
      },
      de: {
        name: 'Relax & Restore Ganzkörper',
        summary:
          'Ein Reset für Körper und Geist. Lange, rhythmische Züge, sanfte Knetgriffe und druckvolle Ruhe helfen Ihnen abzuschalten, die Durchblutung anzuregen und den Alltag hinter sich zu lassen.',
        highlights: [
          'Tiefe Entspannung von Kopf bis Fuß',
          'Fördert die Durchblutung und löst Alltagsverspannungen',
          'Für alle, die runterkommen und neue Kraft tanken möchten',
        ],
      },
      it: {
        name: 'Relax & Restore tutto il corpo',
        summary:
          'Un reset per corpo e mente. Passate lunghe e ritmiche, impastamenti morbidi e una pressione senza fretta ti aiutano a staccare, migliorare la circolazione e lasciarti alle spalle la giornata.',
        highlights: [
          'Rilassamento profondo dalla testa ai piedi',
          'Migliora la circolazione e allevia le tensioni quotidiane',
          'Per chi ha bisogno di rallentare e ricaricarsi',
        ],
      },
      no: {
        name: 'Relax & Restore, hele kroppen',
        summary:
          'En nullstilling for kropp og sinn. Lange, rytmiske strøk, myk elting og trykk uten hastverk hjelper deg å koble av, bedre sirkulasjonen og legge hverdagen bak deg.',
        highlights: [
          'Dyp avslapning fra topp til tå',
          'Bedrer blodsirkulasjonen og lindrer hverdagens spenninger',
          'For deg som trenger å roe ned og lade opp',
        ],
      },
      sv: {
        name: 'Relax & Restore, hela kroppen',
        summary:
          'En återställning för kropp och sinne. Långa, rytmiska tag, mjuk knådning och tryck utan brådska hjälper dig att koppla av, förbättra cirkulationen och lämna vardagen bakom dig.',
        highlights: [
          'Djup avslappning från topp till tå',
          'Förbättrar cirkulationen och lindrar vardagens spänningar',
          'För dig som behöver varva ner och ladda om',
        ],
      },
    },
  },
  {
    id: 'back-neck-acu',
    price: 70,
    minutes: 60,
    copy: {
      en: {
        name: 'Back & Neck: Motor Point Acupuncture & Deep Tissue',
        summary:
          'A focused therapeutic session for the back and neck. Precise motor point acupuncture is paired with deep tissue massage to release stubborn tension and support muscular recovery.',
        highlights: [
          'Motor point acupuncture on key tension points',
          'Targeted deep tissue work on back and neck',
          'For persistent tightness, sports strain and restricted movement',
        ],
      },
      es: {
        name: 'Espalda y cuello: acupuntura de puntos motores y tejido profundo',
        summary:
          'Una sesión terapéutica centrada en espalda y cuello. La acupuntura de puntos motores se combina con masaje de tejido profundo para soltar tensiones resistentes y favorecer la recuperación muscular.',
        highlights: [
          'Acupuntura de puntos motores en zonas clave',
          'Trabajo de tejido profundo en espalda y cuello',
          'Para tensión persistente, sobrecargas deportivas y movilidad limitada',
        ],
      },
      de: {
        name: 'Rücken & Nacken: Motor-Point-Akupunktur & Tiefengewebe',
        summary:
          'Eine gezielte therapeutische Sitzung für Rücken und Nacken. Präzise Motor-Point-Akupunktur trifft auf Tiefengewebsmassage, um hartnäckige Verspannungen zu lösen und die Muskelregeneration zu unterstützen.',
        highlights: [
          'Motor-Point-Akupunktur an zentralen Spannungspunkten',
          'Gezielte Tiefengewebsarbeit an Rücken und Nacken',
          'Bei anhaltender Verspannung, Sportüberlastung und eingeschränkter Beweglichkeit',
        ],
      },
      it: {
        name: 'Schiena e collo: agopuntura dei punti motori e tessuto profondo',
        summary:
          "Una seduta terapeutica mirata a schiena e collo. L'agopuntura dei punti motori si abbina al massaggio profondo per sciogliere tensioni ostinate e favorire il recupero muscolare.",
        highlights: [
          'Agopuntura dei punti motori nei punti chiave',
          'Lavoro profondo su schiena e collo',
          'Per tensioni persistenti, sovraccarichi sportivi e movimento limitato',
        ],
      },
      no: {
        name: 'Rygg og nakke: motorpunktakupunktur og dypvev',
        summary:
          'En målrettet terapeutisk time for rygg og nakke. Presis motorpunktakupunktur kombineres med dypvevsmassasje for å løse gjenstridige spenninger og støtte muskelrestituasjonen.',
        highlights: [
          'Motorpunktakupunktur på sentrale spenningspunkter',
          'Målrettet dypvevsarbeid på rygg og nakke',
          'Ved vedvarende stivhet, sportsbelastning og nedsatt bevegelighet',
        ],
      },
      sv: {
        name: 'Rygg och nacke: motorpunktsakupunktur och djupvävnad',
        summary:
          'En riktad terapeutisk behandling för rygg och nacke. Precis motorpunktsakupunktur kombineras med djupvävnadsmassage för att lossa envisa spänningar och stötta muskelåterhämtning.',
        highlights: [
          'Motorpunktsakupunktur på centrala spänningspunkter',
          'Riktat djupvävnadsarbete på rygg och nacke',
          'Vid långvarig stelhet, idrottsöverbelastning och nedsatt rörlighet',
        ],
      },
    },
  },
  {
    id: 'neck-back-rescue',
    price: 65,
    minutes: 60,
    copy: {
      en: {
        name: 'Neck & Back Rescue',
        summary:
          'Sixty minutes dedicated to the neck, shoulders and upper back — where desk hours, stress and everyday posture tend to settle. Focused pressure and therapeutic work help you move and breathe more easily.',
        highlights: [
          'Deep tissue and targeted pressure on problem areas',
          'Eases neck stiffness and tight shoulders',
          'Ideal for desk workers and accumulated upper-back tension',
        ],
      },
      es: {
        name: 'Rescate de cuello y espalda',
        summary:
          'Sesenta minutos dedicados al cuello, los hombros y la parte alta de la espalda, donde suelen instalarse las horas de escritorio, el estrés y la postura diaria. Presión dirigida y trabajo terapéutico para moverte y respirar con más facilidad.',
        highlights: [
          'Tejido profundo y presión dirigida en zonas conflictivas',
          'Alivia la rigidez de cuello y hombros tensos',
          'Ideal para trabajo de oficina y tensión acumulada en la espalda alta',
        ],
      },
      de: {
        name: 'Nacken- & Rücken-Intensivbehandlung',
        summary:
          'Sechzig Minuten nur für Nacken, Schultern und oberen Rücken — dort, wo sich Schreibtischstunden, Stress und Alltagshaltung festsetzen. Gezielter Druck und therapeutische Arbeit helfen Ihnen, freier zu atmen und sich leichter zu bewegen.',
        highlights: [
          'Tiefengewebe und gezielter Druck an Problemzonen',
          'Lindert Nackensteife und verspannte Schultern',
          'Ideal für Büroarbeit und angesammelte Spannung im oberen Rücken',
        ],
      },
      it: {
        name: 'Collo e schiena: trattamento mirato',
        summary:
          'Sessanta minuti dedicati a collo, spalle e parte alta della schiena, dove si accumulano ore alla scrivania, stress e postura quotidiana. Pressione mirata e lavoro terapeutico per muoversi e respirare con più facilità.',
        highlights: [
          'Tessuto profondo e pressione mirata sulle zone problematiche',
          'Allevia rigidità al collo e spalle tese',
          'Ideale per chi lavora alla scrivania e ha tensione accumulata in alto',
        ],
      },
      no: {
        name: 'Nakke og rygg: målrettet massasje',
        summary:
          'Seksti minutter viet nakke, skuldre og øvre del av ryggen — der kontortimer, stress og hverdagens holdning setter seg. Målrettet trykk og terapeutisk arbeid hjelper deg å bevege deg og puste friere.',
        highlights: [
          'Dypvev og målrettet trykk på problemområder',
          'Lindrer stiv nakke og stramme skuldre',
          'Ideelt for kontorarbeid og oppsamlet spenning i øvre rygg',
        ],
      },
      sv: {
        name: 'Nacke och rygg: riktad behandling',
        summary:
          'Sextio minuter helt ägnade åt nacke, axlar och övre rygg — där kontortimmar, stress och vardagens hållning brukar sätta sig. Riktat tryck och terapeutiskt arbete hjälper dig att röra dig och andas lättare.',
        highlights: [
          'Djupvävnad och riktat tryck på problemområden',
          'Lindrar nackstelhet och spända axlar',
          'Perfekt för kontorsarbete och ansamlad spänning i övre ryggen',
        ],
      },
    },
  },
  {
    id: 'deep-tissue-cupping',
    price: 70,
    minutes: 60,
    copy: {
      en: {
        name: 'Deep Tissue & Cupping Therapy Full Body',
        summary:
          'A therapeutic deep tissue massage combined with cupping therapy to help release deep muscle tension, improve local circulation and reduce muscular tightness.',
        highlights: [
          'Targeted deep tissue techniques with carefully applied suction cups',
          'Addresses restricted soft tissue, muscle stiffness and tension',
          'Ideal for chronic muscle tightness, physical fatigue and deeper muscle recovery',
        ],
      },
      es: {
        name: 'Tejido profundo con ventosas, cuerpo completo',
        summary:
          'Un masaje terapéutico de tejido profundo combinado con terapia de ventosas para ayudar a liberar la tensión muscular profunda, mejorar la circulación local y reducir la rigidez muscular.',
        highlights: [
          'Técnicas dirigidas de tejido profundo con ventosas colocadas con precisión',
          'Aborda tejido blando restringido, rigidez muscular y tensión',
          'Ideal para tensión muscular crónica, fatiga física o una recuperación muscular más profunda',
        ],
      },
      de: {
        name: 'Tiefengewebe & Schröpftherapie, ganzer Körper',
        summary:
          'Eine therapeutische Tiefengewebsmassage kombiniert mit Schröpftherapie, um tiefe Muskelspannungen zu lösen, die lokale Durchblutung zu verbessern und muskuläre Verspannungen zu reduzieren.',
        highlights: [
          'Gezielte Tiefengewebstechniken mit sorgfältig gesetzten Schröpfgläsern',
          'Behandelt verklebtes Weichteilgewebe, Muskelsteifheit und Verspannungen',
          'Ideal bei chronischer Muskelspannung, körperlicher Müdigkeit und für eine tiefere Muskelregeneration',
        ],
      },
      it: {
        name: 'Tessuto profondo e coppette, tutto il corpo',
        summary:
          'Un massaggio terapeutico profondo combinato con la terapia con coppette per aiutare a sciogliere le tensioni muscolari profonde, migliorare la circolazione locale e ridurre la rigidità muscolare.',
        highlights: [
          'Tecniche mirate di tessuto profondo con coppette applicate con cura',
          'Agisce su tessuto molle limitato, rigidità muscolare e tensione',
          'Ideale per tensione muscolare cronica, stanchezza fisica o un recupero muscolare più profondo',
        ],
      },
      no: {
        name: 'Dypvev og koppterapi, hele kroppen',
        summary:
          'En terapeutisk dypvevsmassasje kombinert med koppterapi for å løse dype muskelspenninger, bedre lokal sirkulasjon og redusere muskulær stivhet.',
        highlights: [
          'Målrettede dypvevsteknikker med nøye plasserte kopper',
          'Behandler begrenset bløtvev, muskelstivhet og spenninger',
          'Ideelt for kronisk muskelspenning, fysisk tretthet eller dypere muskelrestituasjon',
        ],
      },
      sv: {
        name: 'Djupvävnad & koppterapi, hela kroppen',
        summary:
          'En terapeutisk djupvävnadsmassage kombinerad med koppterapi för att hjälpa till att lossa djupa muskelspänningar, förbättra den lokala cirkulationen och minska muskulär stelhet.',
        highlights: [
          'Riktade djupvävnadstekniker med omsorgsfullt placerade koppar',
          'Behandlar begränsad mjukvävnad, muskelstelhet och spänningar',
          'Perfekt vid kronisk muskelspänning, fysisk trötthet eller djupare muskelåterhämtning',
        ],
      },
    },
  },
  {
    id: 'deep-tissue-legs',
    price: 65,
    minutes: 60,
    copy: {
      en: {
        name: 'Deep Tissue Legs Recovery',
        summary:
          'A focused deep tissue massage designed to release muscle tension, reduce tightness and improve circulation in the legs.',
        highlights: [
          'Releases muscle tension and reduces tightness in the legs',
          'Improves circulation in the legs',
          'Ideal for athletes, tired legs and muscle recovery',
        ],
      },
      es: {
        name: 'Recuperación de piernas con tejido profundo',
        summary:
          'Un masaje de tejido profundo focalizado, diseñado para liberar la tensión muscular, reducir la rigidez y mejorar la circulación en las piernas.',
        highlights: [
          'Libera la tensión muscular y reduce la rigidez en las piernas',
          'Mejora la circulación en las piernas',
          'Ideal para deportistas, piernas cansadas y recuperación muscular',
        ],
      },
      de: {
        name: 'Beinregeneration mit Tiefengewebe',
        summary:
          'Eine gezielte Tiefengewebsmassage, die darauf ausgelegt ist, Muskelspannungen zu lösen, Steifheit zu reduzieren und die Durchblutung in den Beinen zu verbessern.',
        highlights: [
          'Löst Muskelspannungen und reduziert Steifheit in den Beinen',
          'Verbessert die Durchblutung in den Beinen',
          'Ideal für Sportler, müde Beine und die Muskelregeneration',
        ],
      },
      it: {
        name: 'Recupero gambe in tessuto profondo',
        summary:
          'Un massaggio profondo mirato, pensato per sciogliere la tensione muscolare, ridurre la rigidità e migliorare la circolazione nelle gambe.',
        highlights: [
          'Scioglie la tensione muscolare e riduce la rigidità nelle gambe',
          'Migliora la circolazione nelle gambe',
          'Ideale per sportivi, gambe stanche e recupero muscolare',
        ],
      },
      no: {
        name: 'Beinrestituasjon med dypvev',
        summary:
          'En målrettet dypvevsmassasje utformet for å løse muskelspenninger, redusere stivhet og bedre sirkulasjonen i bena.',
        highlights: [
          'Løser muskelspenninger og reduserer stivhet i bena',
          'Bedrer sirkulasjonen i bena',
          'Ideelt for idrettsutøvere, trøtte bein og muskelrestituasjon',
        ],
      },
      sv: {
        name: 'Benåterhämtning med djupvävnad',
        summary:
          'En riktad djupvävnadsmassage utformad för att lossa muskelspänningar, minska stelhet och förbättra cirkulationen i benen.',
        highlights: [
          'Lossar muskelspänningar och minskar stelhet i benen',
          'Förbättrar cirkulationen i benen',
          'Perfekt för idrottare, trötta ben och muskelåterhämtning',
        ],
      },
    },
  },
];
