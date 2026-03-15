import { useState, useMemo } from 'react'
import Head from 'next/head'
import { menuData, subcategoryOrder, MenuItem } from '../lib/menuData'
import styles from './menu.module.css'

type CartItem = MenuItem & { qty: number }

const formatRp = (n: number) =>
  'Rp ' + n.toLocaleString('id-ID')

export default function MenuPage() {
  const [activeCategory, setActiveCategory] = useState<'Semua' | 'Minuman' | 'Makanan'>('Semua')
  const [search, setSearch] = useState('')
  const [cart, setCart] = useState<CartItem[]>([])
  const [cartOpen, setCartOpen] = useState(false)
  const [nama, setNama] = useState('')
  const [komentar, setKomentar] = useState('')
  const [loading, setLoading] = useState(false)
  const [successMsg, setSuccessMsg] = useState('')

  // ── Filtered + grouped menu ───────────────────────────────
  const grouped = useMemo(() => {
    const q = search.toLowerCase()
    const filtered = menuData.filter(item => {
      const matchCat = activeCategory === 'Semua' || item.category === activeCategory
      const matchSearch = !q || item.name.toLowerCase().includes(q) ||
        (item.subcategory?.toLowerCase().includes(q) ?? false)
      return matchCat && matchSearch
    })

    const map: Record<string, Record<string, MenuItem[]>> = {}
    for (const item of filtered) {
      if (!map[item.category]) map[item.category] = {}
      if (!map[item.category][item.subcategory!]) map[item.category][item.subcategory!] = []
      map[item.category][item.subcategory!].push(item)
    }

    const result: { cat: string; subs: { sub: string; items: MenuItem[] }[] }[] = []
    const cats = activeCategory === 'Semua' ? ['Minuman', 'Makanan'] : [activeCategory]
    for (const cat of cats) {
      if (!map[cat]) continue
      const order = subcategoryOrder[cat] ?? Object.keys(map[cat])
      const subs = order
        .filter(s => map[cat][s])
        .map(s => ({ sub: s, items: map[cat][s] }))
      result.push({ cat, subs })
    }
    return result
  }, [activeCategory, search])

  // ── Cart helpers ──────────────────────────────────────────
  const addToCart = (item: MenuItem) => {
    setCart(prev => {
      const existing = prev.find(c => c.id === item.id)
      if (existing) return prev.map(c => c.id === item.id ? { ...c, qty: c.qty + 1 } : c)
      return [...prev, { ...item, qty: 1 }]
    })
  }

  const changeQty = (id: string, delta: number) => {
    setCart(prev => prev
      .map(c => c.id === id ? { ...c, qty: c.qty + delta } : c)
      .filter(c => c.qty > 0)
    )
  }

  const cartTotal = cart.reduce((s, c) => s + c.price * c.qty, 0)
  const cartCount = cart.reduce((s, c) => s + c.qty, 0)
  const qtyOf = (id: string) => cart.find(c => c.id === id)?.qty ?? 0

  // ── Submit order ──────────────────────────────────────────
  const handleOrder = async () => {
    if (!nama.trim()) { alert('Masukkan nama kamu dulu ya 😊'); return }
    if (cart.length === 0) { alert('Pilih menu dulu!'); return }
    setLoading(true)
    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          nama: nama.trim(),
          items: cart.map(c => ({ id: c.id, name: c.name, price: c.price, qty: c.qty })),
          total: cartTotal,
          komentar: komentar.trim(),
        }),
      })
      if (!res.ok) throw new Error()
      setSuccessMsg(`Pesanan ${nama} berhasil dikirim! Silakan tunggu ya ☕`)
      setCart([])
      setNama('')
      setKomentar('')
      setCartOpen(false)
    } catch {
      alert('Ups, ada masalah. Coba lagi ya.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <Head>
        <title>Pesan Menu – Bukber DIXOSC MAM Limpung</title>
        <meta name="viewport" content="width=device-width,initial-scale=1" />
      </Head>

      {/* ── Header ── */}
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <div>
            <div className={styles.logoText}>BUKBER DIXOSC</div>
            <div className={styles.logoSub}>MAM Limpung · Kampoeng Tebunan</div>
          </div>
          <button className={styles.cartBtn} onClick={() => setCartOpen(true)}>
            <CartIcon />
            {cartCount > 0 && <span className={styles.cartBadge}>{cartCount}</span>}
            <span>Keranjang</span>
          </button>
        </div>
      </header>

      {/* ── Success banner ── */}
      {successMsg && (
        <div className={styles.successBanner}>
          <span>✓</span> {successMsg}
          <button onClick={() => setSuccessMsg('')}>×</button>
        </div>
      )}

      <main className={styles.main}>
        {/* ── Sticky filter bar ── */}
        <div className={styles.filterBar}>
          <div className={styles.tabs}>
            {(['Semua', 'Minuman', 'Makanan'] as const).map(cat => (
              <button
                key={cat}
                className={activeCategory === cat ? styles.tabActive : styles.tab}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
          <input
            className={styles.searchInput}
            placeholder="Cari menu..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>

        {/* ── Menu grid ── */}
        {grouped.map(({ cat, subs }) => (
          <section key={cat} className={styles.categorySection}>
            <h2 className={styles.categoryTitle}>{cat}</h2>
            {subs.map(({ sub, items }) => (
              <div key={sub} className={styles.subcategory}>
                <h3 className={styles.subcategoryTitle}>{sub}</h3>
                <div className={styles.menuGrid}>
                  {items.map(item => {
                    const qty = qtyOf(item.id)
                    return (
                      <div key={item.id} className={styles.menuCard}>
                        <div className={styles.menuInfo}>
                          <div className={styles.menuName}>{item.name}</div>
                          {item.description && (
                            <div className={styles.menuDesc}>{item.description}</div>
                          )}
                          <div className={styles.menuPrice}>{formatRp(item.price)}</div>
                        </div>
                        <div className={styles.menuAction}>
                          {qty === 0 ? (
                            <button className={styles.addBtn} onClick={() => addToCart(item)}>
                              + Tambah
                            </button>
                          ) : (
                            <div className={styles.qtyControl}>
                              <button onClick={() => changeQty(item.id, -1)}>−</button>
                              <span>{qty}</span>
                              <button onClick={() => changeQty(item.id, +1)}>+</button>
                            </div>
                          )}
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            ))}
          </section>
        ))}

        {grouped.length === 0 && (
          <div className={styles.empty}>Tidak ada menu yang cocok 🍃</div>
        )}
      </main>

      {/* ── Floating cart button (mobile) ── */}
      {cartCount > 0 && !cartOpen && (
        <button className={styles.floatingCart} onClick={() => setCartOpen(true)}>
          <CartIcon /> {cartCount} item · {formatRp(cartTotal)}
        </button>
      )}

      {/* ── Cart Drawer ── */}
      {cartOpen && (
        <div className={styles.overlay} onClick={() => setCartOpen(false)}>
          <div className={styles.drawer} onClick={e => e.stopPropagation()}>
            <div className={styles.drawerHeader}>
              <h2>Keranjang Pesanan</h2>
              <button className={styles.closeBtn} onClick={() => setCartOpen(false)}>×</button>
            </div>

            <div className={styles.drawerBody}>
              {cart.length === 0 ? (
                <p className={styles.emptyCart}>Belum ada item. Pilih menu dulu!</p>
              ) : (
                <>
                  <div className={styles.cartItems}>
                    {cart.map(item => (
                      <div key={item.id} className={styles.cartItem}>
                        <div className={styles.cartItemName}>{item.name}</div>
                        <div className={styles.cartItemRow}>
                          <div className={styles.qtyControl}>
                            <button onClick={() => changeQty(item.id, -1)}>−</button>
                            <span>{item.qty}</span>
                            <button onClick={() => changeQty(item.id, +1)}>+</button>
                          </div>
                          <div className={styles.cartItemPrice}>
                            {formatRp(item.price * item.qty)}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className={styles.cartTotal}>
                    <span>Total</span>
                    <span>{formatRp(cartTotal)}</span>
                  </div>

                  {/* ── Form ── */}
                  <div className={styles.formSection}>
                    <label className={styles.label}>
                      Nama <span>*</span>
                      <input
                        className={styles.input}
                        value={nama}
                        onChange={e => setNama(e.target.value)}
                        placeholder="Nama kamu"
                      />
                    </label>
                    <label className={styles.label}>
                      Komentar / Catatan
                      <textarea
                        className={styles.textarea}
                        value={komentar}
                        onChange={e => setKomentar(e.target.value)}
                        placeholder="Contoh: tidak pakai es, ekstra pedas..."
                        rows={3}
                      />
                    </label>
                  </div>

                  <button
                    className={styles.orderBtn}
                    onClick={handleOrder}
                    disabled={loading}
                  >
                    {loading ? 'Mengirim...' : `Pesan Sekarang · ${formatRp(cartTotal)}`}
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  )
}

function CartIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
      <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
    </svg>
  )
}
