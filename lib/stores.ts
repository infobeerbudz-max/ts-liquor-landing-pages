export const AGE_NOTICE =
  "Must be 18+ with valid government photo ID to purchase or receive alcohol in Alberta. Please enjoy responsibly.";

export const stores = {
  ave118: {
    slug: "/118-ave",
    name: "T's Liquor (118 Ave)",
    shortName: "T's Liquor",
    neighborhood: "Northside · 118 Avenue",
    address: "12311 118 Ave NW, Edmonton, AB T5L 2K2",
    phoneDisplay: "(780) 488-9959",
    phoneTel: "tel:+17804889959",
    hours: "Open Daily 9:00 AM – 2:00 AM",
    delivery: "Fast Northside Delivery 9:00 AM – 1:30 AM (last call)",
    shopUrl: "https://tsliquor.ca/ts-liquor-20010",
    directionsUrl:
      "https://www.google.com/maps/search/?api=1&query=T%27s+Liquor+12311+118+Ave+NW+Edmonton+AB+T5L+2K2",
    instagramHandle: "@tsliquoryeg",
    instagramUrl: "https://www.instagram.com/tsliquoryeg/",
    categories: [
      "Cold Beer & Packs",
      "Wine (Red, White, Rosé & Sparkling)",
      "Spirits (Vodka, Whisky, Rum, Tequila & Gin)",
      "Coolers & Seltzers",
    ],
  },
  terwillegar: {
    slug: "/terwillegar",
    name: "Terwillegar Town Liquor",
    shortName: "Terwillegar Town Liquor",
    neighborhood: "Southwest · Terwillegar",
    address: "5231 Terwillegar Blvd NW, Edmonton, AB T6R 2Z9",
    phoneDisplay: "(780) 439-3533",
    phoneTel: "tel:+17804393533",
    shopUrl: "https://tsliquor.ca/terwillegar-town-liquor-20011",
    directionsUrl:
      "https://www.google.com/maps/search/?api=1&query=Terwillegar+Town+Liquor+5231+Terwillegar+Blvd+NW+Edmonton+AB+T6R+2Z9",
    categories: [
      "Cold Beer & Craft Packs",
      "Wine",
      "Spirits",
      "Coolers & Seltzers",
      "Local In-Store Inventory",
    ],
  },
} as const;
