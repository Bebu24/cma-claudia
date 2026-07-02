export function formatPrice(n: number): string {
  return "$" + n.toLocaleString("es-MX");
}

// Shows the price, or "Precio a consultar" when the listing has no price set.
export function priceText(price?: number): string {
  return price == null ? "Precio a consultar" : formatPrice(price);
}
