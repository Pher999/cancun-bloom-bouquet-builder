import { describe, expect, it } from 'vitest';
import { calculateOrder, orderMessage, whatsappUrl } from '@/lib/order';
describe('Reglas de Happy Flowers', () => {
  it('precios por pieza: Gerbera 50, Rosa 40, Lirio 120', () => { expect(calculateOrder({gerbera:1,rosa:1,lirio:1}, 'sueltas').subtotal).toBe(210); });
  it('ramo requiere mínimo 3 y cobra 100 de armado', () => { expect(calculateOrder({gerbera:2,rosa:0,lirio:0}, 'ramo').valid).toBe(false); expect(calculateOrder({gerbera:3,rosa:0,lirio:0}, 'ramo')).toMatchObject({valid:true,fee:100,total:250}); });
  it('base requiere mínimo 5 y cobra 200 de armado', () => { expect(calculateOrder({gerbera:0,rosa:4,lirio:0}, 'base').valid).toBe(false); expect(calculateOrder({gerbera:0,rosa:5,lirio:0}, 'base')).toMatchObject({valid:true,fee:200,total:400}); });
  it('flores sueltas no cobran armado', () => { expect(calculateOrder({gerbera:0,rosa:0,lirio:1}, 'sueltas')).toMatchObject({valid:true,fee:0,total:120}); });
  it('12 piezas calculan total, más de 12 requieren cotización', () => { expect(calculateOrder({gerbera:12,rosa:0,lirio:0}, 'ramo').total).toBe(700); expect(calculateOrder({gerbera:12,rosa:1,lirio:0}, 'ramo')).toMatchObject({total:null,quote:true}); });
  it('mensaje vacío usa información y pedido incluye flores armado y total', () => { expect(orderMessage({gerbera:0,rosa:0,lirio:0},'ramo')).toBe('Hola, quiero información de sus flores'); const msg=orderMessage({gerbera:3,rosa:0,lirio:0},'ramo'); expect(msg).toContain('Gerbera: 3'); expect(msg).toContain('Armado: $100 MXN'); expect(msg).toContain('Total: $250 MXN'); expect(whatsappUrl(msg)).toContain('https://wa.me/529983215434?text='); });
  it('cotización nunca incluye total numérico', () => {const msg = orderMessage({gerbera:13,rosa:0,lirio:0},'base'); expect(msg).toContain('Cotiza con la florería'); expect(msg).not.toContain('Total:');});
});
