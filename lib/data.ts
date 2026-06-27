import {
  Coffee,
  CupSoda,
  Sparkles,
  Snowflake,
  Leaf,
  type LucideIcon,
} from "lucide-react";

export type ServingVariant = {
  label: "Hot" | "Ice";
  price: number;
};

export type MenuItem = {
  id: string;
  name: string;
  category: MenuCategoryId;
  description: string;
  image: string;
  variants: ServingVariant[];
  bestseller?: boolean;
};

export type MenuCategoryId =
  | "coffee"
  | "signature"
  | "noncoffee"
  | "refreshment"
  | "tea";

export type MenuCategory = {
  id: MenuCategoryId;
  label: string;
  icon: LucideIcon;
  blurb: string;
};

export const MENU_CATEGORIES: MenuCategory[] = [
  {
    id: "coffee",
    label: "Coffee",
    icon: Coffee,
    blurb: "Bold espresso-based classics, pulled to order.",
  },
  {
    id: "signature",
    label: "Siku Signature",
    icon: Sparkles,
    blurb: "House creations you will only find at Kopi Siku.",
  },
  {
    id: "noncoffee",
    label: "Non Coffee",
    icon: CupSoda,
    blurb: "Creamy, indulgent drinks beyond the bean.",
  },
  {
    id: "refreshment",
    label: "Refreshment",
    icon: Snowflake,
    blurb: "Cold, fruity & refreshing thirst quenchers.",
  },
  {
    id: "tea",
    label: "Tea",
    icon: Leaf,
    blurb: "Light, fragrant teas for easy sipping.",
  },
];

/**
 * Curated Unsplash imagery (stable photo IDs).
 * Each drink maps to a coffee-related photo that reads well on warm cards.
 */
const IMG = {
  espresso:
    "https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?auto=format&fit=crop&w=900&q=80",
  doppio:
    "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=900&q=80",
  black: "https://images.unsplash.com/photo-1551030173-122aabc4489c?auto=format&fit=crop&w=900&q=80",
  cappuccino:
    "https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&w=900&q=80",
  latte: "https://images.unsplash.com/photo-1561882468-9110e03e0f78?auto=format&fit=crop&w=900&q=80",
  flavoured:
    "https://images.unsplash.com/photo-1517256064527-09c73fc73e38?auto=format&fit=crop&w=900&q=80",
  mocha: "https://images.unsplash.com/photo-1530373239216-43c54c8b1585?auto=format&fit=crop&w=900&q=80",
  kopiSusu:
    "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=900&q=80",
  pandan:
    "https://images.unsplash.com/photo-1572286258217-215cf8e16567?auto=format&fit=crop&w=900&q=80",
  caramelCold:
    "https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&w=900&q=80",
  dolce:
    "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=900&q=80",
  rumRegalEspresso:
    "https://images.unsplash.com/photo-1521302080334-4bebac2763a6?auto=format&fit=crop&w=900&q=80",
  redVelvet:
    "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=900&q=80",
  chocolate:
    "https://images.unsplash.com/photo-1542990253-0d0f5be5f0ed?auto=format&fit=crop&w=900&q=80",
  taro: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=900&q=80",
  chocHazelnut:
    "https://images.unsplash.com/photo-1481391319762-47dff72954d9?auto=format&fit=crop&w=900&q=80",
  jellyCoffee:
    "https://images.unsplash.com/photo-1497636577773-f1231844b336?auto=format&fit=crop&w=900&q=80",
  rumRegal:
    "https://images.unsplash.com/photo-1525385133512-2f3bdd039054?auto=format&fit=crop&w=900&q=80",
  cookiesCream:
    "https://images.unsplash.com/photo-1497515114629-f71d768fd07c?auto=format&fit=crop&w=900&q=80",
  honeyLemon:
    "https://images.unsplash.com/photo-1546173159-315724a31696?auto=format&fit=crop&w=900&q=80",
  lycheeYakult:
    "https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=900&q=80",
  berryMojito:
    "https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=900&q=80",
  icedTea:
    "https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=900&q=80",
  lycheeTea:
    "https://images.unsplash.com/photo-1597318181409-cf64d0b5d8a2?auto=format&fit=crop&w=900&q=80",
} as const;

