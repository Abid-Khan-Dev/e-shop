import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Layout from './Pages/Layout'
const App = () => {
  return (
    <Routes>
      <Route path='/layout' element={<Layout />} />
    </Routes>
  )
}

export default App