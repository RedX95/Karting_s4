import express from 'express'
import path from 'path'
import { fileURLToPath } from 'url'
import dotenv from 'dotenv'
import { query } from './db.js'

dotenv.config({ path: new URL('./.env', import.meta.url) })

const __dirname = path.dirname(fileURLToPath(import.meta.url))

const app = express()
app.use(express.json())
app.use(express.static(path.join(__dirname, '../public')))

app.get('/api/health', async (_req, res) => {
  try {
    const r = await query('select 1 as ok')
    res.json({ ok: true, db: r.rows[0].ok === 1 })
  } catch (e) {
    res.status(500).json({ ok: false, error: e?.message ?? String(e) })
  }
})

app.get('/api/kart-types', async (_req, res) => {
  try {
    const r = await query('select id, name, icon from kart_types order by name')
    res.json(r.rows)
  } catch (e) {
    res.status(500).json({ error: e?.message ?? String(e) })
  }
})

app.get('/api/karts', async (req, res) => {
  try {
    const { cat, q } = req.query

    const where = []
    const params = []

    if (cat) {
      params.push(String(cat))
      where.push(`kart_type_id = $${params.length}`)
    }

    if (q) {
      params.push(`%${String(q).toLowerCase()}%`)
      where.push(`lower(title) like $${params.length}`)
    }

    const sql = `
      select k.id, k.title, k.kart_type_id as "kartTypeId", t.name as "kartTypeName", t.icon as "kartTypeIcon",
             k.price, k.max_speed as "maxSpeed", k.min_age as "minAge", k.description, k.accent, k.image_url as "imageUrl"
      from karts k
      join kart_types t on t.id = k.kart_type_id
      ${where.length ? 'where ' + where.join(' and ') : ''}
      order by k.id
    `

    const r = await query(sql, params)
    res.json(r.rows)
  } catch (e) {
    res.status(500).json({ error: e?.message ?? String(e) })
  }
})

app.get('/api/karts/:id', async (req, res) => {
  try {
    const id = Number(req.params.id)
    if (!Number.isFinite(id)) {
      res.status(400).json({ error: 'Invalid id' })
      return
    }

    const r = await query(
      `select k.id, k.title, k.kart_type_id as "kartTypeId", t.name as "kartTypeName", t.icon as "kartTypeIcon",
              k.price, k.max_speed as "maxSpeed", k.min_age as "minAge", k.description, k.accent, k.image_url as "imageUrl"
       from karts k
       join kart_types t on t.id = k.kart_type_id
       where k.id = $1`,
      [id],
    )

    if (!r.rows[0]) {
      res.status(404).json({ error: 'Not found' })
      return
    }

    res.json(r.rows[0])
  } catch (e) {
    res.status(500).json({ error: e?.message ?? String(e) })
  }
})

app.post('/api/bookings', async (req, res) => {
  const client = await (await import('./db.js')).pool.connect()
  try {
    const { customer, items, startTime, durationMinutes } = req.body ?? {}

    const fullName = String(customer?.fullName ?? '').trim()
    const phone = String(customer?.phone ?? '').trim()
    const comment = String(customer?.comment ?? '').trim()

    if (!fullName || !phone) {
      res.status(400).json({ error: 'Missing customer fields' })
      return
    }

    if (!startTime) {
      res.status(400).json({ error: 'Missing startTime' })
      return
    }

    if (!Array.isArray(items) || items.length === 0) {
      res.status(400).json({ error: 'No items' })
      return
    }

    const normalized = items
      .map((x) => ({ kartId: Number(x.kartId), qty: Math.floor(Number(x.qty)) }))
      .filter((x) => Number.isFinite(x.kartId) && Number.isFinite(x.qty) && x.qty > 0)

    if (normalized.length === 0) {
      res.status(400).json({ error: 'Invalid items' })
      return
    }

    const duration = Number(durationMinutes) || 30

    await client.query('begin')

    const bookingRes = await client.query(
      'insert into bookings(full_name, phone, comment, start_time, duration_minutes) values ($1, $2, $3, $4, $5) returning id, created_at',
      [fullName, phone, comment, startTime, duration],
    )

    const booking = bookingRes.rows[0]

    for (const line of normalized) {
      const p = await client.query('select price from karts where id = $1', [line.kartId])
      if (!p.rows[0]) {
        await client.query('rollback')
        res.status(400).json({ error: `Unknown kartId ${line.kartId}` })
        return
      }

      await client.query(
        'insert into booking_items(booking_id, kart_id, qty, price) values ($1, $2, $3, $4)',
        [booking.id, line.kartId, line.qty, p.rows[0].price],
      )
    }

    await client.query('commit')

    res.status(201).json({ id: booking.id, createdAt: booking.created_at })
  } catch (e) {
    try {
      await client.query('rollback')
    } catch {
      // ignore
    }
    res.status(500).json({ error: e?.message ?? String(e) })
  } finally {
    client.release()
  }
})

/* ───── Admin: bookings ───── */

