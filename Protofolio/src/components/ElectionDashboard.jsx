import React, { useEffect, useState, useRef } from 'react'
import { io } from 'socket.io-client'
import LiveChart from './LiveChart'
import CandidateList from './CandidateList'
import './election.css'

const SOCKET_URL = import.meta.env.VITE_SOCKET_URL || 'http://localhost:4000'

export default function ElectionDashboard() {
  const [candidates, setCandidates] = useState([])
  const [history, setHistory] = useState([])
  const socketRef = useRef(null)

  useEffect(() => {
    socketRef.current = io(SOCKET_URL)

    socketRef.current.on('connect', () => {
      console.log('connected to election server')
    })

    socketRef.current.on('snapshot', (snap) => {
      setCandidates(snap.candidates)
      setHistory(h => [...h, { t: Date.now(), totals: snap.candidates.map(c=>c.votes) }])
    })

    socketRef.current.on('vote_update', (payload) => {
      setCandidates(payload.totals)
      setHistory(h => [...h, { t: payload.timestamp || Date.now(), totals: payload.totals.map(c=>c.votes) }])
    })

    return () => {
      socketRef.current.disconnect()
    }
  }, [])

  return (
    <div className="election-root card">
      <h3>Election Monitoring — Live</h3>
      <div className="election-grid">
        <div>
          <CandidateList candidates={candidates} />
        </div>
        <div>
          <LiveChart candidates={candidates} history={history} />
        </div>
      </div>
    </div>
  )
}
