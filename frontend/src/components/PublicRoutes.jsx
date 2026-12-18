import React from "react";
import { useEffect } from "react";
import api from "../api/api";
import { useState } from "react";
import { Navigate, Outlet } from 'react-router-dom'

function PublicRoutes() {
  const [isLogin, setIsLogin] = useState(null);

  useEffect(()=>{
        const check = async ()=>{
            try {
                await api.get('/check')
                setIsLogin(true)
            } catch (error) {
                console.log(error);
                setIsLogin(false)
            }
        }
        check()
    },[])
    if (isLogin === null) return <div>Loading...</div>
  return isLogin ? <Navigate to='/product' replace/> : <Outlet/>
}

export default PublicRoutes;