export const MENU: MenuItem[] = [
  // ---------------- COFFEE ----------------
  {
    id: "espresso",
    name: "Espresso",
    category: "coffee",
    description: "A concentrated shot with a rich, velvety crema.",
    image: IMG.espresso,
    variants: [{ label: "Hot", price: 15000 }],
  },
  {
    id: "doppio",
    name: "Doppio",
    category: "coffee",
    description: "Double espresso — twice the depth and intensity.",
    image: IMG.doppio,
    variants: [{ label: "Hot", price: 20000 }],
  },
  {
    id: "black",
    name: "Black (Americano / Long Black)",
    category: "coffee",
    description: "Smooth, clean and bold — espresso stretched with water.",
    image: IMG.black,
    variants: [
      { label: "Hot", price: 18000 },
      { label: "Ice", price: 20000 },
    ],
  },
  {
    id: "cappuccino",
    name: "Cappuccino",
    category: "coffee",
    description: "Fresh espresso crowned with silky steamed milk foam.",
    image: IMG.cappuccino,
    variants: [
      { label: "Hot", price: 23000 },
      { label: "Ice", price: 25000 },
    ],
    bestseller: true,
  },
  {
    id: "latte",
    name: "Latte",
    category: "coffee",
    description: "Velvety microfoam milk layered over a soft espresso base.",
    image: IMG.latte,
    variants: [
      { label: "Hot", price: 23000 },
      { label: "Ice", price: 25000 },
    ],
  },
  {
    id: "flavoured-latte",
    name: "Flavoured Latte",
    category: "coffee",
    description: "Vanilla, Hazelnut or Caramel folded into a smooth latte.",
    image: IMG.flavoured,
    variants: [
      { label: "Hot", price: 28000 },
      { label: "Ice", price: 30000 },
    ],
  },
  {
    id: "mocha",
    name: "Mocha",
    category: "coffee",
    description: "Espresso meets chocolate for a balanced, comforting cup.",
    image: IMG.mocha,
    variants: [
      { label: "Hot", price: 26000 },
      { label: "Ice", price: 28000 },
    ],
  },

  // ---------------- SIKU SIGNATURE ----------------
  {
    id: "kopi-susu-siku",
    name: "Kopi Susu Siku",
    category: "signature",
    description:
      "Fresh espresso, creamy milk and authentic Indonesian palm sugar.",
    image: IMG.kopiSusu,
    variants: [{ label: "Ice", price: 18000 }],
    bestseller: true,
  },
  {
    id: "pandan-latte",
    name: "Pandan Latte",
    category: "signature",
    description: "A smooth latte infused with fragrant pandan aroma.",
    image: IMG.pandan,
    variants: [{ label: "Ice", price: 25000 }],
    bestseller: true,
  },
  {
    id: "caramelised-cold-latte",
    name: "Caramelised Cold Latte",
    category: "signature",
    description: "Rich espresso with caramelised sweetness and creamy milk.",
    image: IMG.caramelCold,
    variants: [{ label: "Ice", price: 26000 }],
    bestseller: true,
  },
  {
    id: "dolce-latte",
    name: "Iced Dolce Latte",
    category: "signature",
    description: "Sweet, mellow and silky — a crowd-pleasing iced latte.",
    image: IMG.dolce,
    variants: [{ label: "Ice", price: 25000 }],
  },
  {
    id: "rum-regal-espresso",
    name: "Rum Regal Espresso",
    category: "signature",
    description: "Espresso blended with crunchy Regal biscuit flavour.",
    image: IMG.rumRegalEspresso,
    variants: [{ label: "Ice", price: 28000 }],
    bestseller: true,
  },

  // ---------------- NON COFFEE ----------------
  {
    id: "red-velvet-latte",
    name: "Red Velvet Latte",
    category: "noncoffee",
    description: "Cocoa-kissed red velvet steamed into creamy milk.",
    image: IMG.redVelvet,
    variants: [
      { label: "Hot", price: 25000 },
      { label: "Ice", price: 28000 },
    ],
  },
  {
    id: "chocolate-latte",
    name: "Chocolate Latte",
    category: "noncoffee",
    description: "Luscious melted chocolate folded into warm milk.",
    image: IMG.chocolate,
    variants: [
      { label: "Hot", price: 25000 },
      { label: "Ice", price: 28000 },
    ],
  },
  {
    id: "taro-latte",
    name: "Taro Latte",
    category: "noncoffee",
    description: "Earthy, sweet taro in a creamy pastel latte.",
    image: IMG.taro,
    variants: [
      { label: "Hot", price: 25000 },
      { label: "Ice", price: 28000 },
    ],
  },
  {
    id: "chocolate-hazelnut-latte",
    name: "Chocolate Hazelnut Latte",
    category: "noncoffee",
    description: "Double chocolate depth lifted by roasted hazelnut.",
    image: IMG.chocHazelnut,
    variants: [
      { label: "Hot", price: 28000 },
      { label: "Ice", price: 30000 },
    ],
  },
  {
    id: "jelly-coffee-milk",
    name: "Jelly Coffee Milk",
    category: "noncoffee",
    description: "Milk and coffee over bouncy coffee jelly.",
    image: IMG.jellyCoffee,
    variants: [{ label: "Ice", price: 20000 }],
  },
  {
    id: "rum-regal",
    name: "Rum Regal",
    category: "noncoffee",
    description: "Creamy, biscuity and just a little bit playful.",
    image: IMG.rumRegal,
    variants: [{ label: "Ice", price: 25000 }],
  },
  {
    id: "cookies-cream",
    name: "Cookies & Cream Blended",
    category: "noncoffee",
    description: "Blended cookies and cream — dessert in a cup.",
    image: IMG.cookiesCream,
    variants: [{ label: "Ice", price: 29000 }],
  },

  // ---------------- REFRESHMENT ----------------
  {
    id: "honey-lemon",
    name: "Honey Lemon",
    category: "refreshment",
    description: "Bright lemon balanced with soothing golden honey.",
    image: IMG.honeyLemon,
    variants: [{ label: "Ice", price: 24000 }],
  },
  {
    id: "lychee-yakult",
    name: "Lychee Yakult",
    category: "refreshment",
    description: "Sweet lychee and creamy yakult over crushed ice.",
    image: IMG.lycheeYakult,
    variants: [{ label: "Ice", price: 25000 }],
  },
  {
    id: "berry-mojito",
    name: "Berry Mojito",
    category: "refreshment",
    description: "Mixed berries, mint and fizz — refreshingly crisp.",
    image: IMG.berryMojito,
    variants: [{ label: "Ice", price: 27000 }],
  },

  // ---------------- TEA ----------------
  {
    id: "iced-tea",
    name: "Iced Tea",
    category: "tea",
    description: "Classic, clean and lightly sweetened iced tea.",
    image: IMG.icedTea,
    variants: [{ label: "Ice", price: 15000 }],
  },
  {
    id: "lychee-tea",
    name: "Lychee Tea",
    category: "tea",
    description: "Fragrant tea infused with juicy lychee.",
    image: IMG.lycheeTea,
    variants: [{ label: "Ice", price: 22000 }],
  },
];

export const BEST_SELLERS = MENU.filter((m) => m.bestseller).map((m) => ({
  ...m,
  // give best sellers a wider, premium crop
  image: m.image.replace("w=900", "w=1100"),
}));

/** Lowest priced drink on the menu — used for the hero badge. */
export const STARTING_PRICE = Math.min(
  ...MENU.flatMap((m) => m.variants.map((v) => v.price))
);
