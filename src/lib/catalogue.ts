import catalogueData from "@/data/catalogue.json";
import type { Catalogue, Product } from "./types";

const catalogue = catalogueData as Catalogue;

export function getCatalogue(): Catalogue {
  return catalogue;
}

export function getAllProducts(): Product[] {
  return catalogue.products;
}

export function getProductById(id: string): Product | undefined {
  return catalogue.products.find((p) => p.id === id);
}

export function getProductByLook(look: number): Product | undefined {
  return catalogue.products.find((p) => p.look_number === look);
}

/**
 * Accessory optionality handling per Issue #1:
 * - Looks 1–8: optional=true is reliable.
 * - Looks 9–12: treat as unconfirmed; do not force inclusion.
 */
export function getAccessoryStatus(
  product: Product,
  accessory: { optional: boolean | null }
): "optional" | "unconfirmed" | "listed" {
  if (product.look_number >= 9) {
    return "unconfirmed";
  }
  if (accessory.optional === true) return "optional";
  if (accessory.optional === false) return "listed";
  return "unconfirmed";
}
