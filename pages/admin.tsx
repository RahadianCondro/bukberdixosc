import { useEffect, useState } from 'react'
import Head from 'next/head'
import { useRouter } from 'next/router'
import styles from './admin.module.css'

type OrderItem = { id: string; name: string; qty: number; price: number }
type Order = {
  id: string
  created_at: string
  nama: string
  items: OrderItem[]
  total: number
  komentar: string
}

const formatRp = (n: number) => 'Rp ' + n.toLocaleString('id-ID')
const formatDate = (s: string) => new Date(s).toLocaleString('id-ID', {
  day: '2-digit', month: 'short', year: 'numeric',
  hour: '2-digit', minute: '2-digit',
})

export default function AdminPage() {
  const router = useRouter()
  const [orders, setOrders] = useState<Order[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [search, setSearch] = useState('')
  const [expanded, setExpanded] = useState<string | null>(null)

  // ── Guard: cek secret dari URL ────────────────────────────
  useEffect(() => {
    if (!router.isReady) return
    const secret = process.env.NEXT_PUBLIC_ADMIN_SECRET || 'tebunan-admin-rahasia-2024'
    if (router.query.key !== secret) {
      router.replace('/')
    }
  }, [router.isReady])

  // ── Fetch orders ──────────────────────────────────────────
  const fetchOrders = async () => {
    setLoading(true)
    try {
      const res = await fetch('/api/orders')
      const json = await res.json()
      if (!res.ok) throw new Error(json.error)
      setOrders(json.orders)
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : 'Gagal memuat data')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { fetchOrders() }, [])

  // ── Filter ────────────────────────────────────────────────
  const filtered = orders.filter(o => {
    const q = search.toLowerCase()
    return !q || o.nama.toLowerCase().includes(q) ||
      o.items.some(i => i.name.toLowerCase().includes(q))
  })

  // ── Stats ─────────────────────────────────────────────────
  const totalRevenue = filtered.reduce((s, o) => s + o.total, 0)
  const totalItems = filtered.reduce((s, o) => s + o.items.reduce((a, i) => a + i.qty, 0), 0)

  const handleExport = () => {
    window.open('/api/export', '_blank')
  }

  return (
    <>
      <Head>
        <title>Admin – Bukber DIXOSC MAM Limpung</title>
        <meta name="viewport" content="width=device-width,initial-scale=1" />
      </Head>

      <header className={styles.header}>
        <div className={styles.headerInner}>
          <div>
            <div className={styles.logoText}>BUKBER DIXOSC</div>
            <div className={styles.logoSub}>MAM Limpung · Panel Admin Pesanan</div>
          </div>
          <div className={styles.headerActions}>
            <button className={styles.refreshBtn} onClick={fetchOrders}>
              ↻ Refresh
            </button>
            <button className={styles.exportBtn} onClick={handleExport}>
              ⬇ Export Excel
            </button>
          </div>
        </div>
      </header>

      <main className={styles.main}>
        {/* ── Stats ── */}
        <div className={styles.stats}>
          <div className={styles.statCard}>
            <div className={styles.statValue}>{filtered.length}</div>
            <div className={styles.statLabel}>Total Pesanan</div>
          </div>
          <div className={styles.statCard}>
            <div className={styles.statValue}>{totalItems}</div>
            <div className={styles.statLabel}>Item Terjual</div>
          </div>
          <div className={styles.statCard}>
            <div className={styles.statValue}>{formatRp(totalRevenue)}</div>
            <div className={styles.statLabel}>Total Omzet</div>
          </div>
        </div>

        {/* ── Search ── */}
        <div className={styles.searchBar}>
          <input
            className={styles.searchInput}
            placeholder="Cari nama atau menu..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
          {loading && <span className={styles.loadingText}>Memuat...</span>}
        </div>

        {error && <div className={styles.errorMsg}>{error}</div>}

        {/* ── Orders table ── */}
        {!loading && filtered.length === 0 ? (
          <div className={styles.empty}>Belum ada pesanan.</div>
        ) : (
          <div className={styles.tableWrap}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Waktu</th>
                  <th>Nama</th>
                  <th>Menu</th>
                  <th>Total</th>
                  <th>Komentar</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map(order => (
                  <>
                    <tr
                      key={order.id}
                      className={styles.orderRow}
                      onClick={() => setExpanded(expanded === order.id ? null : order.id)}
                    >
                      <td className={styles.tdDate}>{formatDate(order.created_at)}</td>
                      <td className={styles.tdName}>{order.nama}</td>
                      <td className={styles.tdMenu}>
                        {order.items.map(i => `${i.name} ×${i.qty}`).join(', ')}
                      </td>
                      <td className={styles.tdTotal}>{formatRp(order.total)}</td>
                      <td className={styles.tdKomentar}>{order.komentar || '-'}</td>
                    </tr>
                    {expanded === order.id && (
                      <tr key={`${order.id}-detail`} className={styles.detailRow}>
                        <td colSpan={5}>
                          <div className={styles.detailBox}>
                            <strong>Detail Item:</strong>
                            <ul className={styles.itemList}>
                              {order.items.map((item, i) => (
                                <li key={i}>
                                  {item.name} × {item.qty} = {formatRp(item.price * item.qty)}
                                </li>
                              ))}
                            </ul>
                            {order.komentar && (
                              <p><strong>Catatan:</strong> {order.komentar}</p>
                            )}
                          </div>
                        </td>
                      </tr>
                    )}
                  </>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </main>
    </>
  )
}
