export type Category = "appetizers" | "mains" | "desserts" | "drinks";

export interface MenuItem {
  id: string;
  name: string;
  category: Category;
  description: string;
  price: number;
  image?: string;
  rating: number;
  reviews: number;
  spicy?: boolean;
  vegetarian?: boolean;
  glutenFree?: boolean;
}

export const menuItems: MenuItem[] = [
  // Appetizers
  {
    id: "app-1",
    name: "Foie Gras Terrine",
    category: "appetizers",
    description:
      "Silky smooth foie gras with toasted brioche and fig compote",
    price: 24,
    rating: 4.9,
    reviews: 156,
  },
  {
    id: "app-2",
    name: "Pan-Seared Scallops",
    category: "appetizers",
    description:
      "Succulent scallops with cauliflower purée and black caviar",
    price: 28,
    rating: 4.8,
    reviews: 142,
  },
  {
    id: "app-3",
    name: "Truffle Mushroom Soup",
    category: "appetizers",
    description: "Rich cream soup with shaved truffle and wild mushrooms",
    price: 18,
    rating: 4.7,
    reviews: 198,
    vegetarian: true,
  },
  {
    id: "app-4",
    name: "Lobster Bisque",
    category: "appetizers",
    description: "Velvety lobster bisque with cognac and fresh herbs",
    price: 22,
    rating: 4.8,
    reviews: 167,
  },
  {
    id: "app-5",
    name: "Smoked Salmon Canapés",
    category: "appetizers",
    description: "Premium smoked salmon with dill cream and capers",
    price: 16,
    rating: 4.6,
    reviews: 124,
  },

  // Main Courses
  {
    id: "main-1",
    name: "Wagyu Beef Tenderloin",
    category: "mains",
    description:
      "Japanese A5 Wagyu with truffle jus and seasonal vegetables",
    price: 68,
    rating: 4.9,
    reviews: 289,
  },
  {
    id: "main-2",
    name: "Dover Sole Meunière",
    category: "mains",
    description: "Whole Dover sole with brown butter and lemon beurre blanc",
    price: 52,
    rating: 4.9,
    reviews: 213,
  },
  {
    id: "main-3",
    name: "Rack of Lamb",
    category: "mains",
    description:
      "Herb-crusted lamb with rosemary jus and pommes anna",
    price: 54,
    rating: 4.8,
    reviews: 178,
  },
  {
    id: "main-4",
    name: "Lobster Thermidor",
    category: "mains",
    description: "Whole lobster with brandy cream sauce and gratin",
    price: 62,
    rating: 4.9,
    reviews: 195,
  },
  {
    id: "main-5",
    name: "Duck Breast",
    category: "mains",
    description: "Pan-seared duck breast with cherry gastrique and polenta",
    price: 48,
    rating: 4.7,
    reviews: 156,
  },
  {
    id: "main-6",
    name: "Wild Mushroom Risotto",
    category: "mains",
    description:
      "Creamy arborio rice with porcini, truffle oil, and parmesan",
    price: 38,
    rating: 4.7,
    reviews: 167,
    vegetarian: true,
  },

  // Desserts
  {
    id: "des-1",
    name: "Chocolate Soufflé",
    category: "desserts",
    description:
      "Light chocolate soufflé with Grand Marnier and vanilla cream",
    price: 14,
    rating: 4.9,
    reviews: 234,
    vegetarian: true,
  },
  {
    id: "des-2",
    name: "Crème Brûlée",
    category: "desserts",
    description: "Classic vanilla bean crème brûlée with caramelized sugar",
    price: 12,
    rating: 4.8,
    reviews: 312,
    vegetarian: true,
  },
  {
    id: "des-3",
    name: "Raspberry Pavlova",
    category: "desserts",
    description:
      "Meringue layers with whipped cream and fresh raspberries",
    price: 13,
    rating: 4.7,
    reviews: 198,
    vegetarian: true,
  },
  {
    id: "des-4",
    name: "Pistachio Panna Cotta",
    category: "desserts",
    description: "Silky panna cotta with pistachio cream and dark chocolate",
    price: 13,
    rating: 4.8,
    reviews: 156,
    vegetarian: true,
  },
  {
    id: "des-5",
    name: "Lemon Tart",
    category: "desserts",
    description: "Buttery pastry with tangy lemon curd and meringue",
    price: 11,
    rating: 4.6,
    reviews: 142,
    vegetarian: true,
  },

  // Drinks
  {
    id: "drink-1",
    name: "Vintage Champagne",
    category: "drinks",
    description: "Krug Clos d'Ambonnay 2008",
    price: 95,
    rating: 4.9,
    reviews: 87,
  },
  {
    id: "drink-2",
    name: "Bordeaux Reserve",
    category: "drinks",
    description: "Château Pichon Longueville 2015",
    price: 85,
    rating: 4.8,
    reviews: 76,
  },
  {
    id: "drink-3",
    name: "Signature Cocktail",
    category: "drinks",
    description: "Crafted with premium spirits and fresh ingredients",
    price: 16,
    rating: 4.7,
    reviews: 203,
  },
  {
    id: "drink-4",
    name: "Sparkling Water",
    category: "drinks",
    description: "Premium imported mineral water",
    price: 6,
    rating: 4.5,
    reviews: 89,
    vegetarian: true,
  },
  {
    id: "drink-5",
    name: "Fresh Juice",
    category: "drinks",
    description: "Freshly squeezed seasonal fruit juice",
    price: 8,
    rating: 4.6,
    reviews: 112,
    vegetarian: true,
  },
];

export const getCategoryLabel = (category: Category): string => {
  const labels: Record<Category, string> = {
    appetizers: "Appetizers",
    mains: "Main Courses",
    desserts: "Desserts",
    drinks: "Beverages",
  };
  return labels[category];
};
