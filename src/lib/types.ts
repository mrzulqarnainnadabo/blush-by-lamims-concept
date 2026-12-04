export interface Accessory {
  name: string;
  price_ngn: number;
  optional: boolean | null;
  evidence?: string;
}
export interface InstagramUrls {
  primary_post: string;
  reel?: string;
  variant_post?: string;
}
export interface Product {
  id: string;
  look_number: number;
  product_name: string;
  category: string;
  price_ngn: number;
  price_evidence?: string;
  colours: string[];
  materials_and_design: string;
  accessories: Accessory[];
  plus_size_surcharge_ngn: number | null;
  plus_size_note?: string | null;
  instagram_urls?: InstagramUrls;
  instagram_url?: string;
  verification_status?: string;
  missing_information?: string[];
}
export interface Catalogue {
  collection: string;
  brand: string;
  instagram_profile: string;
  extraction_date: string;
  source_note?: string;
  products: Product[];
  notes?: { media?: string; data_integrity?: string; source?: string; missing?: string };
}
export interface EnquirySelection {
  productId: string;
  colour: string | null;
  includePlusSize: boolean;
  selectedAccessories: string[];
  customerSizeNote: string;
  customerName: string;
}