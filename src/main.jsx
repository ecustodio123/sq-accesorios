import React, { useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import {
  ArrowUpRight, Gift, Heart, Instagram, Menu, MessageCircle, Package,
  ShoppingBag, Sparkles, Truck, X,
} from 'lucide-react'
import {
  collections, INSTAGRAM_URL, navigation, products, STORE_URL,
  WHATSAPP_CUSTOM, WHATSAPP_GENERAL,
} from './content'
import './styles.css'

const isStore = window.location.pathname.replace(/\/$/, '') === STORE_URL
const TiendaPage = React.lazy(() => import('./TiendaPage'))
if (isStore) document.title = 'Tienda | S.Q. Accesorios'

function Photo({ name, alt = '', width = 502, height = 502, priority = false, srcSet, sizes }) {
  return (
    <img
      src={`${import.meta.env.BASE_URL}images/${name}.webp`}
      alt={alt}
      width={width}
      height={height}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : undefined}
      srcSet={srcSet}
      sizes={sizes}
    />
  )
}

function Brand() {
  return (
    <a className="brand" href="/#inicio">
      <Photo name="logo" width={150} height={150} />
      <span>S.Q. <small>Accesorios</small></span>
    </a>
  )
}

function Action({ href = STORE_URL, variant = 'primary', icon: Icon, children }) {
  return (
    <a className={`button button--${variant}`} href={href}>
      {Icon && <Icon size={17} aria-hidden="true" />}
      {children}
    </a>
  )
}

function NavLinks({ onNavigate }) {
  return navigation.map(([href, label]) => (
    <a key={href} href={`/${href}`} onClick={onNavigate}>{label}</a>
  ))
}

