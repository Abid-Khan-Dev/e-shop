import React, { useEffect, useState } from 'react'
import { Navigate, Outlet } from 'react-router-dom'
import api from '../api/clientApi.js'

function ProtectedRoutes() {
  const [isLogin, setIsLogin] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const check = async () => {
      try {
        const res = await api.get('/check')
        setIsLogin(true)
      } catch (error) {
        setIsLogin(false)
      } finally {
        setLoading(false)
      }
    }
    check()
  }, [])

  if (loading) return <div>Checking...</div>

  return isLogin ? <Outlet /> : <Navigate to="/login" replace />
}

export default ProtectedRoutes