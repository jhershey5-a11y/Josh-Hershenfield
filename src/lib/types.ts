export interface BraceletConfig {
  beadColors: string[];       // array of hex colors for each bead
  stringColor: string;        // hex color for the string
  size: "XS" | "S" | "M" | "L" | "XL";
  text: string;               // engraved text (max 12 chars)
  customRequest: string;      // custom request or special instructions
}

export interface CartItem {
  id: string;
  config: BraceletConfig;
  price: number;
  quantity: number;
}

export const BEAD_COLORS: { name: string; hex: string }[] = [
  { name: "Red", hex: "#FF4444" },
  { name: "Orange", hex: "#FF8C00" },
  { name: "Yellow", hex: "#FFD700" },
  { name: "Lime", hex: "#32CD32" },
  { name: "Green", hex: "#2ECC71" },
  { name: "Teal", hex: "#1ABC9C" },
  { name: "Sky Blue", hex: "#48dbfb" },
  { name: "Blue", hex: "#3498DB" },
  { name: "Navy", hex: "#2C3E90" },
  { name: "Purple", hex: "#9B59B6" },
  { name: "Lavender", hex: "#D7B4F3" },
  { name: "Pink", hex: "#FF69B4" },
  { name: "Hot Pink", hex: "#FF1493" },
  { name: "Coral", hex: "#FF6B6B" },
  { name: "Peach", hex: "#FFAA80" },
  { name: "Mint", hex: "#98FB98" },
  { name: "White", hex: "#F8F8F8" },
  { name: "Silver", hex: "#BDC3C7" },
  { name: "Gold", hex: "#DAA520" },
  { name: "Black", hex: "#2C2C2C" },
];

export const STRING_COLORS: { name: string; hex: string }[] = [
  { name: "Natural", hex: "#F5E6D3" },
  { name: "White", hex: "#F8F8F8" },
  { name: "Black", hex: "#2C2C2C" },
  { name: "Red", hex: "#FF4444" },
  { name: "Pink", hex: "#FF69B4" },
  { name: "Blue", hex: "#3498DB" },
  { name: "Purple", hex: "#9B59B6" },
  { name: "Green", hex: "#2ECC71" },
  { name: "Gold", hex: "#DAA520" },
  { name: "Silver", hex: "#BDC3C7" },
];

export const SIZES: { label: BraceletConfig["size"]; inches: string }[] = [
  { label: "XS", inches: '5.5"' },
  { label: "S",  inches: '6"' },
  { label: "M",  inches: '7"' },
  { label: "L",  inches: '7.5"' },
  { label: "XL", inches: '8"' },
];

// Pricing
export const BRACELET_PRICE = 8.50;
export const BEAD_COUNT = 18; // number of beads on a bracelet

export function calculatePrice(config: BraceletConfig): number {
  return BRACELET_PRICE;
}
