// Product images
import paneraiSubmersible from "@/assets/products/panerai-submersible.png";
import rolexOysterPerpetual from "@/assets/products/rolex-oyster-perpetual.png";
import rolexSubmarinerGreen from "@/assets/products/rolex-submariner-green.png";
import rolexSubmarinerTwotone from "@/assets/products/rolex-submariner-twotone.png";
import patekPhilippe from "@/assets/products/patek-philippe.png";
import cartierTank from "@/assets/products/cartier-tank.png";
import cartierSantos from "@/assets/products/cartier-santos.png";
import vacheronOverseasBlue from "@/assets/products/vacheron-overseas-blue.png";
import vacheronOverseasRosegold from "@/assets/products/vacheron-overseas-rosegold.png";
import vacheronOverseasGrey from "@/assets/products/vacheron-overseas-grey.png";
import hublotBigbangRosegold from "@/assets/products/hublot-bigbang-rosegold.png";
import hublotBigbangBlue from "@/assets/products/hublot-bigbang-blue.png";

export interface Watch {
  id: number;
  slug: string;
  name: string;
  brand: string;
  price: string;
  image: string;
  category: string;
  description: string;
  specs: {
    movement: string;
    case: string;
    diameter: string;
    waterResistance: string;
    bracelet: string;
    crystal: string;
  };
}

