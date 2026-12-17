export const site = {
  name: 'THE MASSAGE GC',
  legalName: 'MASSAGE ARGUINEGUIN - THE MASSAGE GC (SPORT & RELAX MASSAGE)',
  phoneDisplay: '+34 646 282 165',
  phoneHref: 'tel:+34646282165',
  whatsappUrl: 'https://wa.me/34646282165',
  bookingUrl:
    'https://cal.com/adrian-alonso-ehkqw3/cita?user=adrian-alonso-ehkqw3&overlayCalendar=true',
  mapsReviewsUrl: 'https://maps.app.goo.gl/hpcBGopAx7NBXzDe7',
  mapsDirectionsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=Calle+%C3%81ngel+Guimer%C3%A1+6+35120+Arguinegu%C3%ADn',
  address: {
    street: 'Calle Ángel Guimerá, 6',
    postalCode: '35120',
    city: 'Arguineguín',
    region: 'Las Palmas',
    island: 'Gran Canaria',
    country: 'Spain',
    countryCode: 'ES',
  },
  geo: { lat: 27.7611663, lng: -15.6831995 },
  rating: { value: 5.0, best: 5 },
} as const;

/**
 * Horario según la ficha de Google. Para cambiar el horario visible en la web,
 * edita también `location.hours` en cada archivo de src/i18n/.
 */
export const openingHours = [
  {
    schemaDays: ['Monday', 'Wednesday', 'Friday'],
    opens: '10:00',
    closes: '14:00',
  },
  {
    schemaDays: ['Tuesday', 'Thursday'],
    opens: '16:00',
    closes: '21:00',
  },
  {
    schemaDays: ['Saturday', 'Sunday'],
    opens: '09:00',
    closes: '14:00',
  },
] as const;
