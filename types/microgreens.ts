/**
 * VERDANTINO FRESH — TypeScript Types
 */

export type ProductStatus = "available" | "unavailable" | "coming-soon";

export interface MicrogreenProduct {
  id: string;
  slug: string;
  name: string;
  subtitle?: string;
  category?: string;
  scientificName?: string;
  description: string;
  image: string;
  status: ProductStatus;
  price?: number; // Optional: price in currency units, e.g. per 100g
  packageSizes?: number[]; // Available package sizes in grams, e.g. [100]
  seasonalSelection?: {
    heading: string;
    subtitle: string;
    points: string[];
    note?: string;
  };
  highlights?: string[];
  taste?: string;
  texture?: string;
  culinaryUses?: string[];
  nutritionalHighlights?: string[];
  storageInstructions?: string;
  featured?: boolean;
  growingNotes?: string;
}

export interface OrderItemSelection {
  productId: string;
  productName: string;
  quantity: number;
  packageSize: number; // in grams (e.g. 100)
}

export interface HouseholdOrderData {
  customerName: string;
  contactNumber: string;
  deliveryArea: string;
  deliveryAddress: string;
  additionalInstructions?: string;
  items: OrderItemSelection[];
}

export interface RestaurantEnquiryData {
  businessName: string;
  contactPerson: string;
  contactRole?: string;
  contactNumber: string;
  email: string;
  restaurantLocation: string;
  interestedProducts: string[];
  customVarieties?: string;
  estimatedQuantity: string;
  supplyFrequency: string;
  additionalRequirements?: string;
}