app.get('/api/admin/bookings', async (_req, res) => {
  try {
    const bookings = await query(
      `select b.id, b.full_name as "fullName", b.phone, b.comment,
              b.start_time as "startTime", b.duration_minutes as "durationMinutes",
              b.created_at as "createdAt",
              coalesce(json_agg(json_build_object(
                'kartId', bi.kart_id,
                'title', k.title,
                'qty', bi.qty,
                'price', bi.price
              ) order by bi.id), '[]') as items
       from bookings b
       left join booking_items bi on bi.booking_id = b.id
       left join karts k on k.id = bi.kart_id
       group by b.id
       order by b.id desc`,
    )
    res.json(bookings.rows)
  } catch (e) {
    res.status(500).json({ error: e?.message ?? String(e) })
  }
})

app.delete('/api/admin/bookings/:id', async (req, res) => {
  try {
    const id = Number(req.params.id)
    if (!Number.isFinite(id)) { res.status(400).json({ error: 'Invalid id' }); return }
    await query('delete from bookings where id = $1', [id])
    res.json({ ok: true })
  } catch (e) {
    res.status(500).json({ error: e?.message ?? String(e) })
  }
})

/* ───── Admin: karts CRUD ───── */

app.post('/api/admin/karts', async (req, res) => {
  try {
    const { title, kartTypeId, price, maxSpeed, minAge, description, accent } = req.body ?? {}
    if (!title || !kartTypeId || !price || !maxSpeed || !description || !accent) {
      res.status(400).json({ error: 'Missing required fields' }); return
    }
    const r = await query(
      `insert into karts(title, kart_type_id, price, max_speed, min_age, description, accent)
       values ($1,$2,$3,$4,$5,$6,$7)
       returning id, title, kart_type_id as "kartTypeId", price, max_speed as "maxSpeed", min_age as "minAge", description, accent`,
      [title, kartTypeId, Number(price), maxSpeed, Number(minAge) || 0, description, accent],
    )
    res.status(201).json(r.rows[0])
  } catch (e) {
    res.status(500).json({ error: e?.message ?? String(e) })
  }
})

app.put('/api/admin/karts/:id', async (req, res) => {
  try {
    const id = Number(req.params.id)
    if (!Number.isFinite(id)) { res.status(400).json({ error: 'Invalid id' }); return }

    const { title, kartTypeId, price, maxSpeed, minAge, description, accent } = req.body ?? {}
    if (!title || !kartTypeId || !price || !maxSpeed || !description || !accent) {
      res.status(400).json({ error: 'Missing required fields' }); return
    }

    const r = await query(
      `update karts set title=$1, kart_type_id=$2, price=$3, max_speed=$4, min_age=$5, description=$6, accent=$7
       where id=$8
       returning id, title, kart_type_id as "kartTypeId", price, max_speed as "maxSpeed", min_age as "minAge", description, accent`,
      [title, kartTypeId, Number(price), maxSpeed, Number(minAge) || 0, description, accent, id],
    )
    if (!r.rows[0]) { res.status(404).json({ error: 'Not found' }); return }
    res.json(r.rows[0])
  } catch (e) {
    res.status(500).json({ error: e?.message ?? String(e) })
  }
})

app.delete('/api/admin/karts/:id', async (req, res) => {
  try {
    const id = Number(req.params.id)
    if (!Number.isFinite(id)) { res.status(400).json({ error: 'Invalid id' }); return }
    await query('delete from karts where id = $1', [id])
    res.json({ ok: true })
  } catch (e) {
    res.status(500).json({ error: e?.message ?? String(e) })
  }
})

/* ───── Admin: kart types CRUD ───── */

app.post('/api/admin/kart-types', async (req, res) => {
  try {
    const { id, name, icon } = req.body ?? {}
    if (!id || !name || !icon) { res.status(400).json({ error: 'Missing required fields' }); return }
    const r = await query(
      'insert into kart_types(id, name, icon) values ($1,$2,$3) returning id, name, icon',
      [id, name, icon],
    )
    res.status(201).json(r.rows[0])
  } catch (e) {
    res.status(500).json({ error: e?.message ?? String(e) })
  }
})

app.put('/api/admin/kart-types/:id', async (req, res) => {
  try {
    const { id: typeId } = req.params
    const { name, icon } = req.body ?? {}
    if (!name || !icon) { res.status(400).json({ error: 'Missing required fields' }); return }
    const r = await query(
      'update kart_types set name=$1, icon=$2 where id=$3 returning id, name, icon',
      [name, icon, typeId],
    )
    if (!r.rows[0]) { res.status(404).json({ error: 'Not found' }); return }
    res.json(r.rows[0])
  } catch (e) {
    res.status(500).json({ error: e?.message ?? String(e) })
  }
})

app.delete('/api/admin/kart-types/:id', async (req, res) => {
  try {
    await query('delete from kart_types where id = $1', [req.params.id])
    res.json({ ok: true })
  } catch (e) {
    res.status(500).json({ error: e?.message ?? String(e) })
  }
})

const port = Number(process.env.PORT ?? 3001)
const host = process.env.HOST ?? '127.0.0.1'

app.listen(port, host, () => {
  console.log(`API listening on http://${host}:${port}`)
})
