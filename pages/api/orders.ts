import type { NextApiRequest, NextApiResponse } from 'next'
import { supabase } from '../../lib/supabase'

export default async function handler(req: NextApiRequest, res: NextApiResponse) {

  // ── POST: Simpan pesanan baru ─────────────────────────────
  if (req.method === 'POST') {
    const { nama, items, total, komentar } = req.body

    if (!nama || !items || items.length === 0) {
      return res.status(400).json({ error: 'Nama dan item pesanan wajib diisi.' })
    }

    const { data, error } = await supabase
      .from('orders')
      .insert([{ nama, items, total, komentar: komentar || '' }])
      .select()
      .single()

    if (error) {
      console.error('Supabase insert error:', error)
      return res.status(500).json({ error: 'Gagal menyimpan pesanan.' })
    }

    return res.status(201).json({ success: true, order: data })
  }

  // ── GET: Ambil semua pesanan (untuk admin) ───────────────
  if (req.method === 'GET') {
    const { data, error } = await supabase
      .from('orders')
      .select('*')
      .order('created_at', { ascending: false })

    if (error) {
      console.error('Supabase fetch error:', error)
      return res.status(500).json({ error: 'Gagal mengambil data.' })
    }

    return res.status(200).json({ orders: data })
  }

  res.setHeader('Allow', ['GET', 'POST'])
  res.status(405).end(`Method ${req.method} Not Allowed`)
}
