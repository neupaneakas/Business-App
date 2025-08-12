import { useEffect, useState } from 'react'
import api, { setToken } from '../../lib/api'
import Link from 'next/link'

export default function Sales(){
  const [sales, setSales] = useState([])
  useEffect(()=>{
    const t = localStorage.getItem('token'); if (t) setToken(t);
    api.get('/sales').then(r=>setSales(r.data)).catch(()=>{});
  },[])
  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl">Sales</h2>
        <Link href="/sales/new" className="px-3 py-1 bg-indigo-600 text-white rounded">Add Sale</Link>
      </div>
      <div className="bg-white dark:bg-gray-800 p-4 rounded shadow">
        <table className="w-full table-auto">
          <thead><tr className="text-left"><th>Title</th><th>Client</th><th>Price</th><th>Status</th></tr></thead>
          <tbody>{sales.map(s=> <tr key={s._id}><td>{s.title}</td><td>{s.clientName}</td><td>{s.price}</td><td>{s.status}</td></tr>)}</tbody>
        </table>
      </div>
    </div>
  )
}
