// Initial Demo Data for Nisar Charsi Tikka Platform
// All prices and details are marked as Demo Content / To Be Confirmed

const initialSettings = {
  restaurantName: "Nisar Charsi Tikka",
  subtitle: "Restaurant & BBQ",
  tagline: "Traditional Pakistani BBQ & Dining Experience",
  heroHeadline: "Traditional Pakistani BBQ & Dining",
  heroDescription: "Experience authentic coal-fired tikkas, rich cast-iron karahis, and heritage Peshawari flavours. Freshly prepared to order with signature spice traditions.",
  phone: "Contact number to be confirmed",
  whatsapp: "Contact number to be confirmed",
  email: "contact.demo@nisarcharsi.demo",
  address: "Namak Mandi, Peshawar",
  city: "Peshawar, KP",
  exactLocationNote: "Exact location information to be confirmed.",
  openingHours: "Opening hours to be confirmed with the business",
  disclaimer: "Concept Demo — Not the Official Nisar Charsi Tikka Website. Demo content — restaurant information, prices, contact details and availability should be confirmed with the business.",
  logoUrl: "/images/logo.png",
  heroImage: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=1920&q=80",
  socialLinks: {
    facebook: "",
    instagram: "",
    youtube: "",
    tiktok: ""
  },
  accentColor: "#f59e0b",
  currencySymbol: "Rs.",
  isDemoMode: true
};

const initialCategories = [
  {
    id: "cat-1",
    name: "Tikka",
    slug: "tikka",
    description: "Tender skewered meats marinated in traditional spices and charcoal-smoked to perfection.",
    displayOrder: 1,
    isActive: true
  },
  {
    id: "cat-2",
    name: "Karahi",
    slug: "karahi",
    description: "Famous Peshawari style karahi cooked in natural animal fat or desi ghee with fresh tomatoes & green chilies.",
    displayOrder: 2,
    isActive: true
  },
  {
    id: "cat-3",
    name: "BBQ & Grills",
    slug: "bbq",
    description: "Juicy seekh kebabs, lamb ribs, and flame-grilled skewers prepared on open coals.",
    displayOrder: 3,
    isActive: true
  },
  {
    id: "cat-4",
    name: "Pakistani Cuisine",
    slug: "pakistani",
    description: "Authentic regional specialties, tender roasts, and hearty local delicacies.",
    displayOrder: 4,
    isActive: true
  },
  {
    id: "cat-5",
    name: "Breads & Sides",
    slug: "breads-sides",
    description: "Fresh tandoori breads, crispy roghani naan, mint raita, and fresh salads.",
    displayOrder: 5,
    isActive: true
  },
  {
    id: "cat-6",
    name: "Drinks & Kehwa",
    slug: "drinks",
    description: "Traditional green kehwa with cardamom, fresh chilled lassi, and cold beverages.",
    displayOrder: 6,
    isActive: true
  }
];

