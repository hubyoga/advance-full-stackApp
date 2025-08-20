import React, { useEffect, useState } from 'react'
import { api } from '../api'
import ProjectList from '../components/ProjectList'

export default function Dashboard() {
  const [me, setMe] = useState(null)

  useEffect(() => {
    api('/api/auth/me').then(setMe).catch(console.error)
  }, [])

  return (
    <div style={{padding:24}}>
      <h2>Dashboard</h2>
      <p>Logged in as: {me?.email}</p>
      <ProjectList />
    </div>
  )
}
