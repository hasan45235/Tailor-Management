import { Box, Button, Card, CardContent, Tooltip, Typography } from '@mui/material'
import React, { useContext, useEffect, useState } from 'react'
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart'
import Fade from '@mui/material/Fade';
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
} from "@mui/material";

import { styled } from '@mui/material/styles';
import IconButton from '@mui/material/IconButton';
import Badge, { badgeClasses } from '@mui/material/Badge';

import OrdersPieChart from './OrdersPieChart';

import CustomerContext from '../customerContext'
import PriceContext from '../priceContext'
import EarningsSummaryCard from './EarningsSummaryCard';
import OrderBarChart from './OrderBarChart';

const Home = () => {

  const context = useContext(CustomerContext)
  const {fetchCustomers, customers} = context

  const context2 = useContext(PriceContext)
  const {fetchOrders,orders} = context2
  
  
   const data = [
    { date: "Oct 10", completed: 5, inProgress: 3 },
    { date: "Oct 11", completed: 2, inProgress: 6 },
    { date: "Oct 12", completed: 4, inProgress: 4 },
    { date: "Oct 13", completed: 6, inProgress: 2 },
    { date: "Oct 14", completed: 8, inProgress: 1 },
    { date: "Oct 14", completed: 3, inProgress: 3 },
    { date: "Oct 14", completed: 6, inProgress: 4 },
  ];
  
  const checkPendingOrders = (order) => {
    return order.status === "pending"   
  }

  const checkInprogressOrders = (order) => {
    return order.status === "in-progress"   
  }


  const checkCancelledOrders = (order) => {
    return order.status === "cancelled"   
  }

  const checkDeliveredOrders = (order) => {
    return order.status === "delivered"   
  }

  const checkCompletedOrders = (order) => {
    return order.status === "completed"   
  }

  const checkUpcomingOrder = (order) => {
    let today = new Date();
    today.setHours(0, 0, 0, 0);

    let deliveryDate = new Date(order.deliveryDate);
    deliveryDate.setHours(0, 0, 0, 0);

    let twoDaysLater = new Date(today); 
    twoDaysLater.setDate(today.getDate() + 2);
    
    let oneDayLater = new Date(today); 
    oneDayLater.setDate(today.getDate() + 1); 
    
    return (
      deliveryDate.getTime() === twoDaysLater.getTime() ||
      deliveryDate.getTime() === oneDayLater.getTime() ||
      deliveryDate.getTime() === today.getTime()
    );
  }


  const upcomingOrder = orders.filter((order)=>(checkUpcomingOrder(order)))
  
  const pendingOrders = orders.filter((order)=>(checkPendingOrders(order)))

  const inProgressOrders = orders.filter((order)=>(checkInprogressOrders(order)))

  const deliveredOrders = orders.filter((order)=>(checkDeliveredOrders(order)))

  const cancelledOrders = orders.filter((order)=>(checkCancelledOrders(order)))

  const completedOrders = orders.filter((order)=>(checkCompletedOrders(order)))

  const CartBadge = styled(Badge)`
  & .${badgeClasses.badge} {
    top: -12px;
    right: -6px;
  }`;
  
  useEffect(()=>{
    fetchCustomers()
    fetchOrders()
    
  },[])

  return (
    <>
    <Box sx={{width:"100%",display:"flex",justifyContent:"flex-end"}} >
      <IconButton>
        <ShoppingCartIcon fontSize="small" />
        <CartBadge badgeContent={2} color="primary" overlap="circular" />
      </IconButton>
    </Box>

    <Box sx={{ display: "flex", gap: 1, }}>
      <Card sx={{m:{sm:2, xs:"auto"}, width: 200, display:"flex", alignItems: "center", justifyContent: "space-between", p: 2, boxShadow: 3, borderRadius: 3,  bgcolor: "success.main" , color: "white",}}>
        {/* Left side text */}
        <Box>
          <Typography variant="h6" gutterBottom>Customers</Typography>
          <Typography variant="h4" fontWeight="bold">{customers.length <= 9 ? ("0" + customers.length) : customers.length}</Typography>
        </Box>
        {/* Right side icon */}
        <Box sx={{ bgcolor: "rgba(255,255,255,0.2)", borderRadius: "50%", p: 1.5, display: "flex", alignItems: "center", justifyContent: "center",}}>
          <ShoppingCartIcon fontSize="large" />
        </Box>
      </Card>

      <Card sx={{ m:{sm:"2",xs:"auto"}, width: 200, display:"flex", alignItems: "center", justifyContent: "space-between", p: 2, boxShadow: 3, borderRadius: 3, bgcolor: "primary.main", color: "white",}}>
        {/* Left side text */}
        <Box>
          <Typography variant="h6" gutterBottom>Orders <Typography variant="small" color="white" sx={{fontSize:"12px"}}>(pending)</Typography></Typography>
          <Typography variant="h4" fontWeight="bold"><Tooltip title={"totalSales"} slots={{transition: Fade,}} slotProps={{transition: { timeout: 600 },}} arrow placement="bottom-end">{pendingOrders.length <= 9 ? "0" + pendingOrders.length : pendingOrders.length}</Tooltip></Typography>
        </Box>
        {/* Right side icon */}
        <Box sx={{ bgcolor: "rgba(255,255,255,0.2)", borderRadius: "50%", p: 1.5, display: "flex", alignItems: "center", justifyContent: "center",}}>
          <ShoppingCartIcon fontSize="large" />
        </Box>
      </Card>
      <Card sx={{ m:{sm:"2",xs:"auto"}, width: 200, display:"flex", alignItems: "center", justifyContent: "space-between", p: 2, boxShadow: 3, borderRadius: 3, bgcolor: "warning.main", color: "white",}}>
        {/* Left side text */}
        <Box>
          <Typography variant="h6" gutterBottom>Orders <Typography variant="small" color="white" sx={{fontSize:"12px"}}>(delivered)</Typography></Typography>
          <Typography variant="h4" fontWeight="bold"><Tooltip title={"totalSales"} slots={{transition: Fade,}} slotProps={{transition: { timeout: 600 },}} arrow placement="bottom-end">{deliveredOrders.length <= 9 ? "0" + deliveredOrders.length : deliveredOrders.length}</Tooltip></Typography>
        </Box>
        {/* Right side icon */}
        <Box sx={{ bgcolor: "rgba(255,255,255,0.2)", borderRadius: "50%", p: 1.5, display: "flex", alignItems: "center", justifyContent: "center",}}>
          <ShoppingCartIcon fontSize="large" />
        </Box>
      </Card>
      <Card sx={{ m:{sm:"2",xs:"auto"}, width: 200, display:"flex", alignItems: "center", justifyContent: "space-between", p: 2, boxShadow: 3, borderRadius: 3, bgcolor: "error.main", color: "white",}}>
        {/* Left side text */}
        <Box>
          <Typography variant="h6" gutterBottom>Fabric Stock</Typography>
          <Typography variant="h4" fontWeight="bold"><Tooltip title={"totalSales"} slots={{transition: Fade,}} slotProps={{transition: { timeout: 600 },}} arrow placement="bottom-end">00</Tooltip></Typography>
        </Box>
        {/* Right side icon */}
        <Box sx={{ bgcolor: "rgba(255,255,255,0.2)", borderRadius: "50%", p: 1.5, display: "flex", alignItems: "center", justifyContent: "center",}}>
          <ShoppingCartIcon fontSize="large" />
        </Box>
      </Card>
    </Box>
    
    
    <Box sx={{mb:7,mt:4}}>
      <Card sx={{ p: 2, boxShadow: 3, borderRadius: 3 }}>
        <CardContent sx={{display:"flex"}}>
          <OrderBarChart orders={orders} />
          <OrdersPieChart delivered={deliveredOrders.length} cancelled={cancelledOrders.length} inprogress={inProgressOrders.length} pending={pendingOrders.length} />
        </CardContent>
      </Card>
    </Box>



    
    <Box sx={{display:"flex",justifyContent:"space-between",gap:2}}>
     
     <Box sx={{width:"100%",flexGrow:3}}> 
      <TableContainer component={Paper} sx={{width:"100%"}}>
        <Table>
          <TableHead>
            <TableRow sx={{ bgcolor: "primary.main", }}>
              <TableCell sx={{color:"white", fontWeight:"bold"}}>Receipt No.</TableCell>
              <TableCell sx={{color:"white", fontWeight:"bold"}}>Customer</TableCell>
              <TableCell sx={{color:"white", fontWeight:"bold"}}>Status</TableCell>
              <TableCell sx={{color:"white", fontWeight:"bold"}}>Delivery Date</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
              {upcomingOrder.map((order)=>(
                <TableRow
                key={order._id}
                hover 
              >
                <TableCell>{order?.receiptNum}</TableCell>
                <TableCell>{order?.customerName}</TableCell>
                <TableCell>{order?.status}</TableCell>
                <TableCell>{new Date(order?.deliveryDate).toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric"})}</TableCell>
              </TableRow>
              ))}
              
          </TableBody>
        </Table>
      </TableContainer>
     </Box>

     <Box sx={{width:"90%"}}>
      <EarningsSummaryCard order={orders}/>
     </Box> 
    </Box>
    
    </>
  )
}

export default Home

// fabric stock card ko working main lana hai
// notifications ka setup karna hai
// fabric ko suit wise sy meter main convert karna hai
// website ko responsive bana hai
// 
// earning card ko working main lana hai