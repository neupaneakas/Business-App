import { useEffect, useState } from 'react'
import DashboardGrid from '../components/DashboardGrid'
import { Line, Pie } from 'react-chartjs-2'
import api, { setToken } from '../lib/api'

export default function Dashboard(){
  const [layout, setLayout] = useState(() => {
    try { return JSON.parse(localStorage.getItem('dash-layout')) } catch { return null }
  } || [
    {i: 'a', x:0,y:0,w:4,h:6},
    {i: 'b', x:4,y:0,w:8,h:6},
    {i: 'c', x:0,y:6,w:6,h:6},
    {i: 'd', x:6,y:6,w:6,h:6}
  ])

  useEffect(()=>localStorage.setItem('dash-layout', JSON.stringify(layout)),[layout])

  const [monthly, setMonthly] = useState([])
  const [byCat, setByCat] = useState([])

  useEffect(()=>{
    const t = localStorage.getItem('token');
    if (t) setToken(t);
    api.get('/analytics/monthly').then(r=>setMonthly(r.data)).catch(()=>{});
    api.get('/analytics/by-category').then(r=>setByCat(r.data)).catch(()=>{});
  },[])

  return (
    <div>
      <h1 className="text-2xl mb-4">Dashboard</h1>
      <DashboardGrid layout={layout} onLayoutChange={(l)=>setLayout(l)}>
        <div key="a" className="bg-white dark:bg-gray-800 p-4 rounded shadow">
          <div className="drag-handle font-semibold">Overview</div>
          <div className="grid grid-cols-4 gap-4 mt-4">
            <div className="p-3 bg-gray-100 dark:bg-gray-700 rounded">Total Sales<br/><strong>$1200</strong></div>
            <div className="p-3 bg-gray-100 dark:bg-gray-700 rounded">Projects<br/><strong>12</strong></div>
            <div className="p-3 bg-gray-100 dark:bg-gray-700 rounded">Pending<br/><strong>3</strong></div>
            <div className="p-3 bg-gray-100 dark:bg-gray-700 rounded">Monthly Rev<br/><strong>$800</strong></div>
          </div>
        </div>

        <div key="b" className="bg-white dark:bg-gray-800 p-4 rounded shadow">
          <div className="drag-handle font-semibold">Monthly Revenue</div>
          <Line data={{labels: monthly.map(m=>m._id), datasets:[{label:'Revenue', data: monthly.map(m=>m.total)}]}}/>
        </div>


        <div key="c" className="bg-white dark:bg-gray-800 p-4 rounded shadow">
          <div className="drag-handle font-semibold">Revenue by Category</div>
          <Pie data={{labels: byCat.map(c=>c.name||'Unknown'), datasets:[{data: byCat.map(c=>c.total)}]}}/>
        </div>

        <div key="d" className="bg-white dark:bg-gray-800 p-4 rounded shadow">
          <div className="drag-handle font-semibold">Recent Activity</div>
          <div className="mt-3 text-sm text-gray-600 dark:text-gray-300">You can show recent sales, notes or activity feed here.</div>
        </div>
      </DashboardGrid>
    </div>
  )
}
