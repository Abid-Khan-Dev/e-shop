import React, { useEffect, useState } from 'react'
import { Navigate, Outlet } from 'react-router-dom'
import api from '../api/clientApi.js'

function PublicRoutes() {
  const [isLogin, setIsLogin] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const check = async () => {
      try {
        const res = await api.get('/check')
        localStorage.setItem('user', JSON.stringify(res.data.user))
        setIsLogin(true)
      } catch (error) {
        localStorage.removeItem('user')
        setIsLogin(false)
      } finally {
        setLoading(false)
      }
    }
    check()
  }, [])

  if (loading) return <div>Checking...</div>

  return isLogin ? <Navigate to="/dashboard" replace /> : <Outlet />
}

export default PublicRoutes