const initialMenuItems = [
  {
    id: "item-1",
    name: "Charsi Mutton Karahi",
    category: "Karahi",
    categoryId: "cat-2",
    description: "Signature Peshawari mutton karahi cooked with fresh tomatoes, green chilies, black pepper, and rock salt in natural fat.",
    price: "Price to be confirmed",
    numericPrice: null,
    priceLabel: "Demo Price / To be confirmed",
    portion: "1 KG / Half KG",
    image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=800&q=80",
    isFeatured: true,
    isAvailable: true,
    badge: "Signature",
    spicyLevel: "Medium",
    dietary: "Halal"
  },
  {
    id: "item-2",
    name: "Chicken Charsi Tikka",
    category: "Tikka",
    categoryId: "cat-1",
    description: "Succulent bone-in chicken chunks marinated with crushed spices and grilled over red-hot charcoal embers.",
    price: "Price to be confirmed",
    numericPrice: null,
    priceLabel: "Demo Price / To be confirmed",
    portion: "Half / Full Skewer",
    image: "https://images.unsplash.com/photo-1599488615731-7e5c2823ff28?auto=format&fit=crop&w=800&q=80",
    isFeatured: true,
    isAvailable: true,
    badge: "Bestseller",
    spicyLevel: "Medium",
    dietary: "Halal"
  },
  {
    id: "item-3",
    name: "Charsi Chicken Karahi",
    category: "Karahi",
    categoryId: "cat-2",
    description: "Tender farm chicken braised in cast-iron wok with ripe tomatoes, ginger juliennes, and coarse black pepper.",
    price: "Price to be confirmed",
    numericPrice: null,
    priceLabel: "Demo Price / To be confirmed",
    portion: "Full / Half",
    image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=800&q=80",
    isFeatured: true,
    isAvailable: true,
    badge: "Popular",
    spicyLevel: "Mild to Medium",
    dietary: "Halal"
  },
  {
    id: "item-4",
    name: "Beef Seekh Kebab",
    category: "BBQ & Grills",
    categoryId: "cat-3",
    description: "Finely minced premium beef blended with onions, coriander, cumin, and skewered for open flame BBQ.",
    price: "Price to be confirmed",
    numericPrice: null,
    priceLabel: "Demo Price / To be confirmed",
    portion: "4 Skewers",
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80",
    isFeatured: true,
    isAvailable: true,
    badge: "BBQ Special",
    spicyLevel: "Medium",
    dietary: "Halal"
  },
  {
    id: "item-5",
    name: "Namkeen Mutton Tikka (Dumba)",
    category: "Tikka",
    categoryId: "cat-1",
    description: "Classic Pashtun style salted mutton tikka grilled slowly with lamb fat cubes for melt-in-mouth tenderness.",
    price: "Price to be confirmed",
    numericPrice: null,
    priceLabel: "Demo Price / To be confirmed",
    portion: "1 Dozen Skewers",
    image: "https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?auto=format&fit=crop&w=800&q=80",
    isFeatured: true,
    isAvailable: true,
    badge: "Namak Mandi Special",
    spicyLevel: "Mild Salted",
    dietary: "Halal"
  },
  {
    id: "item-6",
    name: "Peshawari Chapli Kebab",
    category: "Pakistani Cuisine",
    categoryId: "cat-4",
    description: "Traditional flattened beef patties spiced with crushed pomegranate seeds, dry coriander, tomatoes, and fried in tallow.",
    price: "Price to be confirmed",
    numericPrice: null,
    priceLabel: "Demo Price / To be confirmed",
    portion: "2 Pieces",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80",
    isFeatured: true,
    isAvailable: true,
    badge: "Traditional",
    spicyLevel: "Hot",
    dietary: "Halal"
  },
  {
    id: "item-7",
    name: "Royal BBQ Feast Platter",
    category: "BBQ & Grills",
    categoryId: "cat-3",
    description: "Assorted platter featuring Chicken Tikka, Beef Seekh Kebab, Namkeen Tikka, Grilled Chops, and Roghani Naan.",
    price: "Price to be confirmed",
    numericPrice: null,
    priceLabel: "Demo Price / To be confirmed",
    portion: "Serves 3-4 People",
    image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=800&q=80",
    isFeatured: true,
    isAvailable: true,
    badge: "Chef's Platter",
    spicyLevel: "Medium",
    dietary: "Halal"
  },
  {
    id: "item-8",
    name: "Lamb Chops Grill",
    category: "BBQ & Grills",
    categoryId: "cat-3",
    description: "Marinated tender lamb chops char-grilled to juicy tenderness, served with lemon wedges and mint dip.",
    price: "Price to be confirmed",
    numericPrice: null,
    priceLabel: "Demo Price / To be confirmed",
    portion: "4 Pieces",
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80",
    isFeatured: false,
    isAvailable: true,
    badge: "",
    spicyLevel: "Medium",
    dietary: "Halal"
  },
  {
    id: "item-9",
    name: "Shinwari Mutton Karahi",
    category: "Karahi",
    categoryId: "cat-2",
    description: "Mild Shinwari preparation cooked exclusively in salt, animal fat, garlic, and fresh green chili slits.",
    price: "Price to be confirmed",
    numericPrice: null,
    priceLabel: "Demo Price / To be confirmed",
    portion: "1 KG",
    image: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=800&q=80",
    isFeatured: false,
    isAvailable: true,
    badge: "Shinwari Style",
    spicyLevel: "Mild",
    dietary: "Halal"
  },
  {
    id: "item-10",
    name: "Fresh Roghani Naan",
    category: "Breads & Sides",
    categoryId: "cat-5",
    description: "Fluffy clay-oven tandoori bread glazed with clarified butter (desi ghee) and sprinkled with toasted sesame seeds.",
    price: "Price to be confirmed",
    numericPrice: null,
    priceLabel: "Demo Price / To be confirmed",
    portion: "1 Piece",
    image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=800&q=80",
    isFeatured: false,
    isAvailable: true,
    badge: "",
    spicyLevel: "None",
    dietary: "Vegetarian"
  },
  {
    id: "item-11",
    name: "Kandahari Naan",
    category: "Breads & Sides",
    categoryId: "cat-5",
    description: "Traditional long crispy flatbread baked along the walls of deep earthen tandoor.",
    price: "Price to be confirmed",
    numericPrice: null,
    priceLabel: "Demo Price / To be confirmed",
    portion: "1 Large Naan",
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=800&q=80",
    isFeatured: false,
    isAvailable: true,
    badge: "",
    spicyLevel: "None",
    dietary: "Vegetarian"
  },
  {
    id: "item-12",
    name: "Zeera Raita & Fresh Kachumber",
    category: "Breads & Sides",
    categoryId: "cat-5",
    description: "Cooling spiced yogurt dip with roasted cumin seeds alongside diced cucumber, onion, and tomato salad.",
    price: "Price to be confirmed",
    numericPrice: null,
    priceLabel: "Demo Price / To be confirmed",
    portion: "1 Bowl",
    image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=800&q=80",
    isFeatured: false,
    isAvailable: true,
    badge: "",
    spicyLevel: "None",
    dietary: "Vegetarian"
  },
  {
    id: "item-13",
    name: "Special Peshawari Green Kehwa",
    category: "Drinks & Kehwa",
    categoryId: "cat-6",
    description: "Aromatic green tea brewed with green cardamom pods, saffron hints, served with lemon slice and sugar cubes.",
    price: "Price to be confirmed",
    numericPrice: null,
    priceLabel: "Demo Price / To be confirmed",
    portion: "Traditional Teapot",
    image: "https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=800&q=80",
    isFeatured: true,
    isAvailable: true,
    badge: "Must Try",
    spicyLevel: "None",
    dietary: "Vegetarian"
  },
  {
    id: "item-14",
    name: "Chilled Sweet / Namkeen Lassi",
    category: "Drinks & Kehwa",
    categoryId: "cat-6",
    description: "Traditional blended curd beverage served ice-cold in clay matka.",
    price: "Price to be confirmed",
    numericPrice: null,
    priceLabel: "Demo Price / To be confirmed",
    portion: "1 Large Glass",
    image: "https://images.unsplash.com/photo-1553530666-ba11a7da3888?auto=format&fit=crop&w=800&q=80",
    isFeatured: false,
    isAvailable: true,
    badge: "",
    spicyLevel: "None",
    dietary: "Vegetarian"
  }
];

