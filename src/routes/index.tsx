import { createFileRoute } from '@tanstack/react-router';
import { useEffect, useState } from 'react';
import { ArrowDown, ArrowUpRight, Check, Clock3, Flower2, Heart, Instagram, MapPin, Minus, Plus, Sparkles, Truck, Facebook } from 'lucide-react';
import { flowers, modes, calculateOrder, orderMessage, whatsappUrl, type Quantities, type ModeId, type FlowerId } from '@/lib/order';
import { trackMetaEvent } from '@/lib/meta-pixel';

const heroImage = 'https://images.unsplash.com/photo-1525310072745-f49212b5ac6d?auto=format&fit=crop&w=1400&q=90';
export const Route = createFileRoute('/')({
  head: () => ({ meta: [
    { title: 'Happy Flowers | Flores frescas en Cancún' },
    { name: 'description', content: 'Flores frescas en Cancún, arreglos para cada ocasión. Crea tu ramo y pide por WhatsApp en Happy Flowers.' },
    { property: 'og:title', content: 'Happy Flowers | Flores frescas en Cancún' },
    { property: 'og:description', content: 'Elige tus flores, crea un detalle especial y pide por WhatsApp.' },
    { property: 'og:type', content: 'website' },
    { property: 'og:image', content: heroImage },
    { name: 'twitter:image', content: heroImage },
    { name: 'twitter:card', content: 'summary_large_image' },
  ] }),
  component: Home,
});
function WhatsAppIcon({ size = 21 }: { size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><path d="M20.5 11.8a8.5 8.5 0 0 1-12.6 7.4L3 20.5l1.3-4.8A8.5 8.5 0 1 1 20.5 11.8Z"/><path d="M8.3 7.6c-.8.3-1.2 1.2-.8 2.3 1 2.7 3.1 4.8 5.8 5.6 1.2.4 2.1-.2 2.5-1l-2.5-1.3-.9 1c-1.4-.6-2.6-1.7-3.2-3.1l.9-.9-1.2-2.6Z"/></svg>;
}
function Home() {
  const [quantities, setQuantities] = useState<Quantities>({ gerbera: 0, rosa: 0, lirio: 0 });
  const [mode, setMode] = useState<ModeId>('ramo');
  const [ready, setReady] = useState(false);
  useEffect(() => { setReady(true); trackMetaEvent('PageView'); }, []);
  const order = calculateOrder(quantities, mode);
  const message = orderMessage(quantities, mode);
  const change = (id: FlowerId, delta: number) => setQuantities(q => ({ ...q, [id]: Math.max(0, q[id] + delta) }));
  const canContact = order.pieces === 0 || order.valid;
  const whatsapp = (label: string, className = 'button primary', disabled = false) => disabled
    ? <button className={className} disabled><WhatsAppIcon />{label}<ArrowUpRight size={18}/></button>
    : <a className={className} href={whatsappUrl(message)} target="_blank" rel="noopener noreferrer" onClick={() => trackMetaEvent('Lead')}><WhatsAppIcon />{label}<ArrowUpRight size={18}/></a>;
  return <div className="site-shell">
    <header className="header wrap">
      <a className="brand" href="#inicio" aria-label="Happy Flowers, inicio"><Flower2 size={29}/><span>happy flowers<span className="brand-dot">.</span></span></a>
      <nav aria-label="Navegación principal"><a href="#flores">Nuestras flores</a><a href="#pedido">Crea tu pedido</a><a href="#contacto">Encuéntranos</a></nav>
      <a className="nav-contact" href={whatsappUrl(message)} target="_blank" rel="noopener noreferrer" onClick={e => { if (!canContact) { e.preventDefault(); return; } trackMetaEvent('Lead'); }} aria-label="Escríbenos por WhatsApp" aria-disabled={!canContact} onClickCapture={e => { if (!canContact) e.preventDefault(); }}><WhatsAppIcon size={18}/><span>Hablemos</span></a>
    </header>
    <main>
      <section id="inicio" className="hero wrap">
        <div className="hero-copy"><span className="eyebrow"><span className="tiny-dot"/> UN POQUITO DE FELICIDAD, EN FLORES</span><h1>Happy<br/><em>Flowers</em><span className="heading-flower" aria-hidden="true">✳</span></h1><p className="hero-subtitle">Flores frescas en Cancún,<br/>arreglos para cada ocasión</p><p className="hero-description">Hay momentos que merecen florecer.<br/>Nosotros te ayudamos a hacerlos especiales.</p>{whatsapp('Pide por WhatsApp', 'button primary hero-button', !canContact)}<a className="explore" href="#flores">Descubre nuestras flores <ArrowDown size={16}/></a></div>
        <div className="hero-visual"><img className="hero-photo" src={heroImage} alt="Ramo de flores rosas frescas con delicados pétalos" fetchPriority="high"/><div className="photo-label glass"><span className="label-icon"><Heart size={21}/></span><div><strong>Hechas para sonreír</strong><span>Detalles que se sienten.</span></div><Sparkles size={18}/></div><div className="hero-stamp"><Flower2 size={26}/><span>CON AMOR<br/>DESDE CANCÚN</span></div></div>
      </section>
      <div className="ribbon"><span><Flower2 size={17}/> Flores que alegran el día</span><span className="ribbon-star">✳</span><span>Detalles con mucho corazón</span><span className="ribbon-star">✳</span><span>De Cancún, con amor</span><span className="ribbon-star">✳</span><span>Flores que alegran el día</span></div>
      <section id="flores" className="catalog wrap section"><div className="section-heading"><div><span className="eyebrow">ELIGE TUS FAVORITAS</span><h2>Cada flor, <em>una emoción.</em></h2></div><p>Combínalas a tu manera.<br/>Un detalle tan único como tú.</p></div>
        <div className="flower-grid">{flowers.map(f => <article className="flower-card glass" key={f.id}><div className={`flower-image ${f.id}`}><img src={f.image} alt={`${f.plural} para tu pedido`} loading="lazy"/><span className="image-tag">FRESCAS Y BONITAS</span><button className="flower-add" aria-label={`Agregar ${f.name}`} onClick={() => { change(f.id, 1); document.getElementById('pedido')?.scrollIntoView({ behavior: 'smooth' }); }}><Plus size={21}/></button></div><div className="flower-details"><div><h3>{f.name}</h3><p>{f.note}</p></div><div className="flower-price">${f.price}<span>por pieza</span></div></div></article>)}</div><p className="catalog-note">Precios en pesos mexicanos (MXN). Fotos ilustrativas; consulta colores y disponibilidad.</p>
      </section>
      <section id="pedido" className="config-section section"><div className="wrap"><div className="center-heading"><span className="eyebrow">TÚ LO IMAGINAS, NOSOTROS LO CREAMOS</span><h2>Un detalle <em>a tu manera.</em></h2><p>Elige cómo lo quieres y añade tus flores favoritas.</p></div>
        <div className="config-card glass"><div className="config-main"><h3><span className="step">01</span> ¿Cómo te gustaría regalarlo?</h3><div className="mode-grid" role="group" aria-label="Tipo de pedido">{modes.map(m => <button key={m.id} className={`mode-button ${mode === m.id ? 'selected' : ''}`} aria-pressed={mode === m.id} onClick={() => setMode(m.id)}><span className="mode-icon">{m.id === 'ramo' ? <Flower2/> : m.id === 'base' ? <Heart/> : <Sparkles/>}</span><strong>{m.name}</strong><span>{m.fee ? `+$${m.fee} de armado` : 'Sin costo de armado'}</span><small>{m.id === 'sueltas' ? 'Las que tú quieras' : `Mínimo ${m.minimum} flores`}</small>{mode === m.id && <Check className="mode-check" size={15}/>}</button>)}</div><h3 className="flower-step"><span className="step">02</span> Un poquito de cada una</h3><div className="quantity-list">{flowers.map(f => <div className="quantity-row" key={f.id}><img src={f.image} alt="" loading="lazy"/><div className="quantity-name"><strong>{f.name}</strong><span>${f.price} por pieza</span></div><div className="stepper"><button disabled={!quantities[f.id]} aria-label={`Quitar ${f.name}`} onClick={() => change(f.id, -1)}><Minus size={16}/></button><output aria-label={`Cantidad de ${f.name}`}>{quantities[f.id]}</output><button aria-label={`Añadir ${f.name}`} onClick={() => change(f.id, 1)}><Plus size={16}/></button></div></div>)}</div></div>
          <aside className="order-summary" aria-label="Resumen de pedido"><div className="summary-title"><h3>Tu pequeño gran detalle</h3><Flower2 size={23}/></div><span className="summary-mode">{order.mode.name} · {order.pieces} {order.pieces === 1 ? 'flor' : 'flores'}</span><div className="summary-lines"><div><span>Subtotal de flores</span><span>${order.subtotal}</span></div><div><span>Armado {order.fee === 0 && '♡'}</span><span>${order.fee}</span></div></div><div className="total-line" aria-live="polite"><span>{order.quote ? 'Pedido especial' : 'Total'}</span><strong data-testid="order-total">{order.quote ? 'Cotiza con la florería' : `$${order.total}`}</strong>{!order.quote && <small>MXN</small>}</div><div className={`order-notice ${order.valid ? 'valid' : ''}`} aria-live="polite">{!order.valid ? `Añade ${order.mode.minimum - order.pieces} ${order.mode.minimum - order.pieces === 1 ? 'flor más' : 'flores más'} para completar tu ${order.mode.name.toLowerCase()}. ¡Quedará precioso!` : order.quote ? 'Para más de 12 flores, te ayudamos a preparar una cotización especial.' : '¡Tu selección está lista para florecer!'}</div>{whatsapp(order.quote ? 'Cotizar por WhatsApp' : 'Pedir por WhatsApp', 'button primary summary-button', !order.valid || !ready)}<p className="summary-note">Te confirmamos disponibilidad y entrega<br/>personalmente por WhatsApp.</p></aside>
        </div><p className="config-footnote"><Heart size={14}/> Tú eliges las flores. Nosotros ponemos el cariño.</p>
      </div></section>
      <section className="benefits wrap section"><div className="center-heading"><span className="eyebrow">MÁS QUE FLORES</span><h2>Pequeños detalles. <em>Grandes sonrisas.</em></h2></div><div className="benefit-grid"><article><span className="benefit-icon"><Truck/></span><h3>Hasta tu puerta</h3><p>Entrega a domicilio en Cancún.<br/>La alegría también llega a casa.</p></article><article><span className="benefit-icon"><Flower2/></span><h3>Frescas, todos los días</h3><p>Flores frescas del día,<br/>elegidas con mucho cuidado.</p></article><article><span className="benefit-icon"><Heart/></span><h3>Para cada ocasión</h3><p>Bodas, cumpleaños y condolencias.<br/>Siempre hay una flor para acompañar.</p></article></div></section>
      <section id="contacto" className="contact-section wrap"><div className="contact-card glass"><div><span className="eyebrow">CERQUITA DE TI</span><h2>Florecemos <em>en Cancún.</em></h2><p>¿Tienes algo especial en mente? Cuéntanos.<br/>Nos encantará ayudarte a darle vida.</p>{whatsapp('Hablemos por WhatsApp', 'button contact-button', !canContact)}</div><div className="contact-info"><div><span className="contact-icon"><MapPin/></span><div><small>ENCUÉNTRANOS EN</small><strong>Cancún, Quintana Roo</strong></div></div><div><span className="contact-icon"><Clock3/></span><div><small>NUESTRO HORARIO</small><strong>Lun a Sáb 9:00 a 20:00</strong></div></div><span className="contact-flower">✳</span></div></div></section>
    </main>
    <footer className="wrap footer"><div className="brand"><Flower2 size={25}/><span>happy flowers.</span></div><p>© {new Date().getFullYear()} Happy Flowers · Hecho con cariño en Cancún.</p><div className="social-icons" aria-label="Redes sociales"><span title="Instagram · enlace por confirmar"><Instagram size={19}/><span className="sr-only">Instagram, enlace por confirmar</span></span><span title="Facebook · enlace por confirmar"><Facebook size={19}/><span className="sr-only">Facebook, enlace por confirmar</span></span></div></footer>
    {canContact ? <a className="floating-whatsapp" href={whatsappUrl(message)} aria-label="Abrir WhatsApp" target="_blank" rel="noopener noreferrer" onClick={() => trackMetaEvent('Lead')}><WhatsAppIcon size={29}/></a> : <button className="floating-whatsapp" aria-label="Abrir WhatsApp" disabled><WhatsAppIcon size={29}/></button>}
  </div>;
}
