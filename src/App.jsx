import { useEffect, useState } from 'react'
import './App.css'

const products = [
  { id: 'p01', name: 'Printed Hawaiian Shirt', price: 48, category: 'Shirts', collection: 'Summer Collection', tag: 'new', sale: 40, image: 'https://images.pexels.com/photos/31842962/pexels-photo-31842962.jpeg' },
  { id: 'p02', name: 'Linen Shirt', price: 62, category: 'Trousers', collection: 'Summer Collection', tag: 'new', sale: 30, image: 'https://images.pexels.com/photos/6931344/pexels-photo-6931344.jpeg' },
  { id: 'p03', name: 'Beach Shirt', price: 54, category: 'Shirts', collection: 'Essentials', tag: 'new', sale: 0, image: 'https://images.pexels.com/photos/35971041/pexels-photo-35971041.jpeg' },
  { id: 'p04', name: 'Leaf Printed Shirt', price: 89, category: 'Outerwear', collection: 'Outerwear Edit', tag: 'new', sale: 0, image: 'https://images.pexels.com/photos/11100267/pexels-photo-11100267.jpeg' },
  { id: 'p05', name: 'Vintage Printed Shirts', price: 42, category: 'Shirts', collection: 'Essentials', tag: 'hot', sale: 15, image: 'https://images.pexels.com/photos/3768005/pexels-photo-3768005.jpeg' },
  { id: 'p06', name: 'Tropical Print Camp Shirt', price: 46, category: 'Shirts', collection: 'Summer Collection', tag: 'hot', sale: 15, image: 'https://images.pexels.com/photos/22441292/pexels-photo-22441292.jpeg' },
  { id: 'p07', name: 'OverSized Shirt', price: 52, category: 'Shirts', collection: 'Essentials', tag: 'hot', sale: 10, image: 'https://images.pexels.com/photos/8796462/pexels-photo-8796462.jpeg' },
  { id: 'p08', name: 'Island Prined Shirt', price: 96, category: 'Outerwear', collection: 'Outerwear Edit', tag: 'hot', sale: 25, image: 'https://images.pexels.com/photos/18593968/pexels-photo-18593968.jpeg' },
  { id: 'p09', name: 'Vogon Shirt', price: 44, category: 'Shirts', collection: 'Essentials', tag: 'hot', sale: 0, image: 'https://images.pexels.com/photos/10952733/pexels-photo-10952733.jpeg' },
  { id: 'p10', name: 'Max Shirt', price: 58, category: 'Trousers', collection: 'Essentials', tag: '', sale: 0, image: 'https://images.pexels.com/photos/11546650/pexels-photo-11546650.jpeg' },
  { id: 'p11', name: 'Jeans Shirt', price: 112, category: 'Outerwear', collection: 'Outerwear Edit', tag: '', sale: 0, image: 'https://images.pexels.com/photos/7671168/pexels-photo-7671168.jpeg' },
  { id: 'p12', name: 'Denin Shirt', price: 68, category: 'Trousers', collection: 'Essentials', tag: '', sale: 0, image: 'https://images.pexels.com/photos/8483487/pexels-photo-8483487.jpeg' },
  { id: 'p13', name: 'SleeveLess Shirts', price: 26, category: 'Accessories', collection: 'Accessories', tag: 'new', sale: 0, image: 'https://images.pexels.com/photos/23849248/pexels-photo-23849248.jpeg' },
  { id: 'p14', name: 'USPolo Shirt', price: 32, category: 'Accessories', collection: 'Accessories', tag: '', sale: 0, image: 'https://images.pexels.com/photos/14389927/pexels-photo-14389927.jpeg' },
  { id: 'p15', name: 'Ribbed Beanie', price: 22, category: 'Accessories', collection: 'Accessories', tag: '', sale: 0, image: 'https://images.pexels.com/photos/6437836/pexels-photo-6437836.jpeg' },
  { id: 'p16', name: 'Leather Strap Watch', price: 118, category: 'Accessories', collection: 'Accessories', tag: 'hot', sale: 10, image: 'https://images.pexels.com/photos/28157826/pexels-photo-28157826.jpeg' },
  { id: 'p17', name: 'Textured Knit Sweater', price: 74, category: 'Knitwear', collection: 'Outerwear Edit', tag: 'new', sale: 0, image: 'https://images.pexels.com/photos/35625406/pexels-photo-35625406.jpeg' },
  { id: 'p18', name: 'Crewneck Cotton Sweater', price: 66, category: 'Knitwear', collection: 'Essentials', tag: '', sale: 0, image: 'https://images.pexels.com/photos/18645864/pexels-photo-18645864.jpeg' },
  { id: 'p19', name: 'Relaxed Cargo Trousers', price: 64, category: 'Trousers', collection: 'Summer Collection', tag: 'new', sale: 0, image: 'https://images.pexels.com/photos/13125260/pexels-photo-13125260.jpeg' },
  { id: 'p20', name: 'Corduroy Trucker Jacket', price: 98, category: 'Outerwear', collection: 'Outerwear Edit', tag: 'hot', sale: 20, image: 'https://images.pexels.com/photos/7115750/pexels-photo-7115750.jpeg' },
]