const initialGallery = [
  {
    id: "gal-1",
    title: "Charcoal Grilling Station",
    category: "Kitchen & Grill",
    imageUrl: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=1200&q=80",
    caption: "Live skewers roasting over smoldering coals (Demo image)",
    displayOrder: 1
  },
  {
    id: "gal-2",
    title: "Charsi Mutton Karahi in Wok",
    category: "Food",
    imageUrl: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=1200&q=80",
    caption: "Freshly prepared mutton karahi straight from the fire (Demo image)",
    displayOrder: 2
  },
  {
    id: "gal-3",
    title: "Chicken Tikka Skewers",
    category: "Food",
    imageUrl: "https://images.unsplash.com/photo-1599488615731-7e5c2823ff28?auto=format&fit=crop&w=1200&q=80",
    caption: "Smoky chicken tikka cubes seasoned with traditional herbs (Demo image)",
    displayOrder: 3
  },
  {
    id: "gal-4",
    title: "Namak Mandi Dining Vibe",
    category: "Ambiance",
    imageUrl: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80",
    caption: "Warm evening dining atmosphere (Concept representation)",
    displayOrder: 4
  },
  {
    id: "gal-5",
    title: "Authentic BBQ Platter",
    category: "Food",
    imageUrl: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1200&q=80",
    caption: "A rich mix of kebabs and tikkas (Demo image)",
    displayOrder: 5
  },
  {
    id: "gal-6",
    title: "Tandoori Roghani Naan",
    category: "Food",
    imageUrl: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=1200&q=80",
    caption: "Piping hot bread from traditional clay oven (Demo image)",
    displayOrder: 6
  },
  {
    id: "gal-7",
    title: "Peshawari Green Kehwa Ritual",
    category: "Drinks",
    imageUrl: "https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=1200&q=80",
    caption: "Cardamom-infused kehwa to conclude the feast (Demo image)",
    displayOrder: 7
  },
  {
    id: "gal-8",
    title: "Heritage Spices & Seasoning",
    category: "Kitchen & Grill",
    imageUrl: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=1200&q=80",
    caption: "Freshly ground whole spices and Himalayan rock salt (Demo image)",
    displayOrder: 8
  }
];

