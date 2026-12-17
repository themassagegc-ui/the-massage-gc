import type { Locale } from '../i18n/locales';

/**
 * Reseñas reales de Google de la ficha de THE MASSAGE GC
 * (https://maps.app.goo.gl/hpcBGopAx7NBXzDe7), traducidas del español.
 * Los textos en español son fieles al original; los demás idiomas son su
 * traducción.
 */
export interface Review {
  id: string;
  author: string;
  rating: number;
  text: Record<Locale, string>;
}

export const reviews: Review[] = [
  {
    id: 'javier',
    author: 'Javier M.',
    rating: 5,
    text: {
      en: 'I went to Adrián with severe back pain and the experience was excellent. From the first moment he was professional, attentive and kind. He found the source of the pain, and after the session the relief was enormous — it had practically gone. Beyond his warm, friendly manner, he conveys real confidence and clearly knows exactly what he is doing. I will definitely be back, and I recommend him 100% to anyone who needs a quality massage.',
      es: 'Acudí a Adrián por un fuerte dolor de espalda y la experiencia fue excelente. Desde el primer momento fue muy profesional, atento y amable. Supo localizar el origen del dolor y, tras la sesión, noté una mejoría enorme, hasta el punto de que prácticamente desapareció. Además de su trato cercano y simpático, transmite mucha confianza y demuestra que sabe perfectamente lo que hace. Sin duda volveré y lo recomiendo al 100% a cualquiera que necesite un masaje de calidad.',
      de: 'Ich kam mit starken Rückenschmerzen zu Adrián, und die Erfahrung war ausgezeichnet. Von der ersten Minute an war er professionell, aufmerksam und freundlich. Er hat die Ursache der Schmerzen gefunden, und nach der Sitzung war die Linderung enorm — fast vollständig verschwunden. Neben seiner herzlichen und sympathischen Art strahlt er viel Vertrauen aus und zeigt, dass er genau weiß, was er tut. Ich komme auf jeden Fall wieder und empfehle ihn zu 100 % jedem, der eine gute Massage braucht.',
      it: "Sono andato da Adrián con un forte mal di schiena e l'esperienza è stata eccellente. Fin dal primo momento è stato professionale, attento e gentile. Ha saputo individuare l'origine del dolore e, dopo la seduta, il miglioramento è stato enorme, tanto che è quasi scomparso. Oltre al tratto cordiale e simpatico, trasmette molta fiducia e dimostra di sapere esattamente quello che fa. Tornerò senza dubbio e lo consiglio al 100% a chiunque abbia bisogno di un massaggio di qualità.",
      no: 'Jeg dro til Adrián med kraftige ryggsmerter, og opplevelsen var utmerket. Fra første stund var han profesjonell, oppmerksom og vennlig. Han fant kilden til smerten, og etter timen var lindringen enorm — den var praktisk talt borte. I tillegg til den varme og hyggelige måten å være på, formidler han stor trygghet og viser at han vet nøyaktig hva han gjør. Jeg kommer definitivt tilbake, og anbefaler ham 100 % til alle som trenger en massasje av høy kvalitet.',
      sv: 'Jag gick till Adrián med svåra ryggsmärtor och upplevelsen var utmärkt. Från första stund var han professionell, uppmärksam och vänlig. Han hittade källan till smärtan, och efter behandlingen var lindringen enorm — den hade i princip försvunnit. Utöver sitt varma och trevliga sätt förmedlar han stort förtroende och visar att han vet precis vad han gör. Jag kommer definitivt tillbaka och rekommenderar honom till 100 % till alla som behöver en massage av hög kvalitet.',
    },
  },
  {
    id: 'estefania',
    author: 'Estefanía G.',
    rating: 5,
    text: {
      en: 'I went to see Adrián while on holiday because my leg was bothering me from running around Arguineguín, and the experience could not have been better. Adrián is a very professional, attentive therapist. He quickly identified the source of my discomfort and adapted the session to focus on easing the tension in my leg. His technique is precise yet relaxing, combining a therapeutic approach with a warm manner that makes you feel comfortable at all times.',
      es: 'Fui a ver a Adrián durante mis vacaciones porque tenía molestias en la pierna de salir a correr por Arguineguín, y la experiencia no pudo ser mejor. Adrián es un masajista muy profesional y atento. Supo identificar rápidamente el origen de mi molestia y adaptó la sesión para centrarse en aliviar la tensión en la pierna. Su técnica es precisa y a la vez relajante, combinando un enfoque terapéutico con un trato muy cercano que hace que te sientas cómodo en todo momento.',
      de: 'Während meines Urlaubs ging ich zu Adrián, weil meine Beine vom Joggen in Arguineguín schmerzten — und die Erfahrung hätte nicht besser sein können. Adrián ist ein sehr professioneller und aufmerksamer Therapeut. Er hat die Ursache meiner Beschwerden schnell erkannt und die Sitzung angepasst, um die Verspannung im Bein gezielt zu lösen. Seine Technik ist präzise und zugleich entspannend, eine therapeutische Herangehensweise mit einer herzlichen Art, bei der Sie sich jederzeit wohlfühlen.',
      it: "Sono andata da Adrián durante le vacanze perché avevo fastidio alla gamba dopo aver corso ad Arguineguín, e l'esperienza non poteva essere migliore. Adrián è un massaggiatore molto professionale e attento. Ha capito subito l'origine del mio fastidio e ha adattato la seduta per concentrarsi sull'alleviare la tensione alla gamba. La sua tecnica è precisa e allo stesso tempo rilassante, unisce un approccio terapeutico a un tratto molto caloroso che ti fa sentire a tuo agio in ogni momento.",
      no: 'Jeg besøkte Adrián i ferien fordi jeg hadde ubehag i beinet etter å ha løpt rundt i Arguineguín, og opplevelsen kunne ikke vært bedre. Adrián er en svært profesjonell og oppmerksom massør. Han fant raskt årsaken til ubehaget og tilpasset timen for å fokusere på å lindre spenningen i beinet. Teknikken hans er presis og samtidig avslappende, og kombinerer en terapeutisk tilnærming med en varm måte å være på som gjør at du føler deg vel hele tiden.',
      sv: 'Jag gick till Adrián under semestern eftersom jag hade besvär i benet efter att ha sprungit i Arguineguín, och upplevelsen kunde inte ha varit bättre. Adrián är en mycket professionell och uppmärksam massör. Han identifierade snabbt orsaken till mitt besvär och anpassade behandlingen för att fokusera på att lindra spänningen i benet. Hans teknik är precis och samtidigt avslappnande, och kombinerar ett terapeutiskt förhållningssätt med ett varmt bemötande som gör att du känner dig bekväm hela tiden.',
    },
  },
  {
    id: 'sofia',
    author: 'Sofía R.',
    rating: 5,
    text: {
      en: 'After spending a long time treating my neck problems with different therapists in the area without clear results, I decided to see Adrián on a friend’s recommendation… and it was the right call. I noticed the difference from the very first session. Adrián is not only highly professional; he genuinely takes the time to understand what is going on with you. I had been struggling with neck discomfort for a long time, and after trying several places without improvement, he is the only one who has truly helped me.',
      es: 'Después de bastante tiempo tratando mis problemas cervicales con distintos terapeutas de la zona y sin obtener resultados claros, decidí ir a Adrián por recomendación de un amigo… y fue todo un acierto. Desde la primera sesión noté la diferencia. Adrián no solo es muy profesional, sino que realmente se implica en entender lo que te pasa. Llevaba tiempo arrastrando molestias en las cervicales y, tras pasar por varios sitios sin mejorar, él ha sido el único que de verdad me ha ayudado.',
      de: 'Nachdem ich meine Nackenprobleme lange bei verschiedenen Therapeuten in der Gegend ohne klare Ergebnisse behandelt hatte, ging ich auf Empfehlung eines Freundes zu Adrián … und es war ein Volltreffer. Schon nach der ersten Sitzung spürte ich den Unterschied. Adrián ist nicht nur sehr professionell, er nimmt sich auch wirklich Zeit zu verstehen, was mit Ihnen los ist. Ich hatte lange unter Beschwerden im Nacken gelitten, und nach mehreren Versuchen ohne Besserung war er der Einzige, der mir wirklich geholfen hat.',
      it: "Dopo aver passato molto tempo a curare i miei problemi cervicali con diversi terapeuti della zona senza risultati chiari, ho deciso di andare da Adrián su consiglio di un amico… ed è stata la scelta giusta. Già dalla prima seduta ho notato la differenza. Adrián non è solo molto professionale: si impegna davvero per capire quello che ti succede. Portavo avanti da tempo fastidi al collo e, dopo aver provato diversi posti senza miglioramenti, è stato l'unico che mi ha davvero aiutato.",
      no: 'Etter å ha brukt lang tid på å behandle nakkeplagene mine hos ulike terapeuter i området uten klare resultater, bestemte jeg meg for å gå til Adrián etter anbefaling fra en venn … og det var et godt valg. Allerede etter første time merket jeg forskjellen. Adrián er ikke bare svært profesjonell, han tar seg også virkelig tid til å forstå hva som skjer med deg. Jeg hadde slitt med nakkeproblemer lenge, og etter å ha prøvd flere steder uten bedring, er han den eneste som virkelig har hjulpet meg.',
      sv: 'Efter att länge ha behandlat mina nackproblem hos olika terapeuter i området utan tydliga resultat bestämde jag mig för att gå till Adrián på rekommendation av en vän … och det var ett bra val. Redan efter första behandlingen märkte jag skillnaden. Adrián är inte bara mycket professionell, han tar sig också verkligen tid att förstå vad som händer med dig. Jag hade länge dragits med nackbesvär och efter att ha provat flera ställen utan förbättring är han den enda som verkligen har hjälpt mig.',
    },
  },
];
