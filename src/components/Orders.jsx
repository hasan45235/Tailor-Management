import React, { useContext, useEffect, useRef, useState } from 'react'
import PriceContext from '../priceContext';
import CustomerContext from '../customerContext';
import AddIcon from '@mui/icons-material/Add';
import Backdrop from '@mui/material/Backdrop';
import Box from '@mui/material/Box';
import Modal from '@mui/material/Modal';
import Fade from '@mui/material/Fade';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';

import TextField from '@mui/material/TextField';
import Autocomplete from '@mui/material/Autocomplete';
import FabricContext from '../fabricContext';
import { Card, CardContent} from '@mui/material';

import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import dayjs from "dayjs";

import { Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material';



const Orders = () => {

    const context = useContext(PriceContext);
    const { orders, fetchOrders, prices, fetchPrices, addOrders , updateOrder} = context;
    
    const context2 = useContext(CustomerContext);
    const { fetchCustomers, customers } = context2;
    
    const context3 = useContext(FabricContext);
    const {fabrics, fetchFabrics} = context3

    
  const firstCapital =(word)=>{
    if(!word) return ""
    let newWord =  word.charAt(0).toUpperCase() + word.slice(1)
    return newWord
  }


    const showRef = useRef(null);
    const addRef = useRef(null);
    const receiptRef = useRef(null)

    const style = {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    width: "70%",
    bgcolor: 'background.paper',
    border: '2px solid #000',
    boxShadow: 24,
    p: 4,
    };
    
    const style2 = {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    width: "40%",
    bgcolor: 'background.paper',
    border: '2px solid #000',
    boxShadow: 24,
    borderRadius:"15px",
    p: 4,
    };

    const [open2, setOpen2] = useState(false);
    const handleOpen2 = () => setOpen2(true);
    const handleClose2 = () => setOpen2(false);


    const [open, setOpen] = useState(false);
    const handleOpen = () => setOpen(true);
    const handleClose = () => setOpen(false);

    let customer = customers.map((item)=>({
        name:item.name,
        dairyNo:item.diaryNo,
        id:item._id
    }))

    let price = prices.map((data)=>({
        item:data.item,
        price:data.price,
        id:data._id         
    }))
    let fabric = fabrics.map((item)=>({
        name:item.name,
        price:item.price,
        color:item.color,
        sku:item.sku,
        stock:item.stock,
        id:item._id
    }))

    const [orderReceiptNum, setOrderReceiptNum] = useState("")

    const addModal = () => {
      addRef.current.click();
      setOrderReceiptNum(receiptNum(orders.length + 1));
    }


    const [orderData,setOrderData] = useState({customerName:"",customer:"",fabric:"",itemPrice:"",typeName:"",fabricName:"",fabricColor:"",fabricQuantity:0,typeQuantity:0,extraCharges:0,advancePaid:0,discount:0,note:"",totalAmount:0,fabricPrice:0,typePrice:0,deliveryDate:"",finalAmount:0,receiptNum:""})

    // const gettingNames = (data)=> {
    //     data.map((item) => {
    //         setCustomer(item.name)
    //         console.log(customer);
    //     });
    // }

    const [tlAmount,setTlAmount] = useState(0)
    const [flAmount,setFlAmount] = useState(0)
    
    const onChange = (e) =>{
      e.preventDefault()
      setOrderData({...orderData,[e.target.name]:e.target.value})
      setFlAmount((Number(orderData.extraCharges) + (Number(orderData.typePrice)*Number(orderData.typeQuantity)) + (orderData.fabricPrice*Number(orderData.fabricQuantity))) - (Number(orderData.discount)+Number(orderData.advancePaid)))
      setTlAmount((Number(orderData.extraCharges) + (Number(orderData.typePrice)*Number(orderData.typeQuantity)) + (orderData.fabricPrice*Number(orderData.fabricQuantity))) - (Number(orderData.discount)))
      console.log(tlAmount)
      console.log(orderData)
    }
    
    let today = new Date();

    
    const formattedDate = today.toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    });
    

    const showReceipt = () => {
      showRef.current.click()
      setOrderData({...orderData,finalAmount:flAmount,totalAmount:tlAmount,receiptNum:orderReceiptNum})
      console.log(orderData)
    }

    const addOrder = () => {
      
      addOrders(orderData)
      handleClose()
      handleClose2()
      
    }

    const [editOrderData,setEditOrderData] = useState("")

    const statusArr = ["pending","in-progress","completed","cancelled","delivered"]

    const style3 = {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    width: "400px",
    bgcolor: 'background.paper',
    boxShadow: 24,
    borderRadius:"25px",
    };

    const [open3, setOpen3] = useState(false);
    const handleOpen3 = () => setOpen3(true);
    const handleClose3 = () => setOpen3(false);


    const [clickedOrder,setClickedOrder] = useState({})

    const showData = (order) =>{
      setClickedOrder(order)
      receiptRef.current.click()
    }

    const editOrder = (order) => {
      updateOrder(order._id,editOrderData)
      handleClose3()
    }
  
  const receiptNum = (item) => {
    if(Number(item) <= 9){
      return "000"+Number(item)
    }else if(Number(item) <= 99){
      return "00"+Number(item)
    }else if(Number(item) <= 999){
      return "0"+Number(item)
    }else{
      return Number(item)
    }
  }

  const statusCheck = (data) =>{
    if(data === "pending"){
      return "#aaaaaa"
    }else if(data === "in-progress"){
      return "#f0ad4e"
    }else if(data === "completed"){
      return "#22bb33"
    }else if(data === "cancelled"){
      return "#bb2124"
    }else{
      return "black"
    }
  }
  
      useEffect(() => {
          fetchOrders();
          fetchCustomers();
          fetchPrices()
          fetchFabrics()
      }, [])

    return (
    <>
      <Box sx={{display:"flex",justifyContent:"space-around",alignItems:"center",p:2}}>
      <Typography variant="h4" color='initial' sx={{fontWeight:"bold"}}>Orders </Typography>
      <Button variant="contained" onClick={()=> addModal()} endIcon={<AddIcon />}>Add</Button>
      </Box>
      <Button sx={{display:"none"}} ref={showRef} onClick={handleOpen2}>Open modal</Button>
      <Modal
        aria-labelledby="transition-modal-title"
        aria-describedby="transition-modal-description"
        open={open2}
        onClose={handleClose2}
        closeAfterTransition
        slots={{ backdrop: Backdrop }}
        slotProps={{
          backdrop: {
            timeout: 500,
          },
        }}
      >
        <Fade in={open2}>
          <Box sx={style2}>
            <Card sx={{borderRadius:"25px"}}>
              <CardContent sx={{borderRadius:"25px"}}>
                <Box sx={{display:"flex",justifyContent:"flex-end",pb:1}}>
                  <Typography variant="body1" color="initial">{formattedDate}</Typography>
                </Box>
                <Box sx={{display:"flex",justifyContent:"center"}}>
                  <Typography variant="h4" color="initial">The Stitch</Typography>
                </Box><br />
                <Box sx={{display:"flex",justifyContent:"space-between"}}>
                  <Typography variant="h6" color='error'>Order Receipt</Typography>
                  <Typography variant="body1" color='primary'>{receiptNum((orders.length+1))}</Typography>
                </Box><hr />
                <Box sx={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                <Typography variant="body1" sx={{fontSize:"15px"}} color="initial">Name: {orderData?.customerName}</Typography>
                <Typography variant="body1" sx={{fontSize:"12px"}} color="initial">Delivery Date: {orderData?.deliveryDate}</Typography>
                </Box>
                <Typography variant="body1" sx={{fontSize:"15px"}} color="initial">Fabric: {`${orderData?.fabricColor} | ${orderData?.fabricName}`}</Typography>
                <Typography variant="body1" sx={{fontSize:"15px"}} color="initial">Type: {orderData?.typeName}</Typography>
                <hr />
                <Box sx={{display:"flex",justifyContent:"space-between"}}>
                <Box>
                  <Typography variant="body1" sx={{fontSize:"13px"}} color="initial">Fabric Quantity: {orderData?.fabricQuantity === 0 ? " -- " : orderData?.fabricQuantity}</Typography>
                  <Typography variant="body1" sx={{fontSize:"13px"}} color="initial">Fabric Price: {orderData?.fabricPrice === 0 ? "--" : orderData?.fabricPrice}</Typography>
                  <Typography variant="body1" sx={{fontSize:"13px"}} color="initial">Extra Charges: {orderData?.extraCharges}</Typography>
                </Box>  
                <Box>
                  <Typography variant="body1" sx={{fontSize:"13px"}} color="initial">{orderData?.typeName} Quantity: {orderData?.typeQuantity}</Typography>
                  <Typography variant="body1" sx={{fontSize:"13px"}} color="initial">{orderData?.typeName} Price: {orderData?.typePrice}</Typography>
                  <Typography variant="body1" sx={{fontSize:"13px"}} color="initial">Discount: {orderData?.discount}</Typography>
                </Box>
                </Box>  
                <hr />
                <Box sx={{display:"flex",justifyContent:"space-between"}}>
                  <Box>
                  <Typography variant="body1" sx={{fontSize:"13px"}} color="initial">Note: {orderData?.note}</Typography>
                  </Box>
                  <Box>
                  <Typography variant="body1" sx={{display:"flex",justifyContent:"left",alignItems:"center",fontSize:"13px"}} color="initial">Total Amount: {tlAmount}</Typography>
                  <Typography variant="body1" sx={{display:"flex",justifyContent:"left",alignItems:"center",fontSize:"13px"}} color="initial">Advance Paid: {orderData?.advancePaid}</Typography>
                  <Typography variant="body1" sx={{display:"flex",justifyContent:"left",alignItems:"center"}} color="initial">Balance: &nbsp;&nbsp;<span style={{fontSize:"30px"}}>{flAmount}</span></Typography>
                  </Box>
                </Box>
                <hr />
                <Typography variant="body1" sx={{fontSize:"12px"}} color="initial">Contact Us: 0321-3433153</Typography>
                <Typography variant="body1" sx={{fontSize:"12px"}} color="initial">Address: 1/576 Shah Faisal Colony, Karachi</Typography><hr />
                <Typography variant="body1" color="initial" sx={{display:"flex",justifyContent:"center",textAlign:"center",fontSize:"12px"}}>Thank you for choosing <br /> The Stitch</Typography>
                <Box sx={{display:"flex",justifyContent:"flex-end"}}>
                <Button variant="contained"  color='primary' onClick={()=>(addOrder())}>Done</Button>
                </Box>
              </CardContent>
            </Card>
          </Box>
        </Fade>
      </Modal>
      <div>
      <Button sx={{display:"none"}} ref={addRef} onClick={handleOpen}>Open modal</Button>
      <Modal
        aria-labelledby="transition-modal-title"
        aria-describedby="transition-modal-description"
        open={open}
        onClose={handleClose}
        closeAfterTransition
        slots={{ backdrop: Backdrop }}
        slotProps={{
          backdrop: {
            timeout: 500,
          },
        }}
      >
        <Fade in={open}>
          <Box sx={style}>
            <Box
              component="form"
              onSubmit={(e)=>(e.preventDefault(),showReceipt())}
              
              autoComplete="off">
              <Box component="h2">Place Order</Box>  
              <Box sx={{display:"flex",gap:2,justifyContent:"space-between",width:"100%"}}>  
              <Autocomplete disablePortal options={customer} sx={{width:"22%",m:2}}  onChange={(event, newValue) => {setOrderData((prev) => ({...prev,customer: newValue ? newValue.id : "" ,customerName: newValue ? newValue.name : "" }));}} getOptionLabel={(option) => option.name} renderInput={(params) => <TextField {...params} label="Customer" required />}/>
              <Autocomplete disablePortal options={fabric} sx={{width:"22%",m:2}} onChange={(event, newValue) => {setOrderData((prev) => ({...prev,fabric: newValue ? newValue.id : "" ,fabricPrice: newValue ? newValue.price : "" ,fabricName: newValue ? newValue.name : "" ,fabricColor: newValue ? newValue.color : "" }))}} getOptionLabel={(option) => option.sku} renderInput={(params) => <TextField {...params} label="Fabric" />}/>
              <Autocomplete disablePortal options={price} sx={{width:"22%",m:2}}  onChange={(event, newValue) => {setOrderData((prev) => ({...prev,itemPrice: newValue ? newValue.id : "" ,typePrice: newValue ? newValue.price : "",typeName: newValue ? newValue.item : "" }))}} getOptionLabel={(option) => option.item} renderInput={(params) => <TextField {...params} label="Type" required/>}/>
              <TextField id="outlined-basic" label="Quantity" name='typeQuantity' sx={{width:"22%",m:2,}} onChange={(e)=>(onChange(e))} variant="outlined" type='number'/>
              </Box>
              <Box sx={{display:"flex",gap:2,justifyContent:"space-between",width:"100%"}}>
              <TextField id="outlined-basic" label="Fabric Quantity" name='fabricQuantity' sx={{width:"22%",m:2,}} onChange={(e)=>(onChange(e))} variant="outlined" type='number'/>
              <TextField id="outlined-basic" sx={{width:"22%",m:2}} label="Extra Charges" name='extraCharges' onChange={(e)=>(onChange(e))} variant="outlined" type='number'/>
              <TextField id="outlined-basic" sx={{width:"22%",m:2}} label="Advance Paid" name='advancePaid' onChange={(e)=>(onChange(e))} variant="outlined" type='number'/>
              <TextField id="outlined-basic" sx={{width:"22%",m:2}} label="Discount" name='discount' onChange={(e)=>(onChange(e))} variant="outlined" type='number'/>
              </Box>
              <TextField id="outlined-basic" sx={{width:"22%",m:2}} label="Note" name='note' onChange={(e)=>(onChange(e))} variant="outlined" />
              <LocalizationProvider dateAdapter={AdapterDayjs}>
                <DatePicker label="Delivery Date" value={orderData?.deliveryDate ? dayjs(orderData?.deliveryDate) : null} onChange={(newValue) => { setOrderData((prev) => ({...prev, deliveryDate: newValue ? newValue.format("YYYY-MM-DD") : ""}));}} slotProps={{ textField: { fullWidth: true, required:true , sx: { m: 2, width: "22%" } } }}/>
              </LocalizationProvider>
              <Box sx={{display:"flex",alignItems:"center",justifyContent:"flex-end",m:2}}>
              <Button type='submit'variant="contained" color="primary" >Add</Button>
              </Box>
            </Box>
          </Box>
        </Fade>
      </Modal>
    </div>
    <Button sx={{display:"none"}} ref={receiptRef} onClick={handleOpen3}>Open modal</Button>
      <Modal
        aria-labelledby="transition-modal-title"
        aria-describedby="transition-modal-description"
        open={open3}
        onClose={handleClose3}
        closeAfterTransition
        slots={{ backdrop: Backdrop }}
        slotProps={{
          backdrop: {
            timeout: 500,
          },
        }}
      >
        <Fade in={open3}>
          <Box sx={style3}>
            <Card>
              <CardContent >
                <Box sx={{display:"flex",justifyContent:"space-between",alignItems:"center",pb:1}}>
                  <Autocomplete disablePortal options={statusArr} sx={{p:1,width:"40%"}}   onChange={(event, newValue) => {setEditOrderData((prev) => ({...prev,status: newValue ? newValue : ""  }))}}  renderInput={(params) => <TextField {...params} label="Status" />}/>
                  <Typography variant="body1" color="initial">{new Date(clickedOrder?.orderDate).toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric"})}</Typography>
                </Box>
                <Box sx={{display:"flex",justifyContent:"center"}}>
                  <Typography variant="h4" color="initial">The Stitch</Typography>
                </Box><br />
                <Box sx={{display:"flex",justifyContent:"space-between"}}>
                  <Typography variant="h6" color='error'>Order Receipt</Typography>
                  <Typography variant="body1" color='primary'>{clickedOrder?.receiptNum}</Typography>
                </Box><hr />
                <Box sx={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                  <Typography variant="body1" sx={{fontSize:"13px"}} color="initial">Name:{clickedOrder?.customerName}</Typography>
                  <Typography variant="body1" sx={{fontSize:"12px"}} color="initial">Delivery Date: {new Date(clickedOrder?.deliveryDate).toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric"})}</Typography>
                </Box>
                <Typography variant="body1" sx={{fontSize:"13px"}} color="initial">Fabric: {`${clickedOrder?.fabricName} | ${clickedOrder?.fabricColor}`}</Typography>
                <Typography variant="body1" sx={{fontSize:"13px"}} color="initial">Type: {clickedOrder?.typeName}</Typography>
                <hr />
                <Box sx={{display:"flex",justifyContent:"space-between"}}>
                <Box>
                  <Typography variant="body1" sx={{fontSize:"13px"}} color="initial">Fabric Quantity: {clickedOrder?.fabricQuantity === 0 ? " -- " : clickedOrder?.fabricQuantity}</Typography>
                  <Typography variant="body1" sx={{fontSize:"13px"}} color="initial">Fabric Price: {clickedOrder?.fabricPrice === 0 ? "--" : clickedOrder?.fabricPrice}</Typography>
                  <Typography variant="body1" sx={{fontSize:"13px"}} color="initial">Extra Charges: {clickedOrder?.extraCharges}</Typography>
                </Box>  
                <Box>
                  <Typography variant="body1" sx={{fontSize:"13px"}} color="initial">{clickedOrder?.typeName} Quantity: {clickedOrder?.typeQuantity}</Typography>
                  <Typography variant="body1" sx={{fontSize:"13px"}} color="initial">Discount: {clickedOrder?.discount}</Typography>
                  <Typography variant="body1" sx={{fontSize:"13px"}} color="initial">Advance Paid: {clickedOrder?.advancePaid}</Typography>
                </Box>
                </Box>  
                <hr />
                <Box sx={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                  <Typography variant="body1" sx={{fontSize:"13px"}} color="initial">Note: {clickedOrder?.note}</Typography>
                  <Box>
                  <Typography variant="body1" sx={{fontSize:"12px"}}  color="initial">Total Amount: &nbsp;&nbsp;<span style={{fontSize:"13px"}}>{clickedOrder?.totalAmount}</span></Typography>
                  <Typography variant="body1"  color="initial">Balance: &nbsp;&nbsp;<span style={{fontSize:"30px"}}>{clickedOrder?.finalAmount}</span></Typography>
                  </Box>
                </Box>
                <hr />
                <Typography variant="body1" sx={{fontSize:"12px"}} color="initial">Contact Us: 0321-3433153</Typography>
                <Typography variant="body1" sx={{fontSize:"12px"}} color="initial">Address: 1/576 Shah Faisal Colony, Karachi</Typography><hr />
                <Typography variant="body1" color="initial" sx={{display:"flex",justifyContent:"center",textAlign:"center",fontSize:"12px"}}>Thank you for choosing <br /> The Stitch</Typography>
                <Box sx={{display:"flex",justifyContent:"flex-end"}}>
                <Button variant="contained" onClick={()=>(editOrder(clickedOrder))} color="primary">Done</Button>
                </Box>
              </CardContent>
            </Card>
          </Box>
        </Fade>
      </Modal>
        <Box>
          <TableContainer component={Paper} sx={{width:"100%", mb:5}}>
            <Table>
              <TableHead>
                <TableRow sx={{ bgcolor: "primary.main", }}>
                  <TableCell sx={{color:"white", fontWeight:"bold"}}>Receipt No.</TableCell>
                  <TableCell sx={{color:"white", fontWeight:"bold"}}>Customer</TableCell>
                  <TableCell sx={{color:"white", fontWeight:"bold"}}>Type</TableCell>
                  <TableCell sx={{color:"white", fontWeight:"bold"}}>Fabric</TableCell>
                  <TableCell sx={{color:"white", fontWeight:"bold"}}>Delivery Date</TableCell>
                  <TableCell sx={{color:"white", fontWeight:"bold"}}>Total</TableCell>
                  <TableCell sx={{color:"white", fontWeight:"bold"}}>Balance</TableCell>
                  <TableCell sx={{color:"white", fontWeight:"bold"}}>Status</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {orders.map((order) => (
                  <TableRow
                    key={order._id}
                    hover // 👈 this makes the row hoverable
                    onClick={()=> showData(order)}
                  >
                    <TableCell>{order?.receiptNum}</TableCell>
                    <TableCell>{order?.customerName}</TableCell>
                    <TableCell>{order?.typeName}</TableCell>
                    <TableCell>{order?.fabricName} <br />({order?.fabricColor})</TableCell>
                    <TableCell>{new Date(order?.deliveryDate).toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric"})}</TableCell>
                    <TableCell>{order?.totalAmount}</TableCell>
                    <TableCell>{order?.finalAmount}</TableCell>
                    <TableCell sx={{color:statusCheck(order?.status)}}>{order?.status}</TableCell> 
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </Box>
      

    </>
  )
}

              // <Box sx={{display:"flex",alignItems:"center",justifyContent:"flex-end"}}>
              // <TextField id="outlined-basic" readOnly value={tlAmount} sx={{width:"25%",m:2,}} label="Total Amount" onChange={(e)=>(onChange(e))} name='totalAmount' variant="outlined" type='number'/>
              // </Box>

export default Orders