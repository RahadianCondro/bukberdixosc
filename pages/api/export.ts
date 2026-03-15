import type { NextApiRequest, NextApiResponse } from 'next'
import { supabase } from '../../lib/supabase'
import * as XLSX from 'xlsx'

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', ['GET'])
    return res.status(405).end()
  }

  const { data: orders, error } = await supabase
    .from('orders')
    .select('*')
    .order('created_at', { ascending: false })

  if (error || !orders) {
    return res.status(500).json({ error: 'Gagal mengambil data.' })
  }

  // Flatten: 1 baris per item pesanan
  const rows: Record<string, unknown>[] = []
  for (const order of orders) {
    const items = Array.isArray(order.items) ? order.items : []
    if (items.length === 0) {
      rows.push({
        'No. Order': order.id,
        'Waktu': new Date(order.created_at).toLocaleString('id-ID'),
        'Nama': order.nama,
        'Menu': '-',
        'Qty': 0,
        'Harga Satuan': 0,
        'Subtotal': 0,
        'Total Order': order.total,
        'Komentar': order.komentar || '',
      })
    } else {
      items.forEach((item: { name: string; qty: number; price: number }, idx: number) => {
        rows.push({
          'No. Order': order.id,
          'Waktu': new Date(order.created_at).toLocaleString('id-ID'),
          'Nama': order.nama,
          'Menu': item.name,
          'Qty': item.qty,
          'Harga Satuan': item.price,
          'Subtotal': item.price * item.qty,
          // Total order hanya muncul di baris pertama tiap order
          'Total Order': idx === 0 ? order.total : '',
          'Komentar': idx === 0 ? (order.komentar || '') : '',
        })
      })
    }
  }

  const ws = XLSX.utils.json_to_sheet(rows)

  // Auto-width kolom
  const colWidths = Object.keys(rows[0] || {}).map(key => ({
    wch: Math.max(key.length, ...rows.map(r => String(r[key] ?? '').length)) + 2
  }))
  ws['!cols'] = colWidths

  const wb = XLSX.utils.book_new()
  XLSX.utils.book_append_sheet(wb, ws, 'Pesanan Bukber DIXOSC')

  const buf = XLSX.write(wb, { type: 'buffer', bookType: 'xlsx' })

  const dateStr = new Date().toISOString().slice(0, 10)
  res.setHeader('Content-Disposition', `attachment; filename="bukber-dixosc-${dateStr}.xlsx"`)
  res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet')
  res.send(buf)
}