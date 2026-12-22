export function formatPrice(n: number): string {
  return "$" + n.toLocaleString("es-MX");
}

export function priceText(price?: number): string {
  return price == null ? "Precio a consultar" : formatPrice(price);
}
