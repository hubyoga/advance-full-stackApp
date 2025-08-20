import React, { useEffect, useState } from 'react'
import { api } from '../api'

export default function ProjectList() {
  const [projects, setProjects] = useState([])
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')

  const load = async () => {
    // For demo, use ownerId=1
    const data = await api('/api/projects?ownerId=1')
    setProjects(data)
  }

  useEffect(() => { load() }, [])

  const add = async () => {
    await api('/api/projects', { method: 'POST', body: JSON.stringify({ name, description, ownerId: 1 }) })
    setName(''); setDescription(''); load()
  }

  const del = async (id) => {
    await api('/api/projects/' + id, { method: 'DELETE' })
    load()
  }

  return (
    <div>
      <h3>Projects</h3>
      <div style={{display:'flex',gap:8,marginBottom:12}}>
        <input value={name} onChange={e=>setName(e.target.value)} placeholder="Name"/>
        <input value={description} onChange={e=>setDescription(e.target.value)} placeholder="Description"/>
        <button onClick={add}>Add</button>
      </div>
      <ul>
        {projects.map(p => (
          <li key={p.id} style={{display:'flex',justifyContent:'space-between',maxWidth:500}}>
            <span>{p.name} — {p.description}</span>
            <button onClick={()=>del(p.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  )
}