const navItems = [
  { label: 'Home', page: 'home' },
  { label: 'New Arrival', page: 'newarrivals' },
  { label: 'Most Wanted', page: 'mostwanted' },
  { label: 'Collections', page: 'collection' },
  { label: 'Contact Us', page: 'contact' },
]

const slides = [
  {
    title: 'Level up your style with our',
    subtitle: 'Summer Collections',
    image: 'https://picsum.photos/seed/nostra-hero1/1600/900',
    page: 'newarrivals',
  },
  {
    title: 'Layers built for the in-between seasons',
    subtitle: 'Outerwear Edit',
    image: 'https://picsum.photos/seed/nostra-hero2/1600/900',
    page: 'collection',
  },
]

const collections = [
  { name: 'Summer Collection', count: '5 pieces', image: products[0].image, id: 'summer' },
  { name: 'Outerwear Edit', count: '6 pieces', image: products[5].image, id: 'outerwear' },
  { name: 'Essentials', count: '7 pieces', image: products[10].image, id: 'essentials' },
  { name: 'Accessories', count: '4 pieces', image: products[15].image, id: 'accessories' },
]

const salePrice = (product) => product.price * (1 - product.sale / 100)
const money = (amount) => `$${amount.toFixed(2)}`

function readStorage(key, fallback) {
  try {
    const value = JSON.parse(localStorage.getItem(key))
    return value && typeof value === 'object' ? value : fallback
  } catch {
    return fallback
  }
}

function Icon({ name, size = 20 }) {
  const shared = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.8,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': true,
  }

  if (name === 'cart') {
    return <svg {...shared}><path d="M3 4h2l2.2 11.1a2 2 0 0 0 2 1.6h8.7a2 2 0 0 0 2-1.6L21 8H6" /><circle cx="10" cy="20" r="1" /><circle cx="18" cy="20" r="1" /></svg>
  }
  if (name === 'heart') {
    return <svg {...shared}><path d="M20.8 8.7c0 4.1-8.8 10-8.8 10s-8.8-5.9-8.8-10A4.7 4.7 0 0 1 12 6.2a4.7 4.7 0 0 1 8.8 2.5Z" /></svg>
  }
  if (name === 'close') {
    return <svg {...shared}><path d="m6 6 12 12M18 6 6 18" /></svg>
  }
  if (name === 'arrow') {
    return <svg {...shared}><path d="M4 12h15m-6-6 6 6-6 6" /></svg>
  }
  return null
}

function ProductCard({ product, wished, onWishlist, onAdd }) {
  return (
    <article className="product-card">
      <div className="product-image-wrap">
        {product.sale > 0 && <span className="product-badge">-{product.sale}%</span>}
        {product.sale === 0 && product.tag === 'new' && <span className="product-badge product-badge-new">new</span>}
        <img className="product-image" src={product.image} alt={product.name} loading="lazy" />
        <button
          className={`wishlist-button ${wished ? 'is-wishlisted' : ''}`}
          type="button"
          aria-label={`${wished ? 'Remove' : 'Add'} ${product.name} ${wished ? 'from' : 'to'} wishlist`}
          aria-pressed={wished}
          onClick={() => onWishlist(product.id)}
        >
          <Icon name="heart" size={18} />
        </button>
        <button className="product-quick-add" type="button" onClick={() => onAdd(product.id)}>Shop Now</button>
      </div>
      <div className="product-info">
        <p className="product-category">{product.category}</p>
        <h3>{product.name}</h3>
        <p className="product-price">
          {product.sale > 0 && <del>{money(product.price)}</del>}
          <span className={product.sale > 0 ? 'sale-price' : ''}>{money(salePrice(product))}</span>
        </p>
      </div>
    </article>
  )
}

