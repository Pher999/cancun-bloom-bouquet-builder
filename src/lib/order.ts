export const flowers = [
  { id: 'gerbera', name: 'Gerbera', plural: 'Gerberas', price: 50, image: 'https://images.unsplash.com/photo-1561181286-d3fee7d55364?auto=format&fit=crop&w=800&q=85', note: 'Un toque de alegría y color' },
  { id: 'rosa', name: 'Rosa', plural: 'Rosas', price: 40, image: 'https://images.unsplash.com/photo-1559563362-c667ba5f5480?auto=format&fit=crop&w=800&q=85', note: 'Un clásico que dice mucho' },
  { id: 'lirio', name: 'Lirio', plural: 'Lirios', price: 120, image: 'https://images.unsplash.com/photo-1525310072745-f49212b5ac6d?auto=format&fit=crop&w=800&q=85', note: 'Elegancia en cada pétalo' },
] as const;
export type FlowerId = typeof flowers[number]['id'];
export type Quantities = Record<FlowerId, number>;
export const modes = [
  { id: 'ramo', name: 'Ramo', minimum: 3, fee: 100 },
  { id: 'base', name: 'Arreglo con base', minimum: 5, fee: 200 },
  { id: 'sueltas', name: 'Flores sueltas', minimum: 1, fee: 0 },
] as const;
export type ModeId = typeof modes[number]['id'];
export function calculateOrder(quantities: Quantities, modeId: ModeId) {
  const mode = modes.find(m => m.id === modeId) ?? modes[0];
  const pieces = flowers.reduce((sum, f) => sum + quantities[f.id], 0);
  const subtotal = flowers.reduce((sum, f) => sum + quantities[f.id] * f.price, 0);
  const quote = pieces > 12;
  return { mode, pieces, subtotal, fee: mode.fee, quote, valid: pieces >= mode.minimum, total: quote ? null : subtotal + mode.fee };
}
export function orderMessage(quantities: Quantities, modeId: ModeId) {
  const order = calculateOrder(quantities, modeId);
  if (!order.pieces) return 'Hola, quiero información de sus flores';
  const lines = flowers.filter(f => quantities[f.id] > 0).map(f => `${f.name}: ${quantities[f.id]} piezas × $${f.price}`);
  return [`Hola, quiero pedir en Happy Flowers.`, `Modo: ${order.mode.name}`, ...lines, `Piezas: ${order.pieces}`, `Subtotal de flores: $${order.subtotal} MXN`, `Armado: $${order.fee} MXN`, order.quote ? 'Cotiza con la florería. ¿Me ayudan con la cotización?' : `Total: $${order.total} MXN`].join('\n');
}
export const whatsappUrl = (message: string) => `https://wa.me/529983215434?text=${encodeURIComponent(message)}`;
