const express = require('express')
const http = require('http')
const { Server } = require('socket.io')
const cors = require('cors')

const app = express()
app.use(cors())
app.use(express.json())

const server = http.createServer(app)
const io = new Server(server, {
  cors: { origin: '*' }
})

// Simple simulation state
const candidates = [
  { id: 'cand-a', name: 'Alice', votes: 0 },
  { id: 'cand-b', name: 'Bob', votes: 0 },
  { id: 'cand-c', name: 'Charlie', votes: 0 }
]

const precincts = [
  'North', 'South', 'East', 'West', 'Central'
]

// Helper to produce random increments per tick
function tick() {
  // choose a random precinct and random candidate increments
  const precinct = precincts[Math.floor(Math.random() * precincts.length)]
  // random number of votes in this tick
  const votesThisTick = Math.floor(Math.random() * 50) // 0-49 votes
  // distribute votes among candidates
  let remaining = votesThisTick
  const deltas = candidates.map(() => 0)
  for (let i = 0; i < votesThisTick; i++) {
    const idx = Math.floor(Math.random() * candidates.length)
    deltas[idx]++
  }

  // apply deltas
  for (let i = 0; i < candidates.length; i++) {
    candidates[i].votes += deltas[i]
  }

  const payload = {
    precinct,
    deltas: candidates.map(c => ({ id: c.id, name: c.name, added: deltas.find((d,idx)=>candidates[idx].id===c.id) || 0 })),
    totals: candidates.map(c => ({ id: c.id, name: c.name, votes: c.votes })),
    timestamp: Date.now()
  }

  return payload
}

// REST snapshot
app.get('/snapshot', (req, res) => {
  res.json({ candidates: candidates.map(c => ({ id: c.id, name: c.name, votes: c.votes })), precincts })
})

io.on('connection', (socket) => {
  console.log('Client connected:', socket.id)
  // send full snapshot on connect
  socket.emit('snapshot', { candidates: candidates.map(c => ({ id: c.id, name: c.name, votes: c.votes })), precincts })

  socket.on('disconnect', () => {
    console.log('Client disconnected:', socket.id)
  })
})

// periodic ticks
setInterval(() => {
  const payload = tick()
  io.emit('vote_update', payload)
}, 1200) // every 1.2s

const PORT = process.env.PORT || 4000
server.listen(PORT, () => {
  console.log(`Election simulator listening on http://localhost:${PORT}`)
})