export const watches: Watch[] = [
  {
    id: 1,
    slug: "panerai-submersible-carbotech",
    name: "Submersible Carbotech",
    brand: "Panerai",
    price: "$18,500",
    image: paneraiSubmersible,
    category: "panerai",
    description: "The Panerai Submersible Carbotech represents the pinnacle of Italian design merged with Swiss watchmaking expertise. Featuring a revolutionary carbon fiber composite case that is lighter and stronger than steel.",
    specs: {
      movement: "Automatic P.9010",
      case: "Carbotech",
      diameter: "47mm",
      waterResistance: "300m",
      bracelet: "Rubber Strap",
      crystal: "Sapphire",
    },
  },
  {
    id: 2,
    slug: "rolex-oyster-perpetual-collection",
    name: "Oyster Perpetual Collection",
    brand: "Rolex",
    price: "$6,500",
    image: rolexOysterPerpetual,
    category: "rolex",
    description: "The Rolex Oyster Perpetual is the purest expression of the Oyster concept. Available in a variety of vibrant dial colors, these timepieces embody classic codes and a timeless aesthetic.",
    specs: {
      movement: "Automatic 3230",
      case: "Oystersteel",
      diameter: "41mm",
      waterResistance: "100m",
      bracelet: "Oyster Bracelet",
      crystal: "Sapphire",
    },
  },
  {
    id: 3,
    slug: "rolex-submariner-kermit",
    name: "Submariner Date 'Kermit'",
    brand: "Rolex",
    price: "$16,800",
    image: rolexSubmarinerGreen,
    category: "rolex",
    description: "The iconic Rolex Submariner with its distinctive green bezel, affectionately known as 'Kermit' among collectors. A legendary diving watch that has set the standard for underwater timekeeping since 1953.",
    specs: {
      movement: "Automatic 3235",
      case: "Oystersteel",
      diameter: "41mm",
      waterResistance: "300m",
      bracelet: "Oyster Bracelet",
      crystal: "Sapphire",
    },
  },
  {
    id: 4,
    slug: "rolex-submariner-two-tone",
    name: "Submariner Two-Tone",
    brand: "Rolex",
    price: "$18,500",
    image: rolexSubmarinerTwotone,
    category: "rolex",
    description: "The Rolex Submariner Two-Tone combines the robustness of Oystersteel with the prestige of 18ct yellow gold. The royal blue dial and Cerachrom bezel create an instantly recognizable luxury sports watch.",
    specs: {
      movement: "Automatic 3235",
      case: "Oystersteel & 18ct Yellow Gold",
      diameter: "41mm",
      waterResistance: "300m",
      bracelet: "Oyster Bracelet",
      crystal: "Sapphire",
    },
  },
  {
    id: 5,
    slug: "patek-philippe-grand-complications",
    name: "Grand Complications",
    brand: "Patek Philippe",
    price: "$125,000",
    image: patekPhilippe,
    category: "patek",
    description: "A Patek Philippe Grand Complications represents the highest echelon of watchmaking. These extraordinary timepieces showcase centuries of horological expertise, featuring multiple complications in perfect harmony.",
    specs: {
      movement: "Manual-winding Caliber",
      case: "18K White Gold",
      diameter: "42mm",
      waterResistance: "30m",
      bracelet: "Alligator Leather",
      crystal: "Sapphire",
    },
  },
  {
    id: 6,
    slug: "cartier-tank-francaise",
    name: "Tank Française",
    brand: "Cartier",
    price: "$12,500",
    image: cartierTank,
    category: "cartier",
    description: "The Cartier Tank Française reimagines the iconic Tank design with a more contemporary, fluid aesthetic. Its distinctive bracelet integrates seamlessly with the case, creating a unified, elegant silhouette.",
    specs: {
      movement: "Quartz",
      case: "Stainless Steel",
      diameter: "32mm x 27mm",
      waterResistance: "30m",
      bracelet: "Steel Bracelet",
      crystal: "Sapphire",
    },
  },
  {
    id: 7,
    slug: "cartier-santos",
    name: "Santos de Cartier",
    brand: "Cartier",
    price: "$15,000",
    image: cartierSantos,
    category: "cartier",
    description: "Created in 1904 for aviator Alberto Santos-Dumont, the Santos was the first modern wristwatch. This icon of watchmaking history continues to blend bold design with impeccable Cartier craftsmanship.",
    specs: {
      movement: "Automatic 1847 MC",
      case: "Stainless Steel",
      diameter: "39.8mm x 47.5mm",
      waterResistance: "100m",
      bracelet: "Steel Bracelet",
      crystal: "Sapphire",
    },
  },
  {
    id: 8,
    slug: "vacheron-overseas-blue",
    name: "Overseas Blue Dial",
    brand: "Vacheron Constantin",
    price: "$52,000",
    image: vacheronOverseasBlue,
    category: "vacheron",
    description: "The Vacheron Constantin Overseas with blue dial epitomizes elegant sportiness. Part of one of the oldest watch manufacturers in the world, this timepiece combines refined aesthetics with robust functionality.",
    specs: {
      movement: "Automatic 5100",
      case: "Stainless Steel",
      diameter: "41mm",
      waterResistance: "150m",
      bracelet: "Rubber Strap",
      crystal: "Sapphire",
    },
  },
  {
    id: 9,
    slug: "vacheron-overseas-rose-gold",
    name: "Overseas Rose Gold",
    brand: "Vacheron Constantin",
    price: "$78,000",
    image: vacheronOverseasRosegold,
    category: "vacheron",
    description: "The Overseas in 18K rose gold represents the ultimate expression of luxury sports watchmaking. With over 265 years of uninterrupted heritage, Vacheron Constantin delivers unparalleled excellence.",
    specs: {
      movement: "Automatic 5100",
      case: "18K 5N Pink Gold",
      diameter: "41mm",
      waterResistance: "150m",
      bracelet: "Leather Strap",
      crystal: "Sapphire",
    },
  },
  {
    id: 10,
    slug: "vacheron-overseas-dual-time",
    name: "Overseas Dual Time",
    brand: "Vacheron Constantin",
    price: "$48,000",
    image: vacheronOverseasGrey,
    category: "vacheron",
    description: "The Overseas Dual Time is perfect for the global traveler. Its sophisticated dual time zone complication allows effortless tracking of home and local time while maintaining the collection's signature elegance.",
    specs: {
      movement: "Automatic 5110 DT",
      case: "Stainless Steel",
      diameter: "41mm",
      waterResistance: "150m",
      bracelet: "Steel Bracelet",
      crystal: "Sapphire",
    },
  },
  {
    id: 11,
    slug: "hublot-big-bang-king-gold",
    name: "Big Bang King Gold",
    brand: "Hublot",
    price: "$38,000",
    image: hublotBigbangRosegold,
    category: "hublot",
    description: "The Hublot Big Bang in King Gold showcases the brand's revolutionary fusion of materials. The skeleton dial reveals the intricate automatic movement, while the King Gold case exudes warmth and prestige.",
    specs: {
      movement: "Automatic UNICO",
      case: "18K King Gold",
      diameter: "45mm",
      waterResistance: "100m",
      bracelet: "Rubber Strap",
      crystal: "Sapphire",
    },
  },
  {
    id: 12,
    slug: "hublot-big-bang-ceramic-blue",
    name: "Big Bang Ceramic Blue",
    brand: "Hublot",
    price: "$32,000",
    image: hublotBigbangBlue,
    category: "hublot",
    description: "The Big Bang Ceramic Blue combines Hublot's avant-garde design philosophy with high-tech ceramic. Scratch-resistant and lightweight, this timepiece is as durable as it is visually striking.",
    specs: {
      movement: "Automatic UNICO",
      case: "Blue Ceramic",
      diameter: "44mm",
      waterResistance: "100m",
      bracelet: "Rubber Strap",
      crystal: "Sapphire",
    },
  },
];

export const collections = [
  { id: "all", name: "All Watches", count: watches.length },
  { id: "rolex", name: "Rolex", count: watches.filter(w => w.category === "rolex").length },
  { id: "patek", name: "Patek Philippe", count: watches.filter(w => w.category === "patek").length },
  { id: "cartier", name: "Cartier", count: watches.filter(w => w.category === "cartier").length },
  { id: "vacheron", name: "Vacheron Constantin", count: watches.filter(w => w.category === "vacheron").length },
  { id: "hublot", name: "Hublot", count: watches.filter(w => w.category === "hublot").length },
  { id: "panerai", name: "Panerai", count: watches.filter(w => w.category === "panerai").length },
];

export const getWatchBySlug = (slug: string): Watch | undefined => {
  return watches.find(w => w.slug === slug);
};
