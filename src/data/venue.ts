export const venue = {
  name: 'El Mosquito Rooftop',
  whatsappDisplay: '809-723-5905',
  whatsappTel: '18097235905',
  whatsappHref: 'https://wa.me/18097235905',
  shopHref: 'https://elmosquitorooftop.com/shop',
  privacyHref: 'https://elmosquitorooftop.com/privacy-policy',
  termsHref: 'https://elmosquitorooftop.com/terms-and-conditions',
  copyright: 'Copyright © 2026 El Mosquito Rooftop - Todos los derechos reservados.',
  locations: [
    {
      id: 'las-terrenas',
      name: 'Las Terrenas',
      nameEs: 'Las Terrenas',
      lines: [
        'Above Mosquito Art Bar',
        'Calle Alberto Caamano Dena #11B',
        'Las Terrenas 32000',
      ],
      linesEs: [
        'Arriba de Mosquito Art Bar',
        'Calle Alberto Caamano Deñó #11B',
        'Las Terrenas 32000',
      ],
      maps: 'https://maps.google.com/?q=Calle+Alberto+Caamano+Deno+11B+Las+Terrenas',
      hoursNote:
        'The locations listing posts today’s hours. Confirm tonight on WhatsApp.',
      hoursNoteEs:
        'El listado de ubicaciones publica el horario de hoy. Confirma esta noche por WhatsApp.',
    },
    {
      id: 'santiago',
      name: 'Santiago de los Caballeros',
      nameEs: 'Santiago de los Caballeros',
      lines: [
        'Rep. del Líbano 1',
        'Above Café CMV',
        'Santiago de los Caballeros 51000',
      ],
      linesEs: [
        'Rep. del Líbano 1',
        'Arriba de Café CMV',
        'Santiago de los Caballeros 51000',
      ],
      maps: 'https://maps.google.com/?q=Rep.+del+Libano+1+Santiago+de+los+Caballeros',
      hoursNote: 'Hours for Santiago are confirmed by WhatsApp.',
      hoursNoteEs: 'El horario de Santiago se confirma por WhatsApp.',
    },
  ],
  family: [
    { name: 'Mosquito Art Bar', href: 'https://elmosquitorooftop.com/art-bar-menu' },
    { name: 'Mosquito Beach Bar', href: 'https://elmosquitorooftop.com/beach-bar-menu' },
    { name: 'Mosquito Rooftop', href: 'https://elmosquitorooftop.com/' },
    { name: 'Mosquito Playa Bonita', href: 'https://mosquitoboutiquehotel.com/home' },
    { name: 'Mosquito Zona Colonial', href: 'https://mosquitohotelzonacolonial.com/' },
    { name: 'Porto', href: 'https://portobymosquito.com/' },
    { name: 'Hammam Kef', href: 'https://hammamkef.com/' },
  ],
} as const;

export const gallery = [
  {
    src: 'images/spread.webp',
    alt: 'A wooden table covered with shared plates, including ceviche, causa, and stews',
    altEs: 'Mesa de madera con platos para compartir, entre ellos ceviche, causa y guisos',
  },
  {
    src: 'images/cocktail.webp',
    alt: 'A tall citrus cocktail with a grapefruit wheel, palms behind the table',
    altEs: 'Cóctel cítrico alto con rodaja de toronja y palmas detrás de la mesa',
  },
  {
    src: 'images/tacos.webp',
    alt: 'Two tacos with pickled onion and herbs on a dark plate',
    altEs: 'Dos tacos con cebolla encurtida y hierbas en un plato oscuro',
  },
  {
    src: 'images/tostadas.webp',
    alt: 'Four small tostadas with radish slices on a long ceramic plate',
    altEs: 'Cuatro tostadas pequeñas con rábano en un plato alargado',
  },
  {
    src: 'images/steak.webp',
    alt: 'Grilled steak with herbs and a skillet of vegetables on a wood table',
    altEs: 'Filete a la parrilla con hierbas y sartén de vegetales sobre madera',
  },
  {
    src: 'images/hummus.webp',
    alt: 'A bowl of hummus with greens, seeds, and toasted bread',
    altEs: 'Bowl de hummus con hojas, semillas y pan tostado',
  },
  {
    src: 'images/pork.webp',
    alt: 'Crisp pork belly on orange purée with rosemary',
    altEs: 'Panceta crocante sobre puré anaranjado con romero',
  },
  {
    src: 'images/noodles.webp',
    alt: 'A bowl of noodles with shrimp, greens, and upright chopsticks',
    altEs: 'Bowl de fideos con camarones, hojas y palillos',
  },
  {
    src: 'images/empanadas.webp',
    alt: 'Fried pastries with edible flowers on a white leaf-shaped plate',
    altEs: 'Masas fritas con flores comestibles en un plato blanco',
  },
  {
    src: 'images/meatballs.webp',
    alt: 'Meatballs in tomato sauce with bread on a wooden board',
    altEs: 'Albóndigas en salsa de tomate con pan sobre tabla de madera',
  },
  {
    src: 'images/causa.webp',
    alt: 'Yellow causa bites on a glass plate over a black lace placemat',
    altEs: 'Bocados de causa amarilla sobre un individual de encaje negro',
  },
  {
    src: 'images/sliders.webp',
    alt: 'Three mini burgers with fries in a copper cup',
    altEs: 'Tres mini hamburguesas con papas fritas en un vaso de cobre',
  },
] as const;
