import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { api } from '../api'

export default function Login() {
  const [email, setEmail] = useState('admin@example.com')
  const [password, setPassword] = useState('admin123')
  const [mode, setMode] = useState('login')
  const [error, setError] = useState('')
  const nav = useNavigate()

  const submit = async (e) => {
    e.preventDefault()
    try {
      if (mode === 'register') {
        await api('/api/auth/register', { method: 'POST', body: JSON.stringify({ email, name: email, password }) })
        setMode('login')
      } else {
        const res = await api('/api/auth/login', { method: 'POST', body: JSON.stringify({ email, password }) })
        localStorage.setItem('token', res.token)
        nav('/')
      }
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <div style={{display:'flex',alignItems:'center',justifyContent:'center',height:'100vh'}}>
      <form onSubmit={submit} style={{border:'1px solid #ddd',padding:24,borderRadius:12,minWidth:320}}>
        <h2>{mode === 'login' ? 'Login' : 'Register'}</h2>
        <input value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email" style={{width:'100%',padding:8,marginBottom:8}}/>
        <input type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="Password" style={{width:'100%',padding:8,marginBottom:8}}/>
        {error && <div style={{color:'red',marginBottom:8}}>{error}</div>}
        <button type="submit" style={{width:'100%',padding:10}}>{mode === 'login' ? 'Login' : 'Create account'}</button>
        <div style={{marginTop:8}}>
          {mode === 'login' ? (
            <span>New here? <a href="#" onClick={()=>setMode('register')}>Register</a></span>
          ) : (
            <span>Have an account? <a href="#" onClick={()=>setMode('login')}>Login</a></span>
          )}
        </div>
      </form>
    </div>
  )
}