function Header() {
  const [open, setOpen] = useState(false)
  const toggle = useRef(null)

  function closeOnEscape(event) {
    if (event.key === 'Escape' && open) {
      setOpen(false)
      toggle.current.focus()
    }
  }

  return (
    <>
      <a className="skip-link" href="#contenido">Ir al contenido</a>
      <div className="announcement">Envíos a todo el Perú · Accesorios para cada ocasión</div>
      <header className="site-header" onKeyDown={closeOnEscape}>
        <div className="container header-inner">
          <Brand />
          <button
            className="menu-toggle"
            type="button"
            aria-expanded={open}
            aria-controls="menu-principal"
            aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
            onClick={() => setOpen(!open)}
            ref={toggle}
          >
            {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
          <nav id="menu-principal" className={open ? 'site-nav is-open' : 'site-nav'} aria-label="Navegación principal">
            <NavLinks onNavigate={() => setOpen(false)} />
            <Action icon={ShoppingBag}>Tienda virtual</Action>
          </nav>
        </div>
      </header>
    </>
  )
}

const benefits = [
  [Sparkles, 'Accesorios personalizados'],
  [Gift, 'Diseños para diferentes ocasiones'],
  [Truck, 'Envíos a todo el Perú'],
  [MessageCircle, 'Atención por WhatsApp'],
]

function Hero() {
  return (
    <>
      <section id="inicio" className="hero container" aria-labelledby="hero-heading" tabIndex={-1}>
        <div className="hero-copy">
          <p className="hero-label">ACCESORIOS CON SIGNIFICADO</p>
          <hgroup>
            <h1 id="hero-heading">Detalles que cuentan <span>historias</span>.</h1>
            <p className="hero-description">
              Descubre accesorios que reflejan tu personalidad, celebran tus momentos especiales y convierten cada detalle en algo único.
            </p>
          </hgroup>
          <div className="actions hero-actions">
            <Action>Explorar tienda virtual</Action>
            <Action href="#personaliza" variant="outline">Personaliza tu accesorio</Action>
          </div>
        </div>
        <figure className="hero-image">
          <Photo
            name="hero"
            alt="Pulseras rosas, doradas y de perlas sobre un pedestal rosa"
            width={1440}
            height={811}
            srcSet={`${import.meta.env.BASE_URL}images/hero-small.webp 720w, ${import.meta.env.BASE_URL}images/hero.webp 1440w`}
            sizes="(min-width: 1400px) 666px, (min-width: 850px) 48vw, 91vw"
            priority
          />
          <figcaption>Fotografías ilustrativas de la demo</figcaption>
        </figure>
      </section>
      <section className="benefits" aria-label="Beneficios">
        <ul className="container benefits-list">
          {benefits.map(([Icon, text]) => (
            <li key={text}><Icon aria-hidden="true" /> <span>{text}</span></li>
          ))}
        </ul>
      </section>
    </>
  )
}

function Catalog() {
  return (
    <>
      <section id="colecciones" className="section container" aria-labelledby="collections-heading" tabIndex={-1}>
        <div className="section-head">
          <h2 id="collections-heading">Encuentra tu estilo</h2>
          <p>Pequeños detalles que hacen grandes momentos.</p>
        </div>
        <div className="collection-grid">
          {collections.map(([image, title, description]) => (
            <article className="collection" key={image}>
              <a className="collection-link" href={STORE_URL} aria-label={`Ver colección: ${title}`}>
                <div className="collection-image">
                  <Photo name={image} />
                  <span className="image-link-icon"><ArrowUpRight size={19} aria-hidden="true" /></span>
                </div>
                <h3>{title}</h3>
                <p>{description}</p>
                <span className="text-link">Ver colección</span>
              </a>
            </article>
          ))}
        </div>
      </section>
      <section className="section featured" aria-labelledby="featured-heading">
        <div className="container">
          <div className="section-head section-head--split">
            <h2 id="featured-heading">Detalles que enamoran</h2>
            <p>Selección ilustrativa de accesorios</p>
          </div>
          <ul className="product-grid">
            {products.map(([image, name]) => (
              <li key={image}>
                <a className="product" href={STORE_URL} aria-label={`Ver producto: ${name}`}>
                  <Photo name={image} />
                  <h3>{name}</h3>
                  <span className="text-link">Ver producto</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}

function Personalization() {
  return (
    <section id="personaliza" className="section container story" aria-labelledby="custom-heading" tabIndex={-1}>
      <div className="story-image"><Photo name="taller" alt="Hilos rosados, perlas y dijes junto a una pulsera artesanal" width={800} height={800} /></div>
      <div className="story-copy">
        <h2 id="custom-heading">Hazlo único.<br /> Hazlo tuyo.</h2>
        <p>Una inicial, un color especial o un detalle que te recuerde a alguien. Encuentra una forma diferente de expresar lo que sientes a través de nuestros accesorios personalizados.</p>
        <ol className="custom-steps">
          <li>Elige tu accesorio.</li>
          <li>Selecciona tus detalles favoritos.</li>
          <li>Coordina tu pedido con nosotros.</li>
        </ol>
        <Action href={WHATSAPP_CUSTOM}>Quiero personalizar mi accesorio</Action>
      </div>
    </section>
  )
}

function GiftsAndAbout() {
  return (
    <>
      <section className="gift-section" aria-labelledby="gift-heading">
        <div className="container story story--gift">
          <div className="story-copy">
            <h2 id="gift-heading">Regala algo más<br /> que un accesorio.</h2>
            <p>Celebra el amor, la amistad y esos pequeños momentos que merecen convertirse en recuerdos especiales.</p>
            <ul className="occasions">
              <li><Heart aria-hidden="true" /> Regalos para parejas</li>
              <li><Gift aria-hidden="true" /> Cumpleaños</li>
              <li><Heart aria-hidden="true" /> Aniversarios</li>
              <li><Sparkles aria-hidden="true" /> Detalles personalizados</li>
            </ul>
            <Action>Encuentra el regalo ideal</Action>
          </div>
          <div className="story-image"><Photo name="regalo" alt="Caja rosa de regalo con un collar de corazón" width={800} height={800} /></div>
        </div>
      </section>
      <section id="nosotros" className="section container about" aria-labelledby="about-heading" tabIndex={-1}>
        <div className="about-image"><Photo name="tejidas" alt="Pulseras tejidas en tonos rosa y crema" /></div>
        <div>
          <h2 id="about-heading">Accesorios que<br /> conectan contigo</h2>
          <p>En S.Q. Accesorios creemos que los pequeños detalles pueden tener un gran significado. Nuestra propuesta reúne accesorios, diseños personalizados y piezas para diferentes ocasiones, para que encuentres una manera especial de expresar tu estilo o sorprender a alguien importante.</p>
        </div>
      </section>
    </>
  )
}

function Ordering() {
  const steps = [
    [ShoppingBag, 'Explora nuestra tienda virtual.'],
    [Heart, 'Encuentra tus accesorios favoritos.'],
    [Package, 'Coordina los detalles de tu pedido.'],
  ]
  return (
    <section className="section ordering" aria-labelledby="order-heading">
      <div className="container">
        <div className="section-head">
          <h2 id="order-heading">Cómo realizar un pedido</h2>
          <p>Enviamos tus accesorios a todo el Perú.</p>
        </div>
        <ol className="order-steps">
          {steps.map(([Icon, label]) => <li key={label}><Icon aria-hidden="true" />{label}</li>)}
        </ol>
        <div className="actions">
          <Action>Visitar tienda virtual</Action>
          <Action href={WHATSAPP_GENERAL} variant="outline" icon={MessageCircle}>Consultar por WhatsApp</Action>
        </div>
      </div>
    </section>
  )
}

function Social() {
  const photos = [
    ['duo', 'Pulseras a juego con dijes de corazón'],
    ['perlas', 'Aretes de perlas sobre piedra clara'],
    ['inicial', 'Pulseras con dije de inicial'],
    ['collar', 'Collar dorado con una inicial'],
  ]
  return (
    <section className="section container social" aria-labelledby="social-heading">
      <div className="section-head section-head--split">
        <div>
          <h2 id="social-heading">Inspírate con nuestras colecciones</h2>
          <p>@s.q.accesorios · Galería ilustrativa</p>
        </div>
        <Action href={INSTAGRAM_URL} variant="outline" icon={Instagram}>Síguenos en Instagram</Action>
      </div>
      <div className="social-grid">
        {photos.map(([image, alt]) => <Photo name={image} alt={alt} key={image} />)}
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section id="contacto" className="section contact" aria-labelledby="contact-heading" tabIndex={-1}>
      <div className="container">
        <h2 id="contact-heading">Tu próximo accesorio favorito te espera.</h2>
        <p>Descubre nuestras colecciones y encuentra ese detalle especial que estás buscando.</p>
        <div className="actions">
          <Action variant="light">Visitar tienda virtual</Action>
          <Action href={WHATSAPP_GENERAL} variant="light-outline" icon={MessageCircle}>Consultar por WhatsApp</Action>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <Brand />
            <p>Bisutería, accesorios y detalles personalizados para cada ocasión.</p>
          </div>
          <nav className="footer-links" aria-label="Navegación del pie de página">
            <NavLinks />
            <a href={STORE_URL}>Tienda virtual</a>
          </nav>
          <div className="footer-links">
            <a href={INSTAGRAM_URL}><Instagram size={17} aria-hidden="true" /> @s.q.accesorios</a>
            <a href={WHATSAPP_GENERAL}><MessageCircle size={17} aria-hidden="true" /> WhatsApp</a>
            <span><Truck size={17} aria-hidden="true" /> Envíos a todo el Perú</span>
          </div>
        </div>
        <div className="footer-note">
          <span>Demo comercial de S.Q. Accesorios</span>
          <span>Desarrollado por Kafka Tech</span>
        </div>
      </div>
    </footer>
  )
}

function App() {
  return (
    <>
      <Header />
      <main id="contenido" tabIndex={-1}>
        {isStore ? (
          <React.Suspense fallback={<p className="container" role="status">Cargando tienda…</p>}>
            <TiendaPage />
          </React.Suspense>
        ) : (
          <>
            <Hero />
            <Catalog />
            <Personalization />
            <GiftsAndAbout />
            <Ordering />
            <Social />
            <Contact />
          </>
        )}
      </main>
      <Footer />
      {!isStore && (
        <a className="floating-contact" href={WHATSAPP_GENERAL} aria-label="Consultar a S.Q. Accesorios por WhatsApp">
          <MessageCircle size={25} aria-hidden="true" />
        </a>
      )}
    </>
  )
}

createRoot(document.getElementById('root')).render(<App />)
