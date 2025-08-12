import { useEffect, useState } from 'react'
import api, { setToken } from '../../lib/api'

export default function Categories(){
  const [categories, setCategories] = useState([])
  const [name, setName] = useState('')
  useEffect(()=>{
    const t = localStorage.getItem('token'); if (t) setToken(t);
    api.get('/categories').then(r=>setCategories(r.data)).catch(()=>{});
  },[])
  const add = async ()=>{
    await api.post('/categories', { name });
    const r = await api.get('/categories'); setCategories(r.data); setName('');
  }
  return (
    <div>
      <h2 className="text-xl mb-4">Categories</h2>
      <div className="mb-4 flex gap-2">
        <input value={name} onChange={e=>setName(e.target.value)} placeholder="New category" className="p-2 rounded bg-gray-100 dark:bg-gray-700" />
        <button onClick={add} className="px-3 py-1 bg-indigo-600 text-white rounded">Add</button>
      </div>
      <div className="bg-white dark:bg-gray-800 p-4 rounded shadow">
        <ul>{categories.map(c=> <li key={c._id} className="py-2">{c.name}</li>)}</ul>
      </div>
    </div>
  )
}
