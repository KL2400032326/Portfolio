import React from 'react'
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, PointElement, LineElement, Tooltip, Legend } from 'chart.js'
import { Bar, Line } from 'react-chartjs-2'

ChartJS.register(CategoryScale, LinearScale, BarElement, PointElement, LineElement, Tooltip, Legend)

export default function LiveChart({ candidates, history }) {
  // prepare data for bar chart (current totals)
  const labels = candidates.map(c => c.name)
  const data = {
    labels,
    datasets: [
      {
        label: 'Votes',
        data: candidates.map(c => c.votes ?? 0),
        backgroundColor: ['#60a5fa', '#fca5a5', '#a7f3d0']
      }
    ]
  }

  // prepare time series (sum of totals)
  const times = history.map(h => new Date(h.t).toLocaleTimeString())
  const totalsSeries = history.map(h => h.totals.reduce((a,b)=>a+b,0))

  const lineData = {
    labels: times,
    datasets: [
      {
        label: 'Total reported votes',
        data: totalsSeries,
        borderColor: '#60a5fa',
        backgroundColor: 'rgba(96,165,250,0.2)'
      }
    ]
  }

  return (
    <div>
      <h4>Live Charts</h4>
      <div style={{ marginBottom: 12 }}>
        <Bar data={data} />
      </div>
      <div>
        <Line data={lineData} />
      </div>
    </div>
  )
}