function Newsletter() {
  const [message, setMessage] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    setMessage("You're on the list — check your inbox for 20% off.")
    event.currentTarget.reset()
  }

  return (
    <section className="newsletter">
      <span className="eyebrow">Stay In The Loop</span>
      <h2>Join our News Letter</h2>
      <p>Sign up for our email newsletter to get exclusive discounts, restock alerts, and first access to new drops.</p>
      <form className="newsletter-form" onSubmit={handleSubmit}>
        <label className="sr-only" htmlFor="newsletter-email">Email address</label>
        <input id="newsletter-email" type="email" placeholder="Enter your email address" required />
        <button type="submit" className="button button-dark">Subscribe →</button>
      </form>
      <p className="form-message form-message--success" role="status">{message}</p>
    </section>
  )
}

function App() {
  const [page, setPage] = useState(() => new URLSearchParams(window.location.search).get('page') || 'home')
  const [showAnnouncement, setShowAnnouncement] = useState(true)
  const [slideIndex, setSlideIndex] = useState(0)
  const [cart, setCart] = useState(() => readStorage('nostra_cart', {}))
  const [wishlist, setWishlist] = useState(() => readStorage('nostra_wishlist', {}))
  const [cartOpen, setCartOpen] = useState(false)
  const [mobileNavOpen, setMobileNavOpen] = useState(false)
  const [activeFilter, setActiveFilter] = useState('all')
  const [contactMessage, setContactMessage] = useState('')
  const [toastMessage, setToastMessage] = useState('')

  const cartCount = Object.values(cart).reduce((sum, quantity) => sum + quantity, 0)
  const cartProducts = products.filter((product) => cart[product.id])
  const cartSubtotal = cartProducts.reduce((sum, product) => sum + salePrice(product) * cart[product.id], 0)

  useEffect(() => {
    localStorage.setItem('nostra_cart', JSON.stringify(cart))
  }, [cart])

  useEffect(() => {
    localStorage.setItem('nostra_wishlist', JSON.stringify(wishlist))
  }, [wishlist])

  useEffect(() => {
    const handleBack = () => setPage(new URLSearchParams(window.location.search).get('page') || 'home')
    window.addEventListener('popstate', handleBack)
    return () => window.removeEventListener('popstate', handleBack)
  }, [])

  useEffect(() => {
    if (page !== 'home') return undefined
    const timer = window.setInterval(() => {
      setSlideIndex((index) => (index + 1) % slides.length)
    }, 5000)
    return () => window.clearInterval(timer)
  }, [page])

  useEffect(() => {
    if (!toastMessage) return undefined
    const timer = window.setTimeout(() => setToastMessage(''), 2200)
    return () => window.clearTimeout(timer)
  }, [toastMessage])

  useEffect(() => {
    function closeOnEscape(event) {
      if (event.key === 'Escape') setCartOpen(false)
    }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [])

  function navigate(nextPage) {
    setPage(nextPage)
    setActiveFilter('all')
    setMobileNavOpen(false)
    setContactMessage('')
    const url = new URL(window.location.href)
    if (nextPage === 'home') url.searchParams.delete('page')
    else url.searchParams.set('page', nextPage)
    window.history.pushState({}, '', url)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function addToCart(id) {
    setCart((current) => ({ ...current, [id]: (current[id] || 0) + 1 }))
    setCartOpen(true)
    setToastMessage(`${products.find((product) => product.id === id)?.name || 'Item'} added to cart`)
  }

  function setQuantity(id, quantity) {
    setCart((current) => {
      const next = { ...current }
      if (quantity <= 0) delete next[id]
      else next[id] = quantity
      return next
    })
  }

  function toggleWishlist(id) {
    setWishlist((current) => {
      const next = { ...current }
      if (next[id]) delete next[id]
      else next[id] = true
      return next
    })
  }

  function renderProducts(items) {
    return (
      <div className="product-grid">
        {items.length ? items.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            wished={Boolean(wishlist[product.id])}
            onWishlist={toggleWishlist}
            onAdd={addToCart}
          />
        )) : <p className="empty-state">No products match these filters yet — try clearing a filter.</p>}
      </div>
    )
  }

  function renderHome() {
    const newArrivals = products.filter((product) => product.tag === 'new').slice(0, 4)
    const mostWanted = products.filter((product) => product.tag === 'hot' || product.sale > 0).slice(0, 5)
    const slide = slides[slideIndex]
    return (
      <>
        <section className="hero">
          {slides.map((item, index) => (
            <div className={`hero-slide ${index === slideIndex ? 'is-active' : ''}`} key={item.title}>
              <img src={item.image} alt="" />
              <div className="hero-content">
                <h1>{item.title}</h1>
                <p className="hero-sub">{item.subtitle}</p>
                <button className="button button-light" type="button" onClick={() => navigate(item.page)}>Shop Now →</button>
              </div>
            </div>
          ))}
          <button className="hero-arrow hero-prev" type="button" aria-label="Previous slide" onClick={() => setSlideIndex((index) => (index - 1 + slides.length) % slides.length)}>‹</button>
          <button className="hero-arrow hero-next" type="button" aria-label="Next slide" onClick={() => setSlideIndex((index) => (index + 1) % slides.length)}>›</button>
          <span className="sr-only" aria-live="polite">{slide.title}</span>
        </section>

        <section className="brands content-width">
          <h2 className="brands-title">Brands</h2>
          <div className="brand-list">
            {[
              ['●', 'Puma'], ['▲', 'Adidas'], ['◉', 'Simple'], ['❧', 'Leaves'],
              ['▰', 'Behance'], ['▣', 'Twitch'], ['❧', 'Leaves'],
            ].map(([mark, name], index) => (
              <div className="brand" key={`${name}-${index}`}><span className="brand-mark" aria-hidden="true">{mark}</span>{name}</div>
            ))}
          </div>
        </section>

        <section className="experience content-width">
          <div className="section-intro">
            <h2>We Provide Best<br />Customer Experiences</h2>
            <p className="section-summary">|| We ensure that our customer have the best shopping experience</p>
          </div>
          <div className="benefit-grid">
            {[
              ['✓', 'Original Products'],
              ['☺', 'Satisfaction Guarantee'],
              ['✎', 'New Arrival Everyday'],
              ['↗', 'Fast & Free Shipping'],
            ].map(([icon, title]) => (
              <article className="benefit-card" key={title}>
                <span className="benefit-icon" aria-hidden="true">{icon}</span>
                <h3>{title}</h3>
                <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Porro, consequuntur.</p>
              </article>
            ))}
          </div>
        </section>

        <section className="product-section content-width">
          <div className="section-heading"><h2>New Arrivals</h2><button className="text-link" type="button" onClick={() => navigate('newarrivals')}>View All New Arrivals →</button></div>
          {renderProducts(newArrivals)}
        </section>
        <section className="product-section content-width section-cream">
          <div className="section-heading"><h2>Most Wanted</h2><button className="text-link" type="button" onClick={() => navigate('mostwanted')}>View All Most Wanted →</button></div>
          {renderProducts(mostWanted)}
        </section>
        <section className="section content-width">
          <div className="offer-banner">
            <img src="https://picsum.photos/seed/nostra-offer/900/700" alt="Three models wearing the Nostra outerwear edit" loading="lazy" />
            <div className="offer-copy">
              <h2>Limited Offer</h2>
              <p>35% OFF on this for the first 30 Customers</p>
              <button className="button button-light" type="button" onClick={() => navigate('mostwanted')}>Shop Now →</button>
            </div>
          </div>
        </section>
        <Newsletter />
      </>
    )
  }

  function renderCatalog(catalogPage) {
    const isNew = catalogPage === 'newarrivals'
    const catalog = isNew
      ? products.filter((product) => product.tag === 'new')
      : products.filter((product) => product.tag === 'hot' || product.sale > 0)
    const title = isNew ? 'New Arrivals' : 'Most Wanted'
    const eyebrow = isNew ? 'Fresh Drops' : 'Community Favorites'
    const description = isNew
      ? 'The newest pieces in the shop, added every week — nothing here has been picked over yet.'
      : 'The pieces our customers reorder most, some of them discounted while stock lasts.'
    const categories = isNew
      ? ['all', 'Shirts', 'Trousers', 'Outerwear', 'Knitwear', 'Accessories']
      : ['all', 'Shirts', 'Trousers', 'Outerwear', 'Accessories']
    const filtered = activeFilter === 'all' ? catalog : catalog.filter((product) => product.category === activeFilter)
    return (
      <>
        <PageHero eyebrow={eyebrow} title={title} description={description} />
        <section className="section content-width catalog-section">
          <div className="catalog-toolbar">
            <div className="filter-bar" aria-label="Filter products by category">
              {categories.map((category) => (
                <button
                  key={category}
                  type="button"
                  className={activeFilter === category ? 'is-active' : ''}
                  onClick={() => setActiveFilter(category)}
                >{category === 'all' ? 'All' : category}</button>
              ))}
            </div>
            <p>{isNew ? 'Showing new arrivals only — check Collections for the full catalog.' : 'Tap the heart to save a piece to your wishlist.'}</p>
          </div>
          {renderProducts(filtered)}
        </section>
        {!isNew && (
          <section className="section content-width">
            <div className="offer-banner">
              <img src="https://picsum.photos/seed/nostra-offer2/900/700" alt="Model wearing the Nostra canvas field overshirt" loading="lazy" />
              <div className="offer-copy">
                <p className="eyebrow">Limited Offer</p>
                <h2>25% off the Canvas Field Overshirt</h2>
                <p>Our most reordered outer layer, discounted this week only. Sized true — order your usual.</p>
                <button className="button button-light" type="button" onClick={() => addToCart('p08')}>Add to Cart — $72.00</button>
              </div>
            </div>
          </section>
        )}
        <Newsletter />
      </>
    )
  }

  function renderCollections() {
    const groups = [
      ['Summer Collection', 'summer', 'Warm Weather'],
      ['Outerwear Edit', 'outerwear', 'Layer Up'],
      ['Essentials', 'essentials', 'Everyday'],
      ['Accessories', 'accessories', 'Finishing Touches'],
    ]
    return (
      <>
        <PageHero eyebrow="Shop By Edit" title="Collections" description="Four edits, each built around how you actually get dressed — jump to one below." />
        <section className="section content-width collection-section">
          <div className="collection-grid">
            {collections.map((collection) => (
              <a className="collection-card" href={`#${collection.id}`} key={collection.name}>
                <img src={collection.image} alt="" loading="lazy" />
                <div className="collection-card-content">
                  <span>{collection.count}</span>
                  <h3>{collection.name}</h3>
                  <span className="collection-shop">Shop the edit →</span>
                </div>
              </a>
            ))}
          </div>
        </section>
        {groups.map(([name, id, eyebrow]) => (
          <section className="section content-width collection-products" id={id} key={id}>
            <div className="section-heading">
              <div><p className="eyebrow">{eyebrow}</p><h2>{name}</h2></div>
            </div>
            {renderProducts(products.filter((product) => product.collection === name))}
          </section>
        ))}
        <Newsletter />
      </>
    )
  }

  function renderContact() {
    function submitContact(event) {
      event.preventDefault()
      setContactMessage("Thanks — your message has been sent. We'll reply within 1–2 business days.")
      event.currentTarget.reset()
    }

    const faqs = [
      ['How long does shipping take?', 'Orders ship within 1-2 business days and arrive in 3-5 days domestically. Shipping is free on every order.'],
      ["What's your return policy?", 'Free exchanges or refunds within 30 days of delivery, as long as the item is unworn with tags attached.'],
      ['Do you ship internationally?', 'Yes — international orders typically take 7-14 business days depending on destination and customs.'],
      ['Can I change my order after placing it?', 'Email us within an hour of ordering and we can usually adjust size or address before it ships.'],
    ]
    return (
      <>
        <PageHero eyebrow="We're Here To Help" title="Contact Us" description="Questions about an order, sizing, or a wholesale enquiry — send it over and we'll get back to you." />
        <section className="section content-width contact-grid">
          <div className="contact-info">
            <h2>Get in touch</h2>
            <p>Our support team replies within 1-2 business days. For order changes, include your order number so we can find it fast.</p>
            <ContactDetail icon="⌖" title="Studio">142 Anna Salai, Chennai, Tamil Nadu 600002</ContactDetail>
            <ContactDetail icon="☎" title="Phone">+91 44 2345 6789</ContactDetail>
            <ContactDetail icon="✉" title="Email">hello@nostra.com</ContactDetail>
            <ContactDetail icon="◷" title="Hours">Mon-Sat, 10am-7pm IST</ContactDetail>
            <img className="map-image" src="https://picsum.photos/seed/nostra-map/700/400" alt="Map showing the Nostra studio location" loading="lazy" />
          </div>
          <form className="contact-form" onSubmit={submitContact}>
            <div className="form-grid">
              <FormField label="Full name" name="name" placeholder="Your name" required />
              <FormField label="Email" name="email" type="email" placeholder="you@example.com" required />
            </div>
            <label className="form-field"><span>Subject</span>
              <select name="subject">
                <option>Order enquiry</option><option>Sizing help</option><option>Returns & exchanges</option><option>Wholesale</option><option>Something else</option>
              </select>
            </label>
            <label className="form-field"><span>Message</span><textarea name="message" rows="6" placeholder="How can we help?" minLength="10" required /></label>
            <button type="submit" className="button button-dark button-block">Send Message</button>
            <p className="form-message form-message--success" role="status">{contactMessage}</p>
          </form>
        </section>
        <section className="section section-cream">
          <div className="content-width faq-section">
            <p className="eyebrow">FAQ</p><h2>Common Questions</h2>
            {faqs.map(([question, answer]) => <details className="faq-item" key={question}><summary>{question}<span>+</span></summary><p>{answer}</p></details>)}
          </div>
        </section>
      </>
    )
  }

  const currentPage = navItems.find((item) => item.page === page) ? page : 'home'

  return (
    <>
      {showAnnouncement && <div className="announcement">
        <p>Sign Up and <strong>GET 40% OFF</strong> for your first order.</p>
        <button type="button" className="announcement-close" aria-label="Dismiss announcement" onClick={() => setShowAnnouncement(false)}><Icon name="close" size={17} /></button>
      </div>}
      <header className="site-header">
        <div className="header-inner">
          <button className="wordmark" type="button" onClick={() => navigate('home')}>Nostra</button>
          <button className={`mobile-menu-toggle ${mobileNavOpen ? 'is-open' : ''}`} type="button" aria-label={mobileNavOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={mobileNavOpen} onClick={() => setMobileNavOpen((open) => !open)}>
            <span /><span /><span />
          </button>
          <nav className={mobileNavOpen ? 'main-nav is-open' : 'main-nav'} aria-label="Main navigation">
            {navItems.map((item) => (
              <button className={currentPage === item.page ? 'active' : ''} type="button" key={item.page} onClick={() => navigate(item.page)}>{item.label}</button>
            ))}
          </nav>
          <button className="cart-button" type="button" aria-label={`Open cart, ${cartCount} items`} onClick={() => setCartOpen(true)}>
            <Icon name="cart" size={23} /><span className="cart-count">{cartCount}</span>
          </button>
        </div>
      </header>

      <main>
        {currentPage === 'home' && renderHome()}
        {(currentPage === 'newarrivals' || currentPage === 'mostwanted') && renderCatalog(currentPage)}
        {currentPage === 'collection' && renderCollections()}
        {currentPage === 'contact' && renderContact()}
      </main>

      <Footer navigate={navigate} />

      {cartOpen && (
        <div className="cart-backdrop" onClick={() => setCartOpen(false)}>
          <aside className="cart-drawer" role="dialog" aria-modal="true" aria-labelledby="cart-title" onClick={(event) => event.stopPropagation()}>
            <div className="cart-header">
              <h2 id="cart-title">Your Cart</h2>
              <button className="drawer-close" type="button" aria-label="Close cart" onClick={() => setCartOpen(false)}><Icon name="close" size={21} /></button>
            </div>
            {cartProducts.length === 0 ? <p className="empty-state">Your cart is empty. Go find something you like.</p> : (
              <>
                <div className="cart-items">
                  {cartProducts.map((product) => (
                    <article className="cart-item" key={product.id}>
                      <img src={product.image} alt="" />
                      <div className="cart-item-info">
                        <p className="product-category">{product.category}</p>
                        <h3>{product.name}</h3>
                        <p className="cart-item-price">{money(salePrice(product))}</p>
                        <div className="quantity-control" aria-label={`Quantity of ${product.name}`}>
                          <button type="button" aria-label="Decrease quantity" onClick={() => setQuantity(product.id, cart[product.id] - 1)}>−</button>
                          <span>{cart[product.id]}</span>
                          <button type="button" aria-label="Increase quantity" onClick={() => setQuantity(product.id, cart[product.id] + 1)}>+</button>
                        </div>
                      </div>
                      <button className="cart-remove" type="button" aria-label={`Remove ${product.name}`} onClick={() => setQuantity(product.id, 0)}>×</button>
                    </article>
                  ))}
                </div>
                <div className="cart-summary">
                  <div><span>Subtotal</span><strong>{money(cartSubtotal)}</strong></div>
                  <button className="button button-dark button-block" type="button" onClick={() => setToastMessage("This is a demo store — checkout isn't wired up yet.")}>Checkout</button>
                  <p>Shipping and taxes calculated at checkout.</p>
                </div>
              </>
            )}
          </aside>
        </div>
      )}
      {toastMessage && <div className="toast" role="status">{toastMessage}</div>}
    </>
  )
}

function PageHero({ eyebrow, title, description }) {
  return <section className="page-hero"><div className="content-width"><span className="eyebrow">{eyebrow}</span><h1>{title}</h1><p>{description}</p></div></section>
}

function ContactDetail({ icon, title, children }) {
  return <div className="contact-detail"><span aria-hidden="true">{icon}</span><div><strong>{title}</strong><span>{children}</span></div></div>
}

function FormField({ label, name, type = 'text', placeholder, required = false }) {
  return <label className="form-field"><span>{label}</span><input name={name} type={type} placeholder={placeholder} required={required} /></label>
}

function Footer({ navigate }) {
  return (
    <footer className="site-footer">
      <div className="footer-main content-width">
        <div className="footer-brand">
          <button className="wordmark footer-wordmark" type="button" onClick={() => navigate('home')}>Nostra</button>
          <p>Considered menswear for people who dress with intent — built from natural fabrics, cut for everyday wear.</p>
          <div className="social-links"><a href="#" aria-label="Instagram">ig</a><a href="#" aria-label="Twitter">𝕏</a><a href="#" aria-label="Facebook">f</a></div>
        </div>
        <div className="footer-links"><h2>Shop</h2><button type="button" onClick={() => navigate('newarrivals')}>New Arrival</button><button type="button" onClick={() => navigate('mostwanted')}>Most Wanted</button><button type="button" onClick={() => navigate('collection')}>Collections</button></div>
        <div className="footer-links"><h2>Company</h2><button type="button" onClick={() => navigate('contact')}>Contact Us</button><a href="#about">About</a><a href="#careers">Careers</a></div>
        <div className="footer-links"><h2>Help</h2><button type="button" onClick={() => navigate('contact')}>Shipping</button><button type="button" onClick={() => navigate('contact')}>Returns</button><button type="button" onClick={() => navigate('contact')}>FAQ</button></div>
      </div>
      <div className="footer-bottom content-width"><span>© {new Date().getFullYear()} Nostra.com — All rights reserved.</span><span>Designed for a distraction-free wardrobe.</span></div>
    </footer>
  )
}

export default App
