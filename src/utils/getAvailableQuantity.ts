export default function getAvailableQuantity(quantityStock: number, quantityCart: number): number {
  return Math.max(0, quantityStock - quantityCart);
}
