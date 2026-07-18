// Central source of truth for Lux Café site content.
// Sourced from Google Maps, GuiaPana, Instagram and verified public listings.

export const CAFE = {
  name: "Lux Café",
  tagline: "Café de especialidad en el corazón de Bello Monte",
  shortDescription:
    "Una cafetería de barrio en Caracas donde el café de autor, los desayunos honestos y la conversación lenta se encuentran todos los días desde las 6:30 de la mañana.",
  instagram: "https://www.instagram.com/luxcafe_ccs/",
  instagramHandle: "@luxcafe_ccs",
  phone: "+58 412-3157130",
  phoneHref: "tel:+584123157130",
  whatsapp: "https://wa.me/584123157130",
  mapsUrl:
    "https://www.google.com/maps/place/Lux+Caf%C3%A9/@10.4915158,-66.8759864,17z/data=!3m1!4b1!4m6!3m5!1s0x8c2a59581f401e47:0xbe331c357f3247da!8m2!3d10.4915158!4d-66.8734115!16s%2Fg%2F11wxhtb6jx",
  pedidosYaUrl:
    "https://www.pedidosya.com.ve/restaurantes/caracas/lux-cafe-10d8b0b4-25a5-4fff-b525-88f92c6338af-menu",
  address: {
    street: "Calle Baldo, esquina Av. Casanova",
    area: "Bello Monte",
    city: "Caracas 1010",
    state: "Distrito Capital",
    country: "Venezuela",
    full: "C. Baldo, Caracas 1010, Distrito Capital, Venezuela",
    plusCode: "F4RG+JJ Caracas",
  },
  coords: { lat: 10.4915158, lng: -66.8734115 },
  rating: 4.7,
  reviewCount: 15,
} as const;

export type DayHours = {
  day: string;
  open: string;
  close: string;
  isToday?: boolean;
};

export const HOURS: DayHours[] = [
  { day: "Lunes", open: "6:30 am", close: "8:00 pm" },
  { day: "Martes", open: "6:30 am", close: "8:00 pm" },
  { day: "Miércoles", open: "6:30 am", close: "8:00 pm" },
  { day: "Jueves", open: "6:30 am", close: "8:00 pm" },
  { day: "Viernes", open: "6:30 am", close: "8:00 pm" },
  { day: "Sábado", open: "7:00 am", close: "7:00 pm" },
  { day: "Domingo", open: "8:00 am", close: "5:00 pm" },
];

export type MenuItem = {
  name: string;
  description: string;
  price: string;
  tag?: string;
};

export const MENU: { category: string; blurb: string; items: MenuItem[] }[] = [
  {
    category: "Café de autor",
    blurb: "Granos seleccionados, extracción precisa y leches al vapor.",
    items: [
      {
        name: "Latte de vainilla",
        description:
          "Espresso doble, leche cremada al vapor y un toque de jarabe de vainilla Bourbon. El favorito de la casa.",
        price: "$",
        tag: "Favorito",
      },
      {
        name: "Cappuccino",
        description:
          "Equilibrio clásico entre espresso, leche texturizada y espuma sedosa. Polvo de cacao opcional.",
        price: "$",
      },
      {
        name: "Flat White",
        description:
          "Doble ristretto con microespuma fina. Para quienes prefieren el café al frente.",
        price: "$",
      },
      {
        name: "Cortado",
        description: "Espresso con un toque de leche. Pequeño, intenso, directo.",
        price: "$",
      },
      {
        name: "De Luxe",
        description:
          "Nuestra firma: espresso, leche de elección y un velo de caramelo salado. Pídelo con leche de avena.",
        price: "$$",
        tag: "Firma",
      },
    ],
  },
  {
    category: "Para empezar el día",
    blurb: "Desayunos y brunch para acompañar la primera taza.",
    items: [
      {
        name: "Empanadas recién hechas",
        description:
          "Masa dorada, relleno del día. Carne mechada, pollo, queso o cazorón. Sirven dos con salsa de la casa.",
        price: "$",
        tag: "Recomendado",
      },
      {
        name: "Sándwich de desayuno",
        description:
          "Pan brioche, huevo a la plancha, queso fundido y tocino crocante. Acompañado de café pequeño.",
        price: "$$",
      },
      {
        name: "Tostada de aguacate",
        description:
          "Pan de masa madre, aguacate, huevo pochado, ají dulce y aceite de oliva. Fresco y lleno.",
        price: "$$",
      },
      {
        name: "Bowl de frutas y granola",
        description:
          "Fruta de temporada, granola casera, miel y yogur natural. Ligero, dulce justo.",
        price: "$",
      },
    ],
  },
  {
    category: "Para acompañar",
    blurb: "Bocados dulces y salados para la media tarde.",
    items: [
      {
        name: "Postre del día",
        description:
          "Torta de la casa, brownie, quesillo o torta de zanahoria. Cambia según la semana.",
        price: "$",
        tag: "Casero",
      },
      {
        name: "Cookie gigante",
        description: "Chocolate semi-amargo, sal de Maldón y bordes crocantes.",
        price: "$",
      },
      {
        name: "Croissant de mantequilla",
        description: "Hojaldre francés, laminado a mano. Solito o con jamón y queso.",
        price: "$",
      },
      {
        name: "Té y tisanas",
        description: "Selección de tés negros, verdes e infusiones de hierbas.",
        price: "$",
      },
    ],
  },
];