const initialEnquiries = [
  {
    id: "enq-1",
    customerName: "Tariq Khan",
    phone: "+92 300 0000001",
    preferredContact: "WhatsApp",
    message: "Demo enquiry: Inquiring about table availability for 6 people this Friday evening and Charsi Karahi preparation time.",
    items: [
      { itemId: "item-1", name: "Charsi Mutton Karahi", quantity: 2, price: "Price to be confirmed" },
      { itemId: "item-10", name: "Fresh Roghani Naan", quantity: 6, price: "Price to be confirmed" },
      { itemId: "item-13", name: "Special Peshawari Green Kehwa", quantity: 1, price: "Price to be confirmed" }
    ],
    status: "New",
    createdAt: new Date(Date.now() - 3600000 * 4).toISOString()
  },
  {
    id: "enq-2",
    customerName: "Ayesha Malik",
    phone: "+92 321 0000002",
    preferredContact: "Phone",
    message: "Demo enquiry: Wanted to check if Namkeen Dumba Tikka is available for takeaway order.",
    items: [
      { itemId: "item-5", name: "Namkeen Mutton Tikka (Dumba)", quantity: 2, price: "Price to be confirmed" },
      { itemId: "item-4", name: "Beef Seekh Kebab", quantity: 1, price: "Price to be confirmed" }
    ],
    status: "Contacted",
    createdAt: new Date(Date.now() - 3600000 * 24).toISOString()
  }
];

const initialAdmin = {
  id: "admin-1",
  email: "admin@nisarcharsi.demo",
  // Hashed version of 'NisarDemo2026!'
  passwordHash: "$2a$10$wN9P3lR7kI0u0m0G8j5Lte0u0K6p9E3L2X7Z4A8B9C0D1E2F3G4H5",
  rawPasswordForDemo: "NisarDemo2026!",
  role: "superadmin",
  name: "Demo Admin"
};

module.exports = {
  initialSettings,
  initialCategories,
  initialMenuItems,
  initialGallery,
  initialEnquiries,
  initialAdmin
};
