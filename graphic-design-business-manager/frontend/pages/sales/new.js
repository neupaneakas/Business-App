import { useState, useEffect } from 'react'
import api, { setToken } from '../../lib/api'
import { useRouter } from 'next/router'

export default function NewSale(){
  const [form, setForm] = useState({ title:'', description:'', category:'', price:0, clientName:'', date:'', status:'pending' })
  const [categories, setCategories] = useState([])
  const router = useRouter()

  useEffect(()=>{
    const t = localStorage.getItem('token'); if (t) setToken(t);
    api.get('/categories').then(r=>setCategories(r.data)).catch(()=>{});
  },[])

  const submit = async (e)=>{
    e.preventDefault();
    try {
      await api.post('/sales', form);
      router.push('/sales');
    } catch (err){ alert('Error'); }
  }

  return (
    <div>
      <h2 className="text-xl mb-4">Add Sale</h2>
      <form onSubmit={submit} className="bg-white dark:bg-gray-800 p-4 rounded shadow space-y-3">
        <input value={form.title} onChange={e=>setForm({...form, title:e.target.value})} placeholder="Title" className="w-full p-2 rounded bg-gray-100 dark:bg-gray-700" />
        <textarea value={form.description} onChange={e=>setForm({...form, description:e.target.value})} placeholder="Description" className="w-full p-2 rounded bg-gray-100 dark:bg-gray-700" />
        <select value={form.category} onChange={e=>setForm({...form, category:e.target.value})} className="w-full p-2 rounded bg-gray-100 dark:bg-gray-700">
          <option value="">Select category</option>
          {categories.map(c=> <option key={c._id} value={c._id}>{c.name}</option>)}
        </select>
        <input type="number" value={form.price} onChange={e=>setForm({...form, price: Number(e.target.value)})} placeholder="Price" className="w-full p-2 rounded bg-gray-100 dark:bg-gray-700" />
        <input value={form.clientName} onChange={e=>setForm({...form, clientName:e.target.value})} placeholder="Client name" className="w-full p-2 rounded bg-gray-100 dark:bg-gray-700" />
        <div className="flex gap-2">
          <button type="submit" className="px-4 py-2 bg-indigo-600 text-white rounded">Save</button>
        </div>
      </form>
    </div>
  )
}
