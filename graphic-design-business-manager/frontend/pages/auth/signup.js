import { useState } from 'react'
import api from '../../lib/api'
import { useRouter } from 'next/router'

export default function Signup(){
  const [form, setForm] = useState({ name:'', email:'', password:'' })
  const router = useRouter()
  const submit = async (e)=>{
    e.preventDefault();
    try {
      const r = await api.post('/auth/signup', form);
      localStorage.setItem('token', r.data.token);
      router.push('/');
    } catch (err){ alert('Signup failed') }
  }
  return (
    <div className="max-w-md mx-auto">
      <h2 className="text-xl mb-4">Sign Up</h2>
      <form onSubmit={submit} className="space-y-3">
        <input value={form.name} onChange={e=>setForm({...form, name:e.target.value})} placeholder="Name" className="w-full p-2 rounded bg-gray-100 dark:bg-gray-700" />
        <input value={form.email} onChange={e=>setForm({...form, email:e.target.value})} placeholder="Email" className="w-full p-2 rounded bg-gray-100 dark:bg-gray-700" />
        <input type="password" value={form.password} onChange={e=>setForm({...form, password:e.target.value})} placeholder="Password" className="w-full p-2 rounded bg-gray-100 dark:bg-gray-700" />
        <button className="px-4 py-2 bg-indigo-600 text-white rounded">Create account</button>
      </form>
    </div>
  )
}
