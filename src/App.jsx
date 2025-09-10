import React from 'react'
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Index from './index'

const App = () => {
  return (
      <Routes>

       <Route path='/' element={<Index/>}/>
        </Routes>

  )
}

export default App