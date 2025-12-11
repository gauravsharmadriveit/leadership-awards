import React from 'react'
import { BrowserRouter as Router, Route, Routes , Link } from 'react-router-dom';
import Home from './Pages/Home'

import './App.css'
import './app-responsive.css'
export default function App() {
  return (
    <React.Fragment>
      <Router>      
            
            
              <React.Fragment>         
                <Routes>
                  <Route path="/" element={<Home />} />
                   {/* <Route path="*" element={<PageNotfound />} />       */}
                </Routes>
              </React.Fragment>    
          </Router>
    </React.Fragment>
  )
}
