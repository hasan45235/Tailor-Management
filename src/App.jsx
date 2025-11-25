import React from 'react'
import Navbar from './components/Navbar'
import { Route, Routes } from 'react-router-dom'
import Home from './components/Home'
import { Box } from '@mui/material'
import Customers from './components/Customers'
import Fabrics from './components/Fabrics'
import Prices from './components/Prices'
import Orders from './components/Orders'


const App = () => {
  const drawerWidth = 240;
  return (
    <>  
      
      <Box sx={{ display: "flex" }}>
        {/* Sidebar */}
        <Navbar drawerWidth={drawerWidth} />

        {/* Main content area */}
        <Box sx={{flexGrow: 1, p:3 }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/customers" element={<Customers />} />
            <Route path="/fabrics" element={<Fabrics />} />
            <Route path="/prices" element={<Prices />} />
            <Route path="/orders" element={<Orders />} />
          </Routes>
        </Box>
      </Box>
      
    </>
  )
}

export default App