export type Service = {
  title: string;
  description: string;
  icon: string; // lucide icon name
};

export const SERVICES: Service[] = [
  {
    title: "Café de especialidad",
    description:
      "Granos seleccionados y tostado cuidadoso. Espresso balanceado y leches texturizadas por baristas.",
    icon: "Coffee",
  },
  {
    title: "Desayunos y brunch",
    description:
      "Empanadas recién hechas, sándwiches de pan brioche, bowls frescos y postres caseros todos los días.",
    icon: "UtensilsCrossed",
  },
  {
    title: "Comer en sitio",
    description:
      "Salón acogedor, moderno y tranquilo. Mesas para trabajar, reuniones o conversaciones largas.",
    icon: "Armchair",
  },
  {
    title: "Para llevar",
    description:
      "Pide en barra y llévatelo. Rapidez sin sacrificar la calidad del café recién hecho.",
    icon: "ShoppingBag",
  },
  {
    title: "Delivery",
    description: "Llevamos tu café y tus favoritos a casa. Disponible por PedidosYa y WhatsApp.",
    icon: "Bike",
  },
  {
    title: "Drive-through",
    description: "Pide desde tu vehículo y continúa tu ruta. Pensado para la mañana caraqueña.",
    icon: "Car",
  },
];

export type Testimonial = {
  name: string;
  date: string;
  rating: number;
  text: string;
  source: string;
};

export const TESTIMONIALS: Testimonial[] = [
  {
    name: "Jesús Enrique",
    date: "Marzo 2026",
    rating: 5,
    text: "Me gusta mucho este café para reuniones o para comer. Cada vez que voy pido el latte de vainilla y qué café tan bien realizado. La comida siempre llega bien caliente y es un gran punto a favor.",
    source: "GuiaPana",
  },
  {
    name: "Emanuel Parra",
    date: "Marzo 2026",
    rating: 5,
    text: "Desayunos, almuerzos y café resueltos en un cómodo lugar de la intersección de la Av. Casanova con Calle Baldo. Ambiente tranquilo y moderno, ideal para trabajar remoto.",
    source: "GuiaPana",
  },
  {
    name: "Reseña Google",
    date: "2026",
    rating: 5,
    text: "Uno de los mejores cafés de Caracas. El servicio es impecable y el ambiente invita a quedarse. Volveré seguro.",
    source: "Google Maps",
  },
];

export type GalleryImage = {
  src: string;
  alt: string;
  caption?: string;
  span?: "wide" | "tall" | "square" | "big";
};

export const GALLERY: GalleryImage[] = [
  {
    src: "https://sfile.chatglm.cn/images-ppt/ccecc1013ba8.jpeg",
    alt: "Interior luminoso del café con lámparas de tule y madera",
    caption: "El salón",
    span: "big",
  },
  {
    src: "https://sfile.chatglm.cn/images-ppt/f8ea05da4470.jpg",
    alt: "Taza blanca con latte art sobre mesa de madera",
    caption: "Latte de vainilla",
    span: "square",
  },
  {
    src: "https://sfile.chatglm.cn/images-ppt/31880e188d14.jpg",
    alt: "Tres empanadas doradas en plato azul con salsa verde",
    caption: "Empanadas recién hechas",
    span: "square",
  },
  {
    src: "https://sfile.chatglm.cn/images-ppt/fdaa5db23381.jpeg",
    alt: "Barista vertiendo leche al vapor para latte art",
    caption: "Manos de barista",
    span: "tall",
  },
  {
    src: "https://sfile.chatglm.cn/images-ppt/1aec33539fb9.jpg",
    alt: "Rincón del café con sofá de cuero y pared de ladrillo",
    caption: "El rincón",
    span: "wide",
  },
  {
    src: "https://sfile.chatglm.cn/images-ppt/b29b04abeb71.jpg",
    alt: "Cuatro tazas con diferentes patrones de latte art",
    caption: "Latte art",
    span: "square",
  },
];

export const HERO_IMAGE =
  "https://sfile.chatglm.cn/images-ppt/703066e02706.jpeg";

export const ABOUT_IMAGE =
  "https://sfile.chatglm.cn/images-ppt/a36f2a677619.jpg";

export const BEANS_IMAGE =
  "https://sfile.chatglm.cn/images-ppt/83a4fe6684fe.jpg";

export const STOREFRONT_IMAGE =
  "https://sfile.chatglm.cn/images-ppt/a13f257350fb.jpg